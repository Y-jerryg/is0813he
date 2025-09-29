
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

/**
 * 第１回レポート課題用のJSXファイル
 */ // React DOMの関数をimportする．

var $9OqPn = parcelRequire("9OqPn");

var $4HjJB = parcelRequire("4HjJB");

var $bANqH = parcelRequire("bANqH");
/**
 * ToDoリストのユーザインタフェース
 */ // CSS定義を使用する場合
/* ここから */ 
var $9OqPn = parcelRequire("9OqPn");


var $6knnl = parcelRequire("6knnl");

var $ebMw1 = parcelRequire("ebMw1");
const $7cead703e7efa443$export$d3eab3925e9ddc7d = (props)=>{
    /* ここから */ const [taskList, setTaskList] = (0, $6knnl.useState)([]);
    const [taskInput, setTaskInput] = (0, $6knnl.useState)("");
    const [errorMessage, setErrorMessage] = (0, $6knnl.useState)("");
    const deadlineInputRef = (0, $6knnl.useRef)(null);
    const priorityInputRef = (0, $6knnl.useRef)(null);
    const user = (0, $6knnl.useContext)((0, $ebMw1.LoginContext));
    const authHeader = user ? {
        "Authorization": "Bearer " + user.token
    } : {};
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const todayStr = `${year.toString()}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
    const handleTaskInput = (event)=>{
        setTaskInput(event.target.value);
    };
    const getTaskList = async ()=>{
        try {
            setErrorMessage("");
            const response = await fetch(props.url, {
                method: "GET",
                headers: authHeader
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            const data = await response.json();
            setTaskList(data);
        } catch (error) {
            setErrorMessage(error.message);
            throw error;
        }
    };
    const addTask = async ()=>{
        const task = {
            description: taskInput,
            completed: false
        };
        const deadline = deadlineInputRef.current.value;
        const priority = priorityInputRef.current.value;
        try {
            setErrorMessage("");
            const response = await fetch(props.url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...authHeader
                },
                body: JSON.stringify({
                    description: taskInput,
                    completed: false,
                    ...user ? {
                        username: user.username
                    } : {},
                    ...deadline ? {
                        deadline: deadline
                    } : {},
                    priority: priority
                })
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            setTaskInput("");
            deadlineInputRef.current.value = "";
            priorityInputRef.current.value = "0";
            getTaskList();
        } catch (error) {
            setErrorMessage(error.message);
            throw error;
        }
    };
    const updateTask = async (task, delta)=>{
        const updatedTask = {
            ...task,
            ...delta
        };
        try {
            setErrorMessage("");
            const response = await fetch(props.url + "/" + task._id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    ...authHeader
                },
                body: JSON.stringify(updatedTask)
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            getTaskList();
        } catch (error) {
            setErrorMessage(error.message);
            throw error;
        }
    };
    const deleteTask = async (task)=>{
        try {
            setErrorMessage("");
            const response = await fetch(props.url + "/" + task._id, {
                method: "DELETE",
                headers: authHeader
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            getTaskList();
        } catch (error) {
            setErrorMessage(error.message);
            throw error;
        }
    };
    const isTaskOverdue = (task)=>!task.completed && task.deadline && task.deadline < todayStr;
    (0, $6knnl.useEffect)(()=>{
        getTaskList();
    }, []);
    /* ここまで */ return(// 必要に応じてCSSクラスは変更する．
    /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
        className: "todo-list",
        children: [
            /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                className: "todo-list-head",
                children: [
                    "ToDo\u30EA\u30B9\u30C8 [",
                    props.url,
                    "]",
                    /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                        onClick: getTaskList,
                        children: "\u30EA\u30B9\u30C8\u66F4\u65B0"
                    })
                ]
            }),
            taskList.length === 0 ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                className: "todo-list-task-list",
                children: taskList.map((task)=>/*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                        className: "todo-list-task" + (task.completed ? " todo-list-completed" : "") + (isTaskOverdue(task) ? " todo-list-overdue" : ""),
                        children: [
                            /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                type: "checkbox",
                                checked: task.completed,
                                onChange: (e)=>updateTask(task, {
                                        completed: e.target.checked
                                    })
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("span", {
                                className: "todo-list-description",
                                children: task.description
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsxs)("select", {
                                value: task.priority || "0",
                                disabled: true,
                                children: [
                                    /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                        value: "3",
                                        children: "\u2605\u2605\u2605"
                                    }),
                                    /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                        value: "2",
                                        children: "\u2605\u2605\u2606"
                                    }),
                                    /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                        value: "1",
                                        children: "\u2605\u2606\u2606"
                                    }),
                                    /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                        value: "0",
                                        children: "\u2606\u2606\u2606"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                                className: "todo-list-deadline",
                                type: "date",
                                value: task.deadline,
                                onChange: (e)=>updateTask(task, {
                                        deadline: e.target.value
                                    })
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsxs)("span", {
                                className: "todo-list-username",
                                children: [
                                    "\u3010",
                                    task.username,
                                    "\u3011"
                                ]
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                                type: "button",
                                onClick: ()=>deleteTask(task),
                                children: "\u524A\u9664"
                            })
                        ]
                    }, task._id))
            }),
            /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                className: "todo-list-task-input",
                children: [
                    /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                        type: "text",
                        onChange: handleTaskInput,
                        placeholder: "\u30BF\u30B9\u30AF",
                        value: taskInput
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsxs)("select", {
                        defaultValue: "0",
                        ref: priorityInputRef,
                        children: [
                            /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                value: "3",
                                children: "\u2605\u2605\u2605"
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                value: "2",
                                children: "\u2605\u2605\u2606"
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                value: "1",
                                children: "\u2605\u2606\u2606"
                            }),
                            /*#__PURE__*/ (0, $9OqPn.jsx)("option", {
                                value: "0",
                                children: "\u2606\u2606\u2606"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsx)("input", {
                        type: "date",
                        ref: deadlineInputRef,
                        defaultValue: ""
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                        type: "button",
                        onClick: addTask,
                        children: "\u8FFD\u52A0"
                    })
                ]
            }),
            errorMessage === "" ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                className: "error-message",
                onClick: ()=>setErrorMessage(""),
                children: errorMessage
            })
        ]
    }));
};



var $ebMw1 = parcelRequire("ebMw1");
// ReactコンポーネントをidがrootであるDOM要素に配置する．
const $de3a52ab7819d18a$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$de3a52ab7819d18a$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsxs)((0, $bANqH.ErrorBoundary), {
    children: [
        /*#__PURE__*/ (0, $9OqPn.jsx)("p", {
            children: "\u30ED\u30B0\u30A4\u30F3\u6A5F\u80FD\u3042\u308A"
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $ebMw1.Authenticate), {
            children: /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7cead703e7efa443$export$d3eab3925e9ddc7d), {
                url: "/todo-secure"
            })
        })
    ]
}));


//# sourceMappingURL=report01.0f5713e5.js.map
