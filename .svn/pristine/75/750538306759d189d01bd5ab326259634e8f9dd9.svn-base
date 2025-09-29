/**
 * WebSocketのsocketを子要素に提供する．
 *
 * <WithWebSocket> ... </WithWebSocket>
 */
// CSSの読み込み
import "../css/WithWebSocket.css";

import { useState, useRef, useEffect, useContext, createContext } from "react";
// useEffectの代わりに useLayoutEffectを使う．
//import { useLayoutEffect } from 'react';

// 簡易ログイン機能を使用することにする．
import { LoginContext } from "./Authenticate";

// socketをContextを使って，子要素に渡す．
export const WebSocketContext = createContext();

// コンポーネントの定義
export const WithWebSocket = ({ children }) => {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // LoginContextからユーザ情報を取得する．
  const user = useContext(LoginContext);

  const openConnection = () => {
    if (!socketRef.current) {
      setErrorMessage("");
      // 本来は Authorization用のヘッダを使うべきだが，ブラウザのWebSocket APIはカスタムヘッダをサポートしていない．
      // そこで（あくまでも便宜的に）Sec-WebSocket-Protocolを使って，ユーザ情報を渡すことにする．
      // see https://stackoverflow.com/questions/4361173/http-headers-in-websockets-client-api
      const protocols = user ? ["Authorization", user.token] : [];
      socketRef.current = new WebSocket(
        `ws://${window.location.host}`,
        protocols
      );
      console.log("opening a websocket");
      socketRef.current.addEventListener("open", () => {
        console.log("connected to WebSocket server");
        setConnected(true);
      });
      socketRef.current.addEventListener("message", (event) => {
        console.log(`WebSocket Received: ${event.data}`);
      });
      socketRef.current.addEventListener("close", (event) => {
        console.log(
          `disconnected from WebSocket server ${event.reason} ${event.code}`
        );
        setConnected(false);
        socketRef.current = null;
      });
      socketRef.current.addEventListener("error", () => {
        console.error("WebSocket error occurred");
        setErrorMessage("WebSocket error occurred");
      });
    }
  };

  const closeConnection = () => {
    if (socketRef.current) {
      socketRef.current.close();
      // 毎回ソケットを作り直すことにする．
      socketRef.current = null;
    }
    setConnected(false);
  };

  // コンポーネントがマウントされた時にソケットをオープンし，アンマウントする時にソケットをクローズする．
  // もし，画面の同期を優先するのであれば，useEffectではなく，useLayoutEffectを使う．
  useEffect(() => {
    openConnection();
    return () => {
      closeConnection();
    };
  }, []);

  // 接続/切断のボタンの処理
  const connectOrDisconnect = () => {
    if (connected) {
      closeConnection();
    } else {
      openConnection();
    }
  };

  return (
    <div className="with-websocket">
      <div className="with-websocket-control">
        {connected ?
          <span className="with-websocket-connected">接続中</span>
          :
          // 切断されている時
          <span className="with-websocket-disconnected">未接続</span>
        }
        <button type="button" onClick={connectOrDisconnect}>
          {connected ? "切断" : "接続"}
        </button>
      </div>
      {errorMessage === "" ? null : (
        <div className="error-message" onClick={() => setErrorMessage("")}>
          {errorMessage}
        </div>
      )}
      {connected ? (
        // 接続している時は，子要素を表示する．
        <WebSocketContext.Provider value={socketRef}>
          {children}
        </WebSocketContext.Provider>
      ) : null}
    </div >
  );
};
