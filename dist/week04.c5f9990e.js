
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
            " \u3055\u3093! "
        ]
    });
/* ここまで */ };


/**
 * カウンターの例
 */ 
var $9OqPn = parcelRequire("9OqPn");

var $6knnl = parcelRequire("6knnl");
const $7d18ef7a5e621560$export$1b74141c5fe63a28 = ({ initial: initial = 0, min: min = Number.MIN_SAFE_INTEGER, max: max = Number.MAX_SAFE_INTEGER })=>{
    const [count, setCount] = (0, $6knnl.useState)(initial);
    // propsの値をチェックする
    if (min > max) throw new Error(`\u{6700}\u{5C0F}\u{5024}(min=${min})\u{304C}\u{6700}\u{5927}\u{5024}(max=${max})\u{3088}\u{308A}\u{5927}\u{304D}\u{3044}\u{3067}\u{3059}\u{3002}`);
    if (initial > max) throw new Error(`\u{6700}\u{521D}\u{5024}(${initial})\u{304C}\u{6700}\u{5927}\u{5024}(max=${max})\u{3088}\u{308A}\u{5927}\u{304D}\u{3044}\u{3067}\u{3059}\u{3002}`);
    if (initial < min) throw new Error(`\u{6700}\u{521D}\u{5024}(${initial})\u{304C}\u{6700}\u{5C0F}\u{5024}(min=${min})\u{3088}\u{308A}\u{5C0F}\u{3055}\u{3044}\u{3067}\u{3059}\u{3002}`);
    const countUp = ()=>{
        setCount(Math.min(count + 1, max));
    };
    const decrement = ()=>{
        setCount(Math.max(count - 1, min));
    };
    const countReset = ()=>{
        setCount(initial);
    };
    // ボタンの無効化条件
    const isIncrementDisabled = count >= max;
    const isDecrementDisabled = count <= min;
    const isResetDisabled = count === initial;
    return /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0, $9OqPn.jsxs)("div", {
                children: [
                    "\u30AB\u30A6\u30F3\u30C8\uFF1A ",
                    count
                ]
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                type: "button",
                onClick: countUp,
                disabled: count >= max,
                children: "\u30A2\u30C3\u30D7"
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                type: "button",
                onClick: decrement,
                disabled: count <= min,
                children: "\u30C0\u30A6\u30F3"
            }),
            /*#__PURE__*/ (0, $9OqPn.jsx)("button", {
                type: "button",
                onClick: countReset,
                disabled: count === initial,
                children: "\u30EA\u30BB\u30C3\u30C8"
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
            name: "YAN Jianrui"
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7d18ef7a5e621560$export$1b74141c5fe63a28), {
            initial: 0,
            max: 10,
            min: 0
        }),
        /*#__PURE__*/ (0, $9OqPn.jsx)((0, $7d18ef7a5e621560$export$1b74141c5fe63a28), {})
    ]
}));


//# sourceMappingURL=week04.c5f9990e.js.map
