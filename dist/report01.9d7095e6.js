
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
// ToDoListのコンポーネントの定義をimportする．
/* ここから */ /* ここまで */ // ReactコンポーネントをidがrootであるDOM要素に配置する．
const $de3a52ab7819d18a$var$root = (0, $4HjJB.createRoot)(document.getElementById("root"));
$de3a52ab7819d18a$var$root.render(/*#__PURE__*/ (0, $9OqPn.jsx)((0, $bANqH.ErrorBoundary), {}));


//# sourceMappingURL=report01.9d7095e6.js.map
