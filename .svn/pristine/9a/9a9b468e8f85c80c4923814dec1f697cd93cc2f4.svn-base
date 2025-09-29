/**
 * EchoBot.jsx
 *  Stream mode support
 */
import { useState, useEffect, useContext } from 'react';

import { Authenticate, LoginContext } from './Authenticate.jsx';
import { WithWebSocket, WebSocketContext } from './WithWebSocket.jsx';

// sending a character every interval
const EchoBotCore = ({ interval = 100 }) => {
  const user = useContext(LoginContext);
  const username = user ? user.username : '';
  const socketRef = useContext(WebSocketContext);
  const socket = socketRef ? socketRef.current : null;

  // 表示用のログメッセージ
  const [logMessage, setLogMessage] = useState('log message');

  const handleMessage = (event) => {
    const data = JSON.parse(event.data);
    // chatbotにダイレクトメッセージが来た時のみ応答する．
    if (data.type === "text" && data.to === username && data.text) {
      setLogMessage(`making a reply for ${JSON.stringify(data)}`);
      // メッセージのテキストを送信元をつけてそのまま返す．
      const reply = `[${data.from}] ${data.text}`;
      const length = reply.length;
      const streamId = `${username}-${data.from}-${Date.now()}`;
      // ストリーミングを開始する．
      socket.send(JSON.stringify({
        type: 'text',
        from: username,
        to: data.from,
        streamId,
        delta: ''
      }));
      const echo = (i) => {
        if (i < length) {
          setTimeout(() => {
            const char = reply[i];
            socket.send(JSON.stringify({
              type: 'text',
              from: username,
              to: data.from,
              streamId,
              delta: char
            }));
            echo(i + 1);
          }, interval);
        }
      };
      echo(0);
      setLogMessage(`reply: ${reply}`);
    }
  };

  useEffect(() => {
    if (socket) {
      console.log(`[EchoBot (${username})] adding listeners`);
      socket.addEventListener('message', handleMessage);
      return () => {
        console.log(`[EchoBot (${username})] removing listeners`);
        socket.removeEventListener('message', handleMessage);
      }
    }
  }, []);

  return (
    <div>
      {/* ログメッセージを表示する */}
      <div>[{username}] {logMessage}</div>
    </div>
  );
}

export const EchoBot = ({ botname, password }) => {
  return (
    <Authenticate username={botname} password={password}>
      <WithWebSocket>
        <EchoBotCore />
      </WithWebSocket>
    </Authenticate>
  );
};
