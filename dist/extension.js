var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// http-url:https://esm.sh/react@18.3.1/es2022/react.bundle.mjs
var U = Object.create;
var k = Object.defineProperty;
var q = Object.getOwnPropertyDescriptor;
var A = Object.getOwnPropertyNames;
var M = Object.getPrototypeOf;
var z = Object.prototype.hasOwnProperty;
var w = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports);
var B = (e, t, n, u) => {
  if (t && typeof t == "object" || typeof t == "function") for (let o of A(t)) !z.call(e, o) && o !== n && k(e, o, { get: () => t[o], enumerable: !(u = q(t, o)) || u.enumerable });
  return e;
};
var H = (e, t, n) => (n = e != null ? U(M(e)) : {}, B(t || !e || !e.__esModule ? k(n, "default", { value: e, enumerable: true }) : n, e));
var L = w((r) => {
  "use strict";
  var y = /* @__PURE__ */ Symbol.for("react.element"), W = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.fragment"), G = /* @__PURE__ */ Symbol.for("react.strict_mode"), J = /* @__PURE__ */ Symbol.for("react.profiler"), K = /* @__PURE__ */ Symbol.for("react.provider"), Q = /* @__PURE__ */ Symbol.for("react.context"), X = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), ee = /* @__PURE__ */ Symbol.for("react.memo"), te = /* @__PURE__ */ Symbol.for("react.lazy"), b = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = b && e[b] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var x = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, O = Object.assign, I = {};
  function p(e, t, n) {
    this.props = e, this.context = t, this.refs = I, this.updater = n || x;
  }
  p.prototype.isReactComponent = {};
  p.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState");
  };
  p.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function g() {
  }
  g.prototype = p.prototype;
  function S(e, t, n) {
    this.props = e, this.context = t, this.refs = I, this.updater = n || x;
  }
  var E = S.prototype = new g();
  E.constructor = S;
  O(E, p.prototype);
  E.isPureReactComponent = true;
  var $ = Array.isArray, P = Object.prototype.hasOwnProperty, R = { current: null }, T = { key: true, ref: true, __self: true, __source: true };
  function D(e, t, n) {
    var u, o = {}, s = null, f = null;
    if (t != null) for (u in t.ref !== void 0 && (f = t.ref), t.key !== void 0 && (s = "" + t.key), t) P.call(t, u) && !T.hasOwnProperty(u) && (o[u] = t[u]);
    var i = arguments.length - 2;
    if (i === 1) o.children = n;
    else if (1 < i) {
      for (var c = Array(i), a = 0; a < i; a++) c[a] = arguments[a + 2];
      o.children = c;
    }
    if (e && e.defaultProps) for (u in i = e.defaultProps, i) o[u] === void 0 && (o[u] = i[u]);
    return { $$typeof: y, type: e, key: s, ref: f, props: o, _owner: R.current };
  }
  function ne(e, t) {
    return { $$typeof: y, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
  }
  function C(e) {
    return typeof e == "object" && e !== null && e.$$typeof === y;
  }
  function oe(e) {
    var t = { "=": "=0", ":": "=2" };
    return "$" + e.replace(/[=:]/g, function(n) {
      return t[n];
    });
  }
  var j = /\/+/g;
  function v(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? oe("" + e.key) : t.toString(36);
  }
  function _(e, t, n, u, o) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var f = false;
    if (e === null) f = true;
    else switch (s) {
      case "string":
      case "number":
        f = true;
        break;
      case "object":
        switch (e.$$typeof) {
          case y:
          case W:
            f = true;
        }
    }
    if (f) return f = e, o = o(f), e = u === "" ? "." + v(f, 0) : u, $(o) ? (n = "", e != null && (n = e.replace(j, "$&/") + "/"), _(o, t, n, "", function(a) {
      return a;
    })) : o != null && (C(o) && (o = ne(o, n + (!o.key || f && f.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + e)), t.push(o)), 1;
    if (f = 0, u = u === "" ? "." : u + ":", $(e)) for (var i = 0; i < e.length; i++) {
      s = e[i];
      var c = u + v(s, i);
      f += _(s, t, n, c, o);
    }
    else if (c = re(e), typeof c == "function") for (e = c.call(e), i = 0; !(s = e.next()).done; ) s = s.value, c = u + v(s, i++), f += _(s, t, n, c, o);
    else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return f;
  }
  function d(e, t, n) {
    if (e == null) return e;
    var u = [], o = 0;
    return _(e, u, "", "", function(s) {
      return t.call(n, s, o++);
    }), u;
  }
  function ue(e) {
    if (e._status === -1) {
      var t = e._result;
      t = t(), t.then(function(n) {
        (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
      }, function(n) {
        (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
      }), e._status === -1 && (e._status = 0, e._result = t);
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var l = { current: null }, m = { transition: null }, ce = { ReactCurrentDispatcher: l, ReactCurrentBatchConfig: m, ReactCurrentOwner: R };
  function V() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  r.Children = { map: d, forEach: function(e, t, n) {
    d(e, function() {
      t.apply(this, arguments);
    }, n);
  }, count: function(e) {
    var t = 0;
    return d(e, function() {
      t++;
    }), t;
  }, toArray: function(e) {
    return d(e, function(t) {
      return t;
    }) || [];
  }, only: function(e) {
    if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
    return e;
  } };
  r.Component = p;
  r.Fragment = Y;
  r.Profiler = J;
  r.PureComponent = S;
  r.StrictMode = G;
  r.Suspense = Z;
  r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ce;
  r.act = V;
  r.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var u = O({}, e.props), o = e.key, s = e.ref, f = e._owner;
    if (t != null) {
      if (t.ref !== void 0 && (s = t.ref, f = R.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
      for (c in t) P.call(t, c) && !T.hasOwnProperty(c) && (u[c] = t[c] === void 0 && i !== void 0 ? i[c] : t[c]);
    }
    var c = arguments.length - 2;
    if (c === 1) u.children = n;
    else if (1 < c) {
      i = Array(c);
      for (var a = 0; a < c; a++) i[a] = arguments[a + 2];
      u.children = i;
    }
    return { $$typeof: y, type: e.type, key: o, ref: s, props: u, _owner: f };
  };
  r.createContext = function(e) {
    return e = { $$typeof: Q, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: K, _context: e }, e.Consumer = e;
  };
  r.createElement = D;
  r.createFactory = function(e) {
    var t = D.bind(null, e);
    return t.type = e, t;
  };
  r.createRef = function() {
    return { current: null };
  };
  r.forwardRef = function(e) {
    return { $$typeof: X, render: e };
  };
  r.isValidElement = C;
  r.lazy = function(e) {
    return { $$typeof: te, _payload: { _status: -1, _result: e }, _init: ue };
  };
  r.memo = function(e, t) {
    return { $$typeof: ee, type: e, compare: t === void 0 ? null : t };
  };
  r.startTransition = function(e) {
    var t = m.transition;
    m.transition = {};
    try {
      e();
    } finally {
      m.transition = t;
    }
  };
  r.unstable_act = V;
  r.useCallback = function(e, t) {
    return l.current.useCallback(e, t);
  };
  r.useContext = function(e) {
    return l.current.useContext(e);
  };
  r.useDebugValue = function() {
  };
  r.useDeferredValue = function(e) {
    return l.current.useDeferredValue(e);
  };
  r.useEffect = function(e, t) {
    return l.current.useEffect(e, t);
  };
  r.useId = function() {
    return l.current.useId();
  };
  r.useImperativeHandle = function(e, t, n) {
    return l.current.useImperativeHandle(e, t, n);
  };
  r.useInsertionEffect = function(e, t) {
    return l.current.useInsertionEffect(e, t);
  };
  r.useLayoutEffect = function(e, t) {
    return l.current.useLayoutEffect(e, t);
  };
  r.useMemo = function(e, t) {
    return l.current.useMemo(e, t);
  };
  r.useReducer = function(e, t, n) {
    return l.current.useReducer(e, t, n);
  };
  r.useRef = function(e) {
    return l.current.useRef(e);
  };
  r.useState = function(e) {
    return l.current.useState(e);
  };
  r.useSyncExternalStore = function(e, t, n) {
    return l.current.useSyncExternalStore(e, t, n);
  };
  r.useTransition = function() {
    return l.current.useTransition();
  };
  r.version = "18.3.1";
});
var F = w((fe, N) => {
  "use strict";
  N.exports = L();
});
var h = H(F());
var { Children: le, Component: ae, Fragment: pe, Profiler: ye, PureComponent: de, StrictMode: _e, Suspense: me, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: he, act: ve, cloneElement: Se, createContext: Ee, createElement: Re, createFactory: Ce, createRef: ke, forwardRef: we, isValidElement: be, lazy: $e, memo: je, startTransition: xe, unstable_act: Oe, useCallback: Ie, useContext: ge, useDebugValue: Pe, useDeferredValue: Te, useEffect: De, useId: Ve, useImperativeHandle: Le, useInsertionEffect: Ne, useLayoutEffect: Fe, useMemo: Ue, useReducer: qe, useRef: Ae, useState: Me, useSyncExternalStore: ze, useTransition: Be, version: He } = h;
var We = h.default ?? h;

// http-url:https://esm.sh/react@18.3.1/es2022/react.mjs
var react_exports = {};
__export(react_exports, {
  Children: () => le2,
  Component: () => ae2,
  Fragment: () => pe2,
  Profiler: () => ye2,
  PureComponent: () => de2,
  StrictMode: () => _e2,
  Suspense: () => me2,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => he2,
  act: () => ve2,
  cloneElement: () => Se2,
  createContext: () => Ee2,
  createElement: () => Re2,
  createFactory: () => Ce2,
  createRef: () => ke2,
  default: () => We2,
  forwardRef: () => we2,
  isValidElement: () => be2,
  lazy: () => $e2,
  memo: () => je2,
  startTransition: () => xe2,
  unstable_act: () => Oe2,
  useCallback: () => Ie2,
  useContext: () => ge2,
  useDebugValue: () => Pe2,
  useDeferredValue: () => Te2,
  useEffect: () => De2,
  useId: () => Ve2,
  useImperativeHandle: () => Le2,
  useInsertionEffect: () => Ne2,
  useLayoutEffect: () => Fe2,
  useMemo: () => Ue2,
  useReducer: () => qe2,
  useRef: () => Ae2,
  useState: () => Me2,
  useSyncExternalStore: () => ze2,
  useTransition: () => Be2,
  version: () => He2
});
var U2 = Object.create;
var k2 = Object.defineProperty;
var q2 = Object.getOwnPropertyDescriptor;
var A2 = Object.getOwnPropertyNames;
var M2 = Object.getPrototypeOf;
var z2 = Object.prototype.hasOwnProperty;
var w2 = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports);
var B2 = (e, t, n, u) => {
  if (t && typeof t == "object" || typeof t == "function") for (let o of A2(t)) !z2.call(e, o) && o !== n && k2(e, o, { get: () => t[o], enumerable: !(u = q2(t, o)) || u.enumerable });
  return e;
};
var H2 = (e, t, n) => (n = e != null ? U2(M2(e)) : {}, B2(t || !e || !e.__esModule ? k2(n, "default", { value: e, enumerable: true }) : n, e));
var L2 = w2((r) => {
  "use strict";
  var y = /* @__PURE__ */ Symbol.for("react.element"), W = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.fragment"), G = /* @__PURE__ */ Symbol.for("react.strict_mode"), J = /* @__PURE__ */ Symbol.for("react.profiler"), K = /* @__PURE__ */ Symbol.for("react.provider"), Q = /* @__PURE__ */ Symbol.for("react.context"), X = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), ee = /* @__PURE__ */ Symbol.for("react.memo"), te = /* @__PURE__ */ Symbol.for("react.lazy"), b = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = b && e[b] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var x = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, O = Object.assign, I = {};
  function p(e, t, n) {
    this.props = e, this.context = t, this.refs = I, this.updater = n || x;
  }
  p.prototype.isReactComponent = {};
  p.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState");
  };
  p.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function g() {
  }
  g.prototype = p.prototype;
  function S(e, t, n) {
    this.props = e, this.context = t, this.refs = I, this.updater = n || x;
  }
  var E = S.prototype = new g();
  E.constructor = S;
  O(E, p.prototype);
  E.isPureReactComponent = true;
  var $ = Array.isArray, P = Object.prototype.hasOwnProperty, R = { current: null }, T = { key: true, ref: true, __self: true, __source: true };
  function D(e, t, n) {
    var u, o = {}, s = null, f = null;
    if (t != null) for (u in t.ref !== void 0 && (f = t.ref), t.key !== void 0 && (s = "" + t.key), t) P.call(t, u) && !T.hasOwnProperty(u) && (o[u] = t[u]);
    var i = arguments.length - 2;
    if (i === 1) o.children = n;
    else if (1 < i) {
      for (var c = Array(i), a = 0; a < i; a++) c[a] = arguments[a + 2];
      o.children = c;
    }
    if (e && e.defaultProps) for (u in i = e.defaultProps, i) o[u] === void 0 && (o[u] = i[u]);
    return { $$typeof: y, type: e, key: s, ref: f, props: o, _owner: R.current };
  }
  function ne(e, t) {
    return { $$typeof: y, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
  }
  function C(e) {
    return typeof e == "object" && e !== null && e.$$typeof === y;
  }
  function oe(e) {
    var t = { "=": "=0", ":": "=2" };
    return "$" + e.replace(/[=:]/g, function(n) {
      return t[n];
    });
  }
  var j = /\/+/g;
  function v(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? oe("" + e.key) : t.toString(36);
  }
  function _(e, t, n, u, o) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var f = false;
    if (e === null) f = true;
    else switch (s) {
      case "string":
      case "number":
        f = true;
        break;
      case "object":
        switch (e.$$typeof) {
          case y:
          case W:
            f = true;
        }
    }
    if (f) return f = e, o = o(f), e = u === "" ? "." + v(f, 0) : u, $(o) ? (n = "", e != null && (n = e.replace(j, "$&/") + "/"), _(o, t, n, "", function(a) {
      return a;
    })) : o != null && (C(o) && (o = ne(o, n + (!o.key || f && f.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + e)), t.push(o)), 1;
    if (f = 0, u = u === "" ? "." : u + ":", $(e)) for (var i = 0; i < e.length; i++) {
      s = e[i];
      var c = u + v(s, i);
      f += _(s, t, n, c, o);
    }
    else if (c = re(e), typeof c == "function") for (e = c.call(e), i = 0; !(s = e.next()).done; ) s = s.value, c = u + v(s, i++), f += _(s, t, n, c, o);
    else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return f;
  }
  function d(e, t, n) {
    if (e == null) return e;
    var u = [], o = 0;
    return _(e, u, "", "", function(s) {
      return t.call(n, s, o++);
    }), u;
  }
  function ue(e) {
    if (e._status === -1) {
      var t = e._result;
      t = t(), t.then(function(n) {
        (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
      }, function(n) {
        (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
      }), e._status === -1 && (e._status = 0, e._result = t);
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var l = { current: null }, m = { transition: null }, ce = { ReactCurrentDispatcher: l, ReactCurrentBatchConfig: m, ReactCurrentOwner: R };
  function V() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  r.Children = { map: d, forEach: function(e, t, n) {
    d(e, function() {
      t.apply(this, arguments);
    }, n);
  }, count: function(e) {
    var t = 0;
    return d(e, function() {
      t++;
    }), t;
  }, toArray: function(e) {
    return d(e, function(t) {
      return t;
    }) || [];
  }, only: function(e) {
    if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
    return e;
  } };
  r.Component = p;
  r.Fragment = Y;
  r.Profiler = J;
  r.PureComponent = S;
  r.StrictMode = G;
  r.Suspense = Z;
  r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ce;
  r.act = V;
  r.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var u = O({}, e.props), o = e.key, s = e.ref, f = e._owner;
    if (t != null) {
      if (t.ref !== void 0 && (s = t.ref, f = R.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
      for (c in t) P.call(t, c) && !T.hasOwnProperty(c) && (u[c] = t[c] === void 0 && i !== void 0 ? i[c] : t[c]);
    }
    var c = arguments.length - 2;
    if (c === 1) u.children = n;
    else if (1 < c) {
      i = Array(c);
      for (var a = 0; a < c; a++) i[a] = arguments[a + 2];
      u.children = i;
    }
    return { $$typeof: y, type: e.type, key: o, ref: s, props: u, _owner: f };
  };
  r.createContext = function(e) {
    return e = { $$typeof: Q, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: K, _context: e }, e.Consumer = e;
  };
  r.createElement = D;
  r.createFactory = function(e) {
    var t = D.bind(null, e);
    return t.type = e, t;
  };
  r.createRef = function() {
    return { current: null };
  };
  r.forwardRef = function(e) {
    return { $$typeof: X, render: e };
  };
  r.isValidElement = C;
  r.lazy = function(e) {
    return { $$typeof: te, _payload: { _status: -1, _result: e }, _init: ue };
  };
  r.memo = function(e, t) {
    return { $$typeof: ee, type: e, compare: t === void 0 ? null : t };
  };
  r.startTransition = function(e) {
    var t = m.transition;
    m.transition = {};
    try {
      e();
    } finally {
      m.transition = t;
    }
  };
  r.unstable_act = V;
  r.useCallback = function(e, t) {
    return l.current.useCallback(e, t);
  };
  r.useContext = function(e) {
    return l.current.useContext(e);
  };
  r.useDebugValue = function() {
  };
  r.useDeferredValue = function(e) {
    return l.current.useDeferredValue(e);
  };
  r.useEffect = function(e, t) {
    return l.current.useEffect(e, t);
  };
  r.useId = function() {
    return l.current.useId();
  };
  r.useImperativeHandle = function(e, t, n) {
    return l.current.useImperativeHandle(e, t, n);
  };
  r.useInsertionEffect = function(e, t) {
    return l.current.useInsertionEffect(e, t);
  };
  r.useLayoutEffect = function(e, t) {
    return l.current.useLayoutEffect(e, t);
  };
  r.useMemo = function(e, t) {
    return l.current.useMemo(e, t);
  };
  r.useReducer = function(e, t, n) {
    return l.current.useReducer(e, t, n);
  };
  r.useRef = function(e) {
    return l.current.useRef(e);
  };
  r.useState = function(e) {
    return l.current.useState(e);
  };
  r.useSyncExternalStore = function(e, t, n) {
    return l.current.useSyncExternalStore(e, t, n);
  };
  r.useTransition = function() {
    return l.current.useTransition();
  };
  r.version = "18.3.1";
});
var F2 = w2((fe, N) => {
  "use strict";
  N.exports = L2();
});
var h2 = H2(F2());
var { Children: le2, Component: ae2, Fragment: pe2, Profiler: ye2, PureComponent: de2, StrictMode: _e2, Suspense: me2, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: he2, act: ve2, cloneElement: Se2, createContext: Ee2, createElement: Re2, createFactory: Ce2, createRef: ke2, forwardRef: we2, isValidElement: be2, lazy: $e2, memo: je2, startTransition: xe2, unstable_act: Oe2, useCallback: Ie2, useContext: ge2, useDebugValue: Pe2, useDeferredValue: Te2, useEffect: De2, useId: Ve2, useImperativeHandle: Le2, useInsertionEffect: Ne2, useLayoutEffect: Fe2, useMemo: Ue2, useReducer: qe2, useRef: Ae2, useState: Me2, useSyncExternalStore: ze2, useTransition: Be2, version: He2 } = h2;
var We2 = h2.default ?? h2;

// http-url:https://esm.sh/react-dom@18.3.1/X-ZHJlYWN0QDE4LjMuMQ/es2022/client.bundle.mjs
var __setImmediate$ = (cb, ...args) => ({ $t: setTimeout(cb, 0, ...args), [Symbol.dispose]() {
  clearTimeout(this.t);
} });
var require2 = (n) => {
  const e = (m) => typeof m.default < "u" ? m.default : m, c = (m) => Object.assign({ __esModule: true }, m);
  switch (n) {
    case "react":
      return e(react_exports);
    default:
      console.error('module "' + n + '" not found');
      return null;
  }
};
var ec = Object.create;
var Tu = Object.defineProperty;
var nc = Object.getOwnPropertyDescriptor;
var tc = Object.getOwnPropertyNames;
var rc = Object.getPrototypeOf;
var lc = Object.prototype.hasOwnProperty;
var ic = ((e) => typeof require2 < "u" ? require2 : typeof Proxy < "u" ? new Proxy(e, { get: (n, t) => (typeof require2 < "u" ? require2 : n)[t] }) : e)(function(e) {
  if (typeof require2 < "u") return require2.apply(this, arguments);
  throw Error('Dynamic require of "' + e + '" is not supported');
});
var lt = (e, n) => () => (n || e((n = { exports: {} }).exports, n), n.exports);
var uc = (e, n, t, r) => {
  if (n && typeof n == "object" || typeof n == "function") for (let l of tc(n)) !lc.call(e, l) && l !== t && Tu(e, l, { get: () => n[l], enumerable: !(r = nc(n, l)) || r.enumerable });
  return e;
};
var oc = (e, n, t) => (t = e != null ? ec(rc(e)) : {}, uc(n || !e || !e.__esModule ? Tu(t, "default", { value: e, enumerable: true }) : t, e));
var Au = lt((L3) => {
  "use strict";
  function wl(e, n) {
    var t = e.length;
    e.push(n);
    e: for (; 0 < t; ) {
      var r = t - 1 >>> 1, l = e[r];
      if (0 < Zt(l, n)) e[r] = n, e[t] = l, t = r;
      else break e;
    }
  }
  function Se3(e) {
    return e.length === 0 ? null : e[0];
  }
  function qt(e) {
    if (e.length === 0) return null;
    var n = e[0], t = e.pop();
    if (t !== n) {
      e[0] = t;
      e: for (var r = 0, l = e.length, i = l >>> 1; r < i; ) {
        var u = 2 * (r + 1) - 1, o = e[u], s = u + 1, d = e[s];
        if (0 > Zt(o, t)) s < l && 0 > Zt(d, o) ? (e[r] = d, e[s] = t, r = s) : (e[r] = o, e[u] = t, r = u);
        else if (s < l && 0 > Zt(d, t)) e[r] = d, e[s] = t, r = s;
        else break e;
      }
    }
    return n;
  }
  function Zt(e, n) {
    var t = e.sortIndex - n.sortIndex;
    return t !== 0 ? t : e.id - n.id;
  }
  typeof performance == "object" && typeof performance.now == "function" ? (Ru = performance, L3.unstable_now = function() {
    return Ru.now();
  }) : (hl = Date, Mu = hl.now(), L3.unstable_now = function() {
    return hl.now() - Mu;
  });
  var Ru, hl, Mu, Le3 = [], Ke = [], sc = 1, me3 = null, G = 3, bt = false, mn = false, ut = false, Fu = typeof setTimeout == "function" ? setTimeout : null, Iu = typeof clearTimeout == "function" ? clearTimeout : null, Du = typeof __setImmediate$ < "u" ? __setImmediate$ : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function kl(e) {
    for (var n = Se3(Ke); n !== null; ) {
      if (n.callback === null) qt(Ke);
      else if (n.startTime <= e) qt(Ke), n.sortIndex = n.expirationTime, wl(Le3, n);
      else break;
      n = Se3(Ke);
    }
  }
  function Sl(e) {
    if (ut = false, kl(e), !mn) if (Se3(Le3) !== null) mn = true, Cl(El);
    else {
      var n = Se3(Ke);
      n !== null && xl(Sl, n.startTime - e);
    }
  }
  function El(e, n) {
    mn = false, ut && (ut = false, Iu(ot), ot = -1), bt = true;
    var t = G;
    try {
      for (kl(n), me3 = Se3(Le3); me3 !== null && (!(me3.expirationTime > n) || e && !Vu()); ) {
        var r = me3.callback;
        if (typeof r == "function") {
          me3.callback = null, G = me3.priorityLevel;
          var l = r(me3.expirationTime <= n);
          n = L3.unstable_now(), typeof l == "function" ? me3.callback = l : me3 === Se3(Le3) && qt(Le3), kl(n);
        } else qt(Le3);
        me3 = Se3(Le3);
      }
      if (me3 !== null) var i = true;
      else {
        var u = Se3(Ke);
        u !== null && xl(Sl, u.startTime - n), i = false;
      }
      return i;
    } finally {
      me3 = null, G = t, bt = false;
    }
  }
  var er = false, Jt = null, ot = -1, ju = 5, Uu = -1;
  function Vu() {
    return !(L3.unstable_now() - Uu < ju);
  }
  function yl() {
    if (Jt !== null) {
      var e = L3.unstable_now();
      Uu = e;
      var n = true;
      try {
        n = Jt(true, e);
      } finally {
        n ? it() : (er = false, Jt = null);
      }
    } else er = false;
  }
  var it;
  typeof Du == "function" ? it = function() {
    Du(yl);
  } : typeof MessageChannel < "u" ? (gl = new MessageChannel(), Ou = gl.port2, gl.port1.onmessage = yl, it = function() {
    Ou.postMessage(null);
  }) : it = function() {
    Fu(yl, 0);
  };
  var gl, Ou;
  function Cl(e) {
    Jt = e, er || (er = true, it());
  }
  function xl(e, n) {
    ot = Fu(function() {
      e(L3.unstable_now());
    }, n);
  }
  L3.unstable_IdlePriority = 5;
  L3.unstable_ImmediatePriority = 1;
  L3.unstable_LowPriority = 4;
  L3.unstable_NormalPriority = 3;
  L3.unstable_Profiling = null;
  L3.unstable_UserBlockingPriority = 2;
  L3.unstable_cancelCallback = function(e) {
    e.callback = null;
  };
  L3.unstable_continueExecution = function() {
    mn || bt || (mn = true, Cl(El));
  };
  L3.unstable_forceFrameRate = function(e) {
    0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ju = 0 < e ? Math.floor(1e3 / e) : 5;
  };
  L3.unstable_getCurrentPriorityLevel = function() {
    return G;
  };
  L3.unstable_getFirstCallbackNode = function() {
    return Se3(Le3);
  };
  L3.unstable_next = function(e) {
    switch (G) {
      case 1:
      case 2:
      case 3:
        var n = 3;
        break;
      default:
        n = G;
    }
    var t = G;
    G = n;
    try {
      return e();
    } finally {
      G = t;
    }
  };
  L3.unstable_pauseExecution = function() {
  };
  L3.unstable_requestPaint = function() {
  };
  L3.unstable_runWithPriority = function(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    var t = G;
    G = e;
    try {
      return n();
    } finally {
      G = t;
    }
  };
  L3.unstable_scheduleCallback = function(e, n, t) {
    var r = L3.unstable_now();
    switch (typeof t == "object" && t !== null ? (t = t.delay, t = typeof t == "number" && 0 < t ? r + t : r) : t = r, e) {
      case 1:
        var l = -1;
        break;
      case 2:
        l = 250;
        break;
      case 5:
        l = 1073741823;
        break;
      case 4:
        l = 1e4;
        break;
      default:
        l = 5e3;
    }
    return l = t + l, e = { id: sc++, callback: n, priorityLevel: e, startTime: t, expirationTime: l, sortIndex: -1 }, t > r ? (e.sortIndex = t, wl(Ke, e), Se3(Le3) === null && e === Se3(Ke) && (ut ? (Iu(ot), ot = -1) : ut = true, xl(Sl, t - r))) : (e.sortIndex = l, wl(Le3, e), mn || bt || (mn = true, Cl(El))), e;
  };
  L3.unstable_shouldYield = Vu;
  L3.unstable_wrapCallback = function(e) {
    var n = G;
    return function() {
      var t = G;
      G = n;
      try {
        return e.apply(this, arguments);
      } finally {
        G = t;
      }
    };
  };
});
var Hu = lt((pd, Bu) => {
  "use strict";
  Bu.exports = Au();
});
var Ya = lt((pe3) => {
  "use strict";
  var ac = ic("react"), fe = Hu();
  function h3(e) {
    for (var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, t = 1; t < arguments.length; t++) n += "&args[]=" + encodeURIComponent(arguments[t]);
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var Zo = /* @__PURE__ */ new Set(), Lt = {};
  function Pn(e, n) {
    Gn(e, n), Gn(e + "Capture", n);
  }
  function Gn(e, n) {
    for (Lt[e] = n, e = 0; e < n.length; e++) Zo.add(n[e]);
  }
  var Ae3 = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yl = Object.prototype.hasOwnProperty, cc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Wu = {}, Qu = {};
  function fc(e) {
    return Yl.call(Qu, e) ? true : Yl.call(Wu, e) ? false : cc.test(e) ? Qu[e] = true : (Wu[e] = true, false);
  }
  function dc(e, n, t, r) {
    if (t !== null && t.type === 0) return false;
    switch (typeof n) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        return r ? false : t !== null ? !t.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return false;
    }
  }
  function pc(e, n, t, r) {
    if (n === null || typeof n > "u" || dc(e, n, t, r)) return true;
    if (r) return false;
    if (t !== null) switch (t.type) {
      case 3:
        return !n;
      case 4:
        return n === false;
      case 5:
        return isNaN(n);
      case 6:
        return isNaN(n) || 1 > n;
    }
    return false;
  }
  function te(e, n, t, r, l, i, u) {
    this.acceptsBooleans = n === 2 || n === 3 || n === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = t, this.propertyName = e, this.type = n, this.sanitizeURL = i, this.removeEmptyString = u;
  }
  var X = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    X[e] = new te(e, 0, false, e, null, false, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var n = e[0];
    X[n] = new te(n, 1, false, e[1], null, false, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    X[e] = new te(e, 2, false, e.toLowerCase(), null, false, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    X[e] = new te(e, 2, false, e, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    X[e] = new te(e, 3, false, e.toLowerCase(), null, false, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    X[e] = new te(e, 3, true, e, null, false, false);
  });
  ["capture", "download"].forEach(function(e) {
    X[e] = new te(e, 4, false, e, null, false, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(e) {
    X[e] = new te(e, 6, false, e, null, false, false);
  });
  ["rowSpan", "start"].forEach(function(e) {
    X[e] = new te(e, 5, false, e.toLowerCase(), null, false, false);
  });
  var Vi = /[\-:]([a-z])/g;
  function Ai(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var n = e.replace(Vi, Ai);
    X[n] = new te(n, 1, false, e, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var n = e.replace(Vi, Ai);
    X[n] = new te(n, 1, false, e, "http://www.w3.org/1999/xlink", false, false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var n = e.replace(Vi, Ai);
    X[n] = new te(n, 1, false, e, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(e) {
    X[e] = new te(e, 1, false, e.toLowerCase(), null, false, false);
  });
  X.xlinkHref = new te("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  ["src", "href", "action", "formAction"].forEach(function(e) {
    X[e] = new te(e, 1, false, e.toLowerCase(), null, true, true);
  });
  function Bi(e, n, t, r) {
    var l = X.hasOwnProperty(n) ? X[n] : null;
    (l !== null ? l.type !== 0 : r || !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (pc(n, t, l, r) && (t = null), r || l === null ? fc(n) && (t === null ? e.removeAttribute(n) : e.setAttribute(n, "" + t)) : l.mustUseProperty ? e[l.propertyName] = t === null ? l.type === 3 ? false : "" : t : (n = l.attributeName, r = l.attributeNamespace, t === null ? e.removeAttribute(n) : (l = l.type, t = l === 3 || l === 4 && t === true ? "" : "" + t, r ? e.setAttributeNS(r, n, t) : e.setAttribute(n, t))));
  }
  var Qe = ac.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, nr = /* @__PURE__ */ Symbol.for("react.element"), Rn = /* @__PURE__ */ Symbol.for("react.portal"), Mn = /* @__PURE__ */ Symbol.for("react.fragment"), Hi = /* @__PURE__ */ Symbol.for("react.strict_mode"), Xl = /* @__PURE__ */ Symbol.for("react.profiler"), Jo = /* @__PURE__ */ Symbol.for("react.provider"), qo = /* @__PURE__ */ Symbol.for("react.context"), Wi = /* @__PURE__ */ Symbol.for("react.forward_ref"), Gl = /* @__PURE__ */ Symbol.for("react.suspense"), Zl = /* @__PURE__ */ Symbol.for("react.suspense_list"), Qi = /* @__PURE__ */ Symbol.for("react.memo"), Xe = /* @__PURE__ */ Symbol.for("react.lazy");
  /* @__PURE__ */ Symbol.for("react.scope");
  /* @__PURE__ */ Symbol.for("react.debug_trace_mode");
  var bo = /* @__PURE__ */ Symbol.for("react.offscreen");
  /* @__PURE__ */ Symbol.for("react.legacy_hidden");
  /* @__PURE__ */ Symbol.for("react.cache");
  /* @__PURE__ */ Symbol.for("react.tracing_marker");
  var $u = Symbol.iterator;
  function st(e) {
    return e === null || typeof e != "object" ? null : (e = $u && e[$u] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var I = Object.assign, _l;
  function ht(e) {
    if (_l === void 0) try {
      throw Error();
    } catch (t) {
      var n = t.stack.trim().match(/\n( *(at )?)/);
      _l = n && n[1] || "";
    }
    return `
` + _l + e;
  }
  var Nl = false;
  function Pl(e, n) {
    if (!e || Nl) return "";
    Nl = true;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n) if (n = function() {
        throw Error();
      }, Object.defineProperty(n.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(n, []);
        } catch (d) {
          var r = d;
        }
        Reflect.construct(e, [], n);
      } else {
        try {
          n.call();
        } catch (d) {
          r = d;
        }
        e.call(n.prototype);
      }
      else {
        try {
          throw Error();
        } catch (d) {
          r = d;
        }
        e();
      }
    } catch (d) {
      if (d && r && typeof d.stack == "string") {
        for (var l = d.stack.split(`
`), i = r.stack.split(`
`), u = l.length - 1, o = i.length - 1; 1 <= u && 0 <= o && l[u] !== i[o]; ) o--;
        for (; 1 <= u && 0 <= o; u--, o--) if (l[u] !== i[o]) {
          if (u !== 1 || o !== 1) do
            if (u--, o--, 0 > o || l[u] !== i[o]) {
              var s = `
` + l[u].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= u && 0 <= o);
          break;
        }
      }
    } finally {
      Nl = false, Error.prepareStackTrace = t;
    }
    return (e = e ? e.displayName || e.name : "") ? ht(e) : "";
  }
  function mc(e) {
    switch (e.tag) {
      case 5:
        return ht(e.type);
      case 16:
        return ht("Lazy");
      case 13:
        return ht("Suspense");
      case 19:
        return ht("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = Pl(e.type, false), e;
      case 11:
        return e = Pl(e.type.render, false), e;
      case 1:
        return e = Pl(e.type, true), e;
      default:
        return "";
    }
  }
  function Jl(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Mn:
        return "Fragment";
      case Rn:
        return "Portal";
      case Xl:
        return "Profiler";
      case Hi:
        return "StrictMode";
      case Gl:
        return "Suspense";
      case Zl:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case qo:
        return (e.displayName || "Context") + ".Consumer";
      case Jo:
        return (e._context.displayName || "Context") + ".Provider";
      case Wi:
        var n = e.render;
        return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Qi:
        return n = e.displayName || null, n !== null ? n : Jl(e.type) || "Memo";
      case Xe:
        n = e._payload, e = e._init;
        try {
          return Jl(e(n));
        } catch {
        }
    }
    return null;
  }
  function vc(e) {
    var n = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n.displayName || "Context") + ".Consumer";
      case 10:
        return (n._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = n.render, e = e.displayName || e.name || "", n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return n;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Jl(n);
      case 8:
        return n === Hi ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof n == "function") return n.displayName || n.name || null;
        if (typeof n == "string") return n;
    }
    return null;
  }
  function an(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function es(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function hc(e) {
    var n = es(e) ? "checked" : "value", t = Object.getOwnPropertyDescriptor(e.constructor.prototype, n), r = "" + e[n];
    if (!e.hasOwnProperty(n) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
      var l = t.get, i = t.set;
      return Object.defineProperty(e, n, { configurable: true, get: function() {
        return l.call(this);
      }, set: function(u) {
        r = "" + u, i.call(this, u);
      } }), Object.defineProperty(e, n, { enumerable: t.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[n];
      } };
    }
  }
  function tr(e) {
    e._valueTracker || (e._valueTracker = hc(e));
  }
  function ns(e) {
    if (!e) return false;
    var n = e._valueTracker;
    if (!n) return true;
    var t = n.getValue(), r = "";
    return e && (r = es(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== t ? (n.setValue(e), true) : false;
  }
  function Tr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ql(e, n) {
    var t = n.checked;
    return I({}, n, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: t ?? e._wrapperState.initialChecked });
  }
  function Ku(e, n) {
    var t = n.defaultValue == null ? "" : n.defaultValue, r = n.checked != null ? n.checked : n.defaultChecked;
    t = an(n.value != null ? n.value : t), e._wrapperState = { initialChecked: r, initialValue: t, controlled: n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null };
  }
  function ts(e, n) {
    n = n.checked, n != null && Bi(e, "checked", n, false);
  }
  function bl(e, n) {
    ts(e, n);
    var t = an(n.value), r = n.type;
    if (t != null) r === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + t) : e.value !== "" + t && (e.value = "" + t);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    n.hasOwnProperty("value") ? ei(e, n.type, t) : n.hasOwnProperty("defaultValue") && ei(e, n.type, an(n.defaultValue)), n.checked == null && n.defaultChecked != null && (e.defaultChecked = !!n.defaultChecked);
  }
  function Yu(e, n, t) {
    if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
      var r = n.type;
      if (!(r !== "submit" && r !== "reset" || n.value !== void 0 && n.value !== null)) return;
      n = "" + e._wrapperState.initialValue, t || n === e.value || (e.value = n), e.defaultValue = n;
    }
    t = e.name, t !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, t !== "" && (e.name = t);
  }
  function ei(e, n, t) {
    (n !== "number" || Tr(e.ownerDocument) !== e) && (t == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + t && (e.defaultValue = "" + t));
  }
  var yt = Array.isArray;
  function Wn(e, n, t, r) {
    if (e = e.options, n) {
      n = {};
      for (var l = 0; l < t.length; l++) n["$" + t[l]] = true;
      for (t = 0; t < e.length; t++) l = n.hasOwnProperty("$" + e[t].value), e[t].selected !== l && (e[t].selected = l), l && r && (e[t].defaultSelected = true);
    } else {
      for (t = "" + an(t), n = null, l = 0; l < e.length; l++) {
        if (e[l].value === t) {
          e[l].selected = true, r && (e[l].defaultSelected = true);
          return;
        }
        n !== null || e[l].disabled || (n = e[l]);
      }
      n !== null && (n.selected = true);
    }
  }
  function ni(e, n) {
    if (n.dangerouslySetInnerHTML != null) throw Error(h3(91));
    return I({}, n, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Xu(e, n) {
    var t = n.value;
    if (t == null) {
      if (t = n.children, n = n.defaultValue, t != null) {
        if (n != null) throw Error(h3(92));
        if (yt(t)) {
          if (1 < t.length) throw Error(h3(93));
          t = t[0];
        }
        n = t;
      }
      n == null && (n = ""), t = n;
    }
    e._wrapperState = { initialValue: an(t) };
  }
  function rs(e, n) {
    var t = an(n.value), r = an(n.defaultValue);
    t != null && (t = "" + t, t !== e.value && (e.value = t), n.defaultValue == null && e.defaultValue !== t && (e.defaultValue = t)), r != null && (e.defaultValue = "" + r);
  }
  function Gu(e) {
    var n = e.textContent;
    n === e._wrapperState.initialValue && n !== "" && n !== null && (e.value = n);
  }
  function ls(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ti(e, n) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ls(n) : e === "http://www.w3.org/2000/svg" && n === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var rr, is = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(n, t, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(n, t, r, l);
      });
    } : e;
  })(function(e, n) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = n;
    else {
      for (rr = rr || document.createElement("div"), rr.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>", n = rr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; n.firstChild; ) e.appendChild(n.firstChild);
    }
  });
  function Tt(e, n) {
    if (n) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var kt = { animationIterationCount: true, aspectRatio: true, borderImageOutset: true, borderImageSlice: true, borderImageWidth: true, boxFlex: true, boxFlexGroup: true, boxOrdinalGroup: true, columnCount: true, columns: true, flex: true, flexGrow: true, flexPositive: true, flexShrink: true, flexNegative: true, flexOrder: true, gridArea: true, gridRow: true, gridRowEnd: true, gridRowSpan: true, gridRowStart: true, gridColumn: true, gridColumnEnd: true, gridColumnSpan: true, gridColumnStart: true, fontWeight: true, lineClamp: true, lineHeight: true, opacity: true, order: true, orphans: true, tabSize: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, strokeOpacity: true, strokeWidth: true }, yc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(kt).forEach(function(e) {
    yc.forEach(function(n) {
      n = n + e.charAt(0).toUpperCase() + e.substring(1), kt[n] = kt[e];
    });
  });
  function us(e, n, t) {
    return n == null || typeof n == "boolean" || n === "" ? "" : t || typeof n != "number" || n === 0 || kt.hasOwnProperty(e) && kt[e] ? ("" + n).trim() : n + "px";
  }
  function os(e, n) {
    e = e.style;
    for (var t in n) if (n.hasOwnProperty(t)) {
      var r = t.indexOf("--") === 0, l = us(t, n[t], r);
      t === "float" && (t = "cssFloat"), r ? e.setProperty(t, l) : e[t] = l;
    }
  }
  var gc = I({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
  function ri(e, n) {
    if (n) {
      if (gc[e] && (n.children != null || n.dangerouslySetInnerHTML != null)) throw Error(h3(137, e));
      if (n.dangerouslySetInnerHTML != null) {
        if (n.children != null) throw Error(h3(60));
        if (typeof n.dangerouslySetInnerHTML != "object" || !("__html" in n.dangerouslySetInnerHTML)) throw Error(h3(61));
      }
      if (n.style != null && typeof n.style != "object") throw Error(h3(62));
    }
  }
  function li(e, n) {
    if (e.indexOf("-") === -1) return typeof n.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var ii = null;
  function $i(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ui = null, Qn = null, $n = null;
  function Zu(e) {
    if (e = Xt(e)) {
      if (typeof ui != "function") throw Error(h3(280));
      var n = e.stateNode;
      n && (n = ll(n), ui(e.stateNode, e.type, n));
    }
  }
  function ss(e) {
    Qn ? $n ? $n.push(e) : $n = [e] : Qn = e;
  }
  function as() {
    if (Qn) {
      var e = Qn, n = $n;
      if ($n = Qn = null, Zu(e), n) for (e = 0; e < n.length; e++) Zu(n[e]);
    }
  }
  function cs(e, n) {
    return e(n);
  }
  function fs() {
  }
  var zl = false;
  function ds(e, n, t) {
    if (zl) return e(n, t);
    zl = true;
    try {
      return cs(e, n, t);
    } finally {
      zl = false, (Qn !== null || $n !== null) && (fs(), as());
    }
  }
  function Rt(e, n) {
    var t = e.stateNode;
    if (t === null) return null;
    var r = ll(t);
    if (r === null) return null;
    t = r[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = false;
    }
    if (e) return null;
    if (t && typeof t != "function") throw Error(h3(231, n, typeof t));
    return t;
  }
  var oi = false;
  if (Ae3) try {
    Ln = {}, Object.defineProperty(Ln, "passive", { get: function() {
      oi = true;
    } }), window.addEventListener("test", Ln, Ln), window.removeEventListener("test", Ln, Ln);
  } catch {
    oi = false;
  }
  var Ln;
  function wc(e, n, t, r, l, i, u, o, s) {
    var d = Array.prototype.slice.call(arguments, 3);
    try {
      n.apply(t, d);
    } catch (m) {
      this.onError(m);
    }
  }
  var St = false, Rr = null, Mr = false, si = null, kc = { onError: function(e) {
    St = true, Rr = e;
  } };
  function Sc(e, n, t, r, l, i, u, o, s) {
    St = false, Rr = null, wc.apply(kc, arguments);
  }
  function Ec(e, n, t, r, l, i, u, o, s) {
    if (Sc.apply(this, arguments), St) {
      if (St) {
        var d = Rr;
        St = false, Rr = null;
      } else throw Error(h3(198));
      Mr || (Mr = true, si = d);
    }
  }
  function zn(e) {
    var n = e, t = e;
    if (e.alternate) for (; n.return; ) n = n.return;
    else {
      e = n;
      do
        n = e, (n.flags & 4098) !== 0 && (t = n.return), e = n.return;
      while (e);
    }
    return n.tag === 3 ? t : null;
  }
  function ps(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function Ju(e) {
    if (zn(e) !== e) throw Error(h3(188));
  }
  function Cc(e) {
    var n = e.alternate;
    if (!n) {
      if (n = zn(e), n === null) throw Error(h3(188));
      return n !== e ? null : e;
    }
    for (var t = e, r = n; ; ) {
      var l = t.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          t = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === t) return Ju(l), e;
          if (i === r) return Ju(l), n;
          i = i.sibling;
        }
        throw Error(h3(188));
      }
      if (t.return !== r.return) t = l, r = i;
      else {
        for (var u = false, o = l.child; o; ) {
          if (o === t) {
            u = true, t = l, r = i;
            break;
          }
          if (o === r) {
            u = true, r = l, t = i;
            break;
          }
          o = o.sibling;
        }
        if (!u) {
          for (o = i.child; o; ) {
            if (o === t) {
              u = true, t = i, r = l;
              break;
            }
            if (o === r) {
              u = true, r = i, t = l;
              break;
            }
            o = o.sibling;
          }
          if (!u) throw Error(h3(189));
        }
      }
      if (t.alternate !== r) throw Error(h3(190));
    }
    if (t.tag !== 3) throw Error(h3(188));
    return t.stateNode.current === t ? e : n;
  }
  function ms(e) {
    return e = Cc(e), e !== null ? vs(e) : null;
  }
  function vs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var n = vs(e);
      if (n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  var hs = fe.unstable_scheduleCallback, qu = fe.unstable_cancelCallback, xc = fe.unstable_shouldYield, _c = fe.unstable_requestPaint, V = fe.unstable_now, Nc = fe.unstable_getCurrentPriorityLevel, Ki = fe.unstable_ImmediatePriority, ys = fe.unstable_UserBlockingPriority, Dr = fe.unstable_NormalPriority, Pc = fe.unstable_LowPriority, gs = fe.unstable_IdlePriority, el = null, De3 = null;
  function zc(e) {
    if (De3 && typeof De3.onCommitFiberRoot == "function") try {
      De3.onCommitFiberRoot(el, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ne3 = Math.clz32 ? Math.clz32 : Rc, Lc = Math.log, Tc = Math.LN2;
  function Rc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Lc(e) / Tc | 0) | 0;
  }
  var lr = 64, ir = 4194304;
  function gt(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Or(e, n) {
    var t = e.pendingLanes;
    if (t === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, u = t & 268435455;
    if (u !== 0) {
      var o = u & ~l;
      o !== 0 ? r = gt(o) : (i &= u, i !== 0 && (r = gt(i)));
    } else u = t & ~l, u !== 0 ? r = gt(u) : i !== 0 && (r = gt(i));
    if (r === 0) return 0;
    if (n !== 0 && n !== r && (n & l) === 0 && (l = r & -r, i = n & -n, l >= i || l === 16 && (i & 4194240) !== 0)) return n;
    if ((r & 4) !== 0 && (r |= t & 16), n = e.entangledLanes, n !== 0) for (e = e.entanglements, n &= r; 0 < n; ) t = 31 - Ne3(n), l = 1 << t, r |= e[t], n &= ~l;
    return r;
  }
  function Mc(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return n + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Dc(e, n) {
    for (var t = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var u = 31 - Ne3(i), o = 1 << u, s = l[u];
      s === -1 ? ((o & t) === 0 || (o & r) !== 0) && (l[u] = Mc(o, n)) : s <= n && (e.expiredLanes |= o), i &= ~o;
    }
  }
  function ai(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ws() {
    var e = lr;
    return lr <<= 1, (lr & 4194240) === 0 && (lr = 64), e;
  }
  function Ll(e) {
    for (var n = [], t = 0; 31 > t; t++) n.push(e);
    return n;
  }
  function Kt(e, n, t) {
    e.pendingLanes |= n, n !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, n = 31 - Ne3(n), e[n] = t;
  }
  function Oc(e, n) {
    var t = e.pendingLanes & ~n;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= n, e.mutableReadLanes &= n, e.entangledLanes &= n, n = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < t; ) {
      var l = 31 - Ne3(t), i = 1 << l;
      n[l] = 0, r[l] = -1, e[l] = -1, t &= ~i;
    }
  }
  function Yi(e, n) {
    var t = e.entangledLanes |= n;
    for (e = e.entanglements; t; ) {
      var r = 31 - Ne3(t), l = 1 << r;
      l & n | e[r] & n && (e[r] |= n), t &= ~l;
    }
  }
  var z3 = 0;
  function ks(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ss, Xi, Es, Cs, xs, ci = false, ur = [], en = null, nn = null, tn = null, Mt = /* @__PURE__ */ new Map(), Dt = /* @__PURE__ */ new Map(), Ze = [], Fc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function bu(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        en = null;
        break;
      case "dragenter":
      case "dragleave":
        nn = null;
        break;
      case "mouseover":
      case "mouseout":
        tn = null;
        break;
      case "pointerover":
      case "pointerout":
        Mt.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dt.delete(n.pointerId);
    }
  }
  function at(e, n, t, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: n, domEventName: t, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, n !== null && (n = Xt(n), n !== null && Xi(n)), e) : (e.eventSystemFlags |= r, n = e.targetContainers, l !== null && n.indexOf(l) === -1 && n.push(l), e);
  }
  function Ic(e, n, t, r, l) {
    switch (n) {
      case "focusin":
        return en = at(en, e, n, t, r, l), true;
      case "dragenter":
        return nn = at(nn, e, n, t, r, l), true;
      case "mouseover":
        return tn = at(tn, e, n, t, r, l), true;
      case "pointerover":
        var i = l.pointerId;
        return Mt.set(i, at(Mt.get(i) || null, e, n, t, r, l)), true;
      case "gotpointercapture":
        return i = l.pointerId, Dt.set(i, at(Dt.get(i) || null, e, n, t, r, l)), true;
    }
    return false;
  }
  function _s(e) {
    var n = yn(e.target);
    if (n !== null) {
      var t = zn(n);
      if (t !== null) {
        if (n = t.tag, n === 13) {
          if (n = ps(t), n !== null) {
            e.blockedOn = n, xs(e.priority, function() {
              Es(t);
            });
            return;
          }
        } else if (n === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function kr(e) {
    if (e.blockedOn !== null) return false;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var t = fi(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var r = new t.constructor(t.type, t);
        ii = r, t.target.dispatchEvent(r), ii = null;
      } else return n = Xt(t), n !== null && Xi(n), e.blockedOn = t, false;
      n.shift();
    }
    return true;
  }
  function eo(e, n, t) {
    kr(e) && t.delete(n);
  }
  function jc() {
    ci = false, en !== null && kr(en) && (en = null), nn !== null && kr(nn) && (nn = null), tn !== null && kr(tn) && (tn = null), Mt.forEach(eo), Dt.forEach(eo);
  }
  function ct(e, n) {
    e.blockedOn === n && (e.blockedOn = null, ci || (ci = true, fe.unstable_scheduleCallback(fe.unstable_NormalPriority, jc)));
  }
  function Ot(e) {
    function n(l) {
      return ct(l, e);
    }
    if (0 < ur.length) {
      ct(ur[0], e);
      for (var t = 1; t < ur.length; t++) {
        var r = ur[t];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (en !== null && ct(en, e), nn !== null && ct(nn, e), tn !== null && ct(tn, e), Mt.forEach(n), Dt.forEach(n), t = 0; t < Ze.length; t++) r = Ze[t], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ze.length && (t = Ze[0], t.blockedOn === null); ) _s(t), t.blockedOn === null && Ze.shift();
  }
  var Kn = Qe.ReactCurrentBatchConfig, Fr = true;
  function Uc(e, n, t, r) {
    var l = z3, i = Kn.transition;
    Kn.transition = null;
    try {
      z3 = 1, Gi(e, n, t, r);
    } finally {
      z3 = l, Kn.transition = i;
    }
  }
  function Vc(e, n, t, r) {
    var l = z3, i = Kn.transition;
    Kn.transition = null;
    try {
      z3 = 4, Gi(e, n, t, r);
    } finally {
      z3 = l, Kn.transition = i;
    }
  }
  function Gi(e, n, t, r) {
    if (Fr) {
      var l = fi(e, n, t, r);
      if (l === null) Il(e, n, r, Ir, t), bu(e, r);
      else if (Ic(l, e, n, t, r)) r.stopPropagation();
      else if (bu(e, r), n & 4 && -1 < Fc.indexOf(e)) {
        for (; l !== null; ) {
          var i = Xt(l);
          if (i !== null && Ss(i), i = fi(e, n, t, r), i === null && Il(e, n, r, Ir, t), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Il(e, n, r, null, t);
    }
  }
  var Ir = null;
  function fi(e, n, t, r) {
    if (Ir = null, e = $i(r), e = yn(e), e !== null) if (n = zn(e), n === null) e = null;
    else if (t = n.tag, t === 13) {
      if (e = ps(n), e !== null) return e;
      e = null;
    } else if (t === 3) {
      if (n.stateNode.current.memoizedState.isDehydrated) return n.tag === 3 ? n.stateNode.containerInfo : null;
      e = null;
    } else n !== e && (e = null);
    return Ir = e, null;
  }
  function Ns(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Nc()) {
          case Ki:
            return 1;
          case ys:
            return 4;
          case Dr:
          case Pc:
            return 16;
          case gs:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var qe3 = null, Zi = null, Sr = null;
  function Ps() {
    if (Sr) return Sr;
    var e, n = Zi, t = n.length, r, l = "value" in qe3 ? qe3.value : qe3.textContent, i = l.length;
    for (e = 0; e < t && n[e] === l[e]; e++) ;
    var u = t - e;
    for (r = 1; r <= u && n[t - r] === l[i - r]; r++) ;
    return Sr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Er(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function or() {
    return true;
  }
  function no() {
    return false;
  }
  function de3(e) {
    function n(t, r, l, i, u) {
      this._reactName = t, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var o in e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? or : no, this.isPropagationStopped = no, this;
    }
    return I(n.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var t = this.nativeEvent;
      t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = false), this.isDefaultPrevented = or);
    }, stopPropagation: function() {
      var t = this.nativeEvent;
      t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = true), this.isPropagationStopped = or);
    }, persist: function() {
    }, isPersistent: or }), n;
  }
  var tt = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ji = de3(tt), Yt = I({}, tt, { view: 0, detail: 0 }), Ac = de3(Yt), Tl, Rl, ft, nl = I({}, Yt, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qi, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ft && (ft && e.type === "mousemove" ? (Tl = e.screenX - ft.screenX, Rl = e.screenY - ft.screenY) : Rl = Tl = 0, ft = e), Tl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Rl;
  } }), to = de3(nl), Bc = I({}, nl, { dataTransfer: 0 }), Hc = de3(Bc), Wc = I({}, Yt, { relatedTarget: 0 }), Ml = de3(Wc), Qc = I({}, tt, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), $c = de3(Qc), Kc = I({}, tt, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Yc = de3(Kc), Xc = I({}, tt, { data: 0 }), ro = de3(Xc), Gc = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, Zc = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, Jc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function qc(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = Jc[e]) ? !!n[e] : false;
  }
  function qi() {
    return qc;
  }
  var bc = I({}, Yt, { key: function(e) {
    if (e.key) {
      var n = Gc[e.key] || e.key;
      if (n !== "Unidentified") return n;
    }
    return e.type === "keypress" ? (e = Er(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Zc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: qi, charCode: function(e) {
    return e.type === "keypress" ? Er(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Er(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), ef = de3(bc), nf = I({}, nl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), lo = de3(nf), tf = I({}, Yt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qi }), rf = de3(tf), lf = I({}, tt, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), uf = de3(lf), of = I({}, nl, { deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  }, deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 }), sf = de3(of), af = [9, 13, 27, 32], bi = Ae3 && "CompositionEvent" in window, Et = null;
  Ae3 && "documentMode" in document && (Et = document.documentMode);
  var cf = Ae3 && "TextEvent" in window && !Et, zs = Ae3 && (!bi || Et && 8 < Et && 11 >= Et), io = " ", uo = false;
  function Ls(e, n) {
    switch (e) {
      case "keyup":
        return af.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function Ts(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dn = false;
  function ff(e, n) {
    switch (e) {
      case "compositionend":
        return Ts(n);
      case "keypress":
        return n.which !== 32 ? null : (uo = true, io);
      case "textInput":
        return e = n.data, e === io && uo ? null : e;
      default:
        return null;
    }
  }
  function df(e, n) {
    if (Dn) return e === "compositionend" || !bi && Ls(e, n) ? (e = Ps(), Sr = Zi = qe3 = null, Dn = false, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return zs && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var pf = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function oo(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!pf[e.type] : n === "textarea";
  }
  function Rs(e, n, t, r) {
    ss(r), n = jr(n, "onChange"), 0 < n.length && (t = new Ji("onChange", "change", null, t, r), e.push({ event: t, listeners: n }));
  }
  var Ct = null, Ft = null;
  function mf(e) {
    Hs(e, 0);
  }
  function tl(e) {
    var n = In(e);
    if (ns(n)) return e;
  }
  function vf(e, n) {
    if (e === "change") return n;
  }
  var Ms = false;
  Ae3 && (Ae3 ? (ar = "oninput" in document, ar || (Dl = document.createElement("div"), Dl.setAttribute("oninput", "return;"), ar = typeof Dl.oninput == "function"), sr = ar) : sr = false, Ms = sr && (!document.documentMode || 9 < document.documentMode));
  var sr, ar, Dl;
  function so() {
    Ct && (Ct.detachEvent("onpropertychange", Ds), Ft = Ct = null);
  }
  function Ds(e) {
    if (e.propertyName === "value" && tl(Ft)) {
      var n = [];
      Rs(n, Ft, e, $i(e)), ds(mf, n);
    }
  }
  function hf(e, n, t) {
    e === "focusin" ? (so(), Ct = n, Ft = t, Ct.attachEvent("onpropertychange", Ds)) : e === "focusout" && so();
  }
  function yf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return tl(Ft);
  }
  function gf(e, n) {
    if (e === "click") return tl(n);
  }
  function wf(e, n) {
    if (e === "input" || e === "change") return tl(n);
  }
  function kf(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var ze3 = typeof Object.is == "function" ? Object.is : kf;
  function It(e, n) {
    if (ze3(e, n)) return true;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null) return false;
    var t = Object.keys(e), r = Object.keys(n);
    if (t.length !== r.length) return false;
    for (r = 0; r < t.length; r++) {
      var l = t[r];
      if (!Yl.call(n, l) || !ze3(e[l], n[l])) return false;
    }
    return true;
  }
  function ao(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function co(e, n) {
    var t = ao(e);
    e = 0;
    for (var r; t; ) {
      if (t.nodeType === 3) {
        if (r = e + t.textContent.length, e <= n && r >= n) return { node: t, offset: n - e };
        e = r;
      }
      e: {
        for (; t; ) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = ao(t);
    }
  }
  function Os(e, n) {
    return e && n ? e === n ? true : e && e.nodeType === 3 ? false : n && n.nodeType === 3 ? Os(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : false : false;
  }
  function Fs() {
    for (var e = window, n = Tr(); n instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof n.contentWindow.location.href == "string";
      } catch {
        t = false;
      }
      if (t) e = n.contentWindow;
      else break;
      n = Tr(e.document);
    }
    return n;
  }
  function eu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  function Sf(e) {
    var n = Fs(), t = e.focusedElem, r = e.selectionRange;
    if (n !== t && t && t.ownerDocument && Os(t.ownerDocument.documentElement, t)) {
      if (r !== null && eu(t)) {
        if (n = r.start, e = r.end, e === void 0 && (e = n), "selectionStart" in t) t.selectionStart = n, t.selectionEnd = Math.min(e, t.value.length);
        else if (e = (n = t.ownerDocument || document) && n.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = t.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = co(t, i);
          var u = co(t, r);
          l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (n = n.createRange(), n.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(n), e.extend(u.node, u.offset)) : (n.setEnd(u.node, u.offset), e.addRange(n)));
        }
      }
      for (n = [], e = t; e = e.parentNode; ) e.nodeType === 1 && n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof t.focus == "function" && t.focus(), t = 0; t < n.length; t++) e = n[t], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Ef = Ae3 && "documentMode" in document && 11 >= document.documentMode, On = null, di = null, xt = null, pi = false;
  function fo(e, n, t) {
    var r = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    pi || On == null || On !== Tr(r) || (r = On, "selectionStart" in r && eu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), xt && It(xt, r) || (xt = r, r = jr(di, "onSelect"), 0 < r.length && (n = new Ji("onSelect", "select", null, n, t), e.push({ event: n, listeners: r }), n.target = On)));
  }
  function cr(e, n) {
    var t = {};
    return t[e.toLowerCase()] = n.toLowerCase(), t["Webkit" + e] = "webkit" + n, t["Moz" + e] = "moz" + n, t;
  }
  var Fn = { animationend: cr("Animation", "AnimationEnd"), animationiteration: cr("Animation", "AnimationIteration"), animationstart: cr("Animation", "AnimationStart"), transitionend: cr("Transition", "TransitionEnd") }, Ol = {}, Is = {};
  Ae3 && (Is = document.createElement("div").style, "AnimationEvent" in window || (delete Fn.animationend.animation, delete Fn.animationiteration.animation, delete Fn.animationstart.animation), "TransitionEvent" in window || delete Fn.transitionend.transition);
  function rl(e) {
    if (Ol[e]) return Ol[e];
    if (!Fn[e]) return e;
    var n = Fn[e], t;
    for (t in n) if (n.hasOwnProperty(t) && t in Is) return Ol[e] = n[t];
    return e;
  }
  var js = rl("animationend"), Us = rl("animationiteration"), Vs = rl("animationstart"), As = rl("transitionend"), Bs = /* @__PURE__ */ new Map(), po = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function fn(e, n) {
    Bs.set(e, n), Pn(n, [e]);
  }
  for (fr = 0; fr < po.length; fr++) dr = po[fr], mo = dr.toLowerCase(), vo = dr[0].toUpperCase() + dr.slice(1), fn(mo, "on" + vo);
  var dr, mo, vo, fr;
  fn(js, "onAnimationEnd");
  fn(Us, "onAnimationIteration");
  fn(Vs, "onAnimationStart");
  fn("dblclick", "onDoubleClick");
  fn("focusin", "onFocus");
  fn("focusout", "onBlur");
  fn(As, "onTransitionEnd");
  Gn("onMouseEnter", ["mouseout", "mouseover"]);
  Gn("onMouseLeave", ["mouseout", "mouseover"]);
  Gn("onPointerEnter", ["pointerout", "pointerover"]);
  Gn("onPointerLeave", ["pointerout", "pointerover"]);
  Pn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  Pn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  Pn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Pn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  Pn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  Pn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var wt = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cf = new Set("cancel close invalid load scroll toggle".split(" ").concat(wt));
  function ho(e, n, t) {
    var r = e.type || "unknown-event";
    e.currentTarget = t, Ec(r, n, void 0, e), e.currentTarget = null;
  }
  function Hs(e, n) {
    n = (n & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var r = e[t], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (n) for (var u = r.length - 1; 0 <= u; u--) {
          var o = r[u], s = o.instance, d = o.currentTarget;
          if (o = o.listener, s !== i && l.isPropagationStopped()) break e;
          ho(l, o, d), i = s;
        }
        else for (u = 0; u < r.length; u++) {
          if (o = r[u], s = o.instance, d = o.currentTarget, o = o.listener, s !== i && l.isPropagationStopped()) break e;
          ho(l, o, d), i = s;
        }
      }
    }
    if (Mr) throw e = si, Mr = false, si = null, e;
  }
  function R(e, n) {
    var t = n[gi];
    t === void 0 && (t = n[gi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    t.has(r) || (Ws(n, e, 2, false), t.add(r));
  }
  function Fl(e, n, t) {
    var r = 0;
    n && (r |= 4), Ws(t, e, r, n);
  }
  var pr = "_reactListening" + Math.random().toString(36).slice(2);
  function jt(e) {
    if (!e[pr]) {
      e[pr] = true, Zo.forEach(function(t) {
        t !== "selectionchange" && (Cf.has(t) || Fl(t, false, e), Fl(t, true, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[pr] || (n[pr] = true, Fl("selectionchange", false, n));
    }
  }
  function Ws(e, n, t, r) {
    switch (Ns(n)) {
      case 1:
        var l = Uc;
        break;
      case 4:
        l = Vc;
        break;
      default:
        l = Gi;
    }
    t = l.bind(null, n, t, e), l = void 0, !oi || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (l = true), r ? l !== void 0 ? e.addEventListener(n, t, { capture: true, passive: l }) : e.addEventListener(n, t, true) : l !== void 0 ? e.addEventListener(n, t, { passive: l }) : e.addEventListener(n, t, false);
  }
  function Il(e, n, t, r, l) {
    var i = r;
    if ((n & 1) === 0 && (n & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var o = r.stateNode.containerInfo;
        if (o === l || o.nodeType === 8 && o.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var s = u.tag;
          if ((s === 3 || s === 4) && (s = u.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          u = u.return;
        }
        for (; o !== null; ) {
          if (u = yn(o), u === null) return;
          if (s = u.tag, s === 5 || s === 6) {
            r = i = u;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
    ds(function() {
      var d = i, m = $i(t), v = [];
      e: {
        var p = Bs.get(e);
        if (p !== void 0) {
          var g = Ji, k3 = e;
          switch (e) {
            case "keypress":
              if (Er(t) === 0) break e;
            case "keydown":
            case "keyup":
              g = ef;
              break;
            case "focusin":
              k3 = "focus", g = Ml;
              break;
            case "focusout":
              k3 = "blur", g = Ml;
              break;
            case "beforeblur":
            case "afterblur":
              g = Ml;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = to;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = Hc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = rf;
              break;
            case js:
            case Us:
            case Vs:
              g = $c;
              break;
            case As:
              g = uf;
              break;
            case "scroll":
              g = Ac;
              break;
            case "wheel":
              g = sf;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Yc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = lo;
          }
          var S = (n & 4) !== 0, U3 = !S && e === "scroll", c = S ? p !== null ? p + "Capture" : null : p;
          S = [];
          for (var a = d, f; a !== null; ) {
            f = a;
            var y = f.stateNode;
            if (f.tag === 5 && y !== null && (f = y, c !== null && (y = Rt(a, c), y != null && S.push(Ut(a, y, f)))), U3) break;
            a = a.return;
          }
          0 < S.length && (p = new g(p, k3, null, t, m), v.push({ event: p, listeners: S }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (p = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", p && t !== ii && (k3 = t.relatedTarget || t.fromElement) && (yn(k3) || k3[Be3])) break e;
          if ((g || p) && (p = m.window === m ? m : (p = m.ownerDocument) ? p.defaultView || p.parentWindow : window, g ? (k3 = t.relatedTarget || t.toElement, g = d, k3 = k3 ? yn(k3) : null, k3 !== null && (U3 = zn(k3), k3 !== U3 || k3.tag !== 5 && k3.tag !== 6) && (k3 = null)) : (g = null, k3 = d), g !== k3)) {
            if (S = to, y = "onMouseLeave", c = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (S = lo, y = "onPointerLeave", c = "onPointerEnter", a = "pointer"), U3 = g == null ? p : In(g), f = k3 == null ? p : In(k3), p = new S(y, a + "leave", g, t, m), p.target = U3, p.relatedTarget = f, y = null, yn(m) === d && (S = new S(c, a + "enter", k3, t, m), S.target = f, S.relatedTarget = U3, y = S), U3 = y, g && k3) n: {
              for (S = g, c = k3, a = 0, f = S; f; f = Tn(f)) a++;
              for (f = 0, y = c; y; y = Tn(y)) f++;
              for (; 0 < a - f; ) S = Tn(S), a--;
              for (; 0 < f - a; ) c = Tn(c), f--;
              for (; a--; ) {
                if (S === c || c !== null && S === c.alternate) break n;
                S = Tn(S), c = Tn(c);
              }
              S = null;
            }
            else S = null;
            g !== null && yo(v, p, g, S, false), k3 !== null && U3 !== null && yo(v, U3, k3, S, true);
          }
        }
        e: {
          if (p = d ? In(d) : window, g = p.nodeName && p.nodeName.toLowerCase(), g === "select" || g === "input" && p.type === "file") var E = vf;
          else if (oo(p)) if (Ms) E = wf;
          else {
            E = yf;
            var C = hf;
          }
          else (g = p.nodeName) && g.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (E = gf);
          if (E && (E = E(e, d))) {
            Rs(v, E, t, m);
            break e;
          }
          C && C(e, p, d), e === "focusout" && (C = p._wrapperState) && C.controlled && p.type === "number" && ei(p, "number", p.value);
        }
        switch (C = d ? In(d) : window, e) {
          case "focusin":
            (oo(C) || C.contentEditable === "true") && (On = C, di = d, xt = null);
            break;
          case "focusout":
            xt = di = On = null;
            break;
          case "mousedown":
            pi = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            pi = false, fo(v, t, m);
            break;
          case "selectionchange":
            if (Ef) break;
          case "keydown":
          case "keyup":
            fo(v, t, m);
        }
        var x;
        if (bi) e: {
          switch (e) {
            case "compositionstart":
              var _ = "onCompositionStart";
              break e;
            case "compositionend":
              _ = "onCompositionEnd";
              break e;
            case "compositionupdate":
              _ = "onCompositionUpdate";
              break e;
          }
          _ = void 0;
        }
        else Dn ? Ls(e, t) && (_ = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (_ = "onCompositionStart");
        _ && (zs && t.locale !== "ko" && (Dn || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && Dn && (x = Ps()) : (qe3 = m, Zi = "value" in qe3 ? qe3.value : qe3.textContent, Dn = true)), C = jr(d, _), 0 < C.length && (_ = new ro(_, e, null, t, m), v.push({ event: _, listeners: C }), x ? _.data = x : (x = Ts(t), x !== null && (_.data = x)))), (x = cf ? ff(e, t) : df(e, t)) && (d = jr(d, "onBeforeInput"), 0 < d.length && (m = new ro("onBeforeInput", "beforeinput", null, t, m), v.push({ event: m, listeners: d }), m.data = x));
      }
      Hs(v, n);
    });
  }
  function Ut(e, n, t) {
    return { instance: e, listener: n, currentTarget: t };
  }
  function jr(e, n) {
    for (var t = n + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Rt(e, t), i != null && r.unshift(Ut(e, i, l)), i = Rt(e, n), i != null && r.push(Ut(e, i, l))), e = e.return;
    }
    return r;
  }
  function Tn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function yo(e, n, t, r, l) {
    for (var i = n._reactName, u = []; t !== null && t !== r; ) {
      var o = t, s = o.alternate, d = o.stateNode;
      if (s !== null && s === r) break;
      o.tag === 5 && d !== null && (o = d, l ? (s = Rt(t, i), s != null && u.unshift(Ut(t, s, o))) : l || (s = Rt(t, i), s != null && u.push(Ut(t, s, o)))), t = t.return;
    }
    u.length !== 0 && e.push({ event: n, listeners: u });
  }
  var xf = /\r\n?/g, _f = /\u0000|\uFFFD/g;
  function go(e) {
    return (typeof e == "string" ? e : "" + e).replace(xf, `
`).replace(_f, "");
  }
  function mr(e, n, t) {
    if (n = go(n), go(e) !== n && t) throw Error(h3(425));
  }
  function Ur() {
  }
  var mi = null, vi = null;
  function hi(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var yi = typeof setTimeout == "function" ? setTimeout : void 0, Nf = typeof clearTimeout == "function" ? clearTimeout : void 0, wo = typeof Promise == "function" ? Promise : void 0, Pf = typeof queueMicrotask == "function" ? queueMicrotask : typeof wo < "u" ? function(e) {
    return wo.resolve(null).then(e).catch(zf);
  } : yi;
  function zf(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function jl(e, n) {
    var t = n, r = 0;
    do {
      var l = t.nextSibling;
      if (e.removeChild(t), l && l.nodeType === 8) if (t = l.data, t === "/$") {
        if (r === 0) {
          e.removeChild(l), Ot(n);
          return;
        }
        r--;
      } else t !== "$" && t !== "$?" && t !== "$!" || r++;
      t = l;
    } while (t);
    Ot(n);
  }
  function rn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?") break;
        if (n === "/$") return null;
      }
    }
    return e;
  }
  function ko(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?") {
          if (n === 0) return e;
          n--;
        } else t === "/$" && n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var rt = Math.random().toString(36).slice(2), Me3 = "__reactFiber$" + rt, Vt = "__reactProps$" + rt, Be3 = "__reactContainer$" + rt, gi = "__reactEvents$" + rt, Lf = "__reactListeners$" + rt, Tf = "__reactHandles$" + rt;
  function yn(e) {
    var n = e[Me3];
    if (n) return n;
    for (var t = e.parentNode; t; ) {
      if (n = t[Be3] || t[Me3]) {
        if (t = n.alternate, n.child !== null || t !== null && t.child !== null) for (e = ko(e); e !== null; ) {
          if (t = e[Me3]) return t;
          e = ko(e);
        }
        return n;
      }
      e = t, t = e.parentNode;
    }
    return null;
  }
  function Xt(e) {
    return e = e[Me3] || e[Be3], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function In(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(h3(33));
  }
  function ll(e) {
    return e[Vt] || null;
  }
  var wi = [], jn = -1;
  function dn(e) {
    return { current: e };
  }
  function M3(e) {
    0 > jn || (e.current = wi[jn], wi[jn] = null, jn--);
  }
  function T(e, n) {
    jn++, wi[jn] = e.current, e.current = n;
  }
  var cn = {}, b = dn(cn), ie = dn(false), En = cn;
  function Zn(e, n) {
    var t = e.type.contextTypes;
    if (!t) return cn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === n) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in t) l[i] = n[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = n, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function ue(e) {
    return e = e.childContextTypes, e != null;
  }
  function Vr() {
    M3(ie), M3(b);
  }
  function So(e, n, t) {
    if (b.current !== cn) throw Error(h3(168));
    T(b, n), T(ie, t);
  }
  function Qs(e, n, t) {
    var r = e.stateNode;
    if (n = n.childContextTypes, typeof r.getChildContext != "function") return t;
    r = r.getChildContext();
    for (var l in r) if (!(l in n)) throw Error(h3(108, vc(e) || "Unknown", l));
    return I({}, t, r);
  }
  function Ar(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || cn, En = b.current, T(b, e), T(ie, ie.current), true;
  }
  function Eo(e, n, t) {
    var r = e.stateNode;
    if (!r) throw Error(h3(169));
    t ? (e = Qs(e, n, En), r.__reactInternalMemoizedMergedChildContext = e, M3(ie), M3(b), T(b, e)) : M3(ie), T(ie, t);
  }
  var Ie3 = null, il = false, Ul = false;
  function $s(e) {
    Ie3 === null ? Ie3 = [e] : Ie3.push(e);
  }
  function Rf(e) {
    il = true, $s(e);
  }
  function pn() {
    if (!Ul && Ie3 !== null) {
      Ul = true;
      var e = 0, n = z3;
      try {
        var t = Ie3;
        for (z3 = 1; e < t.length; e++) {
          var r = t[e];
          do
            r = r(true);
          while (r !== null);
        }
        Ie3 = null, il = false;
      } catch (l) {
        throw Ie3 !== null && (Ie3 = Ie3.slice(e + 1)), hs(Ki, pn), l;
      } finally {
        z3 = n, Ul = false;
      }
    }
    return null;
  }
  var Un = [], Vn = 0, Br = null, Hr = 0, ve3 = [], he3 = 0, Cn = null, je3 = 1, Ue3 = "";
  function vn(e, n) {
    Un[Vn++] = Hr, Un[Vn++] = Br, Br = e, Hr = n;
  }
  function Ks(e, n, t) {
    ve3[he3++] = je3, ve3[he3++] = Ue3, ve3[he3++] = Cn, Cn = e;
    var r = je3;
    e = Ue3;
    var l = 32 - Ne3(r) - 1;
    r &= ~(1 << l), t += 1;
    var i = 32 - Ne3(n) + l;
    if (30 < i) {
      var u = l - l % 5;
      i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, je3 = 1 << 32 - Ne3(n) + l | t << l | r, Ue3 = i + e;
    } else je3 = 1 << i | t << l | r, Ue3 = e;
  }
  function nu(e) {
    e.return !== null && (vn(e, 1), Ks(e, 1, 0));
  }
  function tu(e) {
    for (; e === Br; ) Br = Un[--Vn], Un[Vn] = null, Hr = Un[--Vn], Un[Vn] = null;
    for (; e === Cn; ) Cn = ve3[--he3], ve3[he3] = null, Ue3 = ve3[--he3], ve3[he3] = null, je3 = ve3[--he3], ve3[he3] = null;
  }
  var ce = null, ae3 = null, D = false, _e3 = null;
  function Ys(e, n) {
    var t = ye3(5, null, null, 0);
    t.elementType = "DELETED", t.stateNode = n, t.return = e, n = e.deletions, n === null ? (e.deletions = [t], e.flags |= 16) : n.push(t);
  }
  function Co(e, n) {
    switch (e.tag) {
      case 5:
        var t = e.type;
        return n = n.nodeType !== 1 || t.toLowerCase() !== n.nodeName.toLowerCase() ? null : n, n !== null ? (e.stateNode = n, ce = e, ae3 = rn(n.firstChild), true) : false;
      case 6:
        return n = e.pendingProps === "" || n.nodeType !== 3 ? null : n, n !== null ? (e.stateNode = n, ce = e, ae3 = null, true) : false;
      case 13:
        return n = n.nodeType !== 8 ? null : n, n !== null ? (t = Cn !== null ? { id: je3, overflow: Ue3 } : null, e.memoizedState = { dehydrated: n, treeContext: t, retryLane: 1073741824 }, t = ye3(18, null, null, 0), t.stateNode = n, t.return = e, e.child = t, ce = e, ae3 = null, true) : false;
      default:
        return false;
    }
  }
  function ki(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Si(e) {
    if (D) {
      var n = ae3;
      if (n) {
        var t = n;
        if (!Co(e, n)) {
          if (ki(e)) throw Error(h3(418));
          n = rn(t.nextSibling);
          var r = ce;
          n && Co(e, n) ? Ys(r, t) : (e.flags = e.flags & -4097 | 2, D = false, ce = e);
        }
      } else {
        if (ki(e)) throw Error(h3(418));
        e.flags = e.flags & -4097 | 2, D = false, ce = e;
      }
    }
  }
  function xo(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ce = e;
  }
  function vr(e) {
    if (e !== ce) return false;
    if (!D) return xo(e), D = true, false;
    var n;
    if ((n = e.tag !== 3) && !(n = e.tag !== 5) && (n = e.type, n = n !== "head" && n !== "body" && !hi(e.type, e.memoizedProps)), n && (n = ae3)) {
      if (ki(e)) throw Xs(), Error(h3(418));
      for (; n; ) Ys(e, n), n = rn(n.nextSibling);
    }
    if (xo(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h3(317));
      e: {
        for (e = e.nextSibling, n = 0; e; ) {
          if (e.nodeType === 8) {
            var t = e.data;
            if (t === "/$") {
              if (n === 0) {
                ae3 = rn(e.nextSibling);
                break e;
              }
              n--;
            } else t !== "$" && t !== "$!" && t !== "$?" || n++;
          }
          e = e.nextSibling;
        }
        ae3 = null;
      }
    } else ae3 = ce ? rn(e.stateNode.nextSibling) : null;
    return true;
  }
  function Xs() {
    for (var e = ae3; e; ) e = rn(e.nextSibling);
  }
  function Jn() {
    ae3 = ce = null, D = false;
  }
  function ru(e) {
    _e3 === null ? _e3 = [e] : _e3.push(e);
  }
  var Mf = Qe.ReactCurrentBatchConfig;
  function dt(e, n, t) {
    if (e = t.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (t._owner) {
        if (t = t._owner, t) {
          if (t.tag !== 1) throw Error(h3(309));
          var r = t.stateNode;
        }
        if (!r) throw Error(h3(147, e));
        var l = r, i = "" + e;
        return n !== null && n.ref !== null && typeof n.ref == "function" && n.ref._stringRef === i ? n.ref : (n = function(u) {
          var o = l.refs;
          u === null ? delete o[i] : o[i] = u;
        }, n._stringRef = i, n);
      }
      if (typeof e != "string") throw Error(h3(284));
      if (!t._owner) throw Error(h3(290, e));
    }
    return e;
  }
  function hr(e, n) {
    throw e = Object.prototype.toString.call(n), Error(h3(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  function _o(e) {
    var n = e._init;
    return n(e._payload);
  }
  function Gs(e) {
    function n(c, a) {
      if (e) {
        var f = c.deletions;
        f === null ? (c.deletions = [a], c.flags |= 16) : f.push(a);
      }
    }
    function t(c, a) {
      if (!e) return null;
      for (; a !== null; ) n(c, a), a = a.sibling;
      return null;
    }
    function r(c, a) {
      for (c = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? c.set(a.key, a) : c.set(a.index, a), a = a.sibling;
      return c;
    }
    function l(c, a) {
      return c = sn(c, a), c.index = 0, c.sibling = null, c;
    }
    function i(c, a, f) {
      return c.index = f, e ? (f = c.alternate, f !== null ? (f = f.index, f < a ? (c.flags |= 2, a) : f) : (c.flags |= 2, a)) : (c.flags |= 1048576, a);
    }
    function u(c) {
      return e && c.alternate === null && (c.flags |= 2), c;
    }
    function o(c, a, f, y) {
      return a === null || a.tag !== 6 ? (a = $l(f, c.mode, y), a.return = c, a) : (a = l(a, f), a.return = c, a);
    }
    function s(c, a, f, y) {
      var E = f.type;
      return E === Mn ? m(c, a, f.props.children, y, f.key) : a !== null && (a.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xe && _o(E) === a.type) ? (y = l(a, f.props), y.ref = dt(c, a, f), y.return = c, y) : (y = Lr(f.type, f.key, f.props, null, c.mode, y), y.ref = dt(c, a, f), y.return = c, y);
    }
    function d(c, a, f, y) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== f.containerInfo || a.stateNode.implementation !== f.implementation ? (a = Kl(f, c.mode, y), a.return = c, a) : (a = l(a, f.children || []), a.return = c, a);
    }
    function m(c, a, f, y, E) {
      return a === null || a.tag !== 7 ? (a = Sn(f, c.mode, y, E), a.return = c, a) : (a = l(a, f), a.return = c, a);
    }
    function v(c, a, f) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = $l("" + a, c.mode, f), a.return = c, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case nr:
            return f = Lr(a.type, a.key, a.props, null, c.mode, f), f.ref = dt(c, null, a), f.return = c, f;
          case Rn:
            return a = Kl(a, c.mode, f), a.return = c, a;
          case Xe:
            var y = a._init;
            return v(c, y(a._payload), f);
        }
        if (yt(a) || st(a)) return a = Sn(a, c.mode, f, null), a.return = c, a;
        hr(c, a);
      }
      return null;
    }
    function p(c, a, f, y) {
      var E = a !== null ? a.key : null;
      if (typeof f == "string" && f !== "" || typeof f == "number") return E !== null ? null : o(c, a, "" + f, y);
      if (typeof f == "object" && f !== null) {
        switch (f.$$typeof) {
          case nr:
            return f.key === E ? s(c, a, f, y) : null;
          case Rn:
            return f.key === E ? d(c, a, f, y) : null;
          case Xe:
            return E = f._init, p(c, a, E(f._payload), y);
        }
        if (yt(f) || st(f)) return E !== null ? null : m(c, a, f, y, null);
        hr(c, f);
      }
      return null;
    }
    function g(c, a, f, y, E) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return c = c.get(f) || null, o(a, c, "" + y, E);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case nr:
            return c = c.get(y.key === null ? f : y.key) || null, s(a, c, y, E);
          case Rn:
            return c = c.get(y.key === null ? f : y.key) || null, d(a, c, y, E);
          case Xe:
            var C = y._init;
            return g(c, a, f, C(y._payload), E);
        }
        if (yt(y) || st(y)) return c = c.get(f) || null, m(a, c, y, E, null);
        hr(a, y);
      }
      return null;
    }
    function k3(c, a, f, y) {
      for (var E = null, C = null, x = a, _ = a = 0, W = null; x !== null && _ < f.length; _++) {
        x.index > _ ? (W = x, x = null) : W = x.sibling;
        var P = p(c, x, f[_], y);
        if (P === null) {
          x === null && (x = W);
          break;
        }
        e && x && P.alternate === null && n(c, x), a = i(P, a, _), C === null ? E = P : C.sibling = P, C = P, x = W;
      }
      if (_ === f.length) return t(c, x), D && vn(c, _), E;
      if (x === null) {
        for (; _ < f.length; _++) x = v(c, f[_], y), x !== null && (a = i(x, a, _), C === null ? E = x : C.sibling = x, C = x);
        return D && vn(c, _), E;
      }
      for (x = r(c, x); _ < f.length; _++) W = g(x, c, _, f[_], y), W !== null && (e && W.alternate !== null && x.delete(W.key === null ? _ : W.key), a = i(W, a, _), C === null ? E = W : C.sibling = W, C = W);
      return e && x.forEach(function($e3) {
        return n(c, $e3);
      }), D && vn(c, _), E;
    }
    function S(c, a, f, y) {
      var E = st(f);
      if (typeof E != "function") throw Error(h3(150));
      if (f = E.call(f), f == null) throw Error(h3(151));
      for (var C = E = null, x = a, _ = a = 0, W = null, P = f.next(); x !== null && !P.done; _++, P = f.next()) {
        x.index > _ ? (W = x, x = null) : W = x.sibling;
        var $e3 = p(c, x, P.value, y);
        if ($e3 === null) {
          x === null && (x = W);
          break;
        }
        e && x && $e3.alternate === null && n(c, x), a = i($e3, a, _), C === null ? E = $e3 : C.sibling = $e3, C = $e3, x = W;
      }
      if (P.done) return t(c, x), D && vn(c, _), E;
      if (x === null) {
        for (; !P.done; _++, P = f.next()) P = v(c, P.value, y), P !== null && (a = i(P, a, _), C === null ? E = P : C.sibling = P, C = P);
        return D && vn(c, _), E;
      }
      for (x = r(c, x); !P.done; _++, P = f.next()) P = g(x, c, _, P.value, y), P !== null && (e && P.alternate !== null && x.delete(P.key === null ? _ : P.key), a = i(P, a, _), C === null ? E = P : C.sibling = P, C = P);
      return e && x.forEach(function(ba) {
        return n(c, ba);
      }), D && vn(c, _), E;
    }
    function U3(c, a, f, y) {
      if (typeof f == "object" && f !== null && f.type === Mn && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
        switch (f.$$typeof) {
          case nr:
            e: {
              for (var E = f.key, C = a; C !== null; ) {
                if (C.key === E) {
                  if (E = f.type, E === Mn) {
                    if (C.tag === 7) {
                      t(c, C.sibling), a = l(C, f.props.children), a.return = c, c = a;
                      break e;
                    }
                  } else if (C.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xe && _o(E) === C.type) {
                    t(c, C.sibling), a = l(C, f.props), a.ref = dt(c, C, f), a.return = c, c = a;
                    break e;
                  }
                  t(c, C);
                  break;
                } else n(c, C);
                C = C.sibling;
              }
              f.type === Mn ? (a = Sn(f.props.children, c.mode, y, f.key), a.return = c, c = a) : (y = Lr(f.type, f.key, f.props, null, c.mode, y), y.ref = dt(c, a, f), y.return = c, c = y);
            }
            return u(c);
          case Rn:
            e: {
              for (C = f.key; a !== null; ) {
                if (a.key === C) if (a.tag === 4 && a.stateNode.containerInfo === f.containerInfo && a.stateNode.implementation === f.implementation) {
                  t(c, a.sibling), a = l(a, f.children || []), a.return = c, c = a;
                  break e;
                } else {
                  t(c, a);
                  break;
                }
                else n(c, a);
                a = a.sibling;
              }
              a = Kl(f, c.mode, y), a.return = c, c = a;
            }
            return u(c);
          case Xe:
            return C = f._init, U3(c, a, C(f._payload), y);
        }
        if (yt(f)) return k3(c, a, f, y);
        if (st(f)) return S(c, a, f, y);
        hr(c, f);
      }
      return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, a !== null && a.tag === 6 ? (t(c, a.sibling), a = l(a, f), a.return = c, c = a) : (t(c, a), a = $l(f, c.mode, y), a.return = c, c = a), u(c)) : t(c, a);
    }
    return U3;
  }
  var qn = Gs(true), Zs = Gs(false), Wr = dn(null), Qr = null, An = null, lu = null;
  function iu() {
    lu = An = Qr = null;
  }
  function uu(e) {
    var n = Wr.current;
    M3(Wr), e._currentValue = n;
  }
  function Ei(e, n, t) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, r !== null && (r.childLanes |= n)) : r !== null && (r.childLanes & n) !== n && (r.childLanes |= n), e === t) break;
      e = e.return;
    }
  }
  function Yn(e, n) {
    Qr = e, lu = An = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & n) !== 0 && (le3 = true), e.firstContext = null);
  }
  function we3(e) {
    var n = e._currentValue;
    if (lu !== e) if (e = { context: e, memoizedValue: n, next: null }, An === null) {
      if (Qr === null) throw Error(h3(308));
      An = e, Qr.dependencies = { lanes: 0, firstContext: e };
    } else An = An.next = e;
    return n;
  }
  var gn = null;
  function ou(e) {
    gn === null ? gn = [e] : gn.push(e);
  }
  function Js(e, n, t, r) {
    var l = n.interleaved;
    return l === null ? (t.next = t, ou(n)) : (t.next = l.next, l.next = t), n.interleaved = t, He3(e, r);
  }
  function He3(e, n) {
    e.lanes |= n;
    var t = e.alternate;
    for (t !== null && (t.lanes |= n), t = e, e = e.return; e !== null; ) e.childLanes |= n, t = e.alternate, t !== null && (t.childLanes |= n), t = e, e = e.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ge = false;
  function su(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function qs(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ve3(e, n) {
    return { eventTime: e, lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function ln(e, n, t) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (N & 2) !== 0) {
      var l = r.pending;
      return l === null ? n.next = n : (n.next = l.next, l.next = n), r.pending = n, He3(e, t);
    }
    return l = r.interleaved, l === null ? (n.next = n, ou(r)) : (n.next = l.next, l.next = n), r.interleaved = n, He3(e, t);
  }
  function Cr(e, n, t) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (t & 4194240) !== 0)) {
      var r = n.lanes;
      r &= e.pendingLanes, t |= r, n.lanes = t, Yi(e, t);
    }
  }
  function No(e, n) {
    var t = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, t === r)) {
      var l = null, i = null;
      if (t = t.firstBaseUpdate, t !== null) {
        do {
          var u = { eventTime: t.eventTime, lane: t.lane, tag: t.tag, payload: t.payload, callback: t.callback, next: null };
          i === null ? l = i = u : i = i.next = u, t = t.next;
        } while (t !== null);
        i === null ? l = i = n : i = i.next = n;
      } else l = i = n;
      t = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = t;
      return;
    }
    e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = n : e.next = n, t.lastBaseUpdate = n;
  }
  function $r(e, n, t, r) {
    var l = e.updateQueue;
    Ge = false;
    var i = l.firstBaseUpdate, u = l.lastBaseUpdate, o = l.shared.pending;
    if (o !== null) {
      l.shared.pending = null;
      var s = o, d = s.next;
      s.next = null, u === null ? i = d : u.next = d, u = s;
      var m = e.alternate;
      m !== null && (m = m.updateQueue, o = m.lastBaseUpdate, o !== u && (o === null ? m.firstBaseUpdate = d : o.next = d, m.lastBaseUpdate = s));
    }
    if (i !== null) {
      var v = l.baseState;
      u = 0, m = d = s = null, o = i;
      do {
        var p = o.lane, g = o.eventTime;
        if ((r & p) === p) {
          m !== null && (m = m.next = { eventTime: g, lane: 0, tag: o.tag, payload: o.payload, callback: o.callback, next: null });
          e: {
            var k3 = e, S = o;
            switch (p = n, g = t, S.tag) {
              case 1:
                if (k3 = S.payload, typeof k3 == "function") {
                  v = k3.call(g, v, p);
                  break e;
                }
                v = k3;
                break e;
              case 3:
                k3.flags = k3.flags & -65537 | 128;
              case 0:
                if (k3 = S.payload, p = typeof k3 == "function" ? k3.call(g, v, p) : k3, p == null) break e;
                v = I({}, v, p);
                break e;
              case 2:
                Ge = true;
            }
          }
          o.callback !== null && o.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [o] : p.push(o));
        } else g = { eventTime: g, lane: p, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, m === null ? (d = m = g, s = v) : m = m.next = g, u |= p;
        if (o = o.next, o === null) {
          if (o = l.shared.pending, o === null) break;
          p = o, o = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
        }
      } while (true);
      if (m === null && (s = v), l.baseState = s, l.firstBaseUpdate = d, l.lastBaseUpdate = m, n = l.shared.interleaved, n !== null) {
        l = n;
        do
          u |= l.lane, l = l.next;
        while (l !== n);
      } else i === null && (l.shared.lanes = 0);
      _n |= u, e.lanes = u, e.memoizedState = v;
    }
  }
  function Po(e, n, t) {
    if (e = n.effects, n.effects = null, e !== null) for (n = 0; n < e.length; n++) {
      var r = e[n], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = t, typeof l != "function") throw Error(h3(191, l));
        l.call(r);
      }
    }
  }
  var Gt = {}, Oe3 = dn(Gt), At = dn(Gt), Bt = dn(Gt);
  function wn(e) {
    if (e === Gt) throw Error(h3(174));
    return e;
  }
  function au(e, n) {
    switch (T(Bt, n), T(At, e), T(Oe3, Gt), e = n.nodeType, e) {
      case 9:
      case 11:
        n = (n = n.documentElement) ? n.namespaceURI : ti(null, "");
        break;
      default:
        e = e === 8 ? n.parentNode : n, n = e.namespaceURI || null, e = e.tagName, n = ti(n, e);
    }
    M3(Oe3), T(Oe3, n);
  }
  function bn() {
    M3(Oe3), M3(At), M3(Bt);
  }
  function bs(e) {
    wn(Bt.current);
    var n = wn(Oe3.current), t = ti(n, e.type);
    n !== t && (T(At, e), T(Oe3, t));
  }
  function cu(e) {
    At.current === e && (M3(Oe3), M3(At));
  }
  var O = dn(0);
  function Kr(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var t = n.memoizedState;
        if (t !== null && (t = t.dehydrated, t === null || t.data === "$?" || t.data === "$!")) return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Vl = [];
  function fu() {
    for (var e = 0; e < Vl.length; e++) Vl[e]._workInProgressVersionPrimary = null;
    Vl.length = 0;
  }
  var xr = Qe.ReactCurrentDispatcher, Al = Qe.ReactCurrentBatchConfig, xn = 0, F3 = null, B3 = null, Q = null, Yr = false, _t = false, Ht = 0, Df = 0;
  function Z() {
    throw Error(h3(321));
  }
  function du(e, n) {
    if (n === null) return false;
    for (var t = 0; t < n.length && t < e.length; t++) if (!ze3(e[t], n[t])) return false;
    return true;
  }
  function pu(e, n, t, r, l, i) {
    if (xn = i, F3 = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, xr.current = e === null || e.memoizedState === null ? jf : Uf, e = t(r, l), _t) {
      i = 0;
      do {
        if (_t = false, Ht = 0, 25 <= i) throw Error(h3(301));
        i += 1, Q = B3 = null, n.updateQueue = null, xr.current = Vf, e = t(r, l);
      } while (_t);
    }
    if (xr.current = Xr, n = B3 !== null && B3.next !== null, xn = 0, Q = B3 = F3 = null, Yr = false, n) throw Error(h3(300));
    return e;
  }
  function mu() {
    var e = Ht !== 0;
    return Ht = 0, e;
  }
  function Re3() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Q === null ? F3.memoizedState = Q = e : Q = Q.next = e, Q;
  }
  function ke3() {
    if (B3 === null) {
      var e = F3.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = B3.next;
    var n = Q === null ? F3.memoizedState : Q.next;
    if (n !== null) Q = n, B3 = e;
    else {
      if (e === null) throw Error(h3(310));
      B3 = e, e = { memoizedState: B3.memoizedState, baseState: B3.baseState, baseQueue: B3.baseQueue, queue: B3.queue, next: null }, Q === null ? F3.memoizedState = Q = e : Q = Q.next = e;
    }
    return Q;
  }
  function Wt(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Bl(e) {
    var n = ke3(), t = n.queue;
    if (t === null) throw Error(h3(311));
    t.lastRenderedReducer = e;
    var r = B3, l = r.baseQueue, i = t.pending;
    if (i !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = i.next, i.next = u;
      }
      r.baseQueue = l = i, t.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var o = u = null, s = null, d = i;
      do {
        var m = d.lane;
        if ((xn & m) === m) s !== null && (s = s.next = { lane: 0, action: d.action, hasEagerState: d.hasEagerState, eagerState: d.eagerState, next: null }), r = d.hasEagerState ? d.eagerState : e(r, d.action);
        else {
          var v = { lane: m, action: d.action, hasEagerState: d.hasEagerState, eagerState: d.eagerState, next: null };
          s === null ? (o = s = v, u = r) : s = s.next = v, F3.lanes |= m, _n |= m;
        }
        d = d.next;
      } while (d !== null && d !== i);
      s === null ? u = r : s.next = o, ze3(r, n.memoizedState) || (le3 = true), n.memoizedState = r, n.baseState = u, n.baseQueue = s, t.lastRenderedState = r;
    }
    if (e = t.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, F3.lanes |= i, _n |= i, l = l.next;
      while (l !== e);
    } else l === null && (t.lanes = 0);
    return [n.memoizedState, t.dispatch];
  }
  function Hl(e) {
    var n = ke3(), t = n.queue;
    if (t === null) throw Error(h3(311));
    t.lastRenderedReducer = e;
    var r = t.dispatch, l = t.pending, i = n.memoizedState;
    if (l !== null) {
      t.pending = null;
      var u = l = l.next;
      do
        i = e(i, u.action), u = u.next;
      while (u !== l);
      ze3(i, n.memoizedState) || (le3 = true), n.memoizedState = i, n.baseQueue === null && (n.baseState = i), t.lastRenderedState = i;
    }
    return [i, r];
  }
  function ea() {
  }
  function na(e, n) {
    var t = F3, r = ke3(), l = n(), i = !ze3(r.memoizedState, l);
    if (i && (r.memoizedState = l, le3 = true), r = r.queue, vu(la.bind(null, t, r, e), [e]), r.getSnapshot !== n || i || Q !== null && Q.memoizedState.tag & 1) {
      if (t.flags |= 2048, Qt(9, ra.bind(null, t, r, l, n), void 0, null), $ === null) throw Error(h3(349));
      (xn & 30) !== 0 || ta(t, n, l);
    }
    return l;
  }
  function ta(e, n, t) {
    e.flags |= 16384, e = { getSnapshot: n, value: t }, n = F3.updateQueue, n === null ? (n = { lastEffect: null, stores: null }, F3.updateQueue = n, n.stores = [e]) : (t = n.stores, t === null ? n.stores = [e] : t.push(e));
  }
  function ra(e, n, t, r) {
    n.value = t, n.getSnapshot = r, ia(n) && ua(e);
  }
  function la(e, n, t) {
    return t(function() {
      ia(n) && ua(e);
    });
  }
  function ia(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var t = n();
      return !ze3(e, t);
    } catch {
      return true;
    }
  }
  function ua(e) {
    var n = He3(e, 1);
    n !== null && Pe3(n, e, 1, -1);
  }
  function zo(e) {
    var n = Re3();
    return typeof e == "function" && (e = e()), n.memoizedState = n.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Wt, lastRenderedState: e }, n.queue = e, e = e.dispatch = If.bind(null, F3, e), [n.memoizedState, e];
  }
  function Qt(e, n, t, r) {
    return e = { tag: e, create: n, destroy: t, deps: r, next: null }, n = F3.updateQueue, n === null ? (n = { lastEffect: null, stores: null }, F3.updateQueue = n, n.lastEffect = e.next = e) : (t = n.lastEffect, t === null ? n.lastEffect = e.next = e : (r = t.next, t.next = e, e.next = r, n.lastEffect = e)), e;
  }
  function oa() {
    return ke3().memoizedState;
  }
  function _r(e, n, t, r) {
    var l = Re3();
    F3.flags |= e, l.memoizedState = Qt(1 | n, t, void 0, r === void 0 ? null : r);
  }
  function ul(e, n, t, r) {
    var l = ke3();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (B3 !== null) {
      var u = B3.memoizedState;
      if (i = u.destroy, r !== null && du(r, u.deps)) {
        l.memoizedState = Qt(n, t, i, r);
        return;
      }
    }
    F3.flags |= e, l.memoizedState = Qt(1 | n, t, i, r);
  }
  function Lo(e, n) {
    return _r(8390656, 8, e, n);
  }
  function vu(e, n) {
    return ul(2048, 8, e, n);
  }
  function sa(e, n) {
    return ul(4, 2, e, n);
  }
  function aa(e, n) {
    return ul(4, 4, e, n);
  }
  function ca(e, n) {
    if (typeof n == "function") return e = e(), n(e), function() {
      n(null);
    };
    if (n != null) return e = e(), n.current = e, function() {
      n.current = null;
    };
  }
  function fa(e, n, t) {
    return t = t != null ? t.concat([e]) : null, ul(4, 4, ca.bind(null, n, e), t);
  }
  function hu() {
  }
  function da(e, n) {
    var t = ke3();
    n = n === void 0 ? null : n;
    var r = t.memoizedState;
    return r !== null && n !== null && du(n, r[1]) ? r[0] : (t.memoizedState = [e, n], e);
  }
  function pa(e, n) {
    var t = ke3();
    n = n === void 0 ? null : n;
    var r = t.memoizedState;
    return r !== null && n !== null && du(n, r[1]) ? r[0] : (e = e(), t.memoizedState = [e, n], e);
  }
  function ma(e, n, t) {
    return (xn & 21) === 0 ? (e.baseState && (e.baseState = false, le3 = true), e.memoizedState = t) : (ze3(t, n) || (t = ws(), F3.lanes |= t, _n |= t, e.baseState = true), n);
  }
  function Of(e, n) {
    var t = z3;
    z3 = t !== 0 && 4 > t ? t : 4, e(true);
    var r = Al.transition;
    Al.transition = {};
    try {
      e(false), n();
    } finally {
      z3 = t, Al.transition = r;
    }
  }
  function va() {
    return ke3().memoizedState;
  }
  function Ff(e, n, t) {
    var r = on(e);
    if (t = { lane: r, action: t, hasEagerState: false, eagerState: null, next: null }, ha(e)) ya(n, t);
    else if (t = Js(e, n, t, r), t !== null) {
      var l = ne();
      Pe3(t, e, r, l), ga(t, n, r);
    }
  }
  function If(e, n, t) {
    var r = on(e), l = { lane: r, action: t, hasEagerState: false, eagerState: null, next: null };
    if (ha(e)) ya(n, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = n.lastRenderedReducer, i !== null)) try {
        var u = n.lastRenderedState, o = i(u, t);
        if (l.hasEagerState = true, l.eagerState = o, ze3(o, u)) {
          var s = n.interleaved;
          s === null ? (l.next = l, ou(n)) : (l.next = s.next, s.next = l), n.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      t = Js(e, n, l, r), t !== null && (l = ne(), Pe3(t, e, r, l), ga(t, n, r));
    }
  }
  function ha(e) {
    var n = e.alternate;
    return e === F3 || n !== null && n === F3;
  }
  function ya(e, n) {
    _t = Yr = true;
    var t = e.pending;
    t === null ? n.next = n : (n.next = t.next, t.next = n), e.pending = n;
  }
  function ga(e, n, t) {
    if ((t & 4194240) !== 0) {
      var r = n.lanes;
      r &= e.pendingLanes, t |= r, n.lanes = t, Yi(e, t);
    }
  }
  var Xr = { readContext: we3, useCallback: Z, useContext: Z, useEffect: Z, useImperativeHandle: Z, useInsertionEffect: Z, useLayoutEffect: Z, useMemo: Z, useReducer: Z, useRef: Z, useState: Z, useDebugValue: Z, useDeferredValue: Z, useTransition: Z, useMutableSource: Z, useSyncExternalStore: Z, useId: Z, unstable_isNewReconciler: false }, jf = { readContext: we3, useCallback: function(e, n) {
    return Re3().memoizedState = [e, n === void 0 ? null : n], e;
  }, useContext: we3, useEffect: Lo, useImperativeHandle: function(e, n, t) {
    return t = t != null ? t.concat([e]) : null, _r(4194308, 4, ca.bind(null, n, e), t);
  }, useLayoutEffect: function(e, n) {
    return _r(4194308, 4, e, n);
  }, useInsertionEffect: function(e, n) {
    return _r(4, 2, e, n);
  }, useMemo: function(e, n) {
    var t = Re3();
    return n = n === void 0 ? null : n, e = e(), t.memoizedState = [e, n], e;
  }, useReducer: function(e, n, t) {
    var r = Re3();
    return n = t !== void 0 ? t(n) : n, r.memoizedState = r.baseState = n, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: n }, r.queue = e, e = e.dispatch = Ff.bind(null, F3, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var n = Re3();
    return e = { current: e }, n.memoizedState = e;
  }, useState: zo, useDebugValue: hu, useDeferredValue: function(e) {
    return Re3().memoizedState = e;
  }, useTransition: function() {
    var e = zo(false), n = e[0];
    return e = Of.bind(null, e[1]), Re3().memoizedState = e, [n, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, n, t) {
    var r = F3, l = Re3();
    if (D) {
      if (t === void 0) throw Error(h3(407));
      t = t();
    } else {
      if (t = n(), $ === null) throw Error(h3(349));
      (xn & 30) !== 0 || ta(r, n, t);
    }
    l.memoizedState = t;
    var i = { value: t, getSnapshot: n };
    return l.queue = i, Lo(la.bind(null, r, i, e), [e]), r.flags |= 2048, Qt(9, ra.bind(null, r, i, t, n), void 0, null), t;
  }, useId: function() {
    var e = Re3(), n = $.identifierPrefix;
    if (D) {
      var t = Ue3, r = je3;
      t = (r & ~(1 << 32 - Ne3(r) - 1)).toString(32) + t, n = ":" + n + "R" + t, t = Ht++, 0 < t && (n += "H" + t.toString(32)), n += ":";
    } else t = Df++, n = ":" + n + "r" + t.toString(32) + ":";
    return e.memoizedState = n;
  }, unstable_isNewReconciler: false }, Uf = { readContext: we3, useCallback: da, useContext: we3, useEffect: vu, useImperativeHandle: fa, useInsertionEffect: sa, useLayoutEffect: aa, useMemo: pa, useReducer: Bl, useRef: oa, useState: function() {
    return Bl(Wt);
  }, useDebugValue: hu, useDeferredValue: function(e) {
    var n = ke3();
    return ma(n, B3.memoizedState, e);
  }, useTransition: function() {
    var e = Bl(Wt)[0], n = ke3().memoizedState;
    return [e, n];
  }, useMutableSource: ea, useSyncExternalStore: na, useId: va, unstable_isNewReconciler: false }, Vf = { readContext: we3, useCallback: da, useContext: we3, useEffect: vu, useImperativeHandle: fa, useInsertionEffect: sa, useLayoutEffect: aa, useMemo: pa, useReducer: Hl, useRef: oa, useState: function() {
    return Hl(Wt);
  }, useDebugValue: hu, useDeferredValue: function(e) {
    var n = ke3();
    return B3 === null ? n.memoizedState = e : ma(n, B3.memoizedState, e);
  }, useTransition: function() {
    var e = Hl(Wt)[0], n = ke3().memoizedState;
    return [e, n];
  }, useMutableSource: ea, useSyncExternalStore: na, useId: va, unstable_isNewReconciler: false };
  function Ce3(e, n) {
    if (e && e.defaultProps) {
      n = I({}, n), e = e.defaultProps;
      for (var t in e) n[t] === void 0 && (n[t] = e[t]);
      return n;
    }
    return n;
  }
  function Ci(e, n, t, r) {
    n = e.memoizedState, t = t(r, n), t = t == null ? n : I({}, n, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var ol = { isMounted: function(e) {
    return (e = e._reactInternals) ? zn(e) === e : false;
  }, enqueueSetState: function(e, n, t) {
    e = e._reactInternals;
    var r = ne(), l = on(e), i = Ve3(r, l);
    i.payload = n, t != null && (i.callback = t), n = ln(e, i, l), n !== null && (Pe3(n, e, l, r), Cr(n, e, l));
  }, enqueueReplaceState: function(e, n, t) {
    e = e._reactInternals;
    var r = ne(), l = on(e), i = Ve3(r, l);
    i.tag = 1, i.payload = n, t != null && (i.callback = t), n = ln(e, i, l), n !== null && (Pe3(n, e, l, r), Cr(n, e, l));
  }, enqueueForceUpdate: function(e, n) {
    e = e._reactInternals;
    var t = ne(), r = on(e), l = Ve3(t, r);
    l.tag = 2, n != null && (l.callback = n), n = ln(e, l, r), n !== null && (Pe3(n, e, r, t), Cr(n, e, r));
  } };
  function To(e, n, t, r, l, i, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : n.prototype && n.prototype.isPureReactComponent ? !It(t, r) || !It(l, i) : true;
  }
  function wa(e, n, t) {
    var r = false, l = cn, i = n.contextType;
    return typeof i == "object" && i !== null ? i = we3(i) : (l = ue(n) ? En : b.current, r = n.contextTypes, i = (r = r != null) ? Zn(e, l) : cn), n = new n(t, i), e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ol, e.stateNode = n, n._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), n;
  }
  function Ro(e, n, t, r) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(t, r), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(t, r), n.state !== e && ol.enqueueReplaceState(n, n.state, null);
  }
  function xi(e, n, t, r) {
    var l = e.stateNode;
    l.props = t, l.state = e.memoizedState, l.refs = {}, su(e);
    var i = n.contextType;
    typeof i == "object" && i !== null ? l.context = we3(i) : (i = ue(n) ? En : b.current, l.context = Zn(e, i)), l.state = e.memoizedState, i = n.getDerivedStateFromProps, typeof i == "function" && (Ci(e, n, i, t), l.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (n = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), n !== l.state && ol.enqueueReplaceState(l, l.state, null), $r(e, t, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function et(e, n) {
    try {
      var t = "", r = n;
      do
        t += mc(r), r = r.return;
      while (r);
      var l = t;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: n, stack: l, digest: null };
  }
  function Wl(e, n, t) {
    return { value: e, source: null, stack: t ?? null, digest: n ?? null };
  }
  function _i(e, n) {
    try {
      console.error(n.value);
    } catch (t) {
      setTimeout(function() {
        throw t;
      });
    }
  }
  var Af = typeof WeakMap == "function" ? WeakMap : Map;
  function ka(e, n, t) {
    t = Ve3(-1, t), t.tag = 3, t.payload = { element: null };
    var r = n.value;
    return t.callback = function() {
      Zr || (Zr = true, Fi = r), _i(e, n);
    }, t;
  }
  function Sa(e, n, t) {
    t = Ve3(-1, t), t.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = n.value;
      t.payload = function() {
        return r(l);
      }, t.callback = function() {
        _i(e, n);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      _i(e, n), typeof r != "function" && (un === null ? un = /* @__PURE__ */ new Set([this]) : un.add(this));
      var u = n.stack;
      this.componentDidCatch(n.value, { componentStack: u !== null ? u : "" });
    }), t;
  }
  function Mo(e, n, t) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Af();
      var l = /* @__PURE__ */ new Set();
      r.set(n, l);
    } else l = r.get(n), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(n, l));
    l.has(t) || (l.add(t), e = ed.bind(null, e, n, t), n.then(e, e));
  }
  function Do(e) {
    do {
      var n;
      if ((n = e.tag === 13) && (n = e.memoizedState, n = n !== null ? n.dehydrated !== null : true), n) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Oo(e, n, t, r, l) {
    return (e.mode & 1) === 0 ? (e === n ? e.flags |= 65536 : (e.flags |= 128, t.flags |= 131072, t.flags &= -52805, t.tag === 1 && (t.alternate === null ? t.tag = 17 : (n = Ve3(-1, 1), n.tag = 2, ln(t, n, 1))), t.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Bf = Qe.ReactCurrentOwner, le3 = false;
  function ee(e, n, t, r) {
    n.child = e === null ? Zs(n, null, t, r) : qn(n, e.child, t, r);
  }
  function Fo(e, n, t, r, l) {
    t = t.render;
    var i = n.ref;
    return Yn(n, l), r = pu(e, n, t, r, i, l), t = mu(), e !== null && !le3 ? (n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~l, We3(e, n, l)) : (D && t && nu(n), n.flags |= 1, ee(e, n, r, l), n.child);
  }
  function Io(e, n, t, r, l) {
    if (e === null) {
      var i = t.type;
      return typeof i == "function" && !xu(i) && i.defaultProps === void 0 && t.compare === null && t.defaultProps === void 0 ? (n.tag = 15, n.type = i, Ea(e, n, i, r, l)) : (e = Lr(t.type, null, r, n, n.mode, l), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var u = i.memoizedProps;
      if (t = t.compare, t = t !== null ? t : It, t(u, r) && e.ref === n.ref) return We3(e, n, l);
    }
    return n.flags |= 1, e = sn(i, r), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Ea(e, n, t, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (It(i, r) && e.ref === n.ref) if (le3 = false, n.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (le3 = true);
      else return n.lanes = e.lanes, We3(e, n, l);
    }
    return Ni(e, n, t, r, l);
  }
  function Ca(e, n, t) {
    var r = n.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((n.mode & 1) === 0) n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, T(Hn, se), se |= t;
    else {
      if ((t & 1073741824) === 0) return e = i !== null ? i.baseLanes | t : t, n.lanes = n.childLanes = 1073741824, n.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, n.updateQueue = null, T(Hn, se), se |= e, null;
      n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : t, T(Hn, se), se |= r;
    }
    else i !== null ? (r = i.baseLanes | t, n.memoizedState = null) : r = t, T(Hn, se), se |= r;
    return ee(e, n, l, t), n.child;
  }
  function xa(e, n) {
    var t = n.ref;
    (e === null && t !== null || e !== null && e.ref !== t) && (n.flags |= 512, n.flags |= 2097152);
  }
  function Ni(e, n, t, r, l) {
    var i = ue(t) ? En : b.current;
    return i = Zn(n, i), Yn(n, l), t = pu(e, n, t, r, i, l), r = mu(), e !== null && !le3 ? (n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~l, We3(e, n, l)) : (D && r && nu(n), n.flags |= 1, ee(e, n, t, l), n.child);
  }
  function jo(e, n, t, r, l) {
    if (ue(t)) {
      var i = true;
      Ar(n);
    } else i = false;
    if (Yn(n, l), n.stateNode === null) Nr(e, n), wa(n, t, r), xi(n, t, r, l), r = true;
    else if (e === null) {
      var u = n.stateNode, o = n.memoizedProps;
      u.props = o;
      var s = u.context, d = t.contextType;
      typeof d == "object" && d !== null ? d = we3(d) : (d = ue(t) ? En : b.current, d = Zn(n, d));
      var m = t.getDerivedStateFromProps, v = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      v || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== r || s !== d) && Ro(n, u, r, d), Ge = false;
      var p = n.memoizedState;
      u.state = p, $r(n, r, u, l), s = n.memoizedState, o !== r || p !== s || ie.current || Ge ? (typeof m == "function" && (Ci(n, t, m, r), s = n.memoizedState), (o = Ge || To(n, t, o, r, p, s, d)) ? (v || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = r, n.memoizedState = s), u.props = r, u.state = s, u.context = d, r = o) : (typeof u.componentDidMount == "function" && (n.flags |= 4194308), r = false);
    } else {
      u = n.stateNode, qs(e, n), o = n.memoizedProps, d = n.type === n.elementType ? o : Ce3(n.type, o), u.props = d, v = n.pendingProps, p = u.context, s = t.contextType, typeof s == "object" && s !== null ? s = we3(s) : (s = ue(t) ? En : b.current, s = Zn(n, s));
      var g = t.getDerivedStateFromProps;
      (m = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== v || p !== s) && Ro(n, u, r, s), Ge = false, p = n.memoizedState, u.state = p, $r(n, r, u, l);
      var k3 = n.memoizedState;
      o !== v || p !== k3 || ie.current || Ge ? (typeof g == "function" && (Ci(n, t, g, r), k3 = n.memoizedState), (d = Ge || To(n, t, d, r, p, k3, s) || false) ? (m || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, k3, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, k3, s)), typeof u.componentDidUpdate == "function" && (n.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n.flags |= 1024), n.memoizedProps = r, n.memoizedState = k3), u.props = r, u.state = k3, u.context = s, r = d) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (n.flags |= 1024), r = false);
    }
    return Pi(e, n, t, r, i, l);
  }
  function Pi(e, n, t, r, l, i) {
    xa(e, n);
    var u = (n.flags & 128) !== 0;
    if (!r && !u) return l && Eo(n, t, false), We3(e, n, i);
    r = n.stateNode, Bf.current = n;
    var o = u && typeof t.getDerivedStateFromError != "function" ? null : r.render();
    return n.flags |= 1, e !== null && u ? (n.child = qn(n, e.child, null, i), n.child = qn(n, null, o, i)) : ee(e, n, o, i), n.memoizedState = r.state, l && Eo(n, t, true), n.child;
  }
  function _a(e) {
    var n = e.stateNode;
    n.pendingContext ? So(e, n.pendingContext, n.pendingContext !== n.context) : n.context && So(e, n.context, false), au(e, n.containerInfo);
  }
  function Uo(e, n, t, r, l) {
    return Jn(), ru(l), n.flags |= 256, ee(e, n, t, r), n.child;
  }
  var zi = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Li(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Na(e, n, t) {
    var r = n.pendingProps, l = O.current, i = false, u = (n.flags & 128) !== 0, o;
    if ((o = u) || (o = e !== null && e.memoizedState === null ? false : (l & 2) !== 0), o ? (i = true, n.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), T(O, l & 1), e === null) return Si(n), e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((n.mode & 1) === 0 ? n.lanes = 1 : e.data === "$!" ? n.lanes = 8 : n.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = n.mode, i = n.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = cl(u, r, 0, null), e = Sn(e, r, t, null), i.return = n, e.return = n, i.sibling = e, n.child = i, n.child.memoizedState = Li(t), n.memoizedState = zi, e) : yu(n, u));
    if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return Hf(e, n, u, r, o, l, t);
    if (i) {
      i = r.fallback, u = n.mode, l = e.child, o = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && n.child !== l ? (r = n.child, r.childLanes = 0, r.pendingProps = s, n.deletions = null) : (r = sn(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? i = sn(o, i) : (i = Sn(i, u, t, null), i.flags |= 2), i.return = n, r.return = n, r.sibling = i, n.child = r, r = i, i = n.child, u = e.child.memoizedState, u = u === null ? Li(t) : { baseLanes: u.baseLanes | t, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~t, n.memoizedState = zi, r;
    }
    return i = e.child, e = i.sibling, r = sn(i, { mode: "visible", children: r.children }), (n.mode & 1) === 0 && (r.lanes = t), r.return = n, r.sibling = null, e !== null && (t = n.deletions, t === null ? (n.deletions = [e], n.flags |= 16) : t.push(e)), n.child = r, n.memoizedState = null, r;
  }
  function yu(e, n) {
    return n = cl({ mode: "visible", children: n }, e.mode, 0, null), n.return = e, e.child = n;
  }
  function yr(e, n, t, r) {
    return r !== null && ru(r), qn(n, e.child, null, t), e = yu(n, n.pendingProps.children), e.flags |= 2, n.memoizedState = null, e;
  }
  function Hf(e, n, t, r, l, i, u) {
    if (t) return n.flags & 256 ? (n.flags &= -257, r = Wl(Error(h3(422))), yr(e, n, u, r)) : n.memoizedState !== null ? (n.child = e.child, n.flags |= 128, null) : (i = r.fallback, l = n.mode, r = cl({ mode: "visible", children: r.children }, l, 0, null), i = Sn(i, l, u, null), i.flags |= 2, r.return = n, i.return = n, r.sibling = i, n.child = r, (n.mode & 1) !== 0 && qn(n, e.child, null, u), n.child.memoizedState = Li(u), n.memoizedState = zi, i);
    if ((n.mode & 1) === 0) return yr(e, n, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
      return r = o, i = Error(h3(419)), r = Wl(i, r, void 0), yr(e, n, u, r);
    }
    if (o = (u & e.childLanes) !== 0, le3 || o) {
      if (r = $, r !== null) {
        switch (u & -u) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, He3(e, l), Pe3(r, e, l, -1));
      }
      return Cu(), r = Wl(Error(h3(421))), yr(e, n, u, r);
    }
    return l.data === "$?" ? (n.flags |= 128, n.child = e.child, n = nd.bind(null, e), l._reactRetry = n, null) : (e = i.treeContext, ae3 = rn(l.nextSibling), ce = n, D = true, _e3 = null, e !== null && (ve3[he3++] = je3, ve3[he3++] = Ue3, ve3[he3++] = Cn, je3 = e.id, Ue3 = e.overflow, Cn = n), n = yu(n, r.children), n.flags |= 4096, n);
  }
  function Vo(e, n, t) {
    e.lanes |= n;
    var r = e.alternate;
    r !== null && (r.lanes |= n), Ei(e.return, n, t);
  }
  function Ql(e, n, t, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: n, rendering: null, renderingStartTime: 0, last: r, tail: t, tailMode: l } : (i.isBackwards = n, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = t, i.tailMode = l);
  }
  function Pa(e, n, t) {
    var r = n.pendingProps, l = r.revealOrder, i = r.tail;
    if (ee(e, n, r.children, t), r = O.current, (r & 2) !== 0) r = r & 1 | 2, n.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = n.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Vo(e, t, n);
        else if (e.tag === 19) Vo(e, t, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (T(O, r), (n.mode & 1) === 0) n.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (t = n.child, l = null; t !== null; ) e = t.alternate, e !== null && Kr(e) === null && (l = t), t = t.sibling;
        t = l, t === null ? (l = n.child, n.child = null) : (l = t.sibling, t.sibling = null), Ql(n, false, l, t, i);
        break;
      case "backwards":
        for (t = null, l = n.child, n.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Kr(e) === null) {
            n.child = l;
            break;
          }
          e = l.sibling, l.sibling = t, t = l, l = e;
        }
        Ql(n, true, t, null, i);
        break;
      case "together":
        Ql(n, false, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function Nr(e, n) {
    (n.mode & 1) === 0 && e !== null && (e.alternate = null, n.alternate = null, n.flags |= 2);
  }
  function We3(e, n, t) {
    if (e !== null && (n.dependencies = e.dependencies), _n |= n.lanes, (t & n.childLanes) === 0) return null;
    if (e !== null && n.child !== e.child) throw Error(h3(153));
    if (n.child !== null) {
      for (e = n.child, t = sn(e, e.pendingProps), n.child = t, t.return = n; e.sibling !== null; ) e = e.sibling, t = t.sibling = sn(e, e.pendingProps), t.return = n;
      t.sibling = null;
    }
    return n.child;
  }
  function Wf(e, n, t) {
    switch (n.tag) {
      case 3:
        _a(n), Jn();
        break;
      case 5:
        bs(n);
        break;
      case 1:
        ue(n.type) && Ar(n);
        break;
      case 4:
        au(n, n.stateNode.containerInfo);
        break;
      case 10:
        var r = n.type._context, l = n.memoizedProps.value;
        T(Wr, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = n.memoizedState, r !== null) return r.dehydrated !== null ? (T(O, O.current & 1), n.flags |= 128, null) : (t & n.child.childLanes) !== 0 ? Na(e, n, t) : (T(O, O.current & 1), e = We3(e, n, t), e !== null ? e.sibling : null);
        T(O, O.current & 1);
        break;
      case 19:
        if (r = (t & n.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Pa(e, n, t);
          n.flags |= 128;
        }
        if (l = n.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), T(O, O.current), r) break;
        return null;
      case 22:
      case 23:
        return n.lanes = 0, Ca(e, n, t);
    }
    return We3(e, n, t);
  }
  var za, Ti, La, Ta;
  za = function(e, n) {
    for (var t = n.child; t !== null; ) {
      if (t.tag === 5 || t.tag === 6) e.appendChild(t.stateNode);
      else if (t.tag !== 4 && t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === n) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === n) return;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  };
  Ti = function() {
  };
  La = function(e, n, t, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = n.stateNode, wn(Oe3.current);
      var i = null;
      switch (t) {
        case "input":
          l = ql(e, l), r = ql(e, r), i = [];
          break;
        case "select":
          l = I({}, l, { value: void 0 }), r = I({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = ni(e, l), r = ni(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ur);
      }
      ri(t, r);
      var u;
      t = null;
      for (d in l) if (!r.hasOwnProperty(d) && l.hasOwnProperty(d) && l[d] != null) if (d === "style") {
        var o = l[d];
        for (u in o) o.hasOwnProperty(u) && (t || (t = {}), t[u] = "");
      } else d !== "dangerouslySetInnerHTML" && d !== "children" && d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (Lt.hasOwnProperty(d) ? i || (i = []) : (i = i || []).push(d, null));
      for (d in r) {
        var s = r[d];
        if (o = l?.[d], r.hasOwnProperty(d) && s !== o && (s != null || o != null)) if (d === "style") if (o) {
          for (u in o) !o.hasOwnProperty(u) || s && s.hasOwnProperty(u) || (t || (t = {}), t[u] = "");
          for (u in s) s.hasOwnProperty(u) && o[u] !== s[u] && (t || (t = {}), t[u] = s[u]);
        } else t || (i || (i = []), i.push(d, t)), t = s;
        else d === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (i = i || []).push(d, s)) : d === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(d, "" + s) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && (Lt.hasOwnProperty(d) ? (s != null && d === "onScroll" && R("scroll", e), i || o === s || (i = [])) : (i = i || []).push(d, s));
      }
      t && (i = i || []).push("style", t);
      var d = i;
      (n.updateQueue = d) && (n.flags |= 4);
    }
  };
  Ta = function(e, n, t, r) {
    t !== r && (n.flags |= 4);
  };
  function pt(e, n) {
    if (!D) switch (e.tailMode) {
      case "hidden":
        n = e.tail;
        for (var t = null; n !== null; ) n.alternate !== null && (t = n), n = n.sibling;
        t === null ? e.tail = null : t.sibling = null;
        break;
      case "collapsed":
        t = e.tail;
        for (var r = null; t !== null; ) t.alternate !== null && (r = t), t = t.sibling;
        r === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function J(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, t = 0, r = 0;
    if (n) for (var l = e.child; l !== null; ) t |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) t |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = t, n;
  }
  function Qf(e, n, t) {
    var r = n.pendingProps;
    switch (tu(n), n.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return J(n), null;
      case 1:
        return ue(n.type) && Vr(), J(n), null;
      case 3:
        return r = n.stateNode, bn(), M3(ie), M3(b), fu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (vr(n) ? n.flags |= 4 : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, _e3 !== null && (Ui(_e3), _e3 = null))), Ti(e, n), J(n), null;
      case 5:
        cu(n);
        var l = wn(Bt.current);
        if (t = n.type, e !== null && n.stateNode != null) La(e, n, t, r, l), e.ref !== n.ref && (n.flags |= 512, n.flags |= 2097152);
        else {
          if (!r) {
            if (n.stateNode === null) throw Error(h3(166));
            return J(n), null;
          }
          if (e = wn(Oe3.current), vr(n)) {
            r = n.stateNode, t = n.type;
            var i = n.memoizedProps;
            switch (r[Me3] = n, r[Vt] = i, e = (n.mode & 1) !== 0, t) {
              case "dialog":
                R("cancel", r), R("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                R("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < wt.length; l++) R(wt[l], r);
                break;
              case "source":
                R("error", r);
                break;
              case "img":
              case "image":
              case "link":
                R("error", r), R("load", r);
                break;
              case "details":
                R("toggle", r);
                break;
              case "input":
                Ku(r, i), R("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, R("invalid", r);
                break;
              case "textarea":
                Xu(r, i), R("invalid", r);
            }
            ri(t, i), l = null;
            for (var u in i) if (i.hasOwnProperty(u)) {
              var o = i[u];
              u === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== true && mr(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== true && mr(r.textContent, o, e), l = ["children", "" + o]) : Lt.hasOwnProperty(u) && o != null && u === "onScroll" && R("scroll", r);
            }
            switch (t) {
              case "input":
                tr(r), Yu(r, i, true);
                break;
              case "textarea":
                tr(r), Gu(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Ur);
            }
            r = l, n.updateQueue = r, r !== null && (n.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ls(t)), e === "http://www.w3.org/1999/xhtml" ? t === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(t, { is: r.is }) : (e = u.createElement(t), t === "select" && (u = e, r.multiple ? u.multiple = true : r.size && (u.size = r.size))) : e = u.createElementNS(e, t), e[Me3] = n, e[Vt] = r, za(e, n, false, false), n.stateNode = e;
            e: {
              switch (u = li(t, r), t) {
                case "dialog":
                  R("cancel", e), R("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  R("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < wt.length; l++) R(wt[l], e);
                  l = r;
                  break;
                case "source":
                  R("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  R("error", e), R("load", e), l = r;
                  break;
                case "details":
                  R("toggle", e), l = r;
                  break;
                case "input":
                  Ku(e, r), l = ql(e, r), R("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = I({}, r, { value: void 0 }), R("invalid", e);
                  break;
                case "textarea":
                  Xu(e, r), l = ni(e, r), R("invalid", e);
                  break;
                default:
                  l = r;
              }
              ri(t, l), o = l;
              for (i in o) if (o.hasOwnProperty(i)) {
                var s = o[i];
                i === "style" ? os(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && is(e, s)) : i === "children" ? typeof s == "string" ? (t !== "textarea" || s !== "") && Tt(e, s) : typeof s == "number" && Tt(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Lt.hasOwnProperty(i) ? s != null && i === "onScroll" && R("scroll", e) : s != null && Bi(e, i, s, u));
              }
              switch (t) {
                case "input":
                  tr(e), Yu(e, r, false);
                  break;
                case "textarea":
                  tr(e), Gu(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + an(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Wn(e, !!r.multiple, i, false) : r.defaultValue != null && Wn(e, !!r.multiple, r.defaultValue, true);
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ur);
              }
              switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = true;
                  break e;
                default:
                  r = false;
              }
            }
            r && (n.flags |= 4);
          }
          n.ref !== null && (n.flags |= 512, n.flags |= 2097152);
        }
        return J(n), null;
      case 6:
        if (e && n.stateNode != null) Ta(e, n, e.memoizedProps, r);
        else {
          if (typeof r != "string" && n.stateNode === null) throw Error(h3(166));
          if (t = wn(Bt.current), wn(Oe3.current), vr(n)) {
            if (r = n.stateNode, t = n.memoizedProps, r[Me3] = n, (i = r.nodeValue !== t) && (e = ce, e !== null)) switch (e.tag) {
              case 3:
                mr(r.nodeValue, t, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== true && mr(r.nodeValue, t, (e.mode & 1) !== 0);
            }
            i && (n.flags |= 4);
          } else r = (t.nodeType === 9 ? t : t.ownerDocument).createTextNode(r), r[Me3] = n, n.stateNode = r;
        }
        return J(n), null;
      case 13:
        if (M3(O), r = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (D && ae3 !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0) Xs(), Jn(), n.flags |= 98560, i = false;
          else if (i = vr(n), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(h3(318));
              if (i = n.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(h3(317));
              i[Me3] = n;
            } else Jn(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            J(n), i = false;
          } else _e3 !== null && (Ui(_e3), _e3 = null), i = true;
          if (!i) return n.flags & 65536 ? n : null;
        }
        return (n.flags & 128) !== 0 ? (n.lanes = t, n) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (n.child.flags |= 8192, (n.mode & 1) !== 0 && (e === null || (O.current & 1) !== 0 ? H3 === 0 && (H3 = 3) : Cu())), n.updateQueue !== null && (n.flags |= 4), J(n), null);
      case 4:
        return bn(), Ti(e, n), e === null && jt(n.stateNode.containerInfo), J(n), null;
      case 10:
        return uu(n.type._context), J(n), null;
      case 17:
        return ue(n.type) && Vr(), J(n), null;
      case 19:
        if (M3(O), i = n.memoizedState, i === null) return J(n), null;
        if (r = (n.flags & 128) !== 0, u = i.rendering, u === null) if (r) pt(i, false);
        else {
          if (H3 !== 0 || e !== null && (e.flags & 128) !== 0) for (e = n.child; e !== null; ) {
            if (u = Kr(e), u !== null) {
              for (n.flags |= 128, pt(i, false), r = u.updateQueue, r !== null && (n.updateQueue = r, n.flags |= 4), n.subtreeFlags = 0, r = t, t = n.child; t !== null; ) i = t, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), t = t.sibling;
              return T(O, O.current & 1 | 2), n.child;
            }
            e = e.sibling;
          }
          i.tail !== null && V() > nt && (n.flags |= 128, r = true, pt(i, false), n.lanes = 4194304);
        }
        else {
          if (!r) if (e = Kr(u), e !== null) {
            if (n.flags |= 128, r = true, t = e.updateQueue, t !== null && (n.updateQueue = t, n.flags |= 4), pt(i, true), i.tail === null && i.tailMode === "hidden" && !u.alternate && !D) return J(n), null;
          } else 2 * V() - i.renderingStartTime > nt && t !== 1073741824 && (n.flags |= 128, r = true, pt(i, false), n.lanes = 4194304);
          i.isBackwards ? (u.sibling = n.child, n.child = u) : (t = i.last, t !== null ? t.sibling = u : n.child = u, i.last = u);
        }
        return i.tail !== null ? (n = i.tail, i.rendering = n, i.tail = n.sibling, i.renderingStartTime = V(), n.sibling = null, t = O.current, T(O, r ? t & 1 | 2 : t & 1), n) : (J(n), null);
      case 22:
      case 23:
        return Eu(), r = n.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (n.flags |= 8192), r && (n.mode & 1) !== 0 ? (se & 1073741824) !== 0 && (J(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : J(n), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(h3(156, n.tag));
  }
  function $f(e, n) {
    switch (tu(n), n.tag) {
      case 1:
        return ue(n.type) && Vr(), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return bn(), M3(ie), M3(b), fu(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 5:
        return cu(n), null;
      case 13:
        if (M3(O), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null) throw Error(h3(340));
          Jn();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return M3(O), null;
      case 4:
        return bn(), null;
      case 10:
        return uu(n.type._context), null;
      case 22:
      case 23:
        return Eu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var gr = false, q3 = false, Kf = typeof WeakSet == "function" ? WeakSet : Set, w3 = null;
  function Bn(e, n) {
    var t = e.ref;
    if (t !== null) if (typeof t == "function") try {
      t(null);
    } catch (r) {
      j(e, n, r);
    }
    else t.current = null;
  }
  function Ri(e, n, t) {
    try {
      t();
    } catch (r) {
      j(e, n, r);
    }
  }
  var Ao = false;
  function Yf(e, n) {
    if (mi = Fr, e = Fs(), eu(e)) {
      if ("selectionStart" in e) var t = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        t = (t = e.ownerDocument) && t.defaultView || window;
        var r = t.getSelection && t.getSelection();
        if (r && r.rangeCount !== 0) {
          t = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            t.nodeType, i.nodeType;
          } catch {
            t = null;
            break e;
          }
          var u = 0, o = -1, s = -1, d = 0, m = 0, v = e, p = null;
          n: for (; ; ) {
            for (var g; v !== t || l !== 0 && v.nodeType !== 3 || (o = u + l), v !== i || r !== 0 && v.nodeType !== 3 || (s = u + r), v.nodeType === 3 && (u += v.nodeValue.length), (g = v.firstChild) !== null; ) p = v, v = g;
            for (; ; ) {
              if (v === e) break n;
              if (p === t && ++d === l && (o = u), p === i && ++m === r && (s = u), (g = v.nextSibling) !== null) break;
              v = p, p = v.parentNode;
            }
            v = g;
          }
          t = o === -1 || s === -1 ? null : { start: o, end: s };
        } else t = null;
      }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (vi = { focusedElem: e, selectionRange: t }, Fr = false, w3 = n; w3 !== null; ) if (n = w3, e = n.child, (n.subtreeFlags & 1028) !== 0 && e !== null) e.return = n, w3 = e;
    else for (; w3 !== null; ) {
      n = w3;
      try {
        var k3 = n.alternate;
        if ((n.flags & 1024) !== 0) switch (n.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (k3 !== null) {
              var S = k3.memoizedProps, U3 = k3.memoizedState, c = n.stateNode, a = c.getSnapshotBeforeUpdate(n.elementType === n.type ? S : Ce3(n.type, S), U3);
              c.__reactInternalSnapshotBeforeUpdate = a;
            }
            break;
          case 3:
            var f = n.stateNode.containerInfo;
            f.nodeType === 1 ? f.textContent = "" : f.nodeType === 9 && f.documentElement && f.removeChild(f.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(h3(163));
        }
      } catch (y) {
        j(n, n.return, y);
      }
      if (e = n.sibling, e !== null) {
        e.return = n.return, w3 = e;
        break;
      }
      w3 = n.return;
    }
    return k3 = Ao, Ao = false, k3;
  }
  function Nt(e, n, t) {
    var r = n.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && Ri(n, t, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function sl(e, n) {
    if (n = n.updateQueue, n = n !== null ? n.lastEffect : null, n !== null) {
      var t = n = n.next;
      do {
        if ((t.tag & e) === e) {
          var r = t.create;
          t.destroy = r();
        }
        t = t.next;
      } while (t !== n);
    }
  }
  function Mi(e) {
    var n = e.ref;
    if (n !== null) {
      var t = e.stateNode;
      switch (e.tag) {
        case 5:
          e = t;
          break;
        default:
          e = t;
      }
      typeof n == "function" ? n(e) : n.current = e;
    }
  }
  function Ra(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Ra(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && (delete n[Me3], delete n[Vt], delete n[gi], delete n[Lf], delete n[Tf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Ma(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Bo(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ma(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Di(e, n, t) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, n ? t.nodeType === 8 ? t.parentNode.insertBefore(e, n) : t.insertBefore(e, n) : (t.nodeType === 8 ? (n = t.parentNode, n.insertBefore(e, t)) : (n = t, n.appendChild(e)), t = t._reactRootContainer, t != null || n.onclick !== null || (n.onclick = Ur));
    else if (r !== 4 && (e = e.child, e !== null)) for (Di(e, n, t), e = e.sibling; e !== null; ) Di(e, n, t), e = e.sibling;
  }
  function Oi(e, n, t) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, n ? t.insertBefore(e, n) : t.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Oi(e, n, t), e = e.sibling; e !== null; ) Oi(e, n, t), e = e.sibling;
  }
  var K = null, xe3 = false;
  function Ye(e, n, t) {
    for (t = t.child; t !== null; ) Da(e, n, t), t = t.sibling;
  }
  function Da(e, n, t) {
    if (De3 && typeof De3.onCommitFiberUnmount == "function") try {
      De3.onCommitFiberUnmount(el, t);
    } catch {
    }
    switch (t.tag) {
      case 5:
        q3 || Bn(t, n);
      case 6:
        var r = K, l = xe3;
        K = null, Ye(e, n, t), K = r, xe3 = l, K !== null && (xe3 ? (e = K, t = t.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(t) : e.removeChild(t)) : K.removeChild(t.stateNode));
        break;
      case 18:
        K !== null && (xe3 ? (e = K, t = t.stateNode, e.nodeType === 8 ? jl(e.parentNode, t) : e.nodeType === 1 && jl(e, t), Ot(e)) : jl(K, t.stateNode));
        break;
      case 4:
        r = K, l = xe3, K = t.stateNode.containerInfo, xe3 = true, Ye(e, n, t), K = r, xe3 = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!q3 && (r = t.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, u = i.destroy;
            i = i.tag, u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Ri(t, n, u), l = l.next;
          } while (l !== r);
        }
        Ye(e, n, t);
        break;
      case 1:
        if (!q3 && (Bn(t, n), r = t.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = t.memoizedProps, r.state = t.memoizedState, r.componentWillUnmount();
        } catch (o) {
          j(t, n, o);
        }
        Ye(e, n, t);
        break;
      case 21:
        Ye(e, n, t);
        break;
      case 22:
        t.mode & 1 ? (q3 = (r = q3) || t.memoizedState !== null, Ye(e, n, t), q3 = r) : Ye(e, n, t);
        break;
      default:
        Ye(e, n, t);
    }
  }
  function Ho(e) {
    var n = e.updateQueue;
    if (n !== null) {
      e.updateQueue = null;
      var t = e.stateNode;
      t === null && (t = e.stateNode = new Kf()), n.forEach(function(r) {
        var l = td.bind(null, e, r);
        t.has(r) || (t.add(r), r.then(l, l));
      });
    }
  }
  function Ee3(e, n) {
    var t = n.deletions;
    if (t !== null) for (var r = 0; r < t.length; r++) {
      var l = t[r];
      try {
        var i = e, u = n, o = u;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 5:
              K = o.stateNode, xe3 = false;
              break e;
            case 3:
              K = o.stateNode.containerInfo, xe3 = true;
              break e;
            case 4:
              K = o.stateNode.containerInfo, xe3 = true;
              break e;
          }
          o = o.return;
        }
        if (K === null) throw Error(h3(160));
        Da(i, u, l), K = null, xe3 = false;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (d) {
        j(l, n, d);
      }
    }
    if (n.subtreeFlags & 12854) for (n = n.child; n !== null; ) Oa(n, e), n = n.sibling;
  }
  function Oa(e, n) {
    var t = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Ee3(n, e), Te3(e), r & 4) {
          try {
            Nt(3, e, e.return), sl(3, e);
          } catch (S) {
            j(e, e.return, S);
          }
          try {
            Nt(5, e, e.return);
          } catch (S) {
            j(e, e.return, S);
          }
        }
        break;
      case 1:
        Ee3(n, e), Te3(e), r & 512 && t !== null && Bn(t, t.return);
        break;
      case 5:
        if (Ee3(n, e), Te3(e), r & 512 && t !== null && Bn(t, t.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Tt(l, "");
          } catch (S) {
            j(e, e.return, S);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, u = t !== null ? t.memoizedProps : i, o = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            o === "input" && i.type === "radio" && i.name != null && ts(l, i), li(o, u);
            var d = li(o, i);
            for (u = 0; u < s.length; u += 2) {
              var m = s[u], v = s[u + 1];
              m === "style" ? os(l, v) : m === "dangerouslySetInnerHTML" ? is(l, v) : m === "children" ? Tt(l, v) : Bi(l, m, v, d);
            }
            switch (o) {
              case "input":
                bl(l, i);
                break;
              case "textarea":
                rs(l, i);
                break;
              case "select":
                var p = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var g = i.value;
                g != null ? Wn(l, !!i.multiple, g, false) : p !== !!i.multiple && (i.defaultValue != null ? Wn(l, !!i.multiple, i.defaultValue, true) : Wn(l, !!i.multiple, i.multiple ? [] : "", false));
            }
            l[Vt] = i;
          } catch (S) {
            j(e, e.return, S);
          }
        }
        break;
      case 6:
        if (Ee3(n, e), Te3(e), r & 4) {
          if (e.stateNode === null) throw Error(h3(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (S) {
            j(e, e.return, S);
          }
        }
        break;
      case 3:
        if (Ee3(n, e), Te3(e), r & 4 && t !== null && t.memoizedState.isDehydrated) try {
          Ot(n.containerInfo);
        } catch (S) {
          j(e, e.return, S);
        }
        break;
      case 4:
        Ee3(n, e), Te3(e);
        break;
      case 13:
        Ee3(n, e), Te3(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (ku = V())), r & 4 && Ho(e);
        break;
      case 22:
        if (m = t !== null && t.memoizedState !== null, e.mode & 1 ? (q3 = (d = q3) || m, Ee3(n, e), q3 = d) : Ee3(n, e), Te3(e), r & 8192) {
          if (d = e.memoizedState !== null, (e.stateNode.isHidden = d) && !m && (e.mode & 1) !== 0) for (w3 = e, m = e.child; m !== null; ) {
            for (v = w3 = m; w3 !== null; ) {
              switch (p = w3, g = p.child, p.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nt(4, p, p.return);
                  break;
                case 1:
                  Bn(p, p.return);
                  var k3 = p.stateNode;
                  if (typeof k3.componentWillUnmount == "function") {
                    r = p, t = p.return;
                    try {
                      n = r, k3.props = n.memoizedProps, k3.state = n.memoizedState, k3.componentWillUnmount();
                    } catch (S) {
                      j(r, t, S);
                    }
                  }
                  break;
                case 5:
                  Bn(p, p.return);
                  break;
                case 22:
                  if (p.memoizedState !== null) {
                    Qo(v);
                    continue;
                  }
              }
              g !== null ? (g.return = p, w3 = g) : Qo(v);
            }
            m = m.sibling;
          }
          e: for (m = null, v = e; ; ) {
            if (v.tag === 5) {
              if (m === null) {
                m = v;
                try {
                  l = v.stateNode, d ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = v.stateNode, s = v.memoizedProps.style, u = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = us("display", u));
                } catch (S) {
                  j(e, e.return, S);
                }
              }
            } else if (v.tag === 6) {
              if (m === null) try {
                v.stateNode.nodeValue = d ? "" : v.memoizedProps;
              } catch (S) {
                j(e, e.return, S);
              }
            } else if ((v.tag !== 22 && v.tag !== 23 || v.memoizedState === null || v === e) && v.child !== null) {
              v.child.return = v, v = v.child;
              continue;
            }
            if (v === e) break e;
            for (; v.sibling === null; ) {
              if (v.return === null || v.return === e) break e;
              m === v && (m = null), v = v.return;
            }
            m === v && (m = null), v.sibling.return = v.return, v = v.sibling;
          }
        }
        break;
      case 19:
        Ee3(n, e), Te3(e), r & 4 && Ho(e);
        break;
      case 21:
        break;
      default:
        Ee3(n, e), Te3(e);
    }
  }
  function Te3(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        e: {
          for (var t = e.return; t !== null; ) {
            if (Ma(t)) {
              var r = t;
              break e;
            }
            t = t.return;
          }
          throw Error(h3(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Tt(l, ""), r.flags &= -33);
            var i = Bo(e);
            Oi(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, o = Bo(e);
            Di(e, o, u);
            break;
          default:
            throw Error(h3(161));
        }
      } catch (s) {
        j(e, e.return, s);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Xf(e, n, t) {
    w3 = e, Fa(e, n, t);
  }
  function Fa(e, n, t) {
    for (var r = (e.mode & 1) !== 0; w3 !== null; ) {
      var l = w3, i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || gr;
        if (!u) {
          var o = l.alternate, s = o !== null && o.memoizedState !== null || q3;
          o = gr;
          var d = q3;
          if (gr = u, (q3 = s) && !d) for (w3 = l; w3 !== null; ) u = w3, s = u.child, u.tag === 22 && u.memoizedState !== null ? $o(l) : s !== null ? (s.return = u, w3 = s) : $o(l);
          for (; i !== null; ) w3 = i, Fa(i, n, t), i = i.sibling;
          w3 = l, gr = o, q3 = d;
        }
        Wo(e, n, t);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, w3 = i) : Wo(e, n, t);
    }
  }
  function Wo(e) {
    for (; w3 !== null; ) {
      var n = w3;
      if ((n.flags & 8772) !== 0) {
        var t = n.alternate;
        try {
          if ((n.flags & 8772) !== 0) switch (n.tag) {
            case 0:
            case 11:
            case 15:
              q3 || sl(5, n);
              break;
            case 1:
              var r = n.stateNode;
              if (n.flags & 4 && !q3) if (t === null) r.componentDidMount();
              else {
                var l = n.elementType === n.type ? t.memoizedProps : Ce3(n.type, t.memoizedProps);
                r.componentDidUpdate(l, t.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = n.updateQueue;
              i !== null && Po(n, i, r);
              break;
            case 3:
              var u = n.updateQueue;
              if (u !== null) {
                if (t = null, n.child !== null) switch (n.child.tag) {
                  case 5:
                    t = n.child.stateNode;
                    break;
                  case 1:
                    t = n.child.stateNode;
                }
                Po(n, u, t);
              }
              break;
            case 5:
              var o = n.stateNode;
              if (t === null && n.flags & 4) {
                t = o;
                var s = n.memoizedProps;
                switch (n.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && t.focus();
                    break;
                  case "img":
                    s.src && (t.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (n.memoizedState === null) {
                var d = n.alternate;
                if (d !== null) {
                  var m = d.memoizedState;
                  if (m !== null) {
                    var v = m.dehydrated;
                    v !== null && Ot(v);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(h3(163));
          }
          q3 || n.flags & 512 && Mi(n);
        } catch (p) {
          j(n, n.return, p);
        }
      }
      if (n === e) {
        w3 = null;
        break;
      }
      if (t = n.sibling, t !== null) {
        t.return = n.return, w3 = t;
        break;
      }
      w3 = n.return;
    }
  }
  function Qo(e) {
    for (; w3 !== null; ) {
      var n = w3;
      if (n === e) {
        w3 = null;
        break;
      }
      var t = n.sibling;
      if (t !== null) {
        t.return = n.return, w3 = t;
        break;
      }
      w3 = n.return;
    }
  }
  function $o(e) {
    for (; w3 !== null; ) {
      var n = w3;
      try {
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            var t = n.return;
            try {
              sl(4, n);
            } catch (s) {
              j(n, t, s);
            }
            break;
          case 1:
            var r = n.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = n.return;
              try {
                r.componentDidMount();
              } catch (s) {
                j(n, l, s);
              }
            }
            var i = n.return;
            try {
              Mi(n);
            } catch (s) {
              j(n, i, s);
            }
            break;
          case 5:
            var u = n.return;
            try {
              Mi(n);
            } catch (s) {
              j(n, u, s);
            }
        }
      } catch (s) {
        j(n, n.return, s);
      }
      if (n === e) {
        w3 = null;
        break;
      }
      var o = n.sibling;
      if (o !== null) {
        o.return = n.return, w3 = o;
        break;
      }
      w3 = n.return;
    }
  }
  var Gf = Math.ceil, Gr = Qe.ReactCurrentDispatcher, gu = Qe.ReactCurrentOwner, ge3 = Qe.ReactCurrentBatchConfig, N = 0, $ = null, A3 = null, Y = 0, se = 0, Hn = dn(0), H3 = 0, $t = null, _n = 0, al = 0, wu = 0, Pt = null, re = null, ku = 0, nt = 1 / 0, Fe3 = null, Zr = false, Fi = null, un = null, wr = false, be3 = null, Jr = 0, zt = 0, Ii = null, Pr = -1, zr = 0;
  function ne() {
    return (N & 6) !== 0 ? V() : Pr !== -1 ? Pr : Pr = V();
  }
  function on(e) {
    return (e.mode & 1) === 0 ? 1 : (N & 2) !== 0 && Y !== 0 ? Y & -Y : Mf.transition !== null ? (zr === 0 && (zr = ws()), zr) : (e = z3, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ns(e.type)), e);
  }
  function Pe3(e, n, t, r) {
    if (50 < zt) throw zt = 0, Ii = null, Error(h3(185));
    Kt(e, t, r), ((N & 2) === 0 || e !== $) && (e === $ && ((N & 2) === 0 && (al |= t), H3 === 4 && Je(e, Y)), oe(e, r), t === 1 && N === 0 && (n.mode & 1) === 0 && (nt = V() + 500, il && pn()));
  }
  function oe(e, n) {
    var t = e.callbackNode;
    Dc(e, n);
    var r = Or(e, e === $ ? Y : 0);
    if (r === 0) t !== null && qu(t), e.callbackNode = null, e.callbackPriority = 0;
    else if (n = r & -r, e.callbackPriority !== n) {
      if (t != null && qu(t), n === 1) e.tag === 0 ? Rf(Ko.bind(null, e)) : $s(Ko.bind(null, e)), Pf(function() {
        (N & 6) === 0 && pn();
      }), t = null;
      else {
        switch (ks(r)) {
          case 1:
            t = Ki;
            break;
          case 4:
            t = ys;
            break;
          case 16:
            t = Dr;
            break;
          case 536870912:
            t = gs;
            break;
          default:
            t = Dr;
        }
        t = Wa(t, Ia.bind(null, e));
      }
      e.callbackPriority = n, e.callbackNode = t;
    }
  }
  function Ia(e, n) {
    if (Pr = -1, zr = 0, (N & 6) !== 0) throw Error(h3(327));
    var t = e.callbackNode;
    if (Xn() && e.callbackNode !== t) return null;
    var r = Or(e, e === $ ? Y : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || n) n = qr(e, r);
    else {
      n = r;
      var l = N;
      N |= 2;
      var i = Ua();
      ($ !== e || Y !== n) && (Fe3 = null, nt = V() + 500, kn(e, n));
      do
        try {
          qf();
          break;
        } catch (o) {
          ja(e, o);
        }
      while (true);
      iu(), Gr.current = i, N = l, A3 !== null ? n = 0 : ($ = null, Y = 0, n = H3);
    }
    if (n !== 0) {
      if (n === 2 && (l = ai(e), l !== 0 && (r = l, n = ji(e, l))), n === 1) throw t = $t, kn(e, 0), Je(e, r), oe(e, V()), t;
      if (n === 6) Je(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Zf(l) && (n = qr(e, r), n === 2 && (i = ai(e), i !== 0 && (r = i, n = ji(e, i))), n === 1)) throw t = $t, kn(e, 0), Je(e, r), oe(e, V()), t;
        switch (e.finishedWork = l, e.finishedLanes = r, n) {
          case 0:
          case 1:
            throw Error(h3(345));
          case 2:
            hn(e, re, Fe3);
            break;
          case 3:
            if (Je(e, r), (r & 130023424) === r && (n = ku + 500 - V(), 10 < n)) {
              if (Or(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                ne(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = yi(hn.bind(null, e, re, Fe3), n);
              break;
            }
            hn(e, re, Fe3);
            break;
          case 4:
            if (Je(e, r), (r & 4194240) === r) break;
            for (n = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - Ne3(r);
              i = 1 << u, u = n[u], u > l && (l = u), r &= ~i;
            }
            if (r = l, r = V() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Gf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = yi(hn.bind(null, e, re, Fe3), r);
              break;
            }
            hn(e, re, Fe3);
            break;
          case 5:
            hn(e, re, Fe3);
            break;
          default:
            throw Error(h3(329));
        }
      }
    }
    return oe(e, V()), e.callbackNode === t ? Ia.bind(null, e) : null;
  }
  function ji(e, n) {
    var t = Pt;
    return e.current.memoizedState.isDehydrated && (kn(e, n).flags |= 256), e = qr(e, n), e !== 2 && (n = re, re = t, n !== null && Ui(n)), e;
  }
  function Ui(e) {
    re === null ? re = e : re.push.apply(re, e);
  }
  function Zf(e) {
    for (var n = e; ; ) {
      if (n.flags & 16384) {
        var t = n.updateQueue;
        if (t !== null && (t = t.stores, t !== null)) for (var r = 0; r < t.length; r++) {
          var l = t[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!ze3(i(), l)) return false;
          } catch {
            return false;
          }
        }
      }
      if (t = n.child, n.subtreeFlags & 16384 && t !== null) t.return = n, n = t;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return true;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return true;
  }
  function Je(e, n) {
    for (n &= ~wu, n &= ~al, e.suspendedLanes |= n, e.pingedLanes &= ~n, e = e.expirationTimes; 0 < n; ) {
      var t = 31 - Ne3(n), r = 1 << t;
      e[t] = -1, n &= ~r;
    }
  }
  function Ko(e) {
    if ((N & 6) !== 0) throw Error(h3(327));
    Xn();
    var n = Or(e, 0);
    if ((n & 1) === 0) return oe(e, V()), null;
    var t = qr(e, n);
    if (e.tag !== 0 && t === 2) {
      var r = ai(e);
      r !== 0 && (n = r, t = ji(e, r));
    }
    if (t === 1) throw t = $t, kn(e, 0), Je(e, n), oe(e, V()), t;
    if (t === 6) throw Error(h3(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = n, hn(e, re, Fe3), oe(e, V()), null;
  }
  function Su(e, n) {
    var t = N;
    N |= 1;
    try {
      return e(n);
    } finally {
      N = t, N === 0 && (nt = V() + 500, il && pn());
    }
  }
  function Nn(e) {
    be3 !== null && be3.tag === 0 && (N & 6) === 0 && Xn();
    var n = N;
    N |= 1;
    var t = ge3.transition, r = z3;
    try {
      if (ge3.transition = null, z3 = 1, e) return e();
    } finally {
      z3 = r, ge3.transition = t, N = n, (N & 6) === 0 && pn();
    }
  }
  function Eu() {
    se = Hn.current, M3(Hn);
  }
  function kn(e, n) {
    e.finishedWork = null, e.finishedLanes = 0;
    var t = e.timeoutHandle;
    if (t !== -1 && (e.timeoutHandle = -1, Nf(t)), A3 !== null) for (t = A3.return; t !== null; ) {
      var r = t;
      switch (tu(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Vr();
          break;
        case 3:
          bn(), M3(ie), M3(b), fu();
          break;
        case 5:
          cu(r);
          break;
        case 4:
          bn();
          break;
        case 13:
          M3(O);
          break;
        case 19:
          M3(O);
          break;
        case 10:
          uu(r.type._context);
          break;
        case 22:
        case 23:
          Eu();
      }
      t = t.return;
    }
    if ($ = e, A3 = e = sn(e.current, null), Y = se = n, H3 = 0, $t = null, wu = al = _n = 0, re = Pt = null, gn !== null) {
      for (n = 0; n < gn.length; n++) if (t = gn[n], r = t.interleaved, r !== null) {
        t.interleaved = null;
        var l = r.next, i = t.pending;
        if (i !== null) {
          var u = i.next;
          i.next = l, r.next = u;
        }
        t.pending = r;
      }
      gn = null;
    }
    return e;
  }
  function ja(e, n) {
    do {
      var t = A3;
      try {
        if (iu(), xr.current = Xr, Yr) {
          for (var r = F3.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Yr = false;
        }
        if (xn = 0, Q = B3 = F3 = null, _t = false, Ht = 0, gu.current = null, t === null || t.return === null) {
          H3 = 1, $t = n, A3 = null;
          break;
        }
        e: {
          var i = e, u = t.return, o = t, s = n;
          if (n = Y, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var d = s, m = o, v = m.tag;
            if ((m.mode & 1) === 0 && (v === 0 || v === 11 || v === 15)) {
              var p = m.alternate;
              p ? (m.updateQueue = p.updateQueue, m.memoizedState = p.memoizedState, m.lanes = p.lanes) : (m.updateQueue = null, m.memoizedState = null);
            }
            var g = Do(u);
            if (g !== null) {
              g.flags &= -257, Oo(g, u, o, i, n), g.mode & 1 && Mo(i, d, n), n = g, s = d;
              var k3 = n.updateQueue;
              if (k3 === null) {
                var S = /* @__PURE__ */ new Set();
                S.add(s), n.updateQueue = S;
              } else k3.add(s);
              break e;
            } else {
              if ((n & 1) === 0) {
                Mo(i, d, n), Cu();
                break e;
              }
              s = Error(h3(426));
            }
          } else if (D && o.mode & 1) {
            var U3 = Do(u);
            if (U3 !== null) {
              (U3.flags & 65536) === 0 && (U3.flags |= 256), Oo(U3, u, o, i, n), ru(et(s, o));
              break e;
            }
          }
          i = s = et(s, o), H3 !== 4 && (H3 = 2), Pt === null ? Pt = [i] : Pt.push(i), i = u;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, n &= -n, i.lanes |= n;
                var c = ka(i, s, n);
                No(i, c);
                break e;
              case 1:
                o = s;
                var a = i.type, f = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (un === null || !un.has(f)))) {
                  i.flags |= 65536, n &= -n, i.lanes |= n;
                  var y = Sa(i, o, n);
                  No(i, y);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Aa(t);
      } catch (E) {
        n = E, A3 === t && t !== null && (A3 = t = t.return);
        continue;
      }
      break;
    } while (true);
  }
  function Ua() {
    var e = Gr.current;
    return Gr.current = Xr, e === null ? Xr : e;
  }
  function Cu() {
    (H3 === 0 || H3 === 3 || H3 === 2) && (H3 = 4), $ === null || (_n & 268435455) === 0 && (al & 268435455) === 0 || Je($, Y);
  }
  function qr(e, n) {
    var t = N;
    N |= 2;
    var r = Ua();
    ($ !== e || Y !== n) && (Fe3 = null, kn(e, n));
    do
      try {
        Jf();
        break;
      } catch (l) {
        ja(e, l);
      }
    while (true);
    if (iu(), N = t, Gr.current = r, A3 !== null) throw Error(h3(261));
    return $ = null, Y = 0, H3;
  }
  function Jf() {
    for (; A3 !== null; ) Va(A3);
  }
  function qf() {
    for (; A3 !== null && !xc(); ) Va(A3);
  }
  function Va(e) {
    var n = Ha(e.alternate, e, se);
    e.memoizedProps = e.pendingProps, n === null ? Aa(e) : A3 = n, gu.current = null;
  }
  function Aa(e) {
    var n = e;
    do {
      var t = n.alternate;
      if (e = n.return, (n.flags & 32768) === 0) {
        if (t = Qf(t, n, se), t !== null) {
          A3 = t;
          return;
        }
      } else {
        if (t = $f(t, n), t !== null) {
          t.flags &= 32767, A3 = t;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          H3 = 6, A3 = null;
          return;
        }
      }
      if (n = n.sibling, n !== null) {
        A3 = n;
        return;
      }
      A3 = n = e;
    } while (n !== null);
    H3 === 0 && (H3 = 5);
  }
  function hn(e, n, t) {
    var r = z3, l = ge3.transition;
    try {
      ge3.transition = null, z3 = 1, bf(e, n, t, r);
    } finally {
      ge3.transition = l, z3 = r;
    }
    return null;
  }
  function bf(e, n, t, r) {
    do
      Xn();
    while (be3 !== null);
    if ((N & 6) !== 0) throw Error(h3(327));
    t = e.finishedWork;
    var l = e.finishedLanes;
    if (t === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, t === e.current) throw Error(h3(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = t.lanes | t.childLanes;
    if (Oc(e, i), e === $ && (A3 = $ = null, Y = 0), (t.subtreeFlags & 2064) === 0 && (t.flags & 2064) === 0 || wr || (wr = true, Wa(Dr, function() {
      return Xn(), null;
    })), i = (t.flags & 15990) !== 0, (t.subtreeFlags & 15990) !== 0 || i) {
      i = ge3.transition, ge3.transition = null;
      var u = z3;
      z3 = 1;
      var o = N;
      N |= 4, gu.current = null, Yf(e, t), Oa(t, e), Sf(vi), Fr = !!mi, vi = mi = null, e.current = t, Xf(t, e, l), _c(), N = o, z3 = u, ge3.transition = i;
    } else e.current = t;
    if (wr && (wr = false, be3 = e, Jr = l), i = e.pendingLanes, i === 0 && (un = null), zc(t.stateNode, r), oe(e, V()), n !== null) for (r = e.onRecoverableError, t = 0; t < n.length; t++) l = n[t], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Zr) throw Zr = false, e = Fi, Fi = null, e;
    return (Jr & 1) !== 0 && e.tag !== 0 && Xn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Ii ? zt++ : (zt = 0, Ii = e) : zt = 0, pn(), null;
  }
  function Xn() {
    if (be3 !== null) {
      var e = ks(Jr), n = ge3.transition, t = z3;
      try {
        if (ge3.transition = null, z3 = 16 > e ? 16 : e, be3 === null) var r = false;
        else {
          if (e = be3, be3 = null, Jr = 0, (N & 6) !== 0) throw Error(h3(331));
          var l = N;
          for (N |= 4, w3 = e.current; w3 !== null; ) {
            var i = w3, u = i.child;
            if ((w3.flags & 16) !== 0) {
              var o = i.deletions;
              if (o !== null) {
                for (var s = 0; s < o.length; s++) {
                  var d = o[s];
                  for (w3 = d; w3 !== null; ) {
                    var m = w3;
                    switch (m.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Nt(8, m, i);
                    }
                    var v = m.child;
                    if (v !== null) v.return = m, w3 = v;
                    else for (; w3 !== null; ) {
                      m = w3;
                      var p = m.sibling, g = m.return;
                      if (Ra(m), m === d) {
                        w3 = null;
                        break;
                      }
                      if (p !== null) {
                        p.return = g, w3 = p;
                        break;
                      }
                      w3 = g;
                    }
                  }
                }
                var k3 = i.alternate;
                if (k3 !== null) {
                  var S = k3.child;
                  if (S !== null) {
                    k3.child = null;
                    do {
                      var U3 = S.sibling;
                      S.sibling = null, S = U3;
                    } while (S !== null);
                  }
                }
                w3 = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && u !== null) u.return = i, w3 = u;
            else e: for (; w3 !== null; ) {
              if (i = w3, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Nt(9, i, i.return);
              }
              var c = i.sibling;
              if (c !== null) {
                c.return = i.return, w3 = c;
                break e;
              }
              w3 = i.return;
            }
          }
          var a = e.current;
          for (w3 = a; w3 !== null; ) {
            u = w3;
            var f = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && f !== null) f.return = u, w3 = f;
            else e: for (u = a; w3 !== null; ) {
              if (o = w3, (o.flags & 2048) !== 0) try {
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    sl(9, o);
                }
              } catch (E) {
                j(o, o.return, E);
              }
              if (o === u) {
                w3 = null;
                break e;
              }
              var y = o.sibling;
              if (y !== null) {
                y.return = o.return, w3 = y;
                break e;
              }
              w3 = o.return;
            }
          }
          if (N = l, pn(), De3 && typeof De3.onPostCommitFiberRoot == "function") try {
            De3.onPostCommitFiberRoot(el, e);
          } catch {
          }
          r = true;
        }
        return r;
      } finally {
        z3 = t, ge3.transition = n;
      }
    }
    return false;
  }
  function Yo(e, n, t) {
    n = et(t, n), n = ka(e, n, 1), e = ln(e, n, 1), n = ne(), e !== null && (Kt(e, 1, n), oe(e, n));
  }
  function j(e, n, t) {
    if (e.tag === 3) Yo(e, e, t);
    else for (; n !== null; ) {
      if (n.tag === 3) {
        Yo(n, e, t);
        break;
      } else if (n.tag === 1) {
        var r = n.stateNode;
        if (typeof n.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (un === null || !un.has(r))) {
          e = et(t, e), e = Sa(n, e, 1), n = ln(n, e, 1), e = ne(), n !== null && (Kt(n, 1, e), oe(n, e));
          break;
        }
      }
      n = n.return;
    }
  }
  function ed(e, n, t) {
    var r = e.pingCache;
    r !== null && r.delete(n), n = ne(), e.pingedLanes |= e.suspendedLanes & t, $ === e && (Y & t) === t && (H3 === 4 || H3 === 3 && (Y & 130023424) === Y && 500 > V() - ku ? kn(e, 0) : wu |= t), oe(e, n);
  }
  function Ba(e, n) {
    n === 0 && ((e.mode & 1) === 0 ? n = 1 : (n = ir, ir <<= 1, (ir & 130023424) === 0 && (ir = 4194304)));
    var t = ne();
    e = He3(e, n), e !== null && (Kt(e, n, t), oe(e, t));
  }
  function nd(e) {
    var n = e.memoizedState, t = 0;
    n !== null && (t = n.retryLane), Ba(e, t);
  }
  function td(e, n) {
    var t = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (t = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(h3(314));
    }
    r !== null && r.delete(n), Ba(e, t);
  }
  var Ha;
  Ha = function(e, n, t) {
    if (e !== null) if (e.memoizedProps !== n.pendingProps || ie.current) le3 = true;
    else {
      if ((e.lanes & t) === 0 && (n.flags & 128) === 0) return le3 = false, Wf(e, n, t);
      le3 = (e.flags & 131072) !== 0;
    }
    else le3 = false, D && (n.flags & 1048576) !== 0 && Ks(n, Hr, n.index);
    switch (n.lanes = 0, n.tag) {
      case 2:
        var r = n.type;
        Nr(e, n), e = n.pendingProps;
        var l = Zn(n, b.current);
        Yn(n, t), l = pu(null, n, r, e, l, t);
        var i = mu();
        return n.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (n.tag = 1, n.memoizedState = null, n.updateQueue = null, ue(r) ? (i = true, Ar(n)) : i = false, n.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, su(n), l.updater = ol, n.stateNode = l, l._reactInternals = n, xi(n, r, e, t), n = Pi(null, n, r, true, i, t)) : (n.tag = 0, D && i && nu(n), ee(null, n, l, t), n = n.child), n;
      case 16:
        r = n.elementType;
        e: {
          switch (Nr(e, n), e = n.pendingProps, l = r._init, r = l(r._payload), n.type = r, l = n.tag = ld(r), e = Ce3(r, e), l) {
            case 0:
              n = Ni(null, n, r, e, t);
              break e;
            case 1:
              n = jo(null, n, r, e, t);
              break e;
            case 11:
              n = Fo(null, n, r, e, t);
              break e;
            case 14:
              n = Io(null, n, r, Ce3(r.type, e), t);
              break e;
          }
          throw Error(h3(306, r, ""));
        }
        return n;
      case 0:
        return r = n.type, l = n.pendingProps, l = n.elementType === r ? l : Ce3(r, l), Ni(e, n, r, l, t);
      case 1:
        return r = n.type, l = n.pendingProps, l = n.elementType === r ? l : Ce3(r, l), jo(e, n, r, l, t);
      case 3:
        e: {
          if (_a(n), e === null) throw Error(h3(387));
          r = n.pendingProps, i = n.memoizedState, l = i.element, qs(e, n), $r(n, r, null, t);
          var u = n.memoizedState;
          if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: false, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, n.updateQueue.baseState = i, n.memoizedState = i, n.flags & 256) {
            l = et(Error(h3(423)), n), n = Uo(e, n, r, t, l);
            break e;
          } else if (r !== l) {
            l = et(Error(h3(424)), n), n = Uo(e, n, r, t, l);
            break e;
          } else for (ae3 = rn(n.stateNode.containerInfo.firstChild), ce = n, D = true, _e3 = null, t = Zs(n, null, r, t), n.child = t; t; ) t.flags = t.flags & -3 | 4096, t = t.sibling;
          else {
            if (Jn(), r === l) {
              n = We3(e, n, t);
              break e;
            }
            ee(e, n, r, t);
          }
          n = n.child;
        }
        return n;
      case 5:
        return bs(n), e === null && Si(n), r = n.type, l = n.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, hi(r, l) ? u = null : i !== null && hi(r, i) && (n.flags |= 32), xa(e, n), ee(e, n, u, t), n.child;
      case 6:
        return e === null && Si(n), null;
      case 13:
        return Na(e, n, t);
      case 4:
        return au(n, n.stateNode.containerInfo), r = n.pendingProps, e === null ? n.child = qn(n, null, r, t) : ee(e, n, r, t), n.child;
      case 11:
        return r = n.type, l = n.pendingProps, l = n.elementType === r ? l : Ce3(r, l), Fo(e, n, r, l, t);
      case 7:
        return ee(e, n, n.pendingProps, t), n.child;
      case 8:
        return ee(e, n, n.pendingProps.children, t), n.child;
      case 12:
        return ee(e, n, n.pendingProps.children, t), n.child;
      case 10:
        e: {
          if (r = n.type._context, l = n.pendingProps, i = n.memoizedProps, u = l.value, T(Wr, r._currentValue), r._currentValue = u, i !== null) if (ze3(i.value, u)) {
            if (i.children === l.children && !ie.current) {
              n = We3(e, n, t);
              break e;
            }
          } else for (i = n.child, i !== null && (i.return = n); i !== null; ) {
            var o = i.dependencies;
            if (o !== null) {
              u = i.child;
              for (var s = o.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (i.tag === 1) {
                    s = Ve3(-1, t & -t), s.tag = 2;
                    var d = i.updateQueue;
                    if (d !== null) {
                      d = d.shared;
                      var m = d.pending;
                      m === null ? s.next = s : (s.next = m.next, m.next = s), d.pending = s;
                    }
                  }
                  i.lanes |= t, s = i.alternate, s !== null && (s.lanes |= t), Ei(i.return, t, n), o.lanes |= t;
                  break;
                }
                s = s.next;
              }
            } else if (i.tag === 10) u = i.type === n.type ? null : i.child;
            else if (i.tag === 18) {
              if (u = i.return, u === null) throw Error(h3(341));
              u.lanes |= t, o = u.alternate, o !== null && (o.lanes |= t), Ei(u, t, n), u = i.sibling;
            } else u = i.child;
            if (u !== null) u.return = i;
            else for (u = i; u !== null; ) {
              if (u === n) {
                u = null;
                break;
              }
              if (i = u.sibling, i !== null) {
                i.return = u.return, u = i;
                break;
              }
              u = u.return;
            }
            i = u;
          }
          ee(e, n, l.children, t), n = n.child;
        }
        return n;
      case 9:
        return l = n.type, r = n.pendingProps.children, Yn(n, t), l = we3(l), r = r(l), n.flags |= 1, ee(e, n, r, t), n.child;
      case 14:
        return r = n.type, l = Ce3(r, n.pendingProps), l = Ce3(r.type, l), Io(e, n, r, l, t);
      case 15:
        return Ea(e, n, n.type, n.pendingProps, t);
      case 17:
        return r = n.type, l = n.pendingProps, l = n.elementType === r ? l : Ce3(r, l), Nr(e, n), n.tag = 1, ue(r) ? (e = true, Ar(n)) : e = false, Yn(n, t), wa(n, r, l), xi(n, r, l, t), Pi(null, n, r, true, e, t);
      case 19:
        return Pa(e, n, t);
      case 22:
        return Ca(e, n, t);
    }
    throw Error(h3(156, n.tag));
  };
  function Wa(e, n) {
    return hs(e, n);
  }
  function rd(e, n, t, r) {
    this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ye3(e, n, t, r) {
    return new rd(e, n, t, r);
  }
  function xu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ld(e) {
    if (typeof e == "function") return xu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Wi) return 11;
      if (e === Qi) return 14;
    }
    return 2;
  }
  function sn(e, n) {
    var t = e.alternate;
    return t === null ? (t = ye3(e.tag, n, e.key, e.mode), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = n, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 14680064, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, n = e.dependencies, t.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t;
  }
  function Lr(e, n, t, r, l, i) {
    var u = 2;
    if (r = e, typeof e == "function") xu(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case Mn:
        return Sn(t.children, l, i, n);
      case Hi:
        u = 8, l |= 8;
        break;
      case Xl:
        return e = ye3(12, t, n, l | 2), e.elementType = Xl, e.lanes = i, e;
      case Gl:
        return e = ye3(13, t, n, l), e.elementType = Gl, e.lanes = i, e;
      case Zl:
        return e = ye3(19, t, n, l), e.elementType = Zl, e.lanes = i, e;
      case bo:
        return cl(t, l, i, n);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Jo:
            u = 10;
            break e;
          case qo:
            u = 9;
            break e;
          case Wi:
            u = 11;
            break e;
          case Qi:
            u = 14;
            break e;
          case Xe:
            u = 16, r = null;
            break e;
        }
        throw Error(h3(130, e == null ? e : typeof e, ""));
    }
    return n = ye3(u, t, n, l), n.elementType = e, n.type = r, n.lanes = i, n;
  }
  function Sn(e, n, t, r) {
    return e = ye3(7, e, r, n), e.lanes = t, e;
  }
  function cl(e, n, t, r) {
    return e = ye3(22, e, r, n), e.elementType = bo, e.lanes = t, e.stateNode = { isHidden: false }, e;
  }
  function $l(e, n, t) {
    return e = ye3(6, e, null, n), e.lanes = t, e;
  }
  function Kl(e, n, t) {
    return n = ye3(4, e.children !== null ? e.children : [], e.key, n), n.lanes = t, n.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, n;
  }
  function id(e, n, t, r, l) {
    this.tag = n, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ll(0), this.expirationTimes = Ll(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ll(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function _u(e, n, t, r, l, i, u, o, s) {
    return e = new id(e, n, t, o, s), n === 1 ? (n = 1, i === true && (n |= 8)) : n = 0, i = ye3(3, null, null, n), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: t, cache: null, transitions: null, pendingSuspenseBoundaries: null }, su(i), e;
  }
  function ud(e, n, t) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Rn, key: r == null ? null : "" + r, children: e, containerInfo: n, implementation: t };
  }
  function Qa(e) {
    if (!e) return cn;
    e = e._reactInternals;
    e: {
      if (zn(e) !== e || e.tag !== 1) throw Error(h3(170));
      var n = e;
      do {
        switch (n.tag) {
          case 3:
            n = n.stateNode.context;
            break e;
          case 1:
            if (ue(n.type)) {
              n = n.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n = n.return;
      } while (n !== null);
      throw Error(h3(171));
    }
    if (e.tag === 1) {
      var t = e.type;
      if (ue(t)) return Qs(e, t, n);
    }
    return n;
  }
  function $a(e, n, t, r, l, i, u, o, s) {
    return e = _u(t, r, true, e, l, i, u, o, s), e.context = Qa(null), t = e.current, r = ne(), l = on(t), i = Ve3(r, l), i.callback = n ?? null, ln(t, i, l), e.current.lanes = l, Kt(e, l, r), oe(e, r), e;
  }
  function fl(e, n, t, r) {
    var l = n.current, i = ne(), u = on(l);
    return t = Qa(t), n.context === null ? n.context = t : n.pendingContext = t, n = Ve3(i, u), n.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (n.callback = r), e = ln(l, n, u), e !== null && (Pe3(e, l, u, i), Cr(e, l, u)), u;
  }
  function br(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Xo(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < n ? t : n;
    }
  }
  function Nu(e, n) {
    Xo(e, n), (e = e.alternate) && Xo(e, n);
  }
  function od() {
    return null;
  }
  var Ka = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Pu(e) {
    this._internalRoot = e;
  }
  dl.prototype.render = Pu.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(h3(409));
    fl(e, n, null, null);
  };
  dl.prototype.unmount = Pu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      Nn(function() {
        fl(null, e, null, null);
      }), n[Be3] = null;
    }
  };
  function dl(e) {
    this._internalRoot = e;
  }
  dl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Cs();
      e = { blockedOn: null, target: e, priority: n };
      for (var t = 0; t < Ze.length && n !== 0 && n < Ze[t].priority; t++) ;
      Ze.splice(t, 0, e), t === 0 && _s(e);
    }
  };
  function zu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function pl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Go() {
  }
  function sd(e, n, t, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var d = br(u);
          i.call(d);
        };
      }
      var u = $a(n, r, e, 0, null, false, false, "", Go);
      return e._reactRootContainer = u, e[Be3] = u.current, jt(e.nodeType === 8 ? e.parentNode : e), Nn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var d = br(s);
        o.call(d);
      };
    }
    var s = _u(e, 0, false, null, null, false, false, "", Go);
    return e._reactRootContainer = s, e[Be3] = s.current, jt(e.nodeType === 8 ? e.parentNode : e), Nn(function() {
      fl(n, s, t, r);
    }), s;
  }
  function ml(e, n, t, r, l) {
    var i = t._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var o = l;
        l = function() {
          var s = br(u);
          o.call(s);
        };
      }
      fl(n, u, e, l);
    } else u = sd(t, n, e, l, r);
    return br(u);
  }
  Ss = function(e) {
    switch (e.tag) {
      case 3:
        var n = e.stateNode;
        if (n.current.memoizedState.isDehydrated) {
          var t = gt(n.pendingLanes);
          t !== 0 && (Yi(n, t | 1), oe(n, V()), (N & 6) === 0 && (nt = V() + 500, pn()));
        }
        break;
      case 13:
        Nn(function() {
          var r = He3(e, 1);
          if (r !== null) {
            var l = ne();
            Pe3(r, e, 1, l);
          }
        }), Nu(e, 1);
    }
  };
  Xi = function(e) {
    if (e.tag === 13) {
      var n = He3(e, 134217728);
      if (n !== null) {
        var t = ne();
        Pe3(n, e, 134217728, t);
      }
      Nu(e, 134217728);
    }
  };
  Es = function(e) {
    if (e.tag === 13) {
      var n = on(e), t = He3(e, n);
      if (t !== null) {
        var r = ne();
        Pe3(t, e, n, r);
      }
      Nu(e, n);
    }
  };
  Cs = function() {
    return z3;
  };
  xs = function(e, n) {
    var t = z3;
    try {
      return z3 = e, n();
    } finally {
      z3 = t;
    }
  };
  ui = function(e, n, t) {
    switch (n) {
      case "input":
        if (bl(e, t), n = t.name, t.type === "radio" && n != null) {
          for (t = e; t.parentNode; ) t = t.parentNode;
          for (t = t.querySelectorAll("input[name=" + JSON.stringify("" + n) + '][type="radio"]'), n = 0; n < t.length; n++) {
            var r = t[n];
            if (r !== e && r.form === e.form) {
              var l = ll(r);
              if (!l) throw Error(h3(90));
              ns(r), bl(r, l);
            }
          }
        }
        break;
      case "textarea":
        rs(e, t);
        break;
      case "select":
        n = t.value, n != null && Wn(e, !!t.multiple, n, false);
    }
  };
  cs = Su;
  fs = Nn;
  var ad = { usingClientEntryPoint: false, Events: [Xt, In, ll, ss, as, Su] }, mt = { findFiberByHostInstance: yn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, cd = { bundleType: mt.bundleType, version: mt.version, rendererPackageName: mt.rendererPackageName, rendererConfig: mt.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Qe.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ms(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: mt.findFiberByHostInstance || od, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (vt = __REACT_DEVTOOLS_GLOBAL_HOOK__, !vt.isDisabled && vt.supportsFiber)) try {
    el = vt.inject(cd), De3 = vt;
  } catch {
  }
  var vt;
  pe3.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ad;
  pe3.createPortal = function(e, n) {
    var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!zu(n)) throw Error(h3(200));
    return ud(e, n, null, t);
  };
  pe3.createRoot = function(e, n) {
    if (!zu(e)) throw Error(h3(299));
    var t = false, r = "", l = Ka;
    return n != null && (n.unstable_strictMode === true && (t = true), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), n = _u(e, 1, false, null, null, t, false, r, l), e[Be3] = n.current, jt(e.nodeType === 8 ? e.parentNode : e), new Pu(n);
  };
  pe3.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var n = e._reactInternals;
    if (n === void 0) throw typeof e.render == "function" ? Error(h3(188)) : (e = Object.keys(e).join(","), Error(h3(268, e)));
    return e = ms(n), e = e === null ? null : e.stateNode, e;
  };
  pe3.flushSync = function(e) {
    return Nn(e);
  };
  pe3.hydrate = function(e, n, t) {
    if (!pl(n)) throw Error(h3(200));
    return ml(null, e, n, true, t);
  };
  pe3.hydrateRoot = function(e, n, t) {
    if (!zu(e)) throw Error(h3(405));
    var r = t != null && t.hydratedSources || null, l = false, i = "", u = Ka;
    if (t != null && (t.unstable_strictMode === true && (l = true), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), n = $a(n, null, e, 1, t ?? null, l, false, i, u), e[Be3] = n.current, jt(e), r) for (e = 0; e < r.length; e++) t = r[e], l = t._getVersion, l = l(t._source), n.mutableSourceEagerHydrationData == null ? n.mutableSourceEagerHydrationData = [t, l] : n.mutableSourceEagerHydrationData.push(t, l);
    return new dl(n);
  };
  pe3.render = function(e, n, t) {
    if (!pl(n)) throw Error(h3(200));
    return ml(null, e, n, false, t);
  };
  pe3.unmountComponentAtNode = function(e) {
    if (!pl(e)) throw Error(h3(40));
    return e._reactRootContainer ? (Nn(function() {
      ml(null, null, e, false, function() {
        e._reactRootContainer = null, e[Be3] = null;
      });
    }), true) : false;
  };
  pe3.unstable_batchedUpdates = Su;
  pe3.unstable_renderSubtreeIntoContainer = function(e, n, t, r) {
    if (!pl(t)) throw Error(h3(200));
    if (e == null || e._reactInternals === void 0) throw Error(h3(38));
    return ml(e, n, t, false, r);
  };
  pe3.version = "18.3.1-next-f1338f8080-20240426";
});
var Za = lt((vd, Ga) => {
  "use strict";
  function Xa() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xa);
    } catch (e) {
      console.error(e);
    }
  }
  Xa(), Ga.exports = Ya();
});
var qa = lt((Lu) => {
  "use strict";
  var Ja = Za();
  Lu.createRoot = Ja.createRoot, Lu.hydrateRoot = Ja.hydrateRoot;
  var hd;
});
var vl = oc(qa());
var { createRoot: gd, hydrateRoot: wd } = vl;
var kd = vl.default ?? vl;

// src/components/runtime/WorldEnginePanel.tsx
var mutedTextStyle = {
  opacity: 0.8,
  margin: 0
};
var statusBarStyle = {
  marginTop: "auto",
  paddingTop: "0.6rem",
  borderTop: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.1))",
  fontSize: "0.95em"
};
var panelStyle = {
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  minHeight: "100%"
};
var bodyStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
  flex: "1 1 auto",
  minHeight: "100%"
};
var WorldEnginePanel = ({
  enabled,
  runtimeStatus,
  currentLocationTitle,
  currentLocationDescription
}) => {
  const statusLabel = runtimeStatus === "disabled" ? "Disabled" : "Ready";
  return /* @__PURE__ */ We.createElement("section", { id: "worldengine-panel", className: "worldengine-panel", style: panelStyle }, /* @__PURE__ */ We.createElement("div", { className: "worldengine-panel__body", style: bodyStyle }, /* @__PURE__ */ We.createElement("p", { style: mutedTextStyle }, "Core systems are loaded and ready for later SillyTavern world wiring."), enabled ? /* @__PURE__ */ We.createElement(We.Fragment, null, /* @__PURE__ */ We.createElement("p", { style: mutedTextStyle }, "Current location: ", /* @__PURE__ */ We.createElement("strong", null, currentLocationTitle ?? "Not loaded yet")), /* @__PURE__ */ We.createElement("p", { style: mutedTextStyle }, currentLocationDescription ?? "World loading is not connected to SillyTavern data yet, so the viewer is currently acting as a mounted shell.")) : /* @__PURE__ */ We.createElement("p", { style: mutedTextStyle }, "Enable WorldEngine in extension settings to show the runtime viewer."), /* @__PURE__ */ We.createElement("div", { className: "worldengine-panel__status", style: statusBarStyle }, /* @__PURE__ */ We.createElement("p", { style: mutedTextStyle }, "Viewer status: ", /* @__PURE__ */ We.createElement("strong", null, statusLabel)))));
};
var WorldEnginePanel_default = WorldEnginePanel;

// src/lib/sillytavern/worldEngineSettings.ts
var WORLDENGINE_SETTINGS_KEY = "worldEngine";
var DEFAULT_SETTINGS = {
  enabled: true,
  generationPromptTemplate: "Generate the next location using the current location, nearby graph context, and established world details. Return only structured location data.",
  contextInjectionPromptTemplate: "Current location and nearby world state:\n{{world_context}}"
};
var listeners = /* @__PURE__ */ new Set();
function getContext() {
  return SillyTavern.getContext();
}
function cloneSettings(settings) {
  return {
    ...settings
  };
}
function getMutableSettings() {
  const { extensionSettings } = getContext();
  const existingSettings = extensionSettings[WORLDENGINE_SETTINGS_KEY];
  if (!existingSettings) {
    extensionSettings[WORLDENGINE_SETTINGS_KEY] = cloneSettings(DEFAULT_SETTINGS);
    return extensionSettings[WORLDENGINE_SETTINGS_KEY];
  }
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    const typedKey = key;
    if (existingSettings[typedKey] === void 0) {
      existingSettings[typedKey] = value;
    }
  }
  return extensionSettings[WORLDENGINE_SETTINGS_KEY];
}
function emitSettingsChanged() {
  const nextSettings = getWorldEngineSettings();
  for (const listener of listeners) {
    listener(nextSettings);
  }
}
function initializeWorldEngineSettings() {
  return getWorldEngineSettings();
}
function getWorldEngineSettings() {
  return cloneSettings(getMutableSettings());
}
function subscribeWorldEngineSettings(listener) {
  listeners.add(listener);
  listener(getWorldEngineSettings());
  return () => {
    listeners.delete(listener);
  };
}
function setWorldEngineSetting(key, value) {
  const settings = getMutableSettings();
  settings[key] = value;
  getContext().saveSettingsDebounced();
  emitSettingsChanged();
}

// src/components/settings/WorldEngineSettingsPanel.tsx
var drawerHeaderStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between"
};
var helperTextStyle = {
  display: "block",
  fontSize: "0.85em",
  opacity: 0.85,
  marginTop: "0.35rem"
};
var textareaStyle = {
  width: "100%",
  minHeight: "7rem",
  resize: "vertical"
};
var WorldEngineSettingsPanel = class extends We.Component {
  unsubscribe = null;
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false,
      settings: getWorldEngineSettings()
    };
  }
  componentDidMount() {
    this.unsubscribe = subscribeWorldEngineSettings((settings) => {
      this.setState({ settings });
    });
  }
  componentWillUnmount() {
    this.unsubscribe?.();
    this.unsubscribe = null;
  }
  render() {
    const { isOpen, settings } = this.state;
    return /* @__PURE__ */ We.createElement("section", { className: "worldengine-settings" }, /* @__PURE__ */ We.createElement("div", { className: "inline-drawer" }, /* @__PURE__ */ We.createElement(
      "div",
      {
        className: "inline-drawer-toggle inline-drawer-header",
        onClick: () => this.setState((value) => ({ isOpen: !value.isOpen })),
        style: drawerHeaderStyle
      },
      /* @__PURE__ */ We.createElement("strong", null, "WorldEngine"),
      /* @__PURE__ */ We.createElement(
        "div",
        {
          className: `inline-drawer-icon fa-solid fa-circle-chevron-${isOpen ? "up" : "down"} down`
        }
      )
    ), isOpen && /* @__PURE__ */ We.createElement("div", { className: "inline-drawer-content" }, /* @__PURE__ */ We.createElement("div", { className: "flex-container", style: { flexDirection: "column", gap: "1rem" } }, /* @__PURE__ */ We.createElement("label", { htmlFor: "worldengine-enabled" }, /* @__PURE__ */ We.createElement(
      "input",
      {
        id: "worldengine-enabled",
        type: "checkbox",
        checked: settings.enabled,
        onChange: (event) => setWorldEngineSetting("enabled", event.target.checked)
      }
    ), " ", "Enable WorldEngine", /* @__PURE__ */ We.createElement("span", { style: helperTextStyle }, "Disables the mounted runtime viewer without removing stored configuration.")), /* @__PURE__ */ We.createElement("label", { htmlFor: "worldengine-generation-prompt" }, /* @__PURE__ */ We.createElement("strong", null, "Generation Prompt Template"), /* @__PURE__ */ We.createElement("span", { style: helperTextStyle }, "Future location-generation prompt text. Keep it editable so different models can be tuned later.")), /* @__PURE__ */ We.createElement(
      "textarea",
      {
        id: "worldengine-generation-prompt",
        style: textareaStyle,
        value: settings.generationPromptTemplate,
        onChange: (event) => setWorldEngineSetting(
          "generationPromptTemplate",
          event.target.value
        )
      }
    ), /* @__PURE__ */ We.createElement("label", { htmlFor: "worldengine-context-prompt" }, /* @__PURE__ */ We.createElement("strong", null, "Context Injection Prompt Template"), /* @__PURE__ */ We.createElement("span", { style: helperTextStyle }, "Future structured prompt prefix for current-location awareness and nearby world context.")), /* @__PURE__ */ We.createElement(
      "textarea",
      {
        id: "worldengine-context-prompt",
        style: textareaStyle,
        value: settings.contextInjectionPromptTemplate,
        onChange: (event) => setWorldEngineSetting(
          "contextInjectionPromptTemplate",
          event.target.value
        )
      }
    )))));
  }
};
var WorldEngineSettingsPanel_default = WorldEngineSettingsPanel;

// src/index.ts
var MENU_ENTRY_ID = "option_worldengine_viewer";
var MENU_INSERT_AFTER_SELECTOR = "#option_select_chat";
var POPOUT_ID = "worldenginePopout";
var POPOUT_CONTENT_ID = "worldenginePopoutContent";
var POPOUT_HEADER_ID = "worldenginePopoutHeader";
var POPOUT_CLOSE_ID = "worldenginePopoutClose";
var SETTINGS_ID = "worldengine-settings-root";
var SETTINGS_MOUNT_SELECTOR = "#extensions_settings";
var panelRoot = null;
var settingsRoot = null;
var panelSettingsUnsubscribe = null;
function getOrCreateMountPoint(id, parentSelector) {
  const existingMount = document.querySelector(`#${id}`);
  if (existingMount) {
    return existingMount;
  }
  const parentElement = document.querySelector(parentSelector);
  if (!parentElement) {
    console.warn(`WorldEngine mount point '${parentSelector}' was not found.`);
    return null;
  }
  const container = document.createElement("div");
  container.id = id;
  parentElement.prepend(container);
  return container;
}
function getPopout() {
  return document.querySelector(`#${POPOUT_ID}`);
}
function isPopoutOpen() {
  const popout = getPopout();
  return !!popout && popout.style.display !== "none";
}
function setPopoutVisible(visible) {
  const popout = getPopout();
  if (!popout) {
    return;
  }
  popout.style.display = visible ? "flex" : "none";
}
function togglePopout() {
  setPopoutVisible(!isPopoutOpen());
}
function removeMenuEntry() {
  const existingEntry = document.querySelector(`#${MENU_ENTRY_ID}`);
  existingEntry?.remove();
}
function destroyPopout() {
  const popout = getPopout();
  if (!popout) {
    return;
  }
  try {
    jQuery(popout).draggable("destroy");
  } catch {
  }
  popout.remove();
}
function attachDragBehavior(popout) {
  const $popout = jQuery(popout);
  try {
    $popout.draggable("destroy");
  } catch {
  }
  $popout.draggable({
    handle: `#${POPOUT_HEADER_ID}`,
    containment: "window"
  });
}
function ensurePopout() {
  const existingPopout = getPopout();
  if (existingPopout) {
    return existingPopout;
  }
  const popout = document.createElement("div");
  popout.id = POPOUT_ID;
  popout.className = "draggable";
  Object.assign(popout.style, {
    display: "none",
    position: "absolute",
    top: "5.5rem",
    left: "5.5rem",
    width: "20rem",
    minWidth: "18rem",
    height: "24rem",
    maxWidth: "calc(100vw - 2rem)",
    maxHeight: "calc(100vh - 7rem)",
    overflow: "hidden",
    borderRadius: "0.75rem",
    border: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.12))",
    background: "var(--SmartThemeBlurTintColor, rgba(24, 28, 34, 0.97))",
    boxShadow: "0 10px 26px rgba(0, 0, 0, 0.34)",
    zIndex: "3500",
    flex: "0 0 auto",
    alignItems: "stretch",
    flexDirection: "column"
  });
  const titleBar = document.createElement("div");
  titleBar.id = POPOUT_HEADER_ID;
  titleBar.className = "worldengine-popout__header";
  Object.assign(titleBar.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    padding: "0.55rem 0.7rem",
    borderBottom: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.1))",
    cursor: "move"
  });
  const handle = document.createElement("div");
  handle.className = "fa-solid fa-grip drag-grabber hoverglow";
  Object.assign(handle.style, {
    cursor: "grab",
    fontSize: "0.95rem",
    flex: "0 0 auto"
  });
  const title = document.createElement("div");
  title.textContent = "WorldEngine Map";
  Object.assign(title.style, {
    fontWeight: "700",
    flex: "1 1 auto",
    textAlign: "left"
  });
  const closeButton = document.createElement("div");
  closeButton.id = POPOUT_CLOSE_ID;
  closeButton.className = "fa-solid fa-circle-xmark hoverglow";
  closeButton.tabIndex = 0;
  closeButton.role = "button";
  Object.assign(closeButton.style, {
    cursor: "pointer",
    fontSize: "1rem",
    flex: "0 0 auto"
  });
  closeButton.addEventListener("click", () => setPopoutVisible(false));
  closeButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setPopoutVisible(false);
    }
  });
  const content = document.createElement("div");
  content.id = POPOUT_CONTENT_ID;
  content.className = "worldengine-popout__content";
  Object.assign(content.style, {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 auto",
    minHeight: "0",
    padding: "0.7rem",
    overflowY: "auto"
  });
  titleBar.append(handle, title, closeButton);
  popout.append(titleBar, content);
  document.body.append(popout);
  attachDragBehavior(popout);
  return popout;
}
function ensureMenuEntry() {
  const existingEntry = document.querySelector(`#${MENU_ENTRY_ID}`);
  if (existingEntry) {
    return existingEntry;
  }
  const parentElement = document.querySelector(MENU_INSERT_AFTER_SELECTOR);
  if (!parentElement) {
    console.warn(`WorldEngine launcher anchor '${MENU_INSERT_AFTER_SELECTOR}' was not found.`);
    return null;
  }
  const container = document.createElement("a");
  container.id = MENU_ENTRY_ID;
  container.href = "#";
  container.addEventListener("click", (event) => {
    event.preventDefault();
    togglePopout();
  });
  const icon = document.createElement("i");
  icon.className = "fa-lg fa-solid fa-map";
  const label = document.createElement("span");
  label.textContent = "Open WorldEngine Map";
  container.append(icon, document.createTextNode(" "), label);
  parentElement.insertAdjacentElement("afterend", container);
  return container;
}
function renderPanel() {
  const settings = getWorldEngineSettings();
  if (!panelRoot) {
    return;
  }
  panelRoot.render(
    We.createElement(WorldEnginePanel_default, {
      enabled: settings.enabled,
      runtimeStatus: settings.enabled ? "ready" : "disabled"
    })
  );
}
function syncWorldEngineRuntime() {
  const settings = getWorldEngineSettings();
  if (!settings.enabled) {
    removeMenuEntry();
    setPopoutVisible(false);
    panelRoot?.unmount();
    panelRoot = null;
    destroyPopout();
    return;
  }
  ensureMenuEntry();
  const popout = ensurePopout();
  const mountPoint = popout.querySelector(`#${POPOUT_CONTENT_ID}`);
  if (!mountPoint) {
    return;
  }
  if (!panelRoot) {
    panelRoot = gd(mountPoint);
  }
  renderPanel();
}
function setupWorldEnginePanel() {
  initializeWorldEngineSettings();
  if (!panelSettingsUnsubscribe) {
    panelSettingsUnsubscribe = subscribeWorldEngineSettings(() => {
      syncWorldEngineRuntime();
    });
  }
  syncWorldEngineRuntime();
}
function setupWorldEngineSettings() {
  initializeWorldEngineSettings();
  const mountPoint = getOrCreateMountPoint(SETTINGS_ID, SETTINGS_MOUNT_SELECTOR);
  if (!mountPoint) {
    return;
  }
  if (!settingsRoot) {
    settingsRoot = gd(mountPoint);
  }
  settingsRoot.render(We.createElement(WorldEngineSettingsPanel_default));
}
export {
  setupWorldEnginePanel,
  setupWorldEngineSettings
};
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
/*! Bundled license information:

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=extension.js.map
