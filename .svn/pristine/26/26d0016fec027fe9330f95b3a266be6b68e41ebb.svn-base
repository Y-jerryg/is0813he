/**
 * テキストチャット
 * streaming をサポートする．
 * 画像の送信の簡易サポート．
 */
// CSSを使用する場合：CSSの定義の読み込み
/* ここから */

/* ここまで */
// reactから使用する関数をimportする．
/* ここから */





/* ここまで */

// 簡易ログイン機能を使用する．
import { LoginContext } from './Authenticate';
// WebSocketのソケットを使用する．
import { WebSocketContext } from './WithWebSocket';

// TextChatコンポーネントの定義
// height: チャットメッセージの表示領域の高さ
// streaming: streamingモードの時はtrue
// imageを使う時は imageをtrueにする．

export const TextChat = ({ height = '12rem', image = false, streaming = true, interval = 30 }) => {
  // loginContextからユーザ情報を取得する．
  const user = useContext(LoginContext);
  const username = user ? user.username : '';
  // SocketContextからソケットを受け取る．
  const socketRef = useContext(WebSocketContext);
  const socket = socketRef ? socketRef.current : null;

  /* ここから */





  /* ここまで */

  return (
    /* text-chat というCSSクラスを適用することを前提にしている．*/
    <div className="text-chat" >
      {/* ここから */}





      {/* ここまで */}
    </div >
  );
}
