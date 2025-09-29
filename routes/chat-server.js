/**
 * 簡易Chatサーバ機能
 *
 * メッセージはJSON形式
 *
 * メッセージの形式：
 * to: 送信先のユーザ名．*の場合は全員．省略されている場合はサーバ宛とする．
 * from: 送信元のユーザ名．
 * type: メッセージのタイプ．
 * time: タイムスタンプ．(サーバが付与する)
 * その他の内容は，typeによって異なる．
 *
 * サーバーからのメッセージの場合は，fromが省略されることにする．
 *
 */
import { WebSocketServer } from "ws";

export const chatServer = (server, verifyTokenWebSocket) => {
  const webSocketServer = new WebSocketServer({ server });
  // ソケットのリスト（ソケットとユーザ名の対応．一人のユーザに複数のソケットを対応できるようにソケットをkeyとする）
  const socketMap = new Map();

  const getUserlist = () => {
    const users = new Set(socketMap.values());
    return [...users];
  };

  const messageHistory = [];

  // サーバ宛のメッセージを処理する．
  const handleMessage = (msg, socket) => {
    // サーバ宛のメッセージは，サーバの状態を変更する．
    // ここに処理を書く．
    if (msg.type === "userlist") {
      // ユーザリストを要求する．
      const userlist = getUserlist();
      const time = Date.now();
      console.log(`Sending userlist: ${userlist}`);
      socket.send(JSON.stringify({ type: "userlist", userlist, time }));
    } else if (msg.type === "history") {
      // メッセージ履歴を要求する．
      console.log(`Sending history`);
      messageHistory.forEach((m) => {
        if (m.to === "*" || m.to === msg.from) {
          socket.send(JSON.stringify(m));
        }
      });
    }
  };

  const notifyUserlistChange = () => {
    const userlist = getUserlist();
    const time = Date.now();
    console.log("Notifying userlist change", userlist);
    socketMap.forEach((_, socket) => {
      socket.send(JSON.stringify({ type: "userlist", userlist, time }));
    });
  };

  webSocketServer.on("connection", (socket, req) => {
    // 認証に成功すると，callback関数がpayloadを引数に呼び出される．
    verifyTokenWebSocket(req, (payload) => {
      if (payload === false) {
        socket.close(1008, "Not authorized");
        return;
      }
      // payload には username が含まれている．
      const username = payload?.username;
      if (!username) {
        socket.close(1008, "No username");
        return;
      }
      console.log(`Connected from ${username}`);
      // ソケットを保存する．
      socketMap.set(socket, username);
      // ユーザリストを更新する．
      notifyUserlistChange();

      // メッセージを受け取った時の処理
      socket.addEventListener("message", (message) => {
        const data = message.data;
        // timestampをつける．
        const msg = { ...JSON.parse(data), time: Date.now() };
        console.log(`Received: ${data}`);
        // historyに追加する．
        messageHistory.push(msg);
        // メッセージを転送する
        if (msg.to === "*") {
          // 全員に送信する．
          socketMap.forEach((username, socket) => {
            console.log(`Sending ${JSON.stringify(msg)} to ${username}`);
            socket.send(JSON.stringify(msg));
          });
        } else if (msg.to) {
          // 指定されたユーザ あるいは自分自身に送信する．
          socketMap.forEach((username, socket) => {
            if (username === msg.to || username === msg.from) {
              socket.send(JSON.stringify(msg));
            }
          });
        } else {
          // サーバ宛のメッセージとして扱う．
          handleMessage(msg, socket);
        }
      });

      socket.addEventListener("close", () => {
        console.log(`Disconnected from ${username}`);
        // ソケットを削除する．
        socketMap.delete(socket);
        // 参加しているユーザが変わったので，ユーザリストを送信する．
        notifyUserlistChange();
        // もし，ソケットが全て閉じられたら，履歴をクリアする．
        if (socketMap.size === 0) {
          messageHistory.splice(0);
          console.log("Message history cleared.");
        }
      });
    });
  });
};
