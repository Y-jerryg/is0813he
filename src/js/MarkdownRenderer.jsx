/**
 * マークダウン記法をHTMLに変換するコンポーネント
 */
import marked from 'marked';
import DOMPurify from 'dompurify';
// cssをインポートする．
import '../css/MarkdownRenderer.css';

// useMemoをインポートする．
import { useMemo } from 'react';

// markedの設定を変更する．
marked.setOptions({
  breaks: true // 単一の改行を<br>に変換する．
});

// textをpropsとして受け取り，マークダウンをHTMLに変換して表示するコンポーネント
export const MarkdownRenderer = ({ text }) => {
  // マークダウンをHTMLに変換する．textが変更された時だけ実行するようにuseMemoを使用する．
  const sanitized = useMemo(() => {
    // console.log('MarkdownRenderer: sanitizing', text);
    const html = marked.parse(text);
    return DOMPurify.sanitize(html);
  }, [text]);
  return (
    <div className="markdown-renderer"
      dangerouslySetInnerHTML={{ __html: sanitized }} />
  );
};
