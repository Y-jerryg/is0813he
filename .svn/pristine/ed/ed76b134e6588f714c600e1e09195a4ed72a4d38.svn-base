/**
 * OpenAI APIを使用したボット
 * modelとtemperatureを変更することができる
 */
import { useState, useRef, useEffect, useContext } from 'react';

import { Authenticate, LoginContext } from './Authenticate';
import { WithWebSocket, WebSocketContext } from './WithWebSocket';

const OPENAI_CHAT_COMPLETIONS = 'https://api.openai.com/v1/chat/completions';

const MockGPTBotCore = ({
  model = "gpt-4o-mini",
  temperature = 0.3
}) => {
  const user = useContext(LoginContext);
  const username = user ? user.username : '';
  const socketRef = useContext(WebSocketContext);
  const socket = socketRef ? socketRef.current : null;

  // fromごとにメッセージの履歴を保持する．
  const messageHistoryRef = useRef({});

  // model
  const [gptModel, setGptModel] = useState(model);
  // temperature
  const [gptTemperature, setGptTemperature] = useState(temperature);
  // api key
  const apiKeyInputRef = useRef(null);

  // toに対してreplyTextを送信する．
  const sendReply = async (to, reply) => {
    socket.send(JSON.stringify({
      type: 'text',
      from: username,
      to: to,
      text: reply
    }));
  };

  const handleMessage = async (event) =>{ 
    const {type, from, to, text} = JSON.parse(event.data);
    if (type != 'text' || to !== username || !text) {
      return;
    }
    if (!messageHistoryRef.current[from]) {
      messageHistoryRef.current[from] = [];
    }
    const history = messageHistoryRef.current[from];
    // text が':reset' で始まっていれば，履歴をリセットすることにする．
    if (text.startsWith(':reset')) {
      history.splice(0);
      sendReply(from, '履歴をリセットしました．');
    } else {
      // 履歴に入力を追加する．
      history.push({ role: 'user', content: text });
      const params = {
        model: gptModel,
        temperature: gptTemperature,
        messages: history,
        // streaming modeを有効にする．
        stream: true
      };
      try {
        const response = await fetch(OPENAI_CHAT_COMPLETIONS, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKeyInputRef.current.value}`
          },
          body: JSON.stringify(params)
        });
        if (!response.ok) {
          const json = await response.json();
          const err = json.error;
          throw new Error(`Error: ${response.status} ${err?.type} ${err?.message} ${err?.code}`);
        }
        // streamingをサポートする．
        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");

        const streamId = `${username}-${from}-${Date.now()}`;
        // start streaming
        socket.send(JSON.stringify({
          type: 'text',
          from: username,
          to: from,
          delta: '',
          streamId
        }));
        // final reply
        let reply = '';
        let remaining_string = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            console.log("*** Stream complete: ", reply);
            break;
          }
          // setting stream to true so the multi-byte characters can be decoded.
          const decoded_string = decoder.decode(value, { stream: true });
          remaining_string = remaining_string + decoded_string;
          const regex = /data: (.*)\n\n/;
          while (true) {
            const match = remaining_string.match(regex);
            console.log('match: ', remaining_string, match);
            if (match === null) {
              console.log("no more matches found: ", remaining_string);
              break;
            }
            if (match[1] === '[DONE]') {
              console.log('[DONE] found. Stream complete.');
              break;
            }
            try {
              const parsed = JSON.parse(match[1]);
              const choice = parsed?.choices[0];
              const delta = choice.delta.content ?? '';
              reply = reply + delta;
              console.log('Reply: ', reply);
              remaining_string = remaining_string.slice(match.index + match[0].length);
              // delta分を送信する．
              socket.send(JSON.stringify({
                type: 'text',
                from: username,
                to: from,
                streamId,
                delta: delta
              }));
            } catch (error) {
              console.log('Error: ', error.message);
              throw new Error('Error parsing JSON ' + error.message);
            }
          }
        };
        //console.log('completeResponse: ', reply);
        // 履歴にシステムからの回答を追加する．
        history.push({ role: 'assistant', content: reply });
      } catch (error) {
        //console.error(error);
        sendReply(from, error.message);
      }
    }
  };

  useEffect(() => {
    if (socket) {
      console.log(`[MockGPTBot (${username})] adding listeners`);
      socket.addEventListener('message', handleMessage);

      return () => {
        console.log(`[MockGPTBot (${username})] removing listeners`);
        socket.removeEventListener('message', handleMessage);
      }
    }
  }, []);

  return (
    <div>
      <div>
        <label>API Key:
          <input type="password" ref={apiKeyInputRef} size="56"
            defaultValue="sk-************************************************" />
        </label>
      </div>
      <div>
        <label>Temperature:
          <input type="number" min="0" max="2" step="0.1" value={gptTemperature} onChange={(e) => { setGptTemperature(e.target.value); }} />
        </label>
      </div>
      <div>
        <label>Model:
          <select value={gptModel} onChange={(e) => { setGptModel(e.target.value); }}>
            <option value="gpt-4o-mini">gpt-4o-mini</option>
            <option value="gpt-4o">gpt-4o</option>
            <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export const MockGPTBot = ({ botname, password }) => {
  return (
    <Authenticate username={botname} password={password}>
      <WithWebSocket>
        <MockGPTBotCore />
      </WithWebSocket>
    </Authenticate>
  );
};
