
function $parcel$export(e, n, v, s) {
  Object.defineProperty(e, n, {get: v, set: s, enumerable: true, configurable: true});
}

      var $parcel$global = globalThis;
    
var $parcel$modules = {};
var $parcel$inits = {};

var parcelRequire = $parcel$global["parcelRequire49ed"];

if (parcelRequire == null) {
  parcelRequire = function(id) {
    if (id in $parcel$modules) {
      return $parcel$modules[id].exports;
    }
    if (id in $parcel$inits) {
      var init = $parcel$inits[id];
      delete $parcel$inits[id];
      var module = {id: id, exports: {}};
      $parcel$modules[id] = module;
      init.call(module.exports, module, module.exports);
      return module.exports;
    }
    var err = new Error("Cannot find module '" + id + "'");
    err.code = 'MODULE_NOT_FOUND';
    throw err;
  };

  parcelRequire.register = function register(id, init) {
    $parcel$inits[id] = init;
  };

  $parcel$global["parcelRequire49ed"] = parcelRequire;
}

var parcelRegister = parcelRequire.register;
parcelRegister("ebMw1", function(module, exports) {

$parcel$export(module.exports, "LoginContext", () => $0811d86a7700ee29$export$a0806b2ebea0c4e);
$parcel$export(module.exports, "Authenticate", () => $0811d86a7700ee29$export$3f934a281632646c);
/**
 * 簡易ログイン機能
 * <Authenticate> ... </Authenticate>
 *
 * 未ログイン時: ログインの画面を表示する．
 * ログイン時：子要素を表示する．ならびにログオフボタンを上部に表示する．
 *
 * [自動ログインの実験的機能]
 * propsとして，username, passwordが渡されると，コンポーネントのマウント時に
 * 指定されたusernameとpasswordを使って自動的にログインを試みることにする．
 * この場合，ログアウトボタンは表示されない．
 * [開発支援用：localStorageにユーザ名を保存する機能]
 * propsに usernameSaveKey が指定されると，
 * usernameSaveKeyで指定された値をkeyとしてlocalStorageにユーザ名を保存する．
 * 保存されたユーザ名は，次回のマウント時に自動的に読み込まれ，ユーザ名に設定される．
 * その際には便宜的にpasswordはusernameと同じものに設定される．
 * ユーザはログインボタンをクリックすればログインされることになる．
 *
 */ 
var $9OqPn = parcelRequire("9OqPn");


var $6knnl = parcelRequire("6knnl");
const $0811d86a7700ee29$export$a0806b2ebea0c4e = /*#__PURE__*/ (0, $6knnl.createContext)();
const $0811d86a7700ee29$export$3f934a281632646c = ({ children: children, username: username, password: password, usernameSaveKey: usernameSaveKey })=>{
    // localStorageに保存するユーザ名のキー
    const usernameKey = usernameSaveKey ? `${document.location.pathname}#Authenticate${usernameSaveKey}` : undefined;
    // localStorageからユーザ名を取得する．無ければ値をnullにする．
    const savedUsername = usernameKey ? localStorage.getItem(usernameKey) : null;
    // ユーザ名の入力
    const [usernameInput, setUsernameInput] = (0, $6knnl.useState)(username !== undefined ? username : savedUsername);
    // passwordの入力 useRefを使って，値を取得する．
    const passwordInputRef = (0, $6knnl.useRef)("");
    // /loginにPOSTリクエストを送った際のエラーメッセージを表示する．
    const [errorMessage, setErrorMessage] = (0, $6knnl.useState)("");
    // ユーザ情報（usernameとtoken）を保持する．
    const [user, setUser] = (0, $6knnl.useState)(null);
    /////////////////////注册状态管理
    const [isRegistering, setIsRegistering] = (0, $6knnl.useState)(false);
    // ログイン：loginのAPIを呼ぶ．
    const login = async ()=>{
        try {
            setErrorMessage("");
            const response = await fetch("/login", {
                method: "post",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    // username と password を渡す．
                    username: usernameInput,
                    password: passwordInputRef.current.value
                })
            });
            if (!response.ok) {
                // statusが200番台以外の時はエラーとして扱う．
                if (response.status === 403) // Forbiddenエラーであれば，ログインエラーとして扱う．
                throw new Error("\u30ED\u30B0\u30A4\u30F3\u30FB\u30A8\u30E9\u30FC");
                else // それ以外であれば，statusコードとstatusテキストをエラーとして表示することにする．
                throw new Error(`${response.status} ${response.statusText}`);
            }
            // ユーザ情報（usernameとtoken）がJSONレスポンスとして返ってくるので，これをuserに保存する．
            const data = await response.json();
            setUser(data);
            // ユーザ名をlocalStorageに保存する．
            if (usernameKey !== undefined) localStorage.setItem(usernameKey, usernameInput);
        } catch (error) {
            setErrorMessage(error.message);
            // エラーの場合は，ユーザ情報を削除することにする．
            setUser(null);
            if (usernameKey !== undefined) localStorage.removeItem(usernameKey);
        }
    };
    ///////////////// 注册：registerのAPIを呼ぶ．
    const register = async ()=>{
        try {
            setErrorMessage("");
            const response = await fetch("/register", {
                method: "post",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: usernameInput,
                    password: passwordInputRef.current.value
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `${response.status} ${response.statusText}`);
            }
            // 注册成功，自动登录
            const data = await response.json();
            setUser(data);
            setIsRegistering(false);
            // ユーザ名をlocalStorageに保存する．
            if (usernameKey !== undefined) localStorage.setItem(usernameKey, usernameInput);
        } catch (error) {
            setErrorMessage(error.message);
            setUser(null);
            if (usernameKey !== undefined) localStorage.removeItem(usernameKey);
        }
    };
    // ログアウト：ユーザ情報を削除する．
    const logout = ()=>{
        setUser(null);
        if (usernameKey !== undefined) localStorage.removeItem(usernameKey);
    };
    // 実験的な自動ログイン機能
    (0, $6knnl.useEffect)(()=>{
        // usernameとpasswordがpropsに指定されている時には自動ログインを行うことにする．
        if (username !== undefined && password !== undefined) {
            // passwordを設定する．
            passwordInputRef.current.value = password;
            // ログインを試みる．
            login();
        } else if (usernameKey !== undefined) {
            // ユーザ名をlocalStorageから取得する．
            const username = localStorage.getItem(usernameKey);
            if (username !== null) {
                // 便宜的にpasswordをusernameと同じものに設定する．
                passwordInputRef.current.value = username;
                // ユーザ名を設定する．
                setUsernameInput(username);
            // 自動的にログインする場合は，loginを呼ぶ．
            // login();
            }
        }
    }, []);
    return /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
        className: "authenticate",
        children: user ? /*#__PURE__*/ (0, $9OqPn.jsxs)((0, $9OqPn.Fragment), {
            children: [
                /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                    className: "authenticate-logout",
                    children: [
                        username !== undefined && password !== undefined ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                            type: "button",
                            onClick: logout,
                            children: "\u30ED\u30B0\u30A2\u30A6\u30C8"
                        }),
                        /*#__PURE__*/ (0, $9OqPn.jsxs)("span", {
                            children: [
                                "\u30E6\u30FC\u30B6: ",
                                user ? user.username : ""
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $9OqPn.jsx)($0811d86a7700ee29$export$a0806b2ebea0c4e.Provider, {
                    value: user,
                    children: children
                })
            ]
        }) : /*#__PURE__*/ (0, $9OqPn.jsxs)((0, $9OqPn.Fragment), {
            children: [
                /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                    className: "authenticate-login",
                    children: [
                        /*#__PURE__*/ (0, $9OqPn.jsxs)("label", {
                            children: [
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: isRegistering ? "\uFF08\u65B0\u898F\u767B\u9332\uFF09\u30E6\u30FC\u30B6\u540D:" : "\u30E6\u30FC\u30B6\u540D:"
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                        type: "text",
                                        placeholder: "\u30E6\u30FC\u30B6\u540D",
                                        onChange: (event)=>setUsernameInput(event.target.value),
                                        value: usernameInput
                                    })
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                        type: "text",
                                        placeholder: "\u30E6\u30FC\u30B6\u540D",
                                        onChange: (event)=>setUsernameInput(event.target.value),
                                        value: usernameInput
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $9OqPn.jsxs)("label", {
                            children: [
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: isRegistering ? "\uFF08\u65B0\u898F\u767B\u9332\uFF09\u30D1\u30B9\u30EF\u30FC\u30C9:" : "\u30D1\u30B9\u30EF\u30FC\u30C9:"
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                        type: "password",
                                        ref: passwordInputRef,
                                        placeholder: "\u30D1\u30B9\u30EF\u30FC\u30C9",
                                        defaultValue: ""
                                    })
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                    children: /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                        type: "password",
                                        ref: passwordInputRef,
                                        placeholder: "\u30D1\u30B9\u30EF\u30FC\u30C9",
                                        defaultValue: ""
                                    })
                                })
                            ]
                        }),
                        isRegistering ? /*#__PURE__*/ (0, $9OqPn.jsxs)((0, $9OqPn.Fragment), {
                            children: [
                                /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                    className: "buttonlogin",
                                    onClick: register,
                                    children: "\u767B\u9332"
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                    className: "buttonreg",
                                    onClick: ()=>setIsRegistering(false),
                                    children: "\u30ED\u30B0\u30A4\u30F3\u306B\u623B\u308B"
                                })
                            ]
                        }) : /*#__PURE__*/ (0, $9OqPn.jsxs)((0, $9OqPn.Fragment), {
                            children: [
                                /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                    className: "buttonconf",
                                    onClick: login,
                                    children: "\u30ED\u30B0\u30A4\u30F3"
                                }),
                                /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                    className: "buttonbackLogin",
                                    onClick: ()=>setIsRegistering(true),
                                    children: "\u65B0\u898F\u767B\u9332"
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                    children: errorMessage === "" ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                        className: "error-message",
                        onClick: ()=>setErrorMessage(""),
                        children: errorMessage
                    })
                })
            ]
        })
    });
};

});

