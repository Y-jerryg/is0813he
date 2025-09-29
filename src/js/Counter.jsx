/**
 * カウンターの例
 */
import { useState } from 'react';

/* ここから */

export const Counter = ({
  initial = 0,
  min = Number.MIN_SAFE_INTEGER,
  max = Number.MAX_SAFE_INTEGER
}) => {
  const [count, setCount] = useState(initial);
  // propsの値をチェックする
  if (min > max) {
    throw new Error(`最小値(min=${min})が最大値(max=${max})より大きいです。`);
  }
  if (initial > max) {
    throw new Error(`最初値(${initial})が最大値(max=${max})より大きいです。`);
  }
  if (initial < min) {
    throw new Error(`最初値(${initial})が最小値(min=${min})より小さいです。`);
  }

  const countUp = () => {
    setCount(Math.min(count + 1, max));
  };

  const decrement = () => {
    setCount(Math.max(count - 1, min));
  };

  const countReset = () => {
    setCount(initial);
  };

  return (
    <div>
      <div>カウント： {count}</div>
      <button type="button" onClick={countUp} disabled={count >= max}>アップ</button>
      <button type="button" onClick={decrement} disabled={count <= min}>ダウン</button>
      <button type="button" onClick={countReset} disabled={count === initial}>リセット</button>
    </div>
  );
};
/* ここまで */
