// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"5OpCB":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "fe601b1f3dd9bb17";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "04ca59ddb087cb2a";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
}
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && ![
        "localhost",
        "127.0.0.1",
        "0.0.0.0"
    ].includes(hostname) ? "wss" : "ws";
    var ws;
    if (HMR_USE_SSE) ws = new EventSource("/__parcel_hmr");
    else try {
        ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/");
    } catch (err) {
        if (err.message) console.error(err.message);
        ws = {};
    }
    // Web extension context
    var extCtx = typeof browser === "undefined" ? typeof chrome === "undefined" ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    }
    // $FlowFixMe
    ws.onmessage = async function(event /*: {data: string, ...} */ ) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        assetsToDispose = [];
        var data /*: HMRMessage */  = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH);
            // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear();
                // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                // Dispose all old assets.
                let processedAssets = {} /*: {|[string]: boolean|} */ ;
                for(let i = 0; i < assetsToDispose.length; i++){
                    let id = assetsToDispose[i][1];
                    if (!processedAssets[id]) {
                        hmrDispose(assetsToDispose[i][0], id);
                        processedAssets[id] = true;
                    }
                }
                // Run accept callbacks. This will also re-execute other disposed assets in topological order.
                processedAssets = {};
                for(let i = 0; i < assetsToAccept.length; i++){
                    let id = assetsToAccept[i][1];
                    if (!processedAssets[id]) {
                        hmrAccept(assetsToAccept[i][0], id);
                        processedAssets[id] = true;
                    }
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html);
                // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    if (ws instanceof WebSocket) {
        ws.onerror = function(e) {
            if (e.message) console.error(e.message);
        };
        ws.onclose = function() {
            console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
        };
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", // $FlowFixMe
    href.split("?")[0] + "?" + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) {
            assetsToAlsoAccept.forEach(function(a) {
                hmrDispose(a[0], a[1]);
            });
            // $FlowFixMe[method-unbinding]
            assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
        }
    });
}

},{}],"ldnCI":[function(require,module,exports) {
var $parcel$ReactRefreshHelpers$e223 = require("@parcel/transformer-react-refresh-wrap/lib/helpers/helpers.js");
var prevRefreshReg = window.$RefreshReg$;
var prevRefreshSig = window.$RefreshSig$;
$parcel$ReactRefreshHelpers$e223.prelude(module);

try {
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
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "LoginContext", ()=>LoginContext);
parcelHelpers.export(exports, "Authenticate", ()=>Authenticate);
var _jsxDevRuntime = require("react/jsx-dev-runtime");
var _authenticateCss = require("../css/Authenticate.css");
var _react = require("react");
var _s = $RefreshSig$();
const LoginContext = /*#__PURE__*/ (0, _react.createContext)();
const Authenticate = ({ children, username, password, usernameSaveKey })=>{
    _s();
    // localStorageに保存するユーザ名のキー
    const usernameKey = usernameSaveKey ? `${document.location.pathname}#Authenticate${usernameSaveKey}` : undefined;
    // localStorageからユーザ名を取得する．無ければ値をnullにする．
    const savedUsername = usernameKey ? localStorage.getItem(usernameKey) : null;
    // ユーザ名の入力
    const [usernameInput, setUsernameInput] = (0, _react.useState)(username !== undefined ? username : savedUsername);
    // passwordの入力 useRefを使って，値を取得する．
    const passwordInputRef = (0, _react.useRef)("");
    // /loginにPOSTリクエストを送った際のエラーメッセージを表示する．
    const [errorMessage, setErrorMessage] = (0, _react.useState)("");
    // ユーザ情報（usernameとtoken）を保持する．
    const [user, setUser] = (0, _react.useState)(null);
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
    // ログアウト：ユーザ情報を削除する．
    const logout = ()=>{
        setUser(null);
        if (usernameKey !== undefined) localStorage.removeItem(usernameKey);
    };
    // 実験的な自動ログイン機能
    (0, _react.useEffect)(()=>{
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
    return /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
        className: "authenticate",
        children: user ? /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)((0, _jsxDevRuntime.Fragment), {
            children: [
                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                    className: "authenticate-logout",
                    children: [
                        username !== undefined && password !== undefined ? null : /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("button", {
                            type: "button",
                            onClick: logout,
                            children: "\u30ED\u30B0\u30A2\u30A6\u30C8"
                        }, void 0, false, {
                            fileName: "src/js/Authenticate.jsx",
                            lineNumber: 127,
                            columnNumber: 15
                        }, undefined),
                        /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                            children: [
                                "\u30E6\u30FC\u30B6: ",
                                user ? user.username : ""
                            ]
                        }, void 0, true, {
                            fileName: "src/js/Authenticate.jsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, undefined)
                    ]
                }, void 0, true, {
                    fileName: "src/js/Authenticate.jsx",
                    lineNumber: 124,
                    columnNumber: 11
                }, undefined),
                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)(LoginContext.Provider, {
                    value: user,
                    children: children
                }, void 0, false, {
                    fileName: "src/js/Authenticate.jsx",
                    lineNumber: 130,
                    columnNumber: 11
                }, undefined)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)((0, _jsxDevRuntime.Fragment), {
            children: [
                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                    className: "authenticate-login",
                    children: [
                        /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("label", {
                            children: [
                                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                                    children: "\u30E6\u30FC\u30B6\u540D:"
                                }, void 0, false, {
                                    fileName: "src/js/Authenticate.jsx",
                                    lineNumber: 140,
                                    columnNumber: 15
                                }, undefined),
                                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                                    children: /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("input", {
                                        type: "text",
                                        placeholder: "\u30E6\u30FC\u30B6\u540D",
                                        onChange: (event)=>setUsernameInput(event.target.value),
                                        value: usernameInput
                                    }, void 0, false, {
                                        fileName: "src/js/Authenticate.jsx",
                                        lineNumber: 141,
                                        columnNumber: 21
                                    }, undefined)
                                }, void 0, false, {
                                    fileName: "src/js/Authenticate.jsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, undefined)
                            ]
                        }, void 0, true, {
                            fileName: "src/js/Authenticate.jsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, undefined),
                        /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("label", {
                            children: [
                                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                                    children: "\u30D1\u30B9\u30EF\u30FC\u30C9:"
                                }, void 0, false, {
                                    fileName: "src/js/Authenticate.jsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, undefined),
                                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                                    children: /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("input", {
                                        type: "password",
                                        ref: passwordInputRef,
                                        placeholder: "\u30D1\u30B9\u30EF\u30FC\u30C9",
                                        defaultValue: ""
                                    }, void 0, false, {
                                        fileName: "src/js/Authenticate.jsx",
                                        lineNumber: 147,
                                        columnNumber: 21
                                    }, undefined)
                                }, void 0, false, {
                                    fileName: "src/js/Authenticate.jsx",
                                    lineNumber: 147,
                                    columnNumber: 15
                                }, undefined)
                            ]
                        }, void 0, true, {
                            fileName: "src/js/Authenticate.jsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, undefined),
                        /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("button", {
                            type: "button",
                            onClick: login,
                            children: "\u30ED\u30B0\u30A4\u30F3"
                        }, void 0, false, {
                            fileName: "src/js/Authenticate.jsx",
                            lineNumber: 151,
                            columnNumber: 13
                        }, undefined)
                    ]
                }, void 0, true, {
                    fileName: "src/js/Authenticate.jsx",
                    lineNumber: 138,
                    columnNumber: 11
                }, undefined),
                /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                    children: errorMessage === "" ? null : /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                        className: "error-message",
                        onClick: ()=>setErrorMessage(""),
                        children: errorMessage
                    }, void 0, false, {
                        fileName: "src/js/Authenticate.jsx",
                        lineNumber: 155,
                        columnNumber: 15
                    }, undefined)
                }, void 0, false, {
                    fileName: "src/js/Authenticate.jsx",
                    lineNumber: 153,
                    columnNumber: 11
                }, undefined)
            ]
        }, void 0, true)
    }, void 0, false, {
        fileName: "src/js/Authenticate.jsx",
        lineNumber: 120,
        columnNumber: 5
    }, undefined);
};
_s(Authenticate, "XcqYOzreptQld5c0Ax/iGEEZQSM=");
_c = Authenticate;
var _c;
$RefreshReg$(_c, "Authenticate");

  $parcel$ReactRefreshHelpers$e223.postlude(module);
} finally {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
},{"react/jsx-dev-runtime":"hzVbw","../css/Authenticate.css":"dFNOe","react":"4NI1q","@parcel/transformer-js/src/esmodule-helpers.js":"3T1E9","@parcel/transformer-react-refresh-wrap/lib/helpers/helpers.js":"5e96H"}],"dFNOe":[function() {},{}],"kpfLW":[function(require,module,exports) {
var $parcel$ReactRefreshHelpers$1a0d = require("@parcel/transformer-react-refresh-wrap/lib/helpers/helpers.js");
var prevRefreshReg = window.$RefreshReg$;
var prevRefreshSig = window.$RefreshSig$;
$parcel$ReactRefreshHelpers$1a0d.prelude(module);

try {
/**
 * WebSocketのsocketを子要素に提供する．
 *
 * <WithWebSocket> ... </WithWebSocket>
 */ // CSSの読み込み
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "WebSocketContext", ()=>WebSocketContext);
parcelHelpers.export(exports, "WithWebSocket", ()=>WithWebSocket);
var _jsxDevRuntime = require("react/jsx-dev-runtime");
var _withWebSocketCss = require("../css/WithWebSocket.css");
var _react = require("react");
// useEffectの代わりに useLayoutEffectを使う．
//import { useLayoutEffect } from 'react';
// 簡易ログイン機能を使用することにする．
var _authenticate = require("./Authenticate");
var _s = $RefreshSig$();
const WebSocketContext = /*#__PURE__*/ (0, _react.createContext)();
const WithWebSocket = ({ children })=>{
    _s();
    const socketRef = (0, _react.useRef)(null);
    const [connected, setConnected] = (0, _react.useState)(false);
    const [errorMessage, setErrorMessage] = (0, _react.useState)("");
    // LoginContextからユーザ情報を取得する．
    const user = (0, _react.useContext)((0, _authenticate.LoginContext));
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
    (0, _react.useEffect)(()=>{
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
    return /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
        className: "with-websocket",
        children: [
            /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                className: "with-websocket-control",
                children: [
                    connected ? /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                        className: "with-websocket-connected",
                        children: "\u63A5\u7D9A\u4E2D"
                    }, void 0, false, {
                        fileName: "src/js/WithWebSocket.jsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, undefined) : // 切断されている時
                    /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("span", {
                        className: "with-websocket-disconnected",
                        children: "\u672A\u63A5\u7D9A"
                    }, void 0, false, {
                        fileName: "src/js/WithWebSocket.jsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, undefined),
                    /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("button", {
                        type: "button",
                        onClick: connectOrDisconnect,
                        children: connected ? "\u5207\u65AD" : "\u63A5\u7D9A"
                    }, void 0, false, {
                        fileName: "src/js/WithWebSocket.jsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, undefined)
                ]
            }, void 0, true, {
                fileName: "src/js/WithWebSocket.jsx",
                lineNumber: 90,
                columnNumber: 7
            }, undefined),
            errorMessage === "" ? null : /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)("div", {
                className: "error-message",
                onClick: ()=>setErrorMessage(""),
                children: errorMessage
            }, void 0, false, {
                fileName: "src/js/WithWebSocket.jsx",
                lineNumber: 102,
                columnNumber: 9
            }, undefined),
            connected ? // 接続している時は，子要素を表示する．
            /*#__PURE__*/ (0, _jsxDevRuntime.jsxDEV)(WebSocketContext.Provider, {
                value: socketRef,
                children: children
            }, void 0, false, {
                fileName: "src/js/WithWebSocket.jsx",
                lineNumber: 108,
                columnNumber: 9
            }, undefined) : null
        ]
    }, void 0, true, {
        fileName: "src/js/WithWebSocket.jsx",
        lineNumber: 89,
        columnNumber: 5
    }, undefined);
};
_s(WithWebSocket, "PU4XYQWyHNiEmQra867h/exwNZw=");
_c = WithWebSocket;
var _c;
$RefreshReg$(_c, "WithWebSocket");

  $parcel$ReactRefreshHelpers$1a0d.postlude(module);
} finally {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
},{"react/jsx-dev-runtime":"hzVbw","../css/WithWebSocket.css":"liKUs","react":"4NI1q","./Authenticate":"ldnCI","@parcel/transformer-js/src/esmodule-helpers.js":"3T1E9","@parcel/transformer-react-refresh-wrap/lib/helpers/helpers.js":"5e96H"}],"liKUs":[function() {},{}]},["5OpCB"], null, "parcelRequire49ed")

//# sourceMappingURL=week10-11.b087cb2a.js.map
