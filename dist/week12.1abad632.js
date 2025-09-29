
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
 * 第１２週ミニ課題用のJSXファイル
 * ペイントチャットを実装する．
 */ // React DOMの関数をimportする．

var $9OqPn = parcelRequire("9OqPn");

var $4HjJB = parcelRequire("4HjJB");

var $bANqH = parcelRequire("bANqH");
parcelRequire("ebMw1");
parcelRequire("8CFHm");
/**
 * 簡単なペイントアプリケーション
 *  ペイントチャットでの活用を考慮している．
 *  画像のイメージの取り出し(get)
 *  設定(put)の機能を追加している．
 */ // CSSの定義を読み込む．

var $9OqPn = parcelRequire("9OqPn");


var $6knnl = parcelRequire("6knnl");
const $495cbf15f03c1379$export$fbe17ae5b75efa7 = ({ width: // canvasの大きさのデフォルト値
width = 300, height: height = 200, lineCap: // canvasの描画コンテキストの指定
lineCap = "round", lineJoin: lineJoin = "round", lineColor: lineColor = "#ff0000", lineWidth: lineWidth = 1, showFileButtons: showFileButtons = false, drawLine: // ペイントチャットで使用する時は以下の関数を指定する．
drawLine, clearCanvas: clearCanvas, ref: // ref属性を使って外部から呼び出すためのメソッドを定義する．
ref })=>{
    // canvas要素へのref
    const canvasRef = (0, $6knnl.useRef)(null);
    // 最後に描いた線の終点（次に描く線の始点）
    const lastPosRef = (0, $6knnl.useRef)(null);
    // ペンの色
    const [penColor, setPenColor] = (0, $6knnl.useState)(lineColor);
    // ペンのサイズ
    const [penSize, setPenSize] = (0, $6knnl.useState)(lineWidth);
    // ペンの色を変更する．
    const changeColor = (event)=>{
        setPenColor(event.target.value);
    };
    // ペンのサイズを変更する．
    const changePenSize = (event)=>{
        setPenSize(event.target.value);
    };
    /// Canvasに線を描く
    // マウスイベントの座標をCanvas内の座標に変換する．
    const getCoords = (event)=>{
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const style = getComputedStyle(canvas);
        const bleft = parseFloat(style.borderLeftWidth);
        const btop = parseFloat(style.borderTopWidth);
        const pleft = parseFloat(style.paddingLeft);
        const ptop = parseFloat(style.paddingTop);
        const offsetX = rect.left + bleft + pleft;
        const offsetY = rect.top + btop + ptop;
        const posx = event.clientX - offsetX;
        const posy = event.clientY - offsetY;
        // Canvasが拡大・縮小表示されている場合の補正を行う．
        const bright = parseFloat(style.borderRightWidth);
        const bbottom = parseFloat(style.borderBottomWidth);
        const pright = parseFloat(style.paddingRight);
        const pbottom = parseFloat(style.paddingBottom);
        const x = posx * canvas.width / (rect.width - (bleft + bright + pleft + pright));
        const y = posy * canvas.height / (rect.height - (btop + bbottom + ptop + pbottom));
        return {
            x: x,
            y: y
        };
    };
    // mousedownのイベントリスナー
    const mousedown = (event)=>{
        // 描画モードに入る．
        // canvas要素外にマウスが動くことも想定し，documentに対して，mousemoveとmouseupのイベントリスナーを設定する．
        document.addEventListener("mousemove", mousemove, false);
        document.addEventListener("mouseup", mouseup, false);
        // ブラウザによってはテキスト選択が始まるのを防ぐ．
        event.preventDefault();
        // マウスが押された座標を記録しておく．
        const pos = getCoords(event);
        lastPosRef.current = pos;
    };
    // mousemoveのイベントリスナー
    const mousemove = (event)=>{
        const pos = getCoords(event);
        // lastPosから現在のマウスの位置まで線を描く．
        drawLine(lastPosRef.current.x, lastPosRef.current.y, pos.x, pos.y, penColor, penSize);
        // lastPosを更新する．
        lastPosRef.current = pos;
    };
    // mouseupのイベントリスナー
    const mouseup = ()=>{
        // mousemoveとmouseupのイベントリスナーを削除し，描画モードを抜ける．
        document.removeEventListener("mousemove", mousemove, false);
        document.removeEventListener("mouseup", mouseup, false);
    };
    // (x0, y0) から (x1, y1)まで線を描く．
    const drawLineInternal = (x0, y0, x1, y1, color, size)=>{
        const ctx = canvasRef.current.getContext("2d");
        ctx.save();
        ctx.lineCap = lineCap;
        ctx.lineJoin = lineJoin;
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.restore();
    };
    // drawLineが指定されていない時は，drawLineInternalに設定する．
    if (!drawLine) drawLine = drawLineInternal;
    /// Canvasのクリア
    const clearCanvasInternal = ()=>{
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    // clearCanvasが指定されていない時は，clearCanvasInternalに設定する．
    if (!clearCanvas) clearCanvas = clearCanvasInternal;
    // 画像の情報の取り出し
    const getImageDataURL = ()=>{
        const canvas = canvasRef.current;
        return canvas.toDataURL();
    };
    // 画像の情報の設定
    const putImageDataURL = (toDataURL)=>{
        const img = new Image();
        img.onload = ()=>{
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");
            // change the the canvas width to keep the aspect ratio
            const canvasWidth = img.width * canvas.height / img.height;
            canvas.width = canvasWidth;
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = toDataURL;
    };
    /// コンポーネントの外から呼び出せるメソッドを定義する．
    // drawLineとclearCanvasを対象とする
    (0, $6knnl.useImperativeHandle)(ref, ()=>({
            drawLine: drawLineInternal,
            clearCanvas: clearCanvasInternal,
            getImageDataURL: getImageDataURL,
            putImageDataURL: putImageDataURL
        }), []);
    return /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
        className: "paint",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, $9OqPn.jsx)("canvas", {
                ref: canvasRef,
                onMouseDown: mousedown,
                width: width,
                height: height
            }),
            /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                className: "paint-control",
                children: [
                    /*#__PURE__*/ (0, $9OqPn.jsxs)("label", {
                        children: [
                            "\u8272",
                            /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                type: "color",
                                value: penColor,
                                onChange: changeColor
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsxs)("label", {
                        children: [
                            "\u30DA\u30F3\u30B5\u30A4\u30BA",
                            /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                type: "number",
                                min: 1,
                                max: 9,
                                onChange: changePenSize,
                                value: penSize
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                        type: "button",
                        onClick: clearCanvas,
                        children: "\u30AF\u30EA\u30A2"
                    }),
                    showFileButtons ? /*#__PURE__*/ (0, $9OqPn.jsxs)((0, $9OqPn.Fragment), {
                        children: [
                            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                type: "button",
                                onClick: (e)=>{
                                    e.target.nextElementSibling.click();
                                },
                                children: "\u753B\u50CF\u306E\u8AAD\u307F\u8FBC\u307F"
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                type: "file",
                                accept: "image/*",
                                onChange: (e)=>{
                                    const file = e.target.files[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (e)=>{
                                            const data = e.target.result;
                                            putImageDataURL(data);
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                },
                                style: {
                                    display: "none"
                                }
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                type: "button",
                                onClick: ()=>{
                                    const data = getImageDataURL();
                                    const a = document.createElement("a");
                                    a.href = data;
                                    a.download = "image.png";
                                    a.click();
                                },
                                children: "\u753B\u50CF\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9"
                            })
                        ]
                    }) : null
                ]
            })
        ]
    });
};


/* ここから */ /* ここまで */ // ReactコンポーネントをidがrootであるDOM要素に配置する．
const $278cb6269121d1f1$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$278cb6269121d1f1$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsxs)((0, $bANqH.ErrorBoundary), {
    children: [
        /*#__PURE__*/ (0, $9OqPn.jsx)("p", {
            children: "\u5358\u72EC\u3067\u52D5\u4F5C\u3059\u308B\u7C21\u5358\u306A\u30DA\u30A4\u30F3\u30C8\u30FB\u30A2\u30D7\u30EA"
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $495cbf15f03c1379$export$fbe17ae5b75efa7), {
            showFileButtons: true
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)("p", {
            children: "\u30DA\u30A4\u30F3\u30C8\u30C1\u30E3\u30C3\u30C8"
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
            className: "cols-wrap two-cols"
        })
    ]
}));


//# sourceMappingURL=week12.1abad632.js.map
