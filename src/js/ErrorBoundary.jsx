/**
 * Reactコンポーネント描画時に発生したJavaScriptエラーを表示する．
 */
import { Component, StrictMode } from 'react';
import StackTrace from 'stacktrace-js';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null, stacktraceList: null };
  }

  static getDerivedStateFromError(error) {
    return { error: error }
  }

  // error message中のURLはリンクにする．
  renderErrorMessage(message) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return message.split(urlRegex).map((part, index) => (
      part.match(urlRegex) ?
        <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part}</a>
        : <span key={index}>{part}</span>
    ));
  }

  // stackTraceを取得する．
  componentDidCatch(error, errorInfo) {
    this.setState({ error: error });
    StackTrace.fromError(error).then(stackFrames => {
      this.setState({ stacktraceList: stackFrames.map(sf => sf.toString()) });
    })
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          color: "hsla(355, 100%, 32%, 1)",
          backgroundColor: "hsla(355, 100%, 94%, 1)",
          borderRadius: "8px",
          padding: "8px 8px",
        }}>
          <p style={{ margin: "0px 0px 8px 0px" }}>
            Reactコンポーネント描画時にJavaScriptエラーが発生しました。
          </p>
          <code>{this.state.error.name}: {this.renderErrorMessage(this.state.error.message)}</code>
          {this.state.stacktraceList ?
            <details style={{ margin: "6px 0px 0px 24px" }}>
              {this.state.stacktraceList.map((line, index) => (
                <>
                  <code key={index}>at {line}</code><br />
                </>
              ))}
            </details>
            : null}
        </div >
      )
    }
    return (
      <StrictMode>
        {this.props.children}
      </StrictMode>
    );
  }
}
