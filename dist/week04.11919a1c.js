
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
 * 第４週ミニ課題用のJSXファイル
 */ // React DOMの関数をimportする．

var $9OqPn = parcelRequire("9OqPn");

var $4HjJB = parcelRequire("4HjJB");

var $bANqH = parcelRequire("bANqH");
/**
 * Reactコンポーネントの例
 */ 
var $9OqPn = parcelRequire("9OqPn");
const $60192053fe076ae5$export$f7bfe31b45496d55 = ()=>{
    return /*#__PURE__*/ (0, $9OqPn.jsx)("div", {
        children: /*#__PURE__*/ (0, $9OqPn.jsx)("p", {
            children: "Hello!"
        })
    });
};


/**
 * Reactコンポーネントの例
 */ // nameのデフォルト値を設定するようにしても構わない．

var $9OqPn = parcelRequire("9OqPn");
const $7328f71789eb0001$export$8a81f19eda16ba8d = ({ name: name })=>{
    /* ここから */ return /*#__PURE__*/ (0, $9OqPn.jsxs)("p", {
        children: [
            " \u3053\u3093\u306B\u3061\u306F ",
            name,
            " \u3055\u3093 "
        ]
    });
/* ここまで */ };


/**
 * カウンターの例
 */ 
var $9OqPn = parcelRequire("9OqPn");

var $6knnl = parcelRequire("6knnl");
const $7d18ef7a5e621560$export$1b74141c5fe63a28 = ({ initial: initial = 0, min: min = Number.MIN_SAFE_INTEGER, max: max = Number.MAX_SAFE_INTEGER })=>{
    // 初始count设为initial
    const [count, setCount] = (0, $6knnl.useState)(initial);
    // propsチェック（描画時に一度だけ実行される）
    if (min > max) throw new Error(`min (${min}) is greater than max (${max}).`);
    if (initial < min || initial > max) throw new Error(`initial (${initial}) is out of [${min}, ${max}] range.`);
    // ハンドラ関数
    const increment = ()=>{
        setCount((prev)=>Math.min(prev + 1, max));
    };
    const decrement = ()=>{
        setCount((prev)=>Math.max(prev - 1, min));
    };
    const reset = ()=>{
        setCount(initial);
    };
    // ボタンの無効化条件
    const isIncrementDisabled = count >= max;
    const isDecrementDisabled = count <= min;
    const isResetDisabled = count === initial;
    return /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
        style: {
            margin: "10px"
        },
        children: [
            /*#__PURE__*/ (0, $9OqPn.jsxs)("p", {
                children: [
                    "\u30AB\u30A6\u30F3\u30C8: ",
                    count
                ]
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                onClick: decrement,
                disabled: isDecrementDisabled,
                children: "Down"
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                onClick: increment,
                disabled: isIncrementDisabled,
                children: "Up"
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                onClick: reset,
                disabled: isResetDisabled,
                children: "Reset"
            })
        ]
    });
}; /* ここまで */ 


/* ここまで */ // ReactコンポーネントをidがrootのDOM要素に配置する．
const $fc871d5761276770$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$fc871d5761276770$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsxs)((0, $bANqH.ErrorBoundary), {
    children: [
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $60192053fe076ae5$export$f7bfe31b45496d55), {}),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7328f71789eb0001$export$8a81f19eda16ba8d), {
            name: "Yan Jianrui"
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7d18ef7a5e621560$export$1b74141c5fe63a28), {
            initial: 0,
            max: 10,
            min: 0
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7d18ef7a5e621560$export$1b74141c5fe63a28), {})
    ]
}));


//# sourceMappingURL=week04.11919a1c.js.map
