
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
const $7cead703e7efa443$export$d3eab3925e9ddc7d = (props)=>{
    /* ここから */ const [taskList, setTaskList] = (0, $6knnl.useState)([]);
    const [taskInput, setTaskInput] = (0, $6knnl.useState)("");
    const [errorMessage, setErrorMessage] = (0, $6knnl.useState)("");
    const handleTaskInput = (event)=>{
        setTaskInput(event.target.value);
    };
    const getTaskList = async ()=>{
        try {
            setErrorMessage("");
            const response = await fetch(props.url);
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
        try {
            setErrorMessage("");
            const response = await fetch(props.url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(task)
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            setTaskInput("");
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
                    "Content-Type": "application/json"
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
                method: "DELETE"
            });
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            getTaskList();
        } catch (error) {
            setErrorMessage(error.message);
            throw error;
        }
    };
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
                    /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                        children: [
                            "ToDo\u30EA\u30B9\u30C8 [",
                            props.url,
                            "]"
                        ]
                    }),
                    /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                        onClick: getTaskList,
                        children: "\u30EA\u30B9\u30C8\u66F4\u65B0"
                    })
                ]
            }),
            taskList.length === 0 ? null : /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
                className: "todo-list-task-list",
                children: taskList.map((task)=>/*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                        className: "todo-list-task" + (task.completed ? " todo-list-completed" : ""),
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


/* ここまで */ // ReactコンポーネントをidがrootであるDOM要素に配置する．
const $de3a52ab7819d18a$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$de3a52ab7819d18a$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsx)((0, $bANqH.ErrorBoundary), {
    children: /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7cead703e7efa443$export$d3eab3925e9ddc7d), {
        url: "/mock-todo"
    })
}));


//# sourceMappingURL=report01.323af25a.js.map
