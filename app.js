/**
 * Web Server main program
 */
// ECMAScript module (ESM)を使うことにする．
// expressのライブラリをimportする．
import express from 'express';
// expressを使用するためのappを作成する．
const app = express();
import path from 'path';
// __filenameと__dirname を ECMAScript moduleでも使用できるようにする．
import { fileURLToPath } from 'url';
// import.meta.urlに実行中のファイルのURL(fileスキーム)が保持されている．
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// データ形式としてJSONをサポートする．大きなデータも送信できるようにlimitを設定する．
app.use(express.json({ extended: true, limit: '100mb' }));

// faviconのサポート
import favicon from 'serve-favicon';
app.use(favicon(path.join(__dirname, 'favicon.ico')));

// 環境変数の設定．.envファイルがあれば読み込み，環境変数を設定する．
import dotenv from 'dotenv';
dotenv.config();

// 第１週ミニ課題
// 自分の名前を出力する．
app.get('/myname', (req, res) => {
  /* ここから */
  res.send('YAN Jianrui');
  /* ここまで */
});

// Web APIの設定
// JSON Web Tokenを使った簡易ユーザ認証
import jwt from 'jsonwebtoken';
// 共通鍵の設定
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

const USERS = {
  "YAN Jianrui": '26002205288'
};

// /login POST
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    if (username in USERS && USERS[username] === password) {
      const token = jwt.sign({ username: username }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ username, token });
      return;
    }

    // MongoDBに接続
    if (app.locals.db) {
      const user = await app.locals.db.collection('users').findOne({ username });
      if (user && user.password === password) {
        const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ username, token });
        return;
      }
    }

    // 失敗
    res.sendStatus(403);

  } catch (error) {
    console.error('Login error:', error);
    res.sendStatus(403);
  }
});

//新规登录
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'ユーザ名とパスワードは必須です' });
  }

  if (!app.locals.db) {
    return res.status(500).json({ error: 'データベースに接続できません' });
  }

  const newUser = {
    username,
    password,
    createdAt: new Date()
  };

  await app.locals.db
    .collection('users')
    .insertOne(newUser);

  //token
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '24h' });
  res.status(201).json({ username, token });
});

// verify the ヘッダにトークン
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const auth = authHeader.split(' ');
    const token = (auth[0] === 'Bearer') && auth[1];
    jwt.verify(token, JWT_SECRET, (err, payload) => {
      if (err) {
        res.sendStatus(403);
        const err = new Error('Not authorized');
        err.status = 403;
        next(err);
      } else {
        req.user = payload;
        next();
      }
    })
  } else {
    //Forbiddenを戻る
    res.sendStatus(403);
    const err = new Error('Not authorized');
    err.status = 403;
    next(err);
  }
};

// ToDoリスト（Mockバージョン）
// サーバのメモリ上にToDoリストのデータを保存する．
// /mock-todoのURLでアクセスする．
/* ここから */
import { router as mockTodoRouter } from './routes/mock-todo.js';
app.use('/mock-todo', mockTodoRouter);

/* ここまで */

// ToDoリスト（MongoDBバージョン）
// ToDoリストのデータをMongoDBのデータベースに保存する．
// /todoのURLでアクセスする．
/* ここから */
import { router as todoRouter } from './routes/todo.js';
// app.use('/todo', todoRouter);

/* ここまで */

// ToDoリスト (MongoDB + ユーザ認証付き)
// ユーザ認証を行い，ToDoリストのデータをMongoDBのデータベースに保存する．
// /todo-secureのURLでアクセスする．
/* ここから */
app.use('/todo-secure', verifyToken, todoRouter);
/* ここまで */

// 必要に応じて追加のWebのAPIを設定する．
/* ここから */


/* ここまで */

// ブラウザに提供するファイルの格納場所
app.use(express.static(path.join(__dirname, 'dist')));

// リクエストの処理がここまで達したら，Not Found (404) エラーを返す．
app.use((req, res, next) => {
  const err = new Error('Page Not Found');
  err.status = 404;
  next(err);
});

// デフォルトのエラーハンドラーを置き換える．
app.use((err, req, res, next) => {
  console.error(err);
  // エラーの内容をブラウザに通知する．
  // statusがない時は 500 とする．
  res.status(err.status || 500).send(err.toString());
});

// WebSocketサーバの設定

// Websocketでの認証用の関数
// ここでは *便宜的に*　sec-websocket-protocolにトークンを含めることにしている．
// (ブラウザのWebSocket APIがカスタムヘッダをサポートしていないため，Authorizationヘッダを追加できない）
// protocolは  ["Authorizaion", token] という形式を仮定する．
const verifyTokenWebSocket = (req, cb) => {
  const protocol = req.headers['sec-websocket-protocol'];
  const auth = protocol.split(',');
  const token = (auth[0] === 'Authorization') && auth[1].trim();
  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      cb(false);
    } else {
      cb(payload);
    }
  });
};

import { createServer } from 'http';
const server = createServer(app);

// chat-server.jsにWebSocketの処理を記述する．
import { chatServer } from './routes/chat-server.js';
chatServer(server, verifyTokenWebSocket);

// ポート番号
const port = process.env.PORT || 3000;

// MongoDBの設定
import { MongoClient } from 'mongodb';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'webapp';

// MongoDBへのコネクションが成立してからWebサーバを起動することにする．
// Webサーバが起動後にMongoDBを立ち上げた場合は，Webサーバを再起動する必要がある．
// finally節からもアクセスできるようにここでclientの変数を宣言する．
let client;
try {
  // MongoDB コネクションが確立するまで待つ．
  // タイムアウトをデフォルトの30 secから3 sec に短くしている．
  client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
  await client.connect();
  // ここでは，データベースを他のファイルからもアクセスできるようにapp.localsにセットしておく．
  app.locals.db = client.db(DB_NAME);
  console.log(`Connected to MongoDB: (${MONGODB_URI})`);
} catch (error) {
  // MongoDBを使用しない場合を想定し，ServerSelectionエラーは別扱いとする．
  if (error.name !== 'MongoServerSelectionError') {
    console.log(error.message);
  } else {
    console.log(`MongoDB is not available. (${MONGODB_URI})`);
  }
} finally {
  // Webサーバを起動する．
  server.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  })
  // Webサーバの終了時にMongoDBとのコネクションもクローズする． 
  const gracefullyShutdown = (signal) => {
    console.log(`${signal} received.`);
    server.close(async () => {
      console.log('HTTP server closed.');
      if (client) {
        await client.close();
        console.log('DB client closed.');
      }
    });
  }
  process.on('SIGINT', gracefullyShutdown);
  process.on('SIGTERM', gracefullyShutdown);
}