parcelRegister("8CFHm", function(module, exports) {
/**
 * WebSocketのsocketを子要素に提供する．
 *
 * <WithWebSocket> ... </WithWebSocket>
 */ // CSSの読み込み

var $9OqPn = parcelRequire("9OqPn");


var $6knnl = parcelRequire("6knnl");

var $ebMw1 = parcelRequire("ebMw1");
const $782284bb1f5507a1$export$c6437728a0fc8cc2 = /*#__PURE__*/ (0, $6knnl.createContext)();
const $782284bb1f5507a1$export$f4d81ee8b87571d8 = ({ children: children })=>{
    const socketRef = (0, $6knnl.useRef)(null);
    const [connected, setConnected] = (0, $6knnl.useState)(false);
    const [errorMessage, setErrorMessage] = (0, $6knnl.useState)("");
    // LoginContextからユーザ情報を取得する．
    const user = (0, $6knnl.useContext)((0, $ebMw1.LoginContext));
    const openConnection = ()=>{
        if (!socketRef.current) {
            setErrorMessage("");
            // 本来は Authorization用のヘッダを使うべきだが，ブラウザのWebSocket APIはカスタムヘッダをサポートしていない．
            // そこで（あくまでも便宜的に）Sec-WebSocket-Protocolを使って，ユーザ情報を渡すことにする．
            // see https://stackoverflow.com/questions/4361173/http-headers-in-websockets-client-api
            const protocols = user ? [
                "Authorization",
                user.token
            ] : [];
            socketRef.current = new WebSocket(`ws://${window.location.host}`, protocols);
            console.log("opening a websocket");
            socketRef.current.addEventListener("open", ()=>{
                console.log("connected to WebSocket server");
                setConnected(true);
            });
            socketRef.current.addEventListener("message", (event)=>{
                console.log(`WebSocket Received: ${event.data}`);
            });
            socketRef.current.addEventListener("close", (event)=>{
                console.log(`disconnected from WebSocket server ${event.reason} ${event.code}`);
                setConnected(false);
                socketRef.current = null;
            });
            socketRef.current.addEventListener("error", ()=>{
                console.error("WebSocket error occurred");
                setErrorMessage("WebSocket error occurred");
            });
        }
    };
    const closeConnection = ()=>{
        if (socketRef.current) {
            socketRef.current.close();
            // 毎回ソケットを作り直すことにする．
            socketRef.current = null;
        }
        setConnected(false);
    };
    // コンポーネントがマウントされた時にソケットをオープンし，アンマウントする時にソケットをクローズする．
    // もし，画面の同期を優先するのであれば，useEffectではなく，useLayoutEffectを使う．
    (0, $6knnl.useEffect)(()=>{
        openConnection();
        return ()=>{
            closeConnection();
        };
    }, []);
    // 接続/切断のボタンの処理
    const connectOrDisconnect = ()=>{
        if (connected) closeConnection();
        else openConnection();
    };
    return /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
        className: "with-websocket",
        children: [
            /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                className: "with-websocket-control",
                children: [
                    connected ? /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                        className: "with-websocket-connected",
                        children: "\u63A5\u7D9A\u4E2D"
                    }) : // 切断されている時
                    /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                        className: "with-websocket-disconnected",
                        children: "\u672A\u63A5\u7D9A"
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                        type: "button",
                        onClick: connectOrDisconnect,
                        children: connected ? "\u5207\u65AD" : "\u63A5\u7D9A"
                    })
                ]
            }),
            errorMessage === "" ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                className: "error-message",
                onClick: ()=>setErrorMessage(""),
                children: errorMessage
            }),
            connected ? // 接続している時は，子要素を表示する．
            /*#__PURE__*/ (0, $9OqPn.jsx)($782284bb1f5507a1$export$c6437728a0fc8cc2.Provider, {
                value: socketRef,
                children: children
            }) : null
        ]
    });
};

});

/**
 * 第１０－１１週ミニ課題用のJSXファイル
 * テキストチャットを実装する．
 */ // React DOMの関数をimportする．

var $9OqPn = parcelRequire("9OqPn");

var $4HjJB = parcelRequire("4HjJB");

var $bANqH = parcelRequire("bANqH");
parcelRequire("ebMw1");
parcelRequire("8CFHm");
/* ここから */ /* ここまで */ // ReactコンポーネントをidがrootであるDOM要素に配置する．
const $cd738db8e64a92d1$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$cd738db8e64a92d1$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsx)((0, $bANqH.ErrorBoundary), {
    children: /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
        className: "cols-wrap two-cols"
    })
}));


//# sourceMappingURL=week10-11.936f695c.js.map
