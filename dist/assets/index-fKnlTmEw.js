(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) o(c);
  new MutationObserver((c) => {
    for (const h of c)
      if (h.type === "childList")
        for (const f of h.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && o(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function l(c) {
    const h = {};
    return (
      c.integrity && (h.integrity = c.integrity),
      c.referrerPolicy && (h.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (h.credentials = "include")
        : c.crossOrigin === "anonymous"
        ? (h.credentials = "omit")
        : (h.credentials = "same-origin"),
      h
    );
  }
  function o(c) {
    if (c.ep) return;
    c.ep = !0;
    const h = l(c);
    fetch(c.href, h);
  }
})();
var Qu = { exports: {} },
  hs = {};
var Ep;
function Nx() {
  if (Ep) return hs;
  Ep = 1;
  var i = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.fragment");
  function l(o, c, h) {
    var f = null;
    if (
      (h !== void 0 && (f = "" + h),
      c.key !== void 0 && (f = "" + c.key),
      "key" in c)
    ) {
      h = {};
      for (var m in c) m !== "key" && (h[m] = c[m]);
    } else h = c;
    return (
      (c = h.ref),
      { $$typeof: i, type: o, key: f, ref: c !== void 0 ? c : null, props: h }
    );
  }
  return (hs.Fragment = a), (hs.jsx = l), (hs.jsxs = l), hs;
}
var Mp;
function jx() {
  return Mp || ((Mp = 1), (Qu.exports = Nx())), Qu.exports;
}
var b = jx(),
  Ku = { exports: {} },
  st = {};
var wp;
function zx() {
  if (wp) return st;
  wp = 1;
  var i = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.portal"),
    l = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    h = Symbol.for("react.consumer"),
    f = Symbol.for("react.context"),
    m = Symbol.for("react.forward_ref"),
    y = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    x = Symbol.for("react.activity"),
    S = Symbol.iterator;
  function w(E) {
    return E === null || typeof E != "object"
      ? null
      : ((E = (S && E[S]) || E["@@iterator"]),
        typeof E == "function" ? E : null);
  }
  var N = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    V = Object.assign,
    Y = {};
  function q(E, H, Z) {
    (this.props = E),
      (this.context = H),
      (this.refs = Y),
      (this.updater = Z || N);
  }
  (q.prototype.isReactComponent = {}),
    (q.prototype.setState = function (E, H) {
      if (typeof E != "object" && typeof E != "function" && E != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, E, H, "setState");
    }),
    (q.prototype.forceUpdate = function (E) {
      this.updater.enqueueForceUpdate(this, E, "forceUpdate");
    });
  function X() {}
  X.prototype = q.prototype;
  function B(E, H, Z) {
    (this.props = E),
      (this.context = H),
      (this.refs = Y),
      (this.updater = Z || N);
  }
  var G = (B.prototype = new X());
  (G.constructor = B), V(G, q.prototype), (G.isPureReactComponent = !0);
  var Q = Array.isArray;
  function rt() {}
  var et = { H: null, A: null, T: null, S: null },
    I = Object.prototype.hasOwnProperty;
  function at(E, H, Z) {
    var P = Z.ref;
    return {
      $$typeof: i,
      type: E,
      key: H,
      ref: P !== void 0 ? P : null,
      props: Z,
    };
  }
  function tt(E, H) {
    return at(E.type, H, E.props);
  }
  function yt(E) {
    return typeof E == "object" && E !== null && E.$$typeof === i;
  }
  function bt(E) {
    var H = { "=": "=0", ":": "=2" };
    return (
      "$" +
      E.replace(/[=:]/g, function (Z) {
        return H[Z];
      })
    );
  }
  var te = /\/+/g;
  function Xt(E, H) {
    return typeof E == "object" && E !== null && E.key != null
      ? bt("" + E.key)
      : H.toString(36);
  }
  function Lt(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (
          (typeof E.status == "string"
            ? E.then(rt, rt)
            : ((E.status = "pending"),
              E.then(
                function (H) {
                  E.status === "pending" &&
                    ((E.status = "fulfilled"), (E.value = H));
                },
                function (H) {
                  E.status === "pending" &&
                    ((E.status = "rejected"), (E.reason = H));
                }
              )),
          E.status)
        ) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function R(E, H, Z, P, lt) {
    var ft = typeof E;
    (ft === "undefined" || ft === "boolean") && (E = null);
    var Et = !1;
    if (E === null) Et = !0;
    else
      switch (ft) {
        case "bigint":
        case "string":
        case "number":
          Et = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case i:
            case a:
              Et = !0;
              break;
            case v:
              return (Et = E._init), R(Et(E._payload), H, Z, P, lt);
          }
      }
    if (Et)
      return (
        (lt = lt(E)),
        (Et = P === "" ? "." + Xt(E, 0) : P),
        Q(lt)
          ? ((Z = ""),
            Et != null && (Z = Et.replace(te, "$&/") + "/"),
            R(lt, H, Z, "", function (xa) {
              return xa;
            }))
          : lt != null &&
            (yt(lt) &&
              (lt = tt(
                lt,
                Z +
                  (lt.key == null || (E && E.key === lt.key)
                    ? ""
                    : ("" + lt.key).replace(te, "$&/") + "/") +
                  Et
              )),
            H.push(lt)),
        1
      );
    Et = 0;
    var re = P === "" ? "." : P + ":";
    if (Q(E))
      for (var Yt = 0; Yt < E.length; Yt++)
        (P = E[Yt]), (ft = re + Xt(P, Yt)), (Et += R(P, H, Z, ft, lt));
    else if (((Yt = w(E)), typeof Yt == "function"))
      for (E = Yt.call(E), Yt = 0; !(P = E.next()).done; )
        (P = P.value), (ft = re + Xt(P, Yt++)), (Et += R(P, H, Z, ft, lt));
    else if (ft === "object") {
      if (typeof E.then == "function") return R(Lt(E), H, Z, P, lt);
      throw (
        ((H = String(E)),
        Error(
          "Objects are not valid as a React child (found: " +
            (H === "[object Object]"
              ? "object with keys {" + Object.keys(E).join(", ") + "}"
              : H) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return Et;
  }
  function F(E, H, Z) {
    if (E == null) return E;
    var P = [],
      lt = 0;
    return (
      R(E, P, "", "", function (ft) {
        return H.call(Z, ft, lt++);
      }),
      P
    );
  }
  function K(E) {
    if (E._status === -1) {
      var H = E._result;
      (H = H()),
        H.then(
          function (Z) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 1), (E._result = Z));
          },
          function (Z) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 2), (E._result = Z));
          }
        ),
        E._status === -1 && ((E._status = 0), (E._result = H));
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var ut =
      typeof reportError == "function"
        ? reportError
        : function (E) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var H = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof E == "object" &&
                  E !== null &&
                  typeof E.message == "string"
                    ? String(E.message)
                    : String(E),
                error: E,
              });
              if (!window.dispatchEvent(H)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", E);
              return;
            }
            console.error(E);
          },
    gt = {
      map: F,
      forEach: function (E, H, Z) {
        F(
          E,
          function () {
            H.apply(this, arguments);
          },
          Z
        );
      },
      count: function (E) {
        var H = 0;
        return (
          F(E, function () {
            H++;
          }),
          H
        );
      },
      toArray: function (E) {
        return (
          F(E, function (H) {
            return H;
          }) || []
        );
      },
      only: function (E) {
        if (!yt(E))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return E;
      },
    };
  return (
    (st.Activity = x),
    (st.Children = gt),
    (st.Component = q),
    (st.Fragment = l),
    (st.Profiler = c),
    (st.PureComponent = B),
    (st.StrictMode = o),
    (st.Suspense = y),
    (st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = et),
    (st.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (E) {
        return et.H.useMemoCache(E);
      },
    }),
    (st.cache = function (E) {
      return function () {
        return E.apply(null, arguments);
      };
    }),
    (st.cacheSignal = function () {
      return null;
    }),
    (st.cloneElement = function (E, H, Z) {
      if (E == null)
        throw Error(
          "The argument must be a React element, but you passed " + E + "."
        );
      var P = V({}, E.props),
        lt = E.key;
      if (H != null)
        for (ft in (H.key !== void 0 && (lt = "" + H.key), H))
          !I.call(H, ft) ||
            ft === "key" ||
            ft === "__self" ||
            ft === "__source" ||
            (ft === "ref" && H.ref === void 0) ||
            (P[ft] = H[ft]);
      var ft = arguments.length - 2;
      if (ft === 1) P.children = Z;
      else if (1 < ft) {
        for (var Et = Array(ft), re = 0; re < ft; re++)
          Et[re] = arguments[re + 2];
        P.children = Et;
      }
      return at(E.type, lt, P);
    }),
    (st.createContext = function (E) {
      return (
        (E = {
          $$typeof: f,
          _currentValue: E,
          _currentValue2: E,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (E.Provider = E),
        (E.Consumer = { $$typeof: h, _context: E }),
        E
      );
    }),
    (st.createElement = function (E, H, Z) {
      var P,
        lt = {},
        ft = null;
      if (H != null)
        for (P in (H.key !== void 0 && (ft = "" + H.key), H))
          I.call(H, P) &&
            P !== "key" &&
            P !== "__self" &&
            P !== "__source" &&
            (lt[P] = H[P]);
      var Et = arguments.length - 2;
      if (Et === 1) lt.children = Z;
      else if (1 < Et) {
        for (var re = Array(Et), Yt = 0; Yt < Et; Yt++)
          re[Yt] = arguments[Yt + 2];
        lt.children = re;
      }
      if (E && E.defaultProps)
        for (P in ((Et = E.defaultProps), Et))
          lt[P] === void 0 && (lt[P] = Et[P]);
      return at(E, ft, lt);
    }),
    (st.createRef = function () {
      return { current: null };
    }),
    (st.forwardRef = function (E) {
      return { $$typeof: m, render: E };
    }),
    (st.isValidElement = yt),
    (st.lazy = function (E) {
      return { $$typeof: v, _payload: { _status: -1, _result: E }, _init: K };
    }),
    (st.memo = function (E, H) {
      return { $$typeof: p, type: E, compare: H === void 0 ? null : H };
    }),
    (st.startTransition = function (E) {
      var H = et.T,
        Z = {};
      et.T = Z;
      try {
        var P = E(),
          lt = et.S;
        lt !== null && lt(Z, P),
          typeof P == "object" &&
            P !== null &&
            typeof P.then == "function" &&
            P.then(rt, ut);
      } catch (ft) {
        ut(ft);
      } finally {
        H !== null && Z.types !== null && (H.types = Z.types), (et.T = H);
      }
    }),
    (st.unstable_useCacheRefresh = function () {
      return et.H.useCacheRefresh();
    }),
    (st.use = function (E) {
      return et.H.use(E);
    }),
    (st.useActionState = function (E, H, Z) {
      return et.H.useActionState(E, H, Z);
    }),
    (st.useCallback = function (E, H) {
      return et.H.useCallback(E, H);
    }),
    (st.useContext = function (E) {
      return et.H.useContext(E);
    }),
    (st.useDebugValue = function () {}),
    (st.useDeferredValue = function (E, H) {
      return et.H.useDeferredValue(E, H);
    }),
    (st.useEffect = function (E, H) {
      return et.H.useEffect(E, H);
    }),
    (st.useEffectEvent = function (E) {
      return et.H.useEffectEvent(E);
    }),
    (st.useId = function () {
      return et.H.useId();
    }),
    (st.useImperativeHandle = function (E, H, Z) {
      return et.H.useImperativeHandle(E, H, Z);
    }),
    (st.useInsertionEffect = function (E, H) {
      return et.H.useInsertionEffect(E, H);
    }),
    (st.useLayoutEffect = function (E, H) {
      return et.H.useLayoutEffect(E, H);
    }),
    (st.useMemo = function (E, H) {
      return et.H.useMemo(E, H);
    }),
    (st.useOptimistic = function (E, H) {
      return et.H.useOptimistic(E, H);
    }),
    (st.useReducer = function (E, H, Z) {
      return et.H.useReducer(E, H, Z);
    }),
    (st.useRef = function (E) {
      return et.H.useRef(E);
    }),
    (st.useState = function (E) {
      return et.H.useState(E);
    }),
    (st.useSyncExternalStore = function (E, H, Z) {
      return et.H.useSyncExternalStore(E, H, Z);
    }),
    (st.useTransition = function () {
      return et.H.useTransition();
    }),
    (st.version = "19.2.3"),
    st
  );
}
var Cp;
function Xc() {
  return Cp || ((Cp = 1), (Ku.exports = zx())), Ku.exports;
}
var L = Xc(),
  ku = { exports: {} },
  ds = {},
  Ju = { exports: {} },
  Pu = {};
var Dp;
function Rx() {
  return (
    Dp ||
      ((Dp = 1),
      (function (i) {
        function a(R, F) {
          var K = R.length;
          R.push(F);
          t: for (; 0 < K; ) {
            var ut = (K - 1) >>> 1,
              gt = R[ut];
            if (0 < c(gt, F)) (R[ut] = F), (R[K] = gt), (K = ut);
            else break t;
          }
        }
        function l(R) {
          return R.length === 0 ? null : R[0];
        }
        function o(R) {
          if (R.length === 0) return null;
          var F = R[0],
            K = R.pop();
          if (K !== F) {
            R[0] = K;
            t: for (var ut = 0, gt = R.length, E = gt >>> 1; ut < E; ) {
              var H = 2 * (ut + 1) - 1,
                Z = R[H],
                P = H + 1,
                lt = R[P];
              if (0 > c(Z, K))
                P < gt && 0 > c(lt, Z)
                  ? ((R[ut] = lt), (R[P] = K), (ut = P))
                  : ((R[ut] = Z), (R[H] = K), (ut = H));
              else if (P < gt && 0 > c(lt, K))
                (R[ut] = lt), (R[P] = K), (ut = P);
              else break t;
            }
          }
          return F;
        }
        function c(R, F) {
          var K = R.sortIndex - F.sortIndex;
          return K !== 0 ? K : R.id - F.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var h = performance;
          i.unstable_now = function () {
            return h.now();
          };
        } else {
          var f = Date,
            m = f.now();
          i.unstable_now = function () {
            return f.now() - m;
          };
        }
        var y = [],
          p = [],
          v = 1,
          x = null,
          S = 3,
          w = !1,
          N = !1,
          V = !1,
          Y = !1,
          q = typeof setTimeout == "function" ? setTimeout : null,
          X = typeof clearTimeout == "function" ? clearTimeout : null,
          B = typeof setImmediate < "u" ? setImmediate : null;
        function G(R) {
          for (var F = l(p); F !== null; ) {
            if (F.callback === null) o(p);
            else if (F.startTime <= R)
              o(p), (F.sortIndex = F.expirationTime), a(y, F);
            else break;
            F = l(p);
          }
        }
        function Q(R) {
          if (((V = !1), G(R), !N))
            if (l(y) !== null) (N = !0), rt || ((rt = !0), bt());
            else {
              var F = l(p);
              F !== null && Lt(Q, F.startTime - R);
            }
        }
        var rt = !1,
          et = -1,
          I = 5,
          at = -1;
        function tt() {
          return Y ? !0 : !(i.unstable_now() - at < I);
        }
        function yt() {
          if (((Y = !1), rt)) {
            var R = i.unstable_now();
            at = R;
            var F = !0;
            try {
              t: {
                (N = !1), V && ((V = !1), X(et), (et = -1)), (w = !0);
                var K = S;
                try {
                  e: {
                    for (
                      G(R), x = l(y);
                      x !== null && !(x.expirationTime > R && tt());

                    ) {
                      var ut = x.callback;
                      if (typeof ut == "function") {
                        (x.callback = null), (S = x.priorityLevel);
                        var gt = ut(x.expirationTime <= R);
                        if (((R = i.unstable_now()), typeof gt == "function")) {
                          (x.callback = gt), G(R), (F = !0);
                          break e;
                        }
                        x === l(y) && o(y), G(R);
                      } else o(y);
                      x = l(y);
                    }
                    if (x !== null) F = !0;
                    else {
                      var E = l(p);
                      E !== null && Lt(Q, E.startTime - R), (F = !1);
                    }
                  }
                  break t;
                } finally {
                  (x = null), (S = K), (w = !1);
                }
                F = void 0;
              }
            } finally {
              F ? bt() : (rt = !1);
            }
          }
        }
        var bt;
        if (typeof B == "function")
          bt = function () {
            B(yt);
          };
        else if (typeof MessageChannel < "u") {
          var te = new MessageChannel(),
            Xt = te.port2;
          (te.port1.onmessage = yt),
            (bt = function () {
              Xt.postMessage(null);
            });
        } else
          bt = function () {
            q(yt, 0);
          };
        function Lt(R, F) {
          et = q(function () {
            R(i.unstable_now());
          }, F);
        }
        (i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (i.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (I = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (i.unstable_next = function (R) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var F = 3;
                break;
              default:
                F = S;
            }
            var K = S;
            S = F;
            try {
              return R();
            } finally {
              S = K;
            }
          }),
          (i.unstable_requestPaint = function () {
            Y = !0;
          }),
          (i.unstable_runWithPriority = function (R, F) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var K = S;
            S = R;
            try {
              return F();
            } finally {
              S = K;
            }
          }),
          (i.unstable_scheduleCallback = function (R, F, K) {
            var ut = i.unstable_now();
            switch (
              (typeof K == "object" && K !== null
                ? ((K = K.delay),
                  (K = typeof K == "number" && 0 < K ? ut + K : ut))
                : (K = ut),
              R)
            ) {
              case 1:
                var gt = -1;
                break;
              case 2:
                gt = 250;
                break;
              case 5:
                gt = 1073741823;
                break;
              case 4:
                gt = 1e4;
                break;
              default:
                gt = 5e3;
            }
            return (
              (gt = K + gt),
              (R = {
                id: v++,
                callback: F,
                priorityLevel: R,
                startTime: K,
                expirationTime: gt,
                sortIndex: -1,
              }),
              K > ut
                ? ((R.sortIndex = K),
                  a(p, R),
                  l(y) === null &&
                    R === l(p) &&
                    (V ? (X(et), (et = -1)) : (V = !0), Lt(Q, K - ut)))
                : ((R.sortIndex = gt),
                  a(y, R),
                  N || w || ((N = !0), rt || ((rt = !0), bt()))),
              R
            );
          }),
          (i.unstable_shouldYield = tt),
          (i.unstable_wrapCallback = function (R) {
            var F = S;
            return function () {
              var K = S;
              S = F;
              try {
                return R.apply(this, arguments);
              } finally {
                S = K;
              }
            };
          });
      })(Pu)),
    Pu
  );
}
var Np;
function Ox() {
  return Np || ((Np = 1), (Ju.exports = Rx())), Ju.exports;
}
var Wu = { exports: {} },
  oe = {};
var jp;
function Vx() {
  if (jp) return oe;
  jp = 1;
  var i = Xc();
  function a(y) {
    var p = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        p += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return (
      "Minified React error #" +
      y +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function l() {}
  var o = {
      d: {
        f: l,
        r: function () {
          throw Error(a(522));
        },
        D: l,
        C: l,
        L: l,
        m: l,
        X: l,
        S: l,
        M: l,
      },
      p: 0,
      findDOMNode: null,
    },
    c = Symbol.for("react.portal");
  function h(y, p, v) {
    var x =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: x == null ? null : "" + x,
      children: y,
      containerInfo: p,
      implementation: v,
    };
  }
  var f = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(y, p) {
    if (y === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (oe.createPortal = function (y, p) {
      var v =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(a(299));
      return h(y, p, null, v);
    }),
    (oe.flushSync = function (y) {
      var p = f.T,
        v = o.p;
      try {
        if (((f.T = null), (o.p = 2), y)) return y();
      } finally {
        (f.T = p), (o.p = v), o.d.f();
      }
    }),
    (oe.preconnect = function (y, p) {
      typeof y == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        o.d.C(y, p));
    }),
    (oe.prefetchDNS = function (y) {
      typeof y == "string" && o.d.D(y);
    }),
    (oe.preinit = function (y, p) {
      if (typeof y == "string" && p && typeof p.as == "string") {
        var v = p.as,
          x = m(v, p.crossOrigin),
          S = typeof p.integrity == "string" ? p.integrity : void 0,
          w = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        v === "style"
          ? o.d.S(y, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: x,
              integrity: S,
              fetchPriority: w,
            })
          : v === "script" &&
            o.d.X(y, {
              crossOrigin: x,
              integrity: S,
              fetchPriority: w,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (oe.preinitModule = function (y, p) {
      if (typeof y == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var v = m(p.as, p.crossOrigin);
            o.d.M(y, {
              crossOrigin: v,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && o.d.M(y);
    }),
    (oe.preload = function (y, p) {
      if (
        typeof y == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var v = p.as,
          x = m(v, p.crossOrigin);
        o.d.L(y, v, {
          crossOrigin: x,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (oe.preloadModule = function (y, p) {
      if (typeof y == "string")
        if (p) {
          var v = m(p.as, p.crossOrigin);
          o.d.m(y, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: v,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else o.d.m(y);
    }),
    (oe.requestFormReset = function (y) {
      o.d.r(y);
    }),
    (oe.unstable_batchedUpdates = function (y, p) {
      return y(p);
    }),
    (oe.useFormState = function (y, p, v) {
      return f.H.useFormState(y, p, v);
    }),
    (oe.useFormStatus = function () {
      return f.H.useHostTransitionStatus();
    }),
    (oe.version = "19.2.3"),
    oe
  );
}
var zp;
function _x() {
  if (zp) return Wu.exports;
  zp = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (a) {
        console.error(a);
      }
  }
  return i(), (Wu.exports = Vx()), Wu.exports;
}
var Rp;
function Bx() {
  if (Rp) return ds;
  Rp = 1;
  var i = Ox(),
    a = Xc(),
    l = _x();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function h(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do (e = t), (e.flags & 4098) !== 0 && (n = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function f(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (h(t) !== t) throw Error(o(188));
  }
  function p(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = h(t)), e === null)) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var n = t, s = e; ; ) {
      var r = n.return;
      if (r === null) break;
      var u = r.alternate;
      if (u === null) {
        if (((s = r.return), s !== null)) {
          n = s;
          continue;
        }
        break;
      }
      if (r.child === u.child) {
        for (u = r.child; u; ) {
          if (u === n) return y(r), t;
          if (u === s) return y(r), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) (n = r), (s = u);
      else {
        for (var d = !1, g = r.child; g; ) {
          if (g === n) {
            (d = !0), (n = r), (s = u);
            break;
          }
          if (g === s) {
            (d = !0), (s = r), (n = u);
            break;
          }
          g = g.sibling;
        }
        if (!d) {
          for (g = u.child; g; ) {
            if (g === n) {
              (d = !0), (n = u), (s = r);
              break;
            }
            if (g === s) {
              (d = !0), (s = u), (n = r);
              break;
            }
            g = g.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = v(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var x = Object.assign,
    S = Symbol.for("react.element"),
    w = Symbol.for("react.transitional.element"),
    N = Symbol.for("react.portal"),
    V = Symbol.for("react.fragment"),
    Y = Symbol.for("react.strict_mode"),
    q = Symbol.for("react.profiler"),
    X = Symbol.for("react.consumer"),
    B = Symbol.for("react.context"),
    G = Symbol.for("react.forward_ref"),
    Q = Symbol.for("react.suspense"),
    rt = Symbol.for("react.suspense_list"),
    et = Symbol.for("react.memo"),
    I = Symbol.for("react.lazy"),
    at = Symbol.for("react.activity"),
    tt = Symbol.for("react.memo_cache_sentinel"),
    yt = Symbol.iterator;
  function bt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (yt && t[yt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var te = Symbol.for("react.client.reference");
  function Xt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === te ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case V:
        return "Fragment";
      case q:
        return "Profiler";
      case Y:
        return "StrictMode";
      case Q:
        return "Suspense";
      case rt:
        return "SuspenseList";
      case at:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case N:
          return "Portal";
        case B:
          return t.displayName || "Context";
        case X:
          return (t._context.displayName || "Context") + ".Consumer";
        case G:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case et:
          return (
            (e = t.displayName || null), e !== null ? e : Xt(t.type) || "Memo"
          );
        case I:
          (e = t._payload), (t = t._init);
          try {
            return Xt(t(e));
          } catch {}
      }
    return null;
  }
  var Lt = Array.isArray,
    R = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    F = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    K = { pending: !1, data: null, method: null, action: null },
    ut = [],
    gt = -1;
  function E(t) {
    return { current: t };
  }
  function H(t) {
    0 > gt || ((t.current = ut[gt]), (ut[gt] = null), gt--);
  }
  function Z(t, e) {
    gt++, (ut[gt] = t.current), (t.current = e);
  }
  var P = E(null),
    lt = E(null),
    ft = E(null),
    Et = E(null);
  function re(t, e) {
    switch ((Z(ft, e), Z(lt, t), Z(P, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Km(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          (e = Km(e)), (t = km(e, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    H(P), Z(P, t);
  }
  function Yt() {
    H(P), H(lt), H(ft);
  }
  function xa(t) {
    t.memoizedState !== null && Z(Et, t);
    var e = P.current,
      n = km(e, t.type);
    e !== n && (Z(lt, t), Z(P, n));
  }
  function zs(t) {
    lt.current === t && (H(P), H(lt)),
      Et.current === t && (H(Et), (rs._currentValue = K));
  }
  var Do, Af;
  function In(t) {
    if (Do === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        (Do = (e && e[1]) || ""),
          (Af =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      Do +
      t +
      Af
    );
  }
  var No = !1;
  function jo(t, e) {
    if (!t || No) return "";
    No = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var s = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var U = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(U.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(U, []);
                } catch (z) {
                  var j = z;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (z) {
                  j = z;
                }
                t.call(U.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                j = z;
              }
              (U = t()) &&
                typeof U.catch == "function" &&
                U.catch(function () {});
            }
          } catch (z) {
            if (z && j && typeof z.stack == "string") return [z.stack, j.stack];
          }
          return [null, null];
        },
      };
      s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        s.DetermineComponentFrameRoot,
        "name"
      );
      r &&
        r.configurable &&
        Object.defineProperty(s.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = s.DetermineComponentFrameRoot(),
        d = u[0],
        g = u[1];
      if (d && g) {
        var T = d.split(`
`),
          D = g.split(`
`);
        for (
          r = s = 0;
          s < T.length && !T[s].includes("DetermineComponentFrameRoot");

        )
          s++;
        for (; r < D.length && !D[r].includes("DetermineComponentFrameRoot"); )
          r++;
        if (s === T.length || r === D.length)
          for (
            s = T.length - 1, r = D.length - 1;
            1 <= s && 0 <= r && T[s] !== D[r];

          )
            r--;
        for (; 1 <= s && 0 <= r; s--, r--)
          if (T[s] !== D[r]) {
            if (s !== 1 || r !== 1)
              do
                if ((s--, r--, 0 > r || T[s] !== D[r])) {
                  var O =
                    `
` + T[s].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      O.includes("<anonymous>") &&
                      (O = O.replace("<anonymous>", t.displayName)),
                    O
                  );
                }
              while (1 <= s && 0 <= r);
            break;
          }
      }
    } finally {
      (No = !1), (Error.prepareStackTrace = n);
    }
    return (n = t ? t.displayName || t.name : "") ? In(n) : "";
  }
  function l1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return In(t.type);
      case 16:
        return In("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? In("Suspense Fallback")
          : In("Suspense");
      case 19:
        return In("SuspenseList");
      case 0:
      case 15:
        return jo(t.type, !1);
      case 11:
        return jo(t.type.render, !1);
      case 1:
        return jo(t.type, !0);
      case 31:
        return In("Activity");
      default:
        return "";
    }
  }
  function Ef(t) {
    try {
      var e = "",
        n = null;
      do (e += l1(t, n)), (n = t), (t = t.return);
      while (t);
      return e;
    } catch (s) {
      return (
        `
Error generating stack: ` +
        s.message +
        `
` +
        s.stack
      );
    }
  }
  var zo = Object.prototype.hasOwnProperty,
    Ro = i.unstable_scheduleCallback,
    Oo = i.unstable_cancelCallback,
    o1 = i.unstable_shouldYield,
    r1 = i.unstable_requestPaint,
    be = i.unstable_now,
    u1 = i.unstable_getCurrentPriorityLevel,
    Mf = i.unstable_ImmediatePriority,
    wf = i.unstable_UserBlockingPriority,
    Rs = i.unstable_NormalPriority,
    c1 = i.unstable_LowPriority,
    Cf = i.unstable_IdlePriority,
    f1 = i.log,
    h1 = i.unstable_setDisableYieldValue,
    ba = null,
    Se = null;
  function An(t) {
    if (
      (typeof f1 == "function" && h1(t),
      Se && typeof Se.setStrictMode == "function")
    )
      try {
        Se.setStrictMode(ba, t);
      } catch {}
  }
  var Te = Math.clz32 ? Math.clz32 : p1,
    d1 = Math.log,
    m1 = Math.LN2;
  function p1(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((d1(t) / m1) | 0)) | 0;
  }
  var Os = 256,
    Vs = 262144,
    _s = 4194304;
  function ti(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return 64;
      case 128:
        return 128;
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
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Bs(t, e, n) {
    var s = t.pendingLanes;
    if (s === 0) return 0;
    var r = 0,
      u = t.suspendedLanes,
      d = t.pingedLanes;
    t = t.warmLanes;
    var g = s & 134217727;
    return (
      g !== 0
        ? ((s = g & ~u),
          s !== 0
            ? (r = ti(s))
            : ((d &= g),
              d !== 0
                ? (r = ti(d))
                : n || ((n = g & ~t), n !== 0 && (r = ti(n)))))
        : ((g = s & ~u),
          g !== 0
            ? (r = ti(g))
            : d !== 0
            ? (r = ti(d))
            : n || ((n = s & ~t), n !== 0 && (r = ti(n)))),
      r === 0
        ? 0
        : e !== 0 &&
          e !== r &&
          (e & u) === 0 &&
          ((u = r & -r),
          (n = e & -e),
          u >= n || (u === 32 && (n & 4194048) !== 0))
        ? e
        : r
    );
  }
  function Sa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function y1(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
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
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Df() {
    var t = _s;
    return (_s <<= 1), (_s & 62914560) === 0 && (_s = 4194304), t;
  }
  function Vo(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function Ta(t, e) {
    (t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function g1(t, e, n, s, r, u) {
    var d = t.pendingLanes;
    (t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= n),
      (t.entangledLanes &= n),
      (t.errorRecoveryDisabledLanes &= n),
      (t.shellSuspendCounter = 0);
    var g = t.entanglements,
      T = t.expirationTimes,
      D = t.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var O = 31 - Te(n),
        U = 1 << O;
      (g[O] = 0), (T[O] = -1);
      var j = D[O];
      if (j !== null)
        for (D[O] = null, O = 0; O < j.length; O++) {
          var z = j[O];
          z !== null && (z.lane &= -536870913);
        }
      n &= ~U;
    }
    s !== 0 && Nf(t, s, 0),
      u !== 0 && r === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(d & ~e));
  }
  function Nf(t, e, n) {
    (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
    var s = 31 - Te(e);
    (t.entangledLanes |= e),
      (t.entanglements[s] = t.entanglements[s] | 1073741824 | (n & 261930));
  }
  function jf(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n; ) {
      var s = 31 - Te(n),
        r = 1 << s;
      (r & e) | (t[s] & e) && (t[s] |= e), (n &= ~r);
    }
  }
  function zf(t, e) {
    var n = e & -e;
    return (
      (n = (n & 42) !== 0 ? 1 : _o(n)),
      (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    );
  }
  function _o(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Bo(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Rf() {
    var t = F.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : gp(t.type));
  }
  function Of(t, e) {
    var n = F.p;
    try {
      return (F.p = t), e();
    } finally {
      F.p = n;
    }
  }
  var En = Math.random().toString(36).slice(2),
    ee = "__reactFiber$" + En,
    he = "__reactProps$" + En,
    Ei = "__reactContainer$" + En,
    Uo = "__reactEvents$" + En,
    v1 = "__reactListeners$" + En,
    x1 = "__reactHandles$" + En,
    Vf = "__reactResources$" + En,
    Aa = "__reactMarker$" + En;
  function Ho(t) {
    delete t[ee], delete t[he], delete t[Uo], delete t[v1], delete t[x1];
  }
  function Mi(t) {
    var e = t[ee];
    if (e) return e;
    for (var n = t.parentNode; n; ) {
      if ((e = n[Ei] || n[ee])) {
        if (
          ((n = e.alternate),
          e.child !== null || (n !== null && n.child !== null))
        )
          for (t = ep(t); t !== null; ) {
            if ((n = t[ee])) return n;
            t = ep(t);
          }
        return e;
      }
      (t = n), (n = t.parentNode);
    }
    return null;
  }
  function wi(t) {
    if ((t = t[ee] || t[Ei])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Ea(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Ci(t) {
    var e = t[Vf];
    return (
      e ||
        (e = t[Vf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Wt(t) {
    t[Aa] = !0;
  }
  var _f = new Set(),
    Bf = {};
  function ei(t, e) {
    Di(t, e), Di(t + "Capture", e);
  }
  function Di(t, e) {
    for (Bf[t] = e, t = 0; t < e.length; t++) _f.add(e[t]);
  }
  var b1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Uf = {},
    Hf = {};
  function S1(t) {
    return zo.call(Hf, t)
      ? !0
      : zo.call(Uf, t)
      ? !1
      : b1.test(t)
      ? (Hf[t] = !0)
      : ((Uf[t] = !0), !1);
  }
  function Us(t, e, n) {
    if (S1(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var s = e.toLowerCase().slice(0, 5);
            if (s !== "data-" && s !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + n);
      }
  }
  function Hs(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + n);
    }
  }
  function sn(t, e, n, s) {
    if (s === null) t.removeAttribute(n);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, "" + s);
    }
  }
  function ze(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Lf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function T1(t, e, n) {
    var s = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof s < "u" &&
      typeof s.get == "function" &&
      typeof s.set == "function"
    ) {
      var r = s.get,
        u = s.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return r.call(this);
          },
          set: function (d) {
            (n = "" + d), u.call(this, d);
          },
        }),
        Object.defineProperty(t, e, { enumerable: s.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (d) {
            n = "" + d;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function Lo(t) {
    if (!t._valueTracker) {
      var e = Lf(t) ? "checked" : "value";
      t._valueTracker = T1(t, e, "" + t[e]);
    }
  }
  function Yf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      s = "";
    return (
      t && (s = Lf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = s),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function Ls(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var A1 = /[\n"\\]/g;
  function Re(t) {
    return t.replace(A1, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Yo(t, e, n, s, r, u, d, g) {
    (t.name = ""),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (t.type = d)
        : t.removeAttribute("type"),
      e != null
        ? d === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + ze(e))
          : t.value !== "" + ze(e) && (t.value = "" + ze(e))
        : (d !== "submit" && d !== "reset") || t.removeAttribute("value"),
      e != null
        ? qo(t, d, ze(e))
        : n != null
        ? qo(t, d, ze(n))
        : s != null && t.removeAttribute("value"),
      r == null && u != null && (t.defaultChecked = !!u),
      r != null &&
        (t.checked = r && typeof r != "function" && typeof r != "symbol"),
      g != null &&
      typeof g != "function" &&
      typeof g != "symbol" &&
      typeof g != "boolean"
        ? (t.name = "" + ze(g))
        : t.removeAttribute("name");
  }
  function qf(t, e, n, s, r, u, d, g) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || n != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        Lo(t);
        return;
      }
      (n = n != null ? "" + ze(n) : ""),
        (e = e != null ? "" + ze(e) : n),
        g || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (s = s ?? r),
      (s = typeof s != "function" && typeof s != "symbol" && !!s),
      (t.checked = g ? t.checked : !!s),
      (t.defaultChecked = !!s),
      d != null &&
        typeof d != "function" &&
        typeof d != "symbol" &&
        typeof d != "boolean" &&
        (t.name = d),
      Lo(t);
  }
  function qo(t, e, n) {
    (e === "number" && Ls(t.ownerDocument) === t) ||
      t.defaultValue === "" + n ||
      (t.defaultValue = "" + n);
  }
  function Ni(t, e, n, s) {
    if (((t = t.options), e)) {
      e = {};
      for (var r = 0; r < n.length; r++) e["$" + n[r]] = !0;
      for (n = 0; n < t.length; n++)
        (r = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== r && (t[n].selected = r),
          r && s && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + ze(n), e = null, r = 0; r < t.length; r++) {
        if (t[r].value === n) {
          (t[r].selected = !0), s && (t[r].defaultSelected = !0);
          return;
        }
        e !== null || t[r].disabled || (e = t[r]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Gf(t, e, n) {
    if (
      e != null &&
      ((e = "" + ze(e)), e !== t.value && (t.value = e), n == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + ze(n) : "";
  }
  function Xf(t, e, n, s) {
    if (e == null) {
      if (s != null) {
        if (n != null) throw Error(o(92));
        if (Lt(s)) {
          if (1 < s.length) throw Error(o(93));
          s = s[0];
        }
        n = s;
      }
      n == null && (n = ""), (e = n);
    }
    (n = ze(e)),
      (t.defaultValue = n),
      (s = t.textContent),
      s === n && s !== "" && s !== null && (t.value = s),
      Lo(t);
  }
  function ji(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var E1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ff(t, e, n) {
    var s = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? s
        ? t.setProperty(e, "")
        : e === "float"
        ? (t.cssFloat = "")
        : (t[e] = "")
      : s
      ? t.setProperty(e, n)
      : typeof n != "number" || n === 0 || E1.has(e)
      ? e === "float"
        ? (t.cssFloat = n)
        : (t[e] = ("" + n).trim())
      : (t[e] = n + "px");
  }
  function Zf(t, e, n) {
    if (e != null && typeof e != "object") throw Error(o(62));
    if (((t = t.style), n != null)) {
      for (var s in n)
        !n.hasOwnProperty(s) ||
          (e != null && e.hasOwnProperty(s)) ||
          (s.indexOf("--") === 0
            ? t.setProperty(s, "")
            : s === "float"
            ? (t.cssFloat = "")
            : (t[s] = ""));
      for (var r in e)
        (s = e[r]), e.hasOwnProperty(r) && n[r] !== s && Ff(t, r, s);
    } else for (var u in e) e.hasOwnProperty(u) && Ff(t, u, e[u]);
  }
  function Go(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var M1 = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    w1 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ys(t) {
    return w1.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function ln() {}
  var Xo = null;
  function Fo(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var zi = null,
    Ri = null;
  function Qf(t) {
    var e = wi(t);
    if (e && (t = e.stateNode)) {
      var n = t[he] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Yo(
              t,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
            (e = n.name),
            n.type === "radio" && e != null)
          ) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + Re("" + e) + '"][type="radio"]'
              ),
                e = 0;
              e < n.length;
              e++
            ) {
              var s = n[e];
              if (s !== t && s.form === t.form) {
                var r = s[he] || null;
                if (!r) throw Error(o(90));
                Yo(
                  s,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              (s = n[e]), s.form === t.form && Yf(s);
          }
          break t;
        case "textarea":
          Gf(t, n.value, n.defaultValue);
          break t;
        case "select":
          (e = n.value), e != null && Ni(t, !!n.multiple, e, !1);
      }
    }
  }
  var Zo = !1;
  function Kf(t, e, n) {
    if (Zo) return t(e, n);
    Zo = !0;
    try {
      var s = t(e);
      return s;
    } finally {
      if (
        ((Zo = !1),
        (zi !== null || Ri !== null) &&
          (Cl(), zi && ((e = zi), (t = Ri), (Ri = zi = null), Qf(e), t)))
      )
        for (e = 0; e < t.length; e++) Qf(t[e]);
    }
  }
  function Ma(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var s = n[he] || null;
    if (s === null) return null;
    n = s[e];
    t: switch (e) {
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
        (s = !s.disabled) ||
          ((t = t.type),
          (s = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !s);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(o(231, e, typeof n));
    return n;
  }
  var on = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Qo = !1;
  if (on)
    try {
      var wa = {};
      Object.defineProperty(wa, "passive", {
        get: function () {
          Qo = !0;
        },
      }),
        window.addEventListener("test", wa, wa),
        window.removeEventListener("test", wa, wa);
    } catch {
      Qo = !1;
    }
  var Mn = null,
    Ko = null,
    qs = null;
  function kf() {
    if (qs) return qs;
    var t,
      e = Ko,
      n = e.length,
      s,
      r = "value" in Mn ? Mn.value : Mn.textContent,
      u = r.length;
    for (t = 0; t < n && e[t] === r[t]; t++);
    var d = n - t;
    for (s = 1; s <= d && e[n - s] === r[u - s]; s++);
    return (qs = r.slice(t, 1 < s ? 1 - s : void 0));
  }
  function Gs(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Xs() {
    return !0;
  }
  function Jf() {
    return !1;
  }
  function de(t) {
    function e(n, s, r, u, d) {
      (this._reactName = n),
        (this._targetInst = r),
        (this.type = s),
        (this.nativeEvent = u),
        (this.target = d),
        (this.currentTarget = null);
      for (var g in t)
        t.hasOwnProperty(g) && ((n = t[g]), (this[g] = n ? n(u) : u[g]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Xs
          : Jf),
        (this.isPropagationStopped = Jf),
        this
      );
    }
    return (
      x(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Xs));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Xs));
        },
        persist: function () {},
        isPersistent: Xs,
      }),
      e
    );
  }
  var ni = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Fs = de(ni),
    Ca = x({}, ni, { view: 0, detail: 0 }),
    C1 = de(Ca),
    ko,
    Jo,
    Da,
    Zs = x({}, Ca, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Wo,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Da &&
              (Da && t.type === "mousemove"
                ? ((ko = t.screenX - Da.screenX), (Jo = t.screenY - Da.screenY))
                : (Jo = ko = 0),
              (Da = t)),
            ko);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Jo;
      },
    }),
    Pf = de(Zs),
    D1 = x({}, Zs, { dataTransfer: 0 }),
    N1 = de(D1),
    j1 = x({}, Ca, { relatedTarget: 0 }),
    Po = de(j1),
    z1 = x({}, ni, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    R1 = de(z1),
    O1 = x({}, ni, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    V1 = de(O1),
    _1 = x({}, ni, { data: 0 }),
    Wf = de(_1),
    B1 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    U1 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    H1 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function L1(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = H1[t])
      ? !!e[t]
      : !1;
  }
  function Wo() {
    return L1;
  }
  var Y1 = x({}, Ca, {
      key: function (t) {
        if (t.key) {
          var e = B1[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Gs(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
          ? U1[t.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Wo,
      charCode: function (t) {
        return t.type === "keypress" ? Gs(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Gs(t)
          : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
      },
    }),
    q1 = de(Y1),
    G1 = x({}, Zs, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    $f = de(G1),
    X1 = x({}, Ca, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Wo,
    }),
    F1 = de(X1),
    Z1 = x({}, ni, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Q1 = de(Z1),
    K1 = x({}, Zs, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
          ? -t.wheelDeltaX
          : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
          ? -t.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    k1 = de(K1),
    J1 = x({}, ni, { newState: 0, oldState: 0 }),
    P1 = de(J1),
    W1 = [9, 13, 27, 32],
    $o = on && "CompositionEvent" in window,
    Na = null;
  on && "documentMode" in document && (Na = document.documentMode);
  var $1 = on && "TextEvent" in window && !Na,
    If = on && (!$o || (Na && 8 < Na && 11 >= Na)),
    th = " ",
    eh = !1;
  function nh(t, e) {
    switch (t) {
      case "keyup":
        return W1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ih(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var Oi = !1;
  function I1(t, e) {
    switch (t) {
      case "compositionend":
        return ih(e);
      case "keypress":
        return e.which !== 32 ? null : ((eh = !0), th);
      case "textInput":
        return (t = e.data), t === th && eh ? null : t;
      default:
        return null;
    }
  }
  function tv(t, e) {
    if (Oi)
      return t === "compositionend" || (!$o && nh(t, e))
        ? ((t = kf()), (qs = Ko = Mn = null), (Oi = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return If && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var ev = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function ah(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!ev[t.type] : e === "textarea";
  }
  function sh(t, e, n, s) {
    zi ? (Ri ? Ri.push(s) : (Ri = [s])) : (zi = s),
      (e = Vl(e, "onChange")),
      0 < e.length &&
        ((n = new Fs("onChange", "change", null, n, s)),
        t.push({ event: n, listeners: e }));
  }
  var ja = null,
    za = null;
  function nv(t) {
    qm(t, 0);
  }
  function Qs(t) {
    var e = Ea(t);
    if (Yf(e)) return t;
  }
  function lh(t, e) {
    if (t === "change") return e;
  }
  var oh = !1;
  if (on) {
    var Io;
    if (on) {
      var tr = "oninput" in document;
      if (!tr) {
        var rh = document.createElement("div");
        rh.setAttribute("oninput", "return;"),
          (tr = typeof rh.oninput == "function");
      }
      Io = tr;
    } else Io = !1;
    oh = Io && (!document.documentMode || 9 < document.documentMode);
  }
  function uh() {
    ja && (ja.detachEvent("onpropertychange", ch), (za = ja = null));
  }
  function ch(t) {
    if (t.propertyName === "value" && Qs(za)) {
      var e = [];
      sh(e, za, t, Fo(t)), Kf(nv, e);
    }
  }
  function iv(t, e, n) {
    t === "focusin"
      ? (uh(), (ja = e), (za = n), ja.attachEvent("onpropertychange", ch))
      : t === "focusout" && uh();
  }
  function av(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Qs(za);
  }
  function sv(t, e) {
    if (t === "click") return Qs(e);
  }
  function lv(t, e) {
    if (t === "input" || t === "change") return Qs(e);
  }
  function ov(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ae = typeof Object.is == "function" ? Object.is : ov;
  function Ra(t, e) {
    if (Ae(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      s = Object.keys(e);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var r = n[s];
      if (!zo.call(e, r) || !Ae(t[r], e[r])) return !1;
    }
    return !0;
  }
  function fh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function hh(t, e) {
    var n = fh(t);
    t = 0;
    for (var s; n; ) {
      if (n.nodeType === 3) {
        if (((s = t + n.textContent.length), t <= e && s >= e))
          return { node: n, offset: e - t };
        t = s;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = fh(n);
    }
  }
  function dh(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
        ? !1
        : e && e.nodeType === 3
        ? dh(t, e.parentNode)
        : "contains" in t
        ? t.contains(e)
        : t.compareDocumentPosition
        ? !!(t.compareDocumentPosition(e) & 16)
        : !1
      : !1;
  }
  function mh(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Ls(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Ls(t.document);
    }
    return e;
  }
  function er(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var rv = on && "documentMode" in document && 11 >= document.documentMode,
    Vi = null,
    nr = null,
    Oa = null,
    ir = !1;
  function ph(t, e, n) {
    var s =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ir ||
      Vi == null ||
      Vi !== Ls(s) ||
      ((s = Vi),
      "selectionStart" in s && er(s)
        ? (s = { start: s.selectionStart, end: s.selectionEnd })
        : ((s = (
            (s.ownerDocument && s.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (s = {
            anchorNode: s.anchorNode,
            anchorOffset: s.anchorOffset,
            focusNode: s.focusNode,
            focusOffset: s.focusOffset,
          })),
      (Oa && Ra(Oa, s)) ||
        ((Oa = s),
        (s = Vl(nr, "onSelect")),
        0 < s.length &&
          ((e = new Fs("onSelect", "select", null, e, n)),
          t.push({ event: e, listeners: s }),
          (e.target = Vi))));
  }
  function ii(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var _i = {
      animationend: ii("Animation", "AnimationEnd"),
      animationiteration: ii("Animation", "AnimationIteration"),
      animationstart: ii("Animation", "AnimationStart"),
      transitionrun: ii("Transition", "TransitionRun"),
      transitionstart: ii("Transition", "TransitionStart"),
      transitioncancel: ii("Transition", "TransitionCancel"),
      transitionend: ii("Transition", "TransitionEnd"),
    },
    ar = {},
    yh = {};
  on &&
    ((yh = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete _i.animationend.animation,
      delete _i.animationiteration.animation,
      delete _i.animationstart.animation),
    "TransitionEvent" in window || delete _i.transitionend.transition);
  function ai(t) {
    if (ar[t]) return ar[t];
    if (!_i[t]) return t;
    var e = _i[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in yh) return (ar[t] = e[n]);
    return t;
  }
  var gh = ai("animationend"),
    vh = ai("animationiteration"),
    xh = ai("animationstart"),
    uv = ai("transitionrun"),
    cv = ai("transitionstart"),
    fv = ai("transitioncancel"),
    bh = ai("transitionend"),
    Sh = new Map(),
    sr =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  sr.push("scrollEnd");
  function Xe(t, e) {
    Sh.set(t, e), ei(e, [t]);
  }
  var Ks =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Oe = [],
    Bi = 0,
    lr = 0;
  function ks() {
    for (var t = Bi, e = (lr = Bi = 0); e < t; ) {
      var n = Oe[e];
      Oe[e++] = null;
      var s = Oe[e];
      Oe[e++] = null;
      var r = Oe[e];
      Oe[e++] = null;
      var u = Oe[e];
      if (((Oe[e++] = null), s !== null && r !== null)) {
        var d = s.pending;
        d === null ? (r.next = r) : ((r.next = d.next), (d.next = r)),
          (s.pending = r);
      }
      u !== 0 && Th(n, r, u);
    }
  }
  function Js(t, e, n, s) {
    (Oe[Bi++] = t),
      (Oe[Bi++] = e),
      (Oe[Bi++] = n),
      (Oe[Bi++] = s),
      (lr |= s),
      (t.lanes |= s),
      (t = t.alternate),
      t !== null && (t.lanes |= s);
  }
  function or(t, e, n, s) {
    return Js(t, e, n, s), Ps(t);
  }
  function si(t, e) {
    return Js(t, null, null, e), Ps(t);
  }
  function Th(t, e, n) {
    t.lanes |= n;
    var s = t.alternate;
    s !== null && (s.lanes |= n);
    for (var r = !1, u = t.return; u !== null; )
      (u.childLanes |= n),
        (s = u.alternate),
        s !== null && (s.childLanes |= n),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (r = !0)),
        (t = u),
        (u = u.return);
    return t.tag === 3
      ? ((u = t.stateNode),
        r &&
          e !== null &&
          ((r = 31 - Te(n)),
          (t = u.hiddenUpdates),
          (s = t[r]),
          s === null ? (t[r] = [e]) : s.push(e),
          (e.lane = n | 536870912)),
        u)
      : null;
  }
  function Ps(t) {
    if (50 < es) throw ((es = 0), (yu = null), Error(o(185)));
    for (var e = t.return; e !== null; ) (t = e), (e = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ui = {};
  function hv(t, e, n, s) {
    (this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = s),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Ee(t, e, n, s) {
    return new hv(t, e, n, s);
  }
  function rr(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function rn(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = Ee(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 65011712),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      (n.refCleanup = t.refCleanup),
      n
    );
  }
  function Ah(t, e) {
    t.flags &= 65011714;
    var n = t.alternate;
    return (
      n === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = n.childLanes),
          (t.lanes = n.lanes),
          (t.child = n.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = n.memoizedProps),
          (t.memoizedState = n.memoizedState),
          (t.updateQueue = n.updateQueue),
          (t.type = n.type),
          (e = n.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Ws(t, e, n, s, r, u) {
    var d = 0;
    if (((s = t), typeof t == "function")) rr(t) && (d = 1);
    else if (typeof t == "string")
      d = gx(t, n, P.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
        ? 27
        : 5;
    else
      t: switch (t) {
        case at:
          return (t = Ee(31, n, e, r)), (t.elementType = at), (t.lanes = u), t;
        case V:
          return li(n.children, r, u, e);
        case Y:
          (d = 8), (r |= 24);
          break;
        case q:
          return (
            (t = Ee(12, n, e, r | 2)), (t.elementType = q), (t.lanes = u), t
          );
        case Q:
          return (t = Ee(13, n, e, r)), (t.elementType = Q), (t.lanes = u), t;
        case rt:
          return (t = Ee(19, n, e, r)), (t.elementType = rt), (t.lanes = u), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case B:
                d = 10;
                break t;
              case X:
                d = 9;
                break t;
              case G:
                d = 11;
                break t;
              case et:
                d = 14;
                break t;
              case I:
                (d = 16), (s = null);
                break t;
            }
          (d = 29),
            (n = Error(o(130, t === null ? "null" : typeof t, ""))),
            (s = null);
      }
    return (
      (e = Ee(d, n, e, r)), (e.elementType = t), (e.type = s), (e.lanes = u), e
    );
  }
  function li(t, e, n, s) {
    return (t = Ee(7, t, s, e)), (t.lanes = n), t;
  }
  function ur(t, e, n) {
    return (t = Ee(6, t, null, e)), (t.lanes = n), t;
  }
  function Eh(t) {
    var e = Ee(18, null, null, 0);
    return (e.stateNode = t), e;
  }
  function cr(t, e, n) {
    return (
      (e = Ee(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Mh = new WeakMap();
  function Ve(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = Mh.get(t);
      return n !== void 0
        ? n
        : ((e = { value: t, source: e, stack: Ef(e) }), Mh.set(t, e), e);
    }
    return { value: t, source: e, stack: Ef(e) };
  }
  var Hi = [],
    Li = 0,
    $s = null,
    Va = 0,
    _e = [],
    Be = 0,
    wn = null,
    We = 1,
    $e = "";
  function un(t, e) {
    (Hi[Li++] = Va), (Hi[Li++] = $s), ($s = t), (Va = e);
  }
  function wh(t, e, n) {
    (_e[Be++] = We), (_e[Be++] = $e), (_e[Be++] = wn), (wn = t);
    var s = We;
    t = $e;
    var r = 32 - Te(s) - 1;
    (s &= ~(1 << r)), (n += 1);
    var u = 32 - Te(e) + r;
    if (30 < u) {
      var d = r - (r % 5);
      (u = (s & ((1 << d) - 1)).toString(32)),
        (s >>= d),
        (r -= d),
        (We = (1 << (32 - Te(e) + r)) | (n << r) | s),
        ($e = u + t);
    } else (We = (1 << u) | (n << r) | s), ($e = t);
  }
  function fr(t) {
    t.return !== null && (un(t, 1), wh(t, 1, 0));
  }
  function hr(t) {
    for (; t === $s; )
      ($s = Hi[--Li]), (Hi[Li] = null), (Va = Hi[--Li]), (Hi[Li] = null);
    for (; t === wn; )
      (wn = _e[--Be]),
        (_e[Be] = null),
        ($e = _e[--Be]),
        (_e[Be] = null),
        (We = _e[--Be]),
        (_e[Be] = null);
  }
  function Ch(t, e) {
    (_e[Be++] = We),
      (_e[Be++] = $e),
      (_e[Be++] = wn),
      (We = e.id),
      ($e = e.overflow),
      (wn = t);
  }
  var ne = null,
    Rt = null,
    vt = !1,
    Cn = null,
    Ue = !1,
    dr = Error(o(519));
  function Dn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        ""
      )
    );
    throw (_a(Ve(e, t)), dr);
  }
  function Dh(t) {
    var e = t.stateNode,
      n = t.type,
      s = t.memoizedProps;
    switch (((e[ee] = t), (e[he] = s), n)) {
      case "dialog":
        dt("cancel", e), dt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        dt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < is.length; n++) dt(is[n], e);
        break;
      case "source":
        dt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        dt("error", e), dt("load", e);
        break;
      case "details":
        dt("toggle", e);
        break;
      case "input":
        dt("invalid", e),
          qf(
            e,
            s.value,
            s.defaultValue,
            s.checked,
            s.defaultChecked,
            s.type,
            s.name,
            !0
          );
        break;
      case "select":
        dt("invalid", e);
        break;
      case "textarea":
        dt("invalid", e), Xf(e, s.value, s.defaultValue, s.children);
    }
    (n = s.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      e.textContent === "" + n ||
      s.suppressHydrationWarning === !0 ||
      Zm(e.textContent, n)
        ? (s.popover != null && (dt("beforetoggle", e), dt("toggle", e)),
          s.onScroll != null && dt("scroll", e),
          s.onScrollEnd != null && dt("scrollend", e),
          s.onClick != null && (e.onclick = ln),
          (e = !0))
        : (e = !1),
      e || Dn(t, !0);
  }
  function Nh(t) {
    for (ne = t.return; ne; )
      switch (ne.tag) {
        case 5:
        case 31:
        case 13:
          Ue = !1;
          return;
        case 27:
        case 3:
          Ue = !0;
          return;
        default:
          ne = ne.return;
      }
  }
  function Yi(t) {
    if (t !== ne) return !1;
    if (!vt) return Nh(t), (vt = !0), !1;
    var e = t.tag,
      n;
    if (
      ((n = e !== 3 && e !== 27) &&
        ((n = e === 5) &&
          ((n = t.type),
          (n =
            !(n !== "form" && n !== "button") || zu(t.type, t.memoizedProps))),
        (n = !n)),
      n && Rt && Dn(t),
      Nh(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Rt = tp(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Rt = tp(t);
    } else
      e === 27
        ? ((e = Rt), Gn(t.type) ? ((t = Bu), (Bu = null), (Rt = t)) : (Rt = e))
        : (Rt = ne ? Le(t.stateNode.nextSibling) : null);
    return !0;
  }
  function oi() {
    (Rt = ne = null), (vt = !1);
  }
  function mr() {
    var t = Cn;
    return (
      t !== null &&
        (ge === null ? (ge = t) : ge.push.apply(ge, t), (Cn = null)),
      t
    );
  }
  function _a(t) {
    Cn === null ? (Cn = [t]) : Cn.push(t);
  }
  var pr = E(null),
    ri = null,
    cn = null;
  function Nn(t, e, n) {
    Z(pr, e._currentValue), (e._currentValue = n);
  }
  function fn(t) {
    (t._currentValue = pr.current), H(pr);
  }
  function yr(t, e, n) {
    for (; t !== null; ) {
      var s = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), s !== null && (s.childLanes |= e))
          : s !== null && (s.childLanes & e) !== e && (s.childLanes |= e),
        t === n)
      )
        break;
      t = t.return;
    }
  }
  function gr(t, e, n, s) {
    var r = t.child;
    for (r !== null && (r.return = t); r !== null; ) {
      var u = r.dependencies;
      if (u !== null) {
        var d = r.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var g = u;
          u = r;
          for (var T = 0; T < e.length; T++)
            if (g.context === e[T]) {
              (u.lanes |= n),
                (g = u.alternate),
                g !== null && (g.lanes |= n),
                yr(u.return, n, t),
                s || (d = null);
              break t;
            }
          u = g.next;
        }
      } else if (r.tag === 18) {
        if (((d = r.return), d === null)) throw Error(o(341));
        (d.lanes |= n),
          (u = d.alternate),
          u !== null && (u.lanes |= n),
          yr(d, n, t),
          (d = null);
      } else d = r.child;
      if (d !== null) d.return = r;
      else
        for (d = r; d !== null; ) {
          if (d === t) {
            d = null;
            break;
          }
          if (((r = d.sibling), r !== null)) {
            (r.return = d.return), (d = r);
            break;
          }
          d = d.return;
        }
      r = d;
    }
  }
  function qi(t, e, n, s) {
    t = null;
    for (var r = e, u = !1; r !== null; ) {
      if (!u) {
        if ((r.flags & 524288) !== 0) u = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var d = r.alternate;
        if (d === null) throw Error(o(387));
        if (((d = d.memoizedProps), d !== null)) {
          var g = r.type;
          Ae(r.pendingProps.value, d.value) ||
            (t !== null ? t.push(g) : (t = [g]));
        }
      } else if (r === Et.current) {
        if (((d = r.alternate), d === null)) throw Error(o(387));
        d.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
          (t !== null ? t.push(rs) : (t = [rs]));
      }
      r = r.return;
    }
    t !== null && gr(e, t, n, s), (e.flags |= 262144);
  }
  function Is(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ae(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function ui(t) {
    (ri = t),
      (cn = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function ie(t) {
    return jh(ri, t);
  }
  function tl(t, e) {
    return ri === null && ui(t), jh(t, e);
  }
  function jh(t, e) {
    var n = e._currentValue;
    if (((e = { context: e, memoizedValue: n, next: null }), cn === null)) {
      if (t === null) throw Error(o(308));
      (cn = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288);
    } else cn = cn.next = e;
    return n;
  }
  var dv =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (n, s) {
                  t.push(s);
                },
              });
            this.abort = function () {
              (e.aborted = !0),
                t.forEach(function (n) {
                  return n();
                });
            };
          },
    mv = i.unstable_scheduleCallback,
    pv = i.unstable_NormalPriority,
    Ft = {
      $$typeof: B,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function vr() {
    return { controller: new dv(), data: new Map(), refCount: 0 };
  }
  function Ba(t) {
    t.refCount--,
      t.refCount === 0 &&
        mv(pv, function () {
          t.controller.abort();
        });
  }
  var Ua = null,
    xr = 0,
    Gi = 0,
    Xi = null;
  function yv(t, e) {
    if (Ua === null) {
      var n = (Ua = []);
      (xr = 0),
        (Gi = Tu()),
        (Xi = {
          status: "pending",
          value: void 0,
          then: function (s) {
            n.push(s);
          },
        });
    }
    return xr++, e.then(zh, zh), e;
  }
  function zh() {
    if (--xr === 0 && Ua !== null) {
      Xi !== null && (Xi.status = "fulfilled");
      var t = Ua;
      (Ua = null), (Gi = 0), (Xi = null);
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function gv(t, e) {
    var n = [],
      s = {
        status: "pending",
        value: null,
        reason: null,
        then: function (r) {
          n.push(r);
        },
      };
    return (
      t.then(
        function () {
          (s.status = "fulfilled"), (s.value = e);
          for (var r = 0; r < n.length; r++) (0, n[r])(e);
        },
        function (r) {
          for (s.status = "rejected", s.reason = r, r = 0; r < n.length; r++)
            (0, n[r])(void 0);
        }
      ),
      s
    );
  }
  var Rh = R.S;
  R.S = function (t, e) {
    (pm = be()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        yv(t, e),
      Rh !== null && Rh(t, e);
  };
  var ci = E(null);
  function br() {
    var t = ci.current;
    return t !== null ? t : zt.pooledCache;
  }
  function el(t, e) {
    e === null ? Z(ci, ci.current) : Z(ci, e.pool);
  }
  function Oh() {
    var t = br();
    return t === null ? null : { parent: Ft._currentValue, pool: t };
  }
  var Fi = Error(o(460)),
    Sr = Error(o(474)),
    nl = Error(o(542)),
    il = { then: function () {} };
  function Vh(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function _h(t, e, n) {
    switch (
      ((n = t[n]),
      n === void 0 ? t.push(e) : n !== e && (e.then(ln, ln), (e = n)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), Uh(t), t);
      default:
        if (typeof e.status == "string") e.then(ln, ln);
        else {
          if (((t = zt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(o(482));
          (t = e),
            (t.status = "pending"),
            t.then(
              function (s) {
                if (e.status === "pending") {
                  var r = e;
                  (r.status = "fulfilled"), (r.value = s);
                }
              },
              function (s) {
                if (e.status === "pending") {
                  var r = e;
                  (r.status = "rejected"), (r.reason = s);
                }
              }
            );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), Uh(t), t);
        }
        throw ((hi = e), Fi);
    }
  }
  function fi(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((hi = n), Fi)
        : n;
    }
  }
  var hi = null;
  function Bh() {
    if (hi === null) throw Error(o(459));
    var t = hi;
    return (hi = null), t;
  }
  function Uh(t) {
    if (t === Fi || t === nl) throw Error(o(483));
  }
  var Zi = null,
    Ha = 0;
  function al(t) {
    var e = Ha;
    return (Ha += 1), Zi === null && (Zi = []), _h(Zi, t, e);
  }
  function La(t, e) {
    (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
  }
  function sl(t, e) {
    throw e.$$typeof === S
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          o(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t
          )
        ));
  }
  function Hh(t) {
    function e(M, A) {
      if (t) {
        var C = M.deletions;
        C === null ? ((M.deletions = [A]), (M.flags |= 16)) : C.push(A);
      }
    }
    function n(M, A) {
      if (!t) return null;
      for (; A !== null; ) e(M, A), (A = A.sibling);
      return null;
    }
    function s(M) {
      for (var A = new Map(); M !== null; )
        M.key !== null ? A.set(M.key, M) : A.set(M.index, M), (M = M.sibling);
      return A;
    }
    function r(M, A) {
      return (M = rn(M, A)), (M.index = 0), (M.sibling = null), M;
    }
    function u(M, A, C) {
      return (
        (M.index = C),
        t
          ? ((C = M.alternate),
            C !== null
              ? ((C = C.index), C < A ? ((M.flags |= 67108866), A) : C)
              : ((M.flags |= 67108866), A))
          : ((M.flags |= 1048576), A)
      );
    }
    function d(M) {
      return t && M.alternate === null && (M.flags |= 67108866), M;
    }
    function g(M, A, C, _) {
      return A === null || A.tag !== 6
        ? ((A = ur(C, M.mode, _)), (A.return = M), A)
        : ((A = r(A, C)), (A.return = M), A);
    }
    function T(M, A, C, _) {
      var nt = C.type;
      return nt === V
        ? O(M, A, C.props.children, _, C.key)
        : A !== null &&
          (A.elementType === nt ||
            (typeof nt == "object" &&
              nt !== null &&
              nt.$$typeof === I &&
              fi(nt) === A.type))
        ? ((A = r(A, C.props)), La(A, C), (A.return = M), A)
        : ((A = Ws(C.type, C.key, C.props, null, M.mode, _)),
          La(A, C),
          (A.return = M),
          A);
    }
    function D(M, A, C, _) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== C.containerInfo ||
        A.stateNode.implementation !== C.implementation
        ? ((A = cr(C, M.mode, _)), (A.return = M), A)
        : ((A = r(A, C.children || [])), (A.return = M), A);
    }
    function O(M, A, C, _, nt) {
      return A === null || A.tag !== 7
        ? ((A = li(C, M.mode, _, nt)), (A.return = M), A)
        : ((A = r(A, C)), (A.return = M), A);
    }
    function U(M, A, C) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return (A = ur("" + A, M.mode, C)), (A.return = M), A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case w:
            return (
              (C = Ws(A.type, A.key, A.props, null, M.mode, C)),
              La(C, A),
              (C.return = M),
              C
            );
          case N:
            return (A = cr(A, M.mode, C)), (A.return = M), A;
          case I:
            return (A = fi(A)), U(M, A, C);
        }
        if (Lt(A) || bt(A))
          return (A = li(A, M.mode, C, null)), (A.return = M), A;
        if (typeof A.then == "function") return U(M, al(A), C);
        if (A.$$typeof === B) return U(M, tl(M, A), C);
        sl(M, A);
      }
      return null;
    }
    function j(M, A, C, _) {
      var nt = A !== null ? A.key : null;
      if (
        (typeof C == "string" && C !== "") ||
        typeof C == "number" ||
        typeof C == "bigint"
      )
        return nt !== null ? null : g(M, A, "" + C, _);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case w:
            return C.key === nt ? T(M, A, C, _) : null;
          case N:
            return C.key === nt ? D(M, A, C, _) : null;
          case I:
            return (C = fi(C)), j(M, A, C, _);
        }
        if (Lt(C) || bt(C)) return nt !== null ? null : O(M, A, C, _, null);
        if (typeof C.then == "function") return j(M, A, al(C), _);
        if (C.$$typeof === B) return j(M, A, tl(M, C), _);
        sl(M, C);
      }
      return null;
    }
    function z(M, A, C, _, nt) {
      if (
        (typeof _ == "string" && _ !== "") ||
        typeof _ == "number" ||
        typeof _ == "bigint"
      )
        return (M = M.get(C) || null), g(A, M, "" + _, nt);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case w:
            return (
              (M = M.get(_.key === null ? C : _.key) || null), T(A, M, _, nt)
            );
          case N:
            return (
              (M = M.get(_.key === null ? C : _.key) || null), D(A, M, _, nt)
            );
          case I:
            return (_ = fi(_)), z(M, A, C, _, nt);
        }
        if (Lt(_) || bt(_)) return (M = M.get(C) || null), O(A, M, _, nt, null);
        if (typeof _.then == "function") return z(M, A, C, al(_), nt);
        if (_.$$typeof === B) return z(M, A, C, tl(A, _), nt);
        sl(A, _);
      }
      return null;
    }
    function k(M, A, C, _) {
      for (
        var nt = null, St = null, $ = A, ct = (A = 0), pt = null;
        $ !== null && ct < C.length;
        ct++
      ) {
        $.index > ct ? ((pt = $), ($ = null)) : (pt = $.sibling);
        var Tt = j(M, $, C[ct], _);
        if (Tt === null) {
          $ === null && ($ = pt);
          break;
        }
        t && $ && Tt.alternate === null && e(M, $),
          (A = u(Tt, A, ct)),
          St === null ? (nt = Tt) : (St.sibling = Tt),
          (St = Tt),
          ($ = pt);
      }
      if (ct === C.length) return n(M, $), vt && un(M, ct), nt;
      if ($ === null) {
        for (; ct < C.length; ct++)
          ($ = U(M, C[ct], _)),
            $ !== null &&
              ((A = u($, A, ct)),
              St === null ? (nt = $) : (St.sibling = $),
              (St = $));
        return vt && un(M, ct), nt;
      }
      for ($ = s($); ct < C.length; ct++)
        (pt = z($, M, ct, C[ct], _)),
          pt !== null &&
            (t &&
              pt.alternate !== null &&
              $.delete(pt.key === null ? ct : pt.key),
            (A = u(pt, A, ct)),
            St === null ? (nt = pt) : (St.sibling = pt),
            (St = pt));
      return (
        t &&
          $.forEach(function (Kn) {
            return e(M, Kn);
          }),
        vt && un(M, ct),
        nt
      );
    }
    function it(M, A, C, _) {
      if (C == null) throw Error(o(151));
      for (
        var nt = null, St = null, $ = A, ct = (A = 0), pt = null, Tt = C.next();
        $ !== null && !Tt.done;
        ct++, Tt = C.next()
      ) {
        $.index > ct ? ((pt = $), ($ = null)) : (pt = $.sibling);
        var Kn = j(M, $, Tt.value, _);
        if (Kn === null) {
          $ === null && ($ = pt);
          break;
        }
        t && $ && Kn.alternate === null && e(M, $),
          (A = u(Kn, A, ct)),
          St === null ? (nt = Kn) : (St.sibling = Kn),
          (St = Kn),
          ($ = pt);
      }
      if (Tt.done) return n(M, $), vt && un(M, ct), nt;
      if ($ === null) {
        for (; !Tt.done; ct++, Tt = C.next())
          (Tt = U(M, Tt.value, _)),
            Tt !== null &&
              ((A = u(Tt, A, ct)),
              St === null ? (nt = Tt) : (St.sibling = Tt),
              (St = Tt));
        return vt && un(M, ct), nt;
      }
      for ($ = s($); !Tt.done; ct++, Tt = C.next())
        (Tt = z($, M, ct, Tt.value, _)),
          Tt !== null &&
            (t &&
              Tt.alternate !== null &&
              $.delete(Tt.key === null ? ct : Tt.key),
            (A = u(Tt, A, ct)),
            St === null ? (nt = Tt) : (St.sibling = Tt),
            (St = Tt));
      return (
        t &&
          $.forEach(function (Dx) {
            return e(M, Dx);
          }),
        vt && un(M, ct),
        nt
      );
    }
    function Nt(M, A, C, _) {
      if (
        (typeof C == "object" &&
          C !== null &&
          C.type === V &&
          C.key === null &&
          (C = C.props.children),
        typeof C == "object" && C !== null)
      ) {
        switch (C.$$typeof) {
          case w:
            t: {
              for (var nt = C.key; A !== null; ) {
                if (A.key === nt) {
                  if (((nt = C.type), nt === V)) {
                    if (A.tag === 7) {
                      n(M, A.sibling),
                        (_ = r(A, C.props.children)),
                        (_.return = M),
                        (M = _);
                      break t;
                    }
                  } else if (
                    A.elementType === nt ||
                    (typeof nt == "object" &&
                      nt !== null &&
                      nt.$$typeof === I &&
                      fi(nt) === A.type)
                  ) {
                    n(M, A.sibling),
                      (_ = r(A, C.props)),
                      La(_, C),
                      (_.return = M),
                      (M = _);
                    break t;
                  }
                  n(M, A);
                  break;
                } else e(M, A);
                A = A.sibling;
              }
              C.type === V
                ? ((_ = li(C.props.children, M.mode, _, C.key)),
                  (_.return = M),
                  (M = _))
                : ((_ = Ws(C.type, C.key, C.props, null, M.mode, _)),
                  La(_, C),
                  (_.return = M),
                  (M = _));
            }
            return d(M);
          case N:
            t: {
              for (nt = C.key; A !== null; ) {
                if (A.key === nt)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === C.containerInfo &&
                    A.stateNode.implementation === C.implementation
                  ) {
                    n(M, A.sibling),
                      (_ = r(A, C.children || [])),
                      (_.return = M),
                      (M = _);
                    break t;
                  } else {
                    n(M, A);
                    break;
                  }
                else e(M, A);
                A = A.sibling;
              }
              (_ = cr(C, M.mode, _)), (_.return = M), (M = _);
            }
            return d(M);
          case I:
            return (C = fi(C)), Nt(M, A, C, _);
        }
        if (Lt(C)) return k(M, A, C, _);
        if (bt(C)) {
          if (((nt = bt(C)), typeof nt != "function")) throw Error(o(150));
          return (C = nt.call(C)), it(M, A, C, _);
        }
        if (typeof C.then == "function") return Nt(M, A, al(C), _);
        if (C.$$typeof === B) return Nt(M, A, tl(M, C), _);
        sl(M, C);
      }
      return (typeof C == "string" && C !== "") ||
        typeof C == "number" ||
        typeof C == "bigint"
        ? ((C = "" + C),
          A !== null && A.tag === 6
            ? (n(M, A.sibling), (_ = r(A, C)), (_.return = M), (M = _))
            : (n(M, A), (_ = ur(C, M.mode, _)), (_.return = M), (M = _)),
          d(M))
        : n(M, A);
    }
    return function (M, A, C, _) {
      try {
        Ha = 0;
        var nt = Nt(M, A, C, _);
        return (Zi = null), nt;
      } catch ($) {
        if ($ === Fi || $ === nl) throw $;
        var St = Ee(29, $, null, M.mode);
        return (St.lanes = _), (St.return = M), St;
      }
    };
  }
  var di = Hh(!0),
    Lh = Hh(!1),
    jn = !1;
  function Tr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Ar(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        });
  }
  function zn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Rn(t, e, n) {
    var s = t.updateQueue;
    if (s === null) return null;
    if (((s = s.shared), (At & 2) !== 0)) {
      var r = s.pending;
      return (
        r === null ? (e.next = e) : ((e.next = r.next), (r.next = e)),
        (s.pending = e),
        (e = Ps(t)),
        Th(t, null, n),
        e
      );
    }
    return Js(t, s, e, n), Ps(t);
  }
  function Ya(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194048) !== 0))
    ) {
      var s = e.lanes;
      (s &= t.pendingLanes), (n |= s), (e.lanes = n), jf(t, n);
    }
  }
  function Er(t, e) {
    var n = t.updateQueue,
      s = t.alternate;
    if (s !== null && ((s = s.updateQueue), n === s)) {
      var r = null,
        u = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          u === null ? (r = u = d) : (u = u.next = d), (n = n.next);
        } while (n !== null);
        u === null ? (r = u = e) : (u = u.next = e);
      } else r = u = e;
      (n = {
        baseState: s.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: u,
        shared: s.shared,
        callbacks: s.callbacks,
      }),
        (t.updateQueue = n);
      return;
    }
    (t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e);
  }
  var Mr = !1;
  function qa() {
    if (Mr) {
      var t = Xi;
      if (t !== null) throw t;
    }
  }
  function Ga(t, e, n, s) {
    Mr = !1;
    var r = t.updateQueue;
    jn = !1;
    var u = r.firstBaseUpdate,
      d = r.lastBaseUpdate,
      g = r.shared.pending;
    if (g !== null) {
      r.shared.pending = null;
      var T = g,
        D = T.next;
      (T.next = null), d === null ? (u = D) : (d.next = D), (d = T);
      var O = t.alternate;
      O !== null &&
        ((O = O.updateQueue),
        (g = O.lastBaseUpdate),
        g !== d &&
          (g === null ? (O.firstBaseUpdate = D) : (g.next = D),
          (O.lastBaseUpdate = T)));
    }
    if (u !== null) {
      var U = r.baseState;
      (d = 0), (O = D = T = null), (g = u);
      do {
        var j = g.lane & -536870913,
          z = j !== g.lane;
        if (z ? (mt & j) === j : (s & j) === j) {
          j !== 0 && j === Gi && (Mr = !0),
            O !== null &&
              (O = O.next =
                {
                  lane: 0,
                  tag: g.tag,
                  payload: g.payload,
                  callback: null,
                  next: null,
                });
          t: {
            var k = t,
              it = g;
            j = e;
            var Nt = n;
            switch (it.tag) {
              case 1:
                if (((k = it.payload), typeof k == "function")) {
                  U = k.call(Nt, U, j);
                  break t;
                }
                U = k;
                break t;
              case 3:
                k.flags = (k.flags & -65537) | 128;
              case 0:
                if (
                  ((k = it.payload),
                  (j = typeof k == "function" ? k.call(Nt, U, j) : k),
                  j == null)
                )
                  break t;
                U = x({}, U, j);
                break t;
              case 2:
                jn = !0;
            }
          }
          (j = g.callback),
            j !== null &&
              ((t.flags |= 64),
              z && (t.flags |= 8192),
              (z = r.callbacks),
              z === null ? (r.callbacks = [j]) : z.push(j));
        } else
          (z = {
            lane: j,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null,
          }),
            O === null ? ((D = O = z), (T = U)) : (O = O.next = z),
            (d |= j);
        if (((g = g.next), g === null)) {
          if (((g = r.shared.pending), g === null)) break;
          (z = g),
            (g = z.next),
            (z.next = null),
            (r.lastBaseUpdate = z),
            (r.shared.pending = null);
        }
      } while (!0);
      O === null && (T = U),
        (r.baseState = T),
        (r.firstBaseUpdate = D),
        (r.lastBaseUpdate = O),
        u === null && (r.shared.lanes = 0),
        (Un |= d),
        (t.lanes = d),
        (t.memoizedState = U);
    }
  }
  function Yh(t, e) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(e);
  }
  function qh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++) Yh(n[t], e);
  }
  var Qi = E(null),
    ll = E(0);
  function Gh(t, e) {
    (t = bn), Z(ll, t), Z(Qi, e), (bn = t | e.baseLanes);
  }
  function wr() {
    Z(ll, bn), Z(Qi, Qi.current);
  }
  function Cr() {
    (bn = ll.current), H(Qi), H(ll);
  }
  var Me = E(null),
    He = null;
  function On(t) {
    var e = t.alternate;
    Z(qt, qt.current & 1),
      Z(Me, t),
      He === null &&
        (e === null || Qi.current !== null || e.memoizedState !== null) &&
        (He = t);
  }
  function Dr(t) {
    Z(qt, qt.current), Z(Me, t), He === null && (He = t);
  }
  function Xh(t) {
    t.tag === 22
      ? (Z(qt, qt.current), Z(Me, t), He === null && (He = t))
      : Vn();
  }
  function Vn() {
    Z(qt, qt.current), Z(Me, Me.current);
  }
  function we(t) {
    H(Me), He === t && (He = null), H(qt);
  }
  var qt = E(0);
  function ol(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || Vu(n) || _u(n)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  var hn = 0,
    ot = null,
    Ct = null,
    Zt = null,
    rl = !1,
    Ki = !1,
    mi = !1,
    ul = 0,
    Xa = 0,
    ki = null,
    vv = 0;
  function Bt() {
    throw Error(o(321));
  }
  function Nr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ae(t[n], e[n])) return !1;
    return !0;
  }
  function jr(t, e, n, s, r, u) {
    return (
      (hn = u),
      (ot = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (R.H = t === null || t.memoizedState === null ? wd : Zr),
      (mi = !1),
      (u = n(s, r)),
      (mi = !1),
      Ki && (u = Zh(e, n, s, r)),
      Fh(t),
      u
    );
  }
  function Fh(t) {
    R.H = Qa;
    var e = Ct !== null && Ct.next !== null;
    if (((hn = 0), (Zt = Ct = ot = null), (rl = !1), (Xa = 0), (ki = null), e))
      throw Error(o(300));
    t === null ||
      Qt ||
      ((t = t.dependencies), t !== null && Is(t) && (Qt = !0));
  }
  function Zh(t, e, n, s) {
    ot = t;
    var r = 0;
    do {
      if ((Ki && (ki = null), (Xa = 0), (Ki = !1), 25 <= r))
        throw Error(o(301));
      if (((r += 1), (Zt = Ct = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        (u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0);
      }
      (R.H = Cd), (u = e(n, s));
    } while (Ki);
    return u;
  }
  function xv() {
    var t = R.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Fa(e) : e),
      (t = t.useState()[0]),
      (Ct !== null ? Ct.memoizedState : null) !== t && (ot.flags |= 1024),
      e
    );
  }
  function zr() {
    var t = ul !== 0;
    return (ul = 0), t;
  }
  function Rr(t, e, n) {
    (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n);
  }
  function Or(t) {
    if (rl) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), (t = t.next);
      }
      rl = !1;
    }
    (hn = 0), (Zt = Ct = ot = null), (Ki = !1), (Xa = ul = 0), (ki = null);
  }
  function ue() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Zt === null ? (ot.memoizedState = Zt = t) : (Zt = Zt.next = t), Zt;
  }
  function Gt() {
    if (Ct === null) {
      var t = ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ct.next;
    var e = Zt === null ? ot.memoizedState : Zt.next;
    if (e !== null) (Zt = e), (Ct = t);
    else {
      if (t === null)
        throw ot.alternate === null ? Error(o(467)) : Error(o(310));
      (Ct = t),
        (t = {
          memoizedState: Ct.memoizedState,
          baseState: Ct.baseState,
          baseQueue: Ct.baseQueue,
          queue: Ct.queue,
          next: null,
        }),
        Zt === null ? (ot.memoizedState = Zt = t) : (Zt = Zt.next = t);
    }
    return Zt;
  }
  function cl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fa(t) {
    var e = Xa;
    return (
      (Xa += 1),
      ki === null && (ki = []),
      (t = _h(ki, t, e)),
      (e = ot),
      (Zt === null ? e.memoizedState : Zt.next) === null &&
        ((e = e.alternate),
        (R.H = e === null || e.memoizedState === null ? wd : Zr)),
      t
    );
  }
  function fl(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fa(t);
      if (t.$$typeof === B) return ie(t);
    }
    throw Error(o(438, String(t)));
  }
  function Vr(t) {
    var e = null,
      n = ot.updateQueue;
    if ((n !== null && (e = n.memoCache), e == null)) {
      var s = ot.alternate;
      s !== null &&
        ((s = s.updateQueue),
        s !== null &&
          ((s = s.memoCache),
          s != null &&
            (e = {
              data: s.data.map(function (r) {
                return r.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      n === null && ((n = cl()), (ot.updateQueue = n)),
      (n.memoCache = e),
      (n = e.data[e.index]),
      n === void 0)
    )
      for (n = e.data[e.index] = Array(t), s = 0; s < t; s++) n[s] = tt;
    return e.index++, n;
  }
  function dn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function hl(t) {
    var e = Gt();
    return _r(e, Ct, t);
  }
  function _r(t, e, n) {
    var s = t.queue;
    if (s === null) throw Error(o(311));
    s.lastRenderedReducer = n;
    var r = t.baseQueue,
      u = s.pending;
    if (u !== null) {
      if (r !== null) {
        var d = r.next;
        (r.next = u.next), (u.next = d);
      }
      (e.baseQueue = r = u), (s.pending = null);
    }
    if (((u = t.baseState), r === null)) t.memoizedState = u;
    else {
      e = r.next;
      var g = (d = null),
        T = null,
        D = e,
        O = !1;
      do {
        var U = D.lane & -536870913;
        if (U !== D.lane ? (mt & U) === U : (hn & U) === U) {
          var j = D.revertLane;
          if (j === 0)
            T !== null &&
              (T = T.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: D.action,
                  hasEagerState: D.hasEagerState,
                  eagerState: D.eagerState,
                  next: null,
                }),
              U === Gi && (O = !0);
          else if ((hn & j) === j) {
            (D = D.next), j === Gi && (O = !0);
            continue;
          } else
            (U = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null,
            }),
              T === null ? ((g = T = U), (d = u)) : (T = T.next = U),
              (ot.lanes |= j),
              (Un |= j);
          (U = D.action),
            mi && n(u, U),
            (u = D.hasEagerState ? D.eagerState : n(u, U));
        } else
          (j = {
            lane: U,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null,
          }),
            T === null ? ((g = T = j), (d = u)) : (T = T.next = j),
            (ot.lanes |= U),
            (Un |= U);
        D = D.next;
      } while (D !== null && D !== e);
      if (
        (T === null ? (d = u) : (T.next = g),
        !Ae(u, t.memoizedState) && ((Qt = !0), O && ((n = Xi), n !== null)))
      )
        throw n;
      (t.memoizedState = u),
        (t.baseState = d),
        (t.baseQueue = T),
        (s.lastRenderedState = u);
    }
    return r === null && (s.lanes = 0), [t.memoizedState, s.dispatch];
  }
  function Br(t) {
    var e = Gt(),
      n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var s = n.dispatch,
      r = n.pending,
      u = e.memoizedState;
    if (r !== null) {
      n.pending = null;
      var d = (r = r.next);
      do (u = t(u, d.action)), (d = d.next);
      while (d !== r);
      Ae(u, e.memoizedState) || (Qt = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (n.lastRenderedState = u);
    }
    return [u, s];
  }
  function Qh(t, e, n) {
    var s = ot,
      r = Gt(),
      u = vt;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var d = !Ae((Ct || r).memoizedState, n);
    if (
      (d && ((r.memoizedState = n), (Qt = !0)),
      (r = r.queue),
      Lr(Jh.bind(null, s, r, t), [t]),
      r.getSnapshot !== e || d || (Zt !== null && Zt.memoizedState.tag & 1))
    ) {
      if (
        ((s.flags |= 2048),
        Ji(9, { destroy: void 0 }, kh.bind(null, s, r, n, e), null),
        zt === null)
      )
        throw Error(o(349));
      u || (hn & 127) !== 0 || Kh(s, e, n);
    }
    return n;
  }
  function Kh(t, e, n) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = ot.updateQueue),
      e === null
        ? ((e = cl()), (ot.updateQueue = e), (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t));
  }
  function kh(t, e, n, s) {
    (e.value = n), (e.getSnapshot = s), Ph(e) && Wh(t);
  }
  function Jh(t, e, n) {
    return n(function () {
      Ph(e) && Wh(t);
    });
  }
  function Ph(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ae(t, n);
    } catch {
      return !0;
    }
  }
  function Wh(t) {
    var e = si(t, 2);
    e !== null && ve(e, t, 2);
  }
  function Ur(t) {
    var e = ue();
    if (typeof t == "function") {
      var n = t;
      if (((t = n()), mi)) {
        An(!0);
        try {
          n();
        } finally {
          An(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: dn,
        lastRenderedState: t,
      }),
      e
    );
  }
  function $h(t, e, n, s) {
    return (t.baseState = n), _r(t, Ct, typeof s == "function" ? s : dn);
  }
  function bv(t, e, n, s, r) {
    if (pl(t)) throw Error(o(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: r,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (d) {
          u.listeners.push(d);
        },
      };
      R.T !== null ? n(!0) : (u.isTransition = !1),
        s(u),
        (n = e.pending),
        n === null
          ? ((u.next = e.pending = u), Ih(e, u))
          : ((u.next = n.next), (e.pending = n.next = u));
    }
  }
  function Ih(t, e) {
    var n = e.action,
      s = e.payload,
      r = t.state;
    if (e.isTransition) {
      var u = R.T,
        d = {};
      R.T = d;
      try {
        var g = n(r, s),
          T = R.S;
        T !== null && T(d, g), td(t, e, g);
      } catch (D) {
        Hr(t, e, D);
      } finally {
        u !== null && d.types !== null && (u.types = d.types), (R.T = u);
      }
    } else
      try {
        (u = n(r, s)), td(t, e, u);
      } catch (D) {
        Hr(t, e, D);
      }
  }
  function td(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (s) {
            ed(t, e, s);
          },
          function (s) {
            return Hr(t, e, s);
          }
        )
      : ed(t, e, n);
  }
  function ed(t, e, n) {
    (e.status = "fulfilled"),
      (e.value = n),
      nd(e),
      (t.state = n),
      (e = t.pending),
      e !== null &&
        ((n = e.next),
        n === e ? (t.pending = null) : ((n = n.next), (e.next = n), Ih(t, n)));
  }
  function Hr(t, e, n) {
    var s = t.pending;
    if (((t.pending = null), s !== null)) {
      s = s.next;
      do (e.status = "rejected"), (e.reason = n), nd(e), (e = e.next);
      while (e !== s);
    }
    t.action = null;
  }
  function nd(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function id(t, e) {
    return e;
  }
  function ad(t, e) {
    if (vt) {
      var n = zt.formState;
      if (n !== null) {
        t: {
          var s = ot;
          if (vt) {
            if (Rt) {
              e: {
                for (var r = Rt, u = Ue; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break e;
                  }
                  if (((r = Le(r.nextSibling)), r === null)) {
                    r = null;
                    break e;
                  }
                }
                (u = r.data), (r = u === "F!" || u === "F" ? r : null);
              }
              if (r) {
                (Rt = Le(r.nextSibling)), (s = r.data === "F!");
                break t;
              }
            }
            Dn(s);
          }
          s = !1;
        }
        s && (e = n[0]);
      }
    }
    return (
      (n = ue()),
      (n.memoizedState = n.baseState = e),
      (s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: id,
        lastRenderedState: e,
      }),
      (n.queue = s),
      (n = Ad.bind(null, ot, s)),
      (s.dispatch = n),
      (s = Ur(!1)),
      (u = Fr.bind(null, ot, !1, s.queue)),
      (s = ue()),
      (r = { state: e, dispatch: null, action: t, pending: null }),
      (s.queue = r),
      (n = bv.bind(null, ot, r, u, n)),
      (r.dispatch = n),
      (s.memoizedState = t),
      [e, n, !1]
    );
  }
  function sd(t) {
    var e = Gt();
    return ld(e, Ct, t);
  }
  function ld(t, e, n) {
    if (
      ((e = _r(t, e, id)[0]),
      (t = hl(dn)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var s = Fa(e);
      } catch (d) {
        throw d === Fi ? nl : d;
      }
    else s = e;
    e = Gt();
    var r = e.queue,
      u = r.dispatch;
    return (
      n !== e.memoizedState &&
        ((ot.flags |= 2048),
        Ji(9, { destroy: void 0 }, Sv.bind(null, r, n), null)),
      [s, u, t]
    );
  }
  function Sv(t, e) {
    t.action = e;
  }
  function od(t) {
    var e = Gt(),
      n = Ct;
    if (n !== null) return ld(e, n, t);
    Gt(), (e = e.memoizedState), (n = Gt());
    var s = n.queue.dispatch;
    return (n.memoizedState = t), [e, s, !1];
  }
  function Ji(t, e, n, s) {
    return (
      (t = { tag: t, create: n, deps: s, inst: e, next: null }),
      (e = ot.updateQueue),
      e === null && ((e = cl()), (ot.updateQueue = e)),
      (n = e.lastEffect),
      n === null
        ? (e.lastEffect = t.next = t)
        : ((s = n.next), (n.next = t), (t.next = s), (e.lastEffect = t)),
      t
    );
  }
  function rd() {
    return Gt().memoizedState;
  }
  function dl(t, e, n, s) {
    var r = ue();
    (ot.flags |= t),
      (r.memoizedState = Ji(
        1 | e,
        { destroy: void 0 },
        n,
        s === void 0 ? null : s
      ));
  }
  function ml(t, e, n, s) {
    var r = Gt();
    s = s === void 0 ? null : s;
    var u = r.memoizedState.inst;
    Ct !== null && s !== null && Nr(s, Ct.memoizedState.deps)
      ? (r.memoizedState = Ji(e, u, n, s))
      : ((ot.flags |= t), (r.memoizedState = Ji(1 | e, u, n, s)));
  }
  function ud(t, e) {
    dl(8390656, 8, t, e);
  }
  function Lr(t, e) {
    ml(2048, 8, t, e);
  }
  function Tv(t) {
    ot.flags |= 4;
    var e = ot.updateQueue;
    if (e === null) (e = cl()), (ot.updateQueue = e), (e.events = [t]);
    else {
      var n = e.events;
      n === null ? (e.events = [t]) : n.push(t);
    }
  }
  function cd(t) {
    var e = Gt().memoizedState;
    return (
      Tv({ ref: e, nextImpl: t }),
      function () {
        if ((At & 2) !== 0) throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function fd(t, e) {
    return ml(4, 2, t, e);
  }
  function hd(t, e) {
    return ml(4, 4, t, e);
  }
  function dd(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function () {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function md(t, e, n) {
    (n = n != null ? n.concat([t]) : null), ml(4, 4, dd.bind(null, e, t), n);
  }
  function Yr() {}
  function pd(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var s = n.memoizedState;
    return e !== null && Nr(e, s[1]) ? s[0] : ((n.memoizedState = [t, e]), t);
  }
  function yd(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var s = n.memoizedState;
    if (e !== null && Nr(e, s[1])) return s[0];
    if (((s = t()), mi)) {
      An(!0);
      try {
        t();
      } finally {
        An(!1);
      }
    }
    return (n.memoizedState = [s, e]), s;
  }
  function qr(t, e, n) {
    return n === void 0 || ((hn & 1073741824) !== 0 && (mt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = n), (t = gm()), (ot.lanes |= t), (Un |= t), n);
  }
  function gd(t, e, n, s) {
    return Ae(n, e)
      ? n
      : Qi.current !== null
      ? ((t = qr(t, n, s)), Ae(t, e) || (Qt = !0), t)
      : (hn & 42) === 0 || ((hn & 1073741824) !== 0 && (mt & 261930) === 0)
      ? ((Qt = !0), (t.memoizedState = n))
      : ((t = gm()), (ot.lanes |= t), (Un |= t), e);
  }
  function vd(t, e, n, s, r) {
    var u = F.p;
    F.p = u !== 0 && 8 > u ? u : 8;
    var d = R.T,
      g = {};
    (R.T = g), Fr(t, !1, e, n);
    try {
      var T = r(),
        D = R.S;
      if (
        (D !== null && D(g, T),
        T !== null && typeof T == "object" && typeof T.then == "function")
      ) {
        var O = gv(T, s);
        Za(t, e, O, Ne(t));
      } else Za(t, e, s, Ne(t));
    } catch (U) {
      Za(t, e, { then: function () {}, status: "rejected", reason: U }, Ne());
    } finally {
      (F.p = u),
        d !== null && g.types !== null && (d.types = g.types),
        (R.T = d);
    }
  }
  function Av() {}
  function Gr(t, e, n, s) {
    if (t.tag !== 5) throw Error(o(476));
    var r = xd(t).queue;
    vd(
      t,
      r,
      e,
      K,
      n === null
        ? Av
        : function () {
            return bd(t), n(s);
          }
    );
  }
  function xd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: K,
      baseState: K,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: dn,
        lastRenderedState: K,
      },
      next: null,
    };
    var n = {};
    return (
      (e.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: dn,
          lastRenderedState: n,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function bd(t) {
    var e = xd(t);
    e.next === null && (e = t.alternate.memoizedState),
      Za(t, e.next.queue, {}, Ne());
  }
  function Xr() {
    return ie(rs);
  }
  function Sd() {
    return Gt().memoizedState;
  }
  function Td() {
    return Gt().memoizedState;
  }
  function Ev(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Ne();
          t = zn(n);
          var s = Rn(e, t, n);
          s !== null && (ve(s, e, n), Ya(s, e, n)),
            (e = { cache: vr() }),
            (t.payload = e);
          return;
      }
      e = e.return;
    }
  }
  function Mv(t, e, n) {
    var s = Ne();
    (n = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      pl(t)
        ? Ed(e, n)
        : ((n = or(t, e, n, s)), n !== null && (ve(n, t, s), Md(n, e, s)));
  }
  function Ad(t, e, n) {
    var s = Ne();
    Za(t, e, n, s);
  }
  function Za(t, e, n, s) {
    var r = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (pl(t)) Ed(e, r);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var d = e.lastRenderedState,
            g = u(d, n);
          if (((r.hasEagerState = !0), (r.eagerState = g), Ae(g, d)))
            return Js(t, e, r, 0), zt === null && ks(), !1;
        } catch {}
      if (((n = or(t, e, r, s)), n !== null))
        return ve(n, t, s), Md(n, e, s), !0;
    }
    return !1;
  }
  function Fr(t, e, n, s) {
    if (
      ((s = {
        lane: 2,
        revertLane: Tu(),
        gesture: null,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      pl(t))
    ) {
      if (e) throw Error(o(479));
    } else (e = or(t, n, s, 2)), e !== null && ve(e, t, 2);
  }
  function pl(t) {
    var e = t.alternate;
    return t === ot || (e !== null && e === ot);
  }
  function Ed(t, e) {
    Ki = rl = !0;
    var n = t.pending;
    n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e);
  }
  function Md(t, e, n) {
    if ((n & 4194048) !== 0) {
      var s = e.lanes;
      (s &= t.pendingLanes), (n |= s), (e.lanes = n), jf(t, n);
    }
  }
  var Qa = {
    readContext: ie,
    use: fl,
    useCallback: Bt,
    useContext: Bt,
    useEffect: Bt,
    useImperativeHandle: Bt,
    useLayoutEffect: Bt,
    useInsertionEffect: Bt,
    useMemo: Bt,
    useReducer: Bt,
    useRef: Bt,
    useState: Bt,
    useDebugValue: Bt,
    useDeferredValue: Bt,
    useTransition: Bt,
    useSyncExternalStore: Bt,
    useId: Bt,
    useHostTransitionStatus: Bt,
    useFormState: Bt,
    useActionState: Bt,
    useOptimistic: Bt,
    useMemoCache: Bt,
    useCacheRefresh: Bt,
  };
  Qa.useEffectEvent = Bt;
  var wd = {
      readContext: ie,
      use: fl,
      useCallback: function (t, e) {
        return (ue().memoizedState = [t, e === void 0 ? null : e]), t;
      },
      useContext: ie,
      useEffect: ud,
      useImperativeHandle: function (t, e, n) {
        (n = n != null ? n.concat([t]) : null),
          dl(4194308, 4, dd.bind(null, e, t), n);
      },
      useLayoutEffect: function (t, e) {
        return dl(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        dl(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var n = ue();
        e = e === void 0 ? null : e;
        var s = t();
        if (mi) {
          An(!0);
          try {
            t();
          } finally {
            An(!1);
          }
        }
        return (n.memoizedState = [s, e]), s;
      },
      useReducer: function (t, e, n) {
        var s = ue();
        if (n !== void 0) {
          var r = n(e);
          if (mi) {
            An(!0);
            try {
              n(e);
            } finally {
              An(!1);
            }
          }
        } else r = e;
        return (
          (s.memoizedState = s.baseState = r),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: r,
          }),
          (s.queue = t),
          (t = t.dispatch = Mv.bind(null, ot, t)),
          [s.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = ue();
        return (t = { current: t }), (e.memoizedState = t);
      },
      useState: function (t) {
        t = Ur(t);
        var e = t.queue,
          n = Ad.bind(null, ot, e);
        return (e.dispatch = n), [t.memoizedState, n];
      },
      useDebugValue: Yr,
      useDeferredValue: function (t, e) {
        var n = ue();
        return qr(n, t, e);
      },
      useTransition: function () {
        var t = Ur(!1);
        return (
          (t = vd.bind(null, ot, t.queue, !0, !1)),
          (ue().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, n) {
        var s = ot,
          r = ue();
        if (vt) {
          if (n === void 0) throw Error(o(407));
          n = n();
        } else {
          if (((n = e()), zt === null)) throw Error(o(349));
          (mt & 127) !== 0 || Kh(s, e, n);
        }
        r.memoizedState = n;
        var u = { value: n, getSnapshot: e };
        return (
          (r.queue = u),
          ud(Jh.bind(null, s, u, t), [t]),
          (s.flags |= 2048),
          Ji(9, { destroy: void 0 }, kh.bind(null, s, u, n, e), null),
          n
        );
      },
      useId: function () {
        var t = ue(),
          e = zt.identifierPrefix;
        if (vt) {
          var n = $e,
            s = We;
          (n = (s & ~(1 << (32 - Te(s) - 1))).toString(32) + n),
            (e = "_" + e + "R_" + n),
            (n = ul++),
            0 < n && (e += "H" + n.toString(32)),
            (e += "_");
        } else (n = vv++), (e = "_" + e + "r_" + n.toString(32) + "_");
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Xr,
      useFormState: ad,
      useActionState: ad,
      useOptimistic: function (t) {
        var e = ue();
        e.memoizedState = e.baseState = t;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = n),
          (e = Fr.bind(null, ot, !0, n)),
          (n.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Vr,
      useCacheRefresh: function () {
        return (ue().memoizedState = Ev.bind(null, ot));
      },
      useEffectEvent: function (t) {
        var e = ue(),
          n = { impl: t };
        return (
          (e.memoizedState = n),
          function () {
            if ((At & 2) !== 0) throw Error(o(440));
            return n.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Zr = {
      readContext: ie,
      use: fl,
      useCallback: pd,
      useContext: ie,
      useEffect: Lr,
      useImperativeHandle: md,
      useInsertionEffect: fd,
      useLayoutEffect: hd,
      useMemo: yd,
      useReducer: hl,
      useRef: rd,
      useState: function () {
        return hl(dn);
      },
      useDebugValue: Yr,
      useDeferredValue: function (t, e) {
        var n = Gt();
        return gd(n, Ct.memoizedState, t, e);
      },
      useTransition: function () {
        var t = hl(dn)[0],
          e = Gt().memoizedState;
        return [typeof t == "boolean" ? t : Fa(t), e];
      },
      useSyncExternalStore: Qh,
      useId: Sd,
      useHostTransitionStatus: Xr,
      useFormState: sd,
      useActionState: sd,
      useOptimistic: function (t, e) {
        var n = Gt();
        return $h(n, Ct, t, e);
      },
      useMemoCache: Vr,
      useCacheRefresh: Td,
    };
  Zr.useEffectEvent = cd;
  var Cd = {
    readContext: ie,
    use: fl,
    useCallback: pd,
    useContext: ie,
    useEffect: Lr,
    useImperativeHandle: md,
    useInsertionEffect: fd,
    useLayoutEffect: hd,
    useMemo: yd,
    useReducer: Br,
    useRef: rd,
    useState: function () {
      return Br(dn);
    },
    useDebugValue: Yr,
    useDeferredValue: function (t, e) {
      var n = Gt();
      return Ct === null ? qr(n, t, e) : gd(n, Ct.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Br(dn)[0],
        e = Gt().memoizedState;
      return [typeof t == "boolean" ? t : Fa(t), e];
    },
    useSyncExternalStore: Qh,
    useId: Sd,
    useHostTransitionStatus: Xr,
    useFormState: od,
    useActionState: od,
    useOptimistic: function (t, e) {
      var n = Gt();
      return Ct !== null
        ? $h(n, Ct, t, e)
        : ((n.baseState = t), [t, n.queue.dispatch]);
    },
    useMemoCache: Vr,
    useCacheRefresh: Td,
  };
  Cd.useEffectEvent = cd;
  function Qr(t, e, n, s) {
    (e = t.memoizedState),
      (n = n(s, e)),
      (n = n == null ? e : x({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Kr = {
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var s = Ne(),
        r = zn(s);
      (r.payload = e),
        n != null && (r.callback = n),
        (e = Rn(t, r, s)),
        e !== null && (ve(e, t, s), Ya(e, t, s));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var s = Ne(),
        r = zn(s);
      (r.tag = 1),
        (r.payload = e),
        n != null && (r.callback = n),
        (e = Rn(t, r, s)),
        e !== null && (ve(e, t, s), Ya(e, t, s));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = Ne(),
        s = zn(n);
      (s.tag = 2),
        e != null && (s.callback = e),
        (e = Rn(t, s, n)),
        e !== null && (ve(e, t, n), Ya(e, t, n));
    },
  };
  function Dd(t, e, n, s, r, u, d) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(s, u, d)
        : e.prototype && e.prototype.isPureReactComponent
        ? !Ra(n, s) || !Ra(r, u)
        : !0
    );
  }
  function Nd(t, e, n, s) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(n, s),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(n, s),
      e.state !== t && Kr.enqueueReplaceState(e, e.state, null);
  }
  function pi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var s in e) s !== "ref" && (n[s] = e[s]);
    }
    if ((t = t.defaultProps)) {
      n === e && (n = x({}, n));
      for (var r in t) n[r] === void 0 && (n[r] = t[r]);
    }
    return n;
  }
  function jd(t) {
    Ks(t);
  }
  function zd(t) {
    console.error(t);
  }
  function Rd(t) {
    Ks(t);
  }
  function yl(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  function Od(t, e, n) {
    try {
      var s = t.onCaughtError;
      s(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function kr(t, e, n) {
    return (
      (n = zn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        yl(t, e);
      }),
      n
    );
  }
  function Vd(t) {
    return (t = zn(t)), (t.tag = 3), t;
  }
  function _d(t, e, n, s) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = s.value;
      (t.payload = function () {
        return r(u);
      }),
        (t.callback = function () {
          Od(e, n, s);
        });
    }
    var d = n.stateNode;
    d !== null &&
      typeof d.componentDidCatch == "function" &&
      (t.callback = function () {
        Od(e, n, s),
          typeof r != "function" &&
            (Hn === null ? (Hn = new Set([this])) : Hn.add(this));
        var g = s.stack;
        this.componentDidCatch(s.value, {
          componentStack: g !== null ? g : "",
        });
      });
  }
  function wv(t, e, n, s, r) {
    if (
      ((n.flags |= 32768),
      s !== null && typeof s == "object" && typeof s.then == "function")
    ) {
      if (
        ((e = n.alternate),
        e !== null && qi(e, n, r, !0),
        (n = Me.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
            return (
              He === null ? Dl() : n.alternate === null && Ut === 0 && (Ut = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = r),
              s === il
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null ? (n.updateQueue = new Set([s])) : e.add(s),
                  xu(t, s, r)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              s === il
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([s]),
                      }),
                      (n.updateQueue = e))
                    : ((n = e.retryQueue),
                      n === null ? (e.retryQueue = new Set([s])) : n.add(s)),
                  xu(t, s, r)),
              !1
            );
        }
        throw Error(o(435, n.tag));
      }
      return xu(t, s, r), Dl(), !1;
    }
    if (vt)
      return (
        (e = Me.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = r),
            s !== dr && ((t = Error(o(422), { cause: s })), _a(Ve(t, n))))
          : (s !== dr && ((e = Error(o(423), { cause: s })), _a(Ve(e, n))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (r &= -r),
            (t.lanes |= r),
            (s = Ve(s, n)),
            (r = kr(t.stateNode, s, r)),
            Er(t, r),
            Ut !== 4 && (Ut = 2)),
        !1
      );
    var u = Error(o(520), { cause: s });
    if (
      ((u = Ve(u, n)),
      ts === null ? (ts = [u]) : ts.push(u),
      Ut !== 4 && (Ut = 2),
      e === null)
    )
      return !0;
    (s = Ve(s, n)), (n = e);
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (t = r & -r),
            (n.lanes |= t),
            (t = kr(n.stateNode, s, t)),
            Er(n, t),
            !1
          );
        case 1:
          if (
            ((e = n.type),
            (u = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Hn === null || !Hn.has(u)))))
          )
            return (
              (n.flags |= 65536),
              (r &= -r),
              (n.lanes |= r),
              (r = Vd(r)),
              _d(r, t, n, s),
              Er(n, r),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Jr = Error(o(461)),
    Qt = !1;
  function ae(t, e, n, s) {
    e.child = t === null ? Lh(e, null, n, s) : di(e, t.child, n, s);
  }
  function Bd(t, e, n, s, r) {
    n = n.render;
    var u = e.ref;
    if ("ref" in s) {
      var d = {};
      for (var g in s) g !== "ref" && (d[g] = s[g]);
    } else d = s;
    return (
      ui(e),
      (s = jr(t, e, n, d, u, r)),
      (g = zr()),
      t !== null && !Qt
        ? (Rr(t, e, r), mn(t, e, r))
        : (vt && g && fr(e), (e.flags |= 1), ae(t, e, s, r), e.child)
    );
  }
  function Ud(t, e, n, s, r) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" &&
        !rr(u) &&
        u.defaultProps === void 0 &&
        n.compare === null
        ? ((e.tag = 15), (e.type = u), Hd(t, e, u, s, r))
        : ((t = Ws(n.type, null, s, e, e.mode, r)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !iu(t, r))) {
      var d = u.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Ra), n(d, s) && t.ref === e.ref)
      )
        return mn(t, e, r);
    }
    return (
      (e.flags |= 1),
      (t = rn(u, s)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function Hd(t, e, n, s, r) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Ra(u, s) && t.ref === e.ref)
        if (((Qt = !1), (e.pendingProps = s = u), iu(t, r)))
          (t.flags & 131072) !== 0 && (Qt = !0);
        else return (e.lanes = t.lanes), mn(t, e, r);
    }
    return Pr(t, e, n, s, r);
  }
  function Ld(t, e, n, s) {
    var r = s.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      s.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | n : n), t !== null)) {
          for (s = e.child = t.child, r = 0; s !== null; )
            (r = r | s.lanes | s.childLanes), (s = s.sibling);
          s = r & ~u;
        } else (s = 0), (e.child = null);
        return Yd(t, e, u, n, s);
      }
      if ((n & 536870912) !== 0)
        (e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && el(e, u !== null ? u.cachePool : null),
          u !== null ? Gh(e, u) : wr(),
          Xh(e);
      else
        return (
          (s = e.lanes = 536870912),
          Yd(t, e, u !== null ? u.baseLanes | n : n, n, s)
        );
    } else
      u !== null
        ? (el(e, u.cachePool), Gh(e, u), Vn(), (e.memoizedState = null))
        : (t !== null && el(e, null), wr(), Vn());
    return ae(t, e, r, n), e.child;
  }
  function Ka(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function Yd(t, e, n, s, r) {
    var u = br();
    return (
      (u = u === null ? null : { parent: Ft._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: n, cachePool: u }),
      t !== null && el(e, null),
      wr(),
      Xh(e),
      t !== null && qi(t, e, s, !0),
      (e.childLanes = r),
      null
    );
  }
  function gl(t, e) {
    return (
      (e = xl({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function qd(t, e, n) {
    return (
      di(e, t.child, null, n),
      (t = gl(e, e.pendingProps)),
      (t.flags |= 2),
      we(e),
      (e.memoizedState = null),
      t
    );
  }
  function Cv(t, e, n) {
    var s = e.pendingProps,
      r = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (vt) {
        if (s.mode === "hidden")
          return (t = gl(e, s)), (e.lanes = 536870912), Ka(null, t);
        if (
          (Dr(e),
          (t = Rt)
            ? ((t = Im(t, Ue)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: wn !== null ? { id: We, overflow: $e } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = Eh(t)),
                (n.return = e),
                (e.child = n),
                (ne = e),
                (Rt = null)))
            : (t = null),
          t === null)
        )
          throw Dn(e);
        return (e.lanes = 536870912), null;
      }
      return gl(e, s);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if ((Dr(e), r))
        if (e.flags & 256) (e.flags &= -257), (e = qd(t, e, n));
        else if (e.memoizedState !== null)
          (e.child = t.child), (e.flags |= 128), (e = null);
        else throw Error(o(558));
      else if (
        (Qt || qi(t, e, n, !1), (r = (n & t.childLanes) !== 0), Qt || r)
      ) {
        if (
          ((s = zt),
          s !== null && ((d = zf(s, n)), d !== 0 && d !== u.retryLane))
        )
          throw ((u.retryLane = d), si(t, d), ve(s, t, d), Jr);
        Dl(), (e = qd(t, e, n));
      } else
        (t = u.treeContext),
          (Rt = Le(d.nextSibling)),
          (ne = e),
          (vt = !0),
          (Cn = null),
          (Ue = !1),
          t !== null && Ch(e, t),
          (e = gl(e, s)),
          (e.flags |= 4096);
      return e;
    }
    return (
      (t = rn(t.child, { mode: s.mode, children: s.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function vl(t, e) {
    var n = e.ref;
    if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Pr(t, e, n, s, r) {
    return (
      ui(e),
      (n = jr(t, e, n, s, void 0, r)),
      (s = zr()),
      t !== null && !Qt
        ? (Rr(t, e, r), mn(t, e, r))
        : (vt && s && fr(e), (e.flags |= 1), ae(t, e, n, r), e.child)
    );
  }
  function Gd(t, e, n, s, r, u) {
    return (
      ui(e),
      (e.updateQueue = null),
      (n = Zh(e, s, n, r)),
      Fh(t),
      (s = zr()),
      t !== null && !Qt
        ? (Rr(t, e, u), mn(t, e, u))
        : (vt && s && fr(e), (e.flags |= 1), ae(t, e, n, u), e.child)
    );
  }
  function Xd(t, e, n, s, r) {
    if ((ui(e), e.stateNode === null)) {
      var u = Ui,
        d = n.contextType;
      typeof d == "object" && d !== null && (u = ie(d)),
        (u = new n(s, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Kr),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = s),
        (u.state = e.memoizedState),
        (u.refs = {}),
        Tr(e),
        (d = n.contextType),
        (u.context = typeof d == "object" && d !== null ? ie(d) : Ui),
        (u.state = e.memoizedState),
        (d = n.getDerivedStateFromProps),
        typeof d == "function" && (Qr(e, n, d, s), (u.state = e.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((d = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          d !== u.state && Kr.enqueueReplaceState(u, u.state, null),
          Ga(e, s, u, r),
          qa(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (s = !0);
    } else if (t === null) {
      u = e.stateNode;
      var g = e.memoizedProps,
        T = pi(n, g);
      u.props = T;
      var D = u.context,
        O = n.contextType;
      (d = Ui), typeof O == "object" && O !== null && (d = ie(O));
      var U = n.getDerivedStateFromProps;
      (O =
        typeof U == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (g = e.pendingProps !== g),
        O ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((g || D !== d) && Nd(e, u, s, d)),
        (jn = !1);
      var j = e.memoizedState;
      (u.state = j),
        Ga(e, s, u, r),
        qa(),
        (D = e.memoizedState),
        g || j !== D || jn
          ? (typeof U == "function" && (Qr(e, n, U, s), (D = e.memoizedState)),
            (T = jn || Dd(e, n, T, s, j, D, d))
              ? (O ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = s),
                (e.memoizedState = D)),
            (u.props = s),
            (u.state = D),
            (u.context = d),
            (s = T))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (s = !1));
    } else {
      (u = e.stateNode),
        Ar(t, e),
        (d = e.memoizedProps),
        (O = pi(n, d)),
        (u.props = O),
        (U = e.pendingProps),
        (j = u.context),
        (D = n.contextType),
        (T = Ui),
        typeof D == "object" && D !== null && (T = ie(D)),
        (g = n.getDerivedStateFromProps),
        (D =
          typeof g == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((d !== U || j !== T) && Nd(e, u, s, T)),
        (jn = !1),
        (j = e.memoizedState),
        (u.state = j),
        Ga(e, s, u, r),
        qa();
      var z = e.memoizedState;
      d !== U ||
      j !== z ||
      jn ||
      (t !== null && t.dependencies !== null && Is(t.dependencies))
        ? (typeof g == "function" && (Qr(e, n, g, s), (z = e.memoizedState)),
          (O =
            jn ||
            Dd(e, n, O, s, j, z, T) ||
            (t !== null && t.dependencies !== null && Is(t.dependencies)))
            ? (D ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(s, z, T),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(s, z, T)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (d === t.memoizedProps && j === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (d === t.memoizedProps && j === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = s),
              (e.memoizedState = z)),
          (u.props = s),
          (u.state = z),
          (u.context = T),
          (s = O))
        : (typeof u.componentDidUpdate != "function" ||
            (d === t.memoizedProps && j === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (d === t.memoizedProps && j === t.memoizedState) ||
            (e.flags |= 1024),
          (s = !1));
    }
    return (
      (u = s),
      vl(t, e),
      (s = (e.flags & 128) !== 0),
      u || s
        ? ((u = e.stateNode),
          (n =
            s && typeof n.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && s
            ? ((e.child = di(e, t.child, null, r)),
              (e.child = di(e, null, n, r)))
            : ae(t, e, n, r),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = mn(t, e, r)),
      t
    );
  }
  function Fd(t, e, n, s) {
    return oi(), (e.flags |= 256), ae(t, e, n, s), e.child;
  }
  var Wr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function $r(t) {
    return { baseLanes: t, cachePool: Oh() };
  }
  function Ir(t, e, n) {
    return (t = t !== null ? t.childLanes & ~n : 0), e && (t |= De), t;
  }
  function Zd(t, e, n) {
    var s = e.pendingProps,
      r = !1,
      u = (e.flags & 128) !== 0,
      d;
    if (
      ((d = u) ||
        (d =
          t !== null && t.memoizedState === null ? !1 : (qt.current & 2) !== 0),
      d && ((r = !0), (e.flags &= -129)),
      (d = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (vt) {
        if (
          (r ? On(e) : Vn(),
          (t = Rt)
            ? ((t = Im(t, Ue)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: wn !== null ? { id: We, overflow: $e } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = Eh(t)),
                (n.return = e),
                (e.child = n),
                (ne = e),
                (Rt = null)))
            : (t = null),
          t === null)
        )
          throw Dn(e);
        return _u(t) ? (e.lanes = 32) : (e.lanes = 536870912), null;
      }
      var g = s.children;
      return (
        (s = s.fallback),
        r
          ? (Vn(),
            (r = e.mode),
            (g = xl({ mode: "hidden", children: g }, r)),
            (s = li(s, r, n, null)),
            (g.return = e),
            (s.return = e),
            (g.sibling = s),
            (e.child = g),
            (s = e.child),
            (s.memoizedState = $r(n)),
            (s.childLanes = Ir(t, d, n)),
            (e.memoizedState = Wr),
            Ka(null, s))
          : (On(e), tu(e, g))
      );
    }
    var T = t.memoizedState;
    if (T !== null && ((g = T.dehydrated), g !== null)) {
      if (u)
        e.flags & 256
          ? (On(e), (e.flags &= -257), (e = eu(t, e, n)))
          : e.memoizedState !== null
          ? (Vn(), (e.child = t.child), (e.flags |= 128), (e = null))
          : (Vn(),
            (g = s.fallback),
            (r = e.mode),
            (s = xl({ mode: "visible", children: s.children }, r)),
            (g = li(g, r, n, null)),
            (g.flags |= 2),
            (s.return = e),
            (g.return = e),
            (s.sibling = g),
            (e.child = s),
            di(e, t.child, null, n),
            (s = e.child),
            (s.memoizedState = $r(n)),
            (s.childLanes = Ir(t, d, n)),
            (e.memoizedState = Wr),
            (e = Ka(null, s)));
      else if ((On(e), _u(g))) {
        if (((d = g.nextSibling && g.nextSibling.dataset), d)) var D = d.dgst;
        (d = D),
          (s = Error(o(419))),
          (s.stack = ""),
          (s.digest = d),
          _a({ value: s, source: null, stack: null }),
          (e = eu(t, e, n));
      } else if (
        (Qt || qi(t, e, n, !1), (d = (n & t.childLanes) !== 0), Qt || d)
      ) {
        if (
          ((d = zt),
          d !== null && ((s = zf(d, n)), s !== 0 && s !== T.retryLane))
        )
          throw ((T.retryLane = s), si(t, s), ve(d, t, s), Jr);
        Vu(g) || Dl(), (e = eu(t, e, n));
      } else
        Vu(g)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = T.treeContext),
            (Rt = Le(g.nextSibling)),
            (ne = e),
            (vt = !0),
            (Cn = null),
            (Ue = !1),
            t !== null && Ch(e, t),
            (e = tu(e, s.children)),
            (e.flags |= 4096));
      return e;
    }
    return r
      ? (Vn(),
        (g = s.fallback),
        (r = e.mode),
        (T = t.child),
        (D = T.sibling),
        (s = rn(T, { mode: "hidden", children: s.children })),
        (s.subtreeFlags = T.subtreeFlags & 65011712),
        D !== null ? (g = rn(D, g)) : ((g = li(g, r, n, null)), (g.flags |= 2)),
        (g.return = e),
        (s.return = e),
        (s.sibling = g),
        (e.child = s),
        Ka(null, s),
        (s = e.child),
        (g = t.child.memoizedState),
        g === null
          ? (g = $r(n))
          : ((r = g.cachePool),
            r !== null
              ? ((T = Ft._currentValue),
                (r = r.parent !== T ? { parent: T, pool: T } : r))
              : (r = Oh()),
            (g = { baseLanes: g.baseLanes | n, cachePool: r })),
        (s.memoizedState = g),
        (s.childLanes = Ir(t, d, n)),
        (e.memoizedState = Wr),
        Ka(t.child, s))
      : (On(e),
        (n = t.child),
        (t = n.sibling),
        (n = rn(n, { mode: "visible", children: s.children })),
        (n.return = e),
        (n.sibling = null),
        t !== null &&
          ((d = e.deletions),
          d === null ? ((e.deletions = [t]), (e.flags |= 16)) : d.push(t)),
        (e.child = n),
        (e.memoizedState = null),
        n);
  }
  function tu(t, e) {
    return (
      (e = xl({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function xl(t, e) {
    return (t = Ee(22, t, null, e)), (t.lanes = 0), t;
  }
  function eu(t, e, n) {
    return (
      di(e, t.child, null, n),
      (t = tu(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Qd(t, e, n) {
    t.lanes |= e;
    var s = t.alternate;
    s !== null && (s.lanes |= e), yr(t.return, e, n);
  }
  function nu(t, e, n, s, r, u) {
    var d = t.memoizedState;
    d === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: s,
          tail: n,
          tailMode: r,
          treeForkCount: u,
        })
      : ((d.isBackwards = e),
        (d.rendering = null),
        (d.renderingStartTime = 0),
        (d.last = s),
        (d.tail = n),
        (d.tailMode = r),
        (d.treeForkCount = u));
  }
  function Kd(t, e, n) {
    var s = e.pendingProps,
      r = s.revealOrder,
      u = s.tail;
    s = s.children;
    var d = qt.current,
      g = (d & 2) !== 0;
    if (
      (g ? ((d = (d & 1) | 2), (e.flags |= 128)) : (d &= 1),
      Z(qt, d),
      ae(t, e, s, n),
      (s = vt ? Va : 0),
      !g && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && Qd(t, n, e);
        else if (t.tag === 19) Qd(t, n, e);
        else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    switch (r) {
      case "forwards":
        for (n = e.child, r = null; n !== null; )
          (t = n.alternate),
            t !== null && ol(t) === null && (r = n),
            (n = n.sibling);
        (n = r),
          n === null
            ? ((r = e.child), (e.child = null))
            : ((r = n.sibling), (n.sibling = null)),
          nu(e, !1, r, n, u, s);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, r = e.child, e.child = null; r !== null; ) {
          if (((t = r.alternate), t !== null && ol(t) === null)) {
            e.child = r;
            break;
          }
          (t = r.sibling), (r.sibling = n), (n = r), (r = t);
        }
        nu(e, !0, n, null, u, s);
        break;
      case "together":
        nu(e, !1, null, null, void 0, s);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function mn(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Un |= e.lanes),
      (n & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((qi(t, e, n, !1), (n & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(o(153));
    if (e.child !== null) {
      for (
        t = e.child, n = rn(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (n = n.sibling = rn(t, t.pendingProps)),
          (n.return = e);
      n.sibling = null;
    }
    return e.child;
  }
  function iu(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Is(t)));
  }
  function Dv(t, e, n) {
    switch (e.tag) {
      case 3:
        re(e, e.stateNode.containerInfo),
          Nn(e, Ft, t.memoizedState.cache),
          oi();
        break;
      case 27:
      case 5:
        xa(e);
        break;
      case 4:
        re(e, e.stateNode.containerInfo);
        break;
      case 10:
        Nn(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return (e.flags |= 128), Dr(e), null;
        break;
      case 13:
        var s = e.memoizedState;
        if (s !== null)
          return s.dehydrated !== null
            ? (On(e), (e.flags |= 128), null)
            : (n & e.child.childLanes) !== 0
            ? Zd(t, e, n)
            : (On(e), (t = mn(t, e, n)), t !== null ? t.sibling : null);
        On(e);
        break;
      case 19:
        var r = (t.flags & 128) !== 0;
        if (
          ((s = (n & e.childLanes) !== 0),
          s || (qi(t, e, n, !1), (s = (n & e.childLanes) !== 0)),
          r)
        ) {
          if (s) return Kd(t, e, n);
          e.flags |= 128;
        }
        if (
          ((r = e.memoizedState),
          r !== null &&
            ((r.rendering = null), (r.tail = null), (r.lastEffect = null)),
          Z(qt, qt.current),
          s)
        )
          break;
        return null;
      case 22:
        return (e.lanes = 0), Ld(t, e, n, e.pendingProps);
      case 24:
        Nn(e, Ft, t.memoizedState.cache);
    }
    return mn(t, e, n);
  }
  function kd(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Qt = !0;
      else {
        if (!iu(t, n) && (e.flags & 128) === 0) return (Qt = !1), Dv(t, e, n);
        Qt = (t.flags & 131072) !== 0;
      }
    else (Qt = !1), vt && (e.flags & 1048576) !== 0 && wh(e, Va, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var s = e.pendingProps;
          if (((t = fi(e.elementType)), (e.type = t), typeof t == "function"))
            rr(t)
              ? ((s = pi(t, s)), (e.tag = 1), (e = Xd(null, e, t, s, n)))
              : ((e.tag = 0), (e = Pr(null, e, t, s, n)));
          else {
            if (t != null) {
              var r = t.$$typeof;
              if (r === G) {
                (e.tag = 11), (e = Bd(null, e, t, s, n));
                break t;
              } else if (r === et) {
                (e.tag = 14), (e = Ud(null, e, t, s, n));
                break t;
              }
            }
            throw ((e = Xt(t) || t), Error(o(306, e, "")));
          }
        }
        return e;
      case 0:
        return Pr(t, e, e.type, e.pendingProps, n);
      case 1:
        return (s = e.type), (r = pi(s, e.pendingProps)), Xd(t, e, s, r, n);
      case 3:
        t: {
          if ((re(e, e.stateNode.containerInfo), t === null))
            throw Error(o(387));
          s = e.pendingProps;
          var u = e.memoizedState;
          (r = u.element), Ar(t, e), Ga(e, s, null, n);
          var d = e.memoizedState;
          if (
            ((s = d.cache),
            Nn(e, Ft, s),
            s !== u.cache && gr(e, [Ft], n, !0),
            qa(),
            (s = d.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: s, isDehydrated: !1, cache: d.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = Fd(t, e, s, n);
              break t;
            } else if (s !== r) {
              (r = Ve(Error(o(424)), e)), _a(r), (e = Fd(t, e, s, n));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Rt = Le(t.firstChild),
                  ne = e,
                  vt = !0,
                  Cn = null,
                  Ue = !0,
                  n = Lh(e, null, s, n),
                  e.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((oi(), s === r)) {
              e = mn(t, e, n);
              break t;
            }
            ae(t, e, s, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          vl(t, e),
          t === null
            ? (n = sp(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = n)
              : vt ||
                ((n = e.type),
                (t = e.pendingProps),
                (s = _l(ft.current).createElement(n)),
                (s[ee] = e),
                (s[he] = t),
                se(s, n, t),
                Wt(s),
                (e.stateNode = s))
            : (e.memoizedState = sp(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState
              )),
          null
        );
      case 27:
        return (
          xa(e),
          t === null &&
            vt &&
            ((s = e.stateNode = np(e.type, e.pendingProps, ft.current)),
            (ne = e),
            (Ue = !0),
            (r = Rt),
            Gn(e.type) ? ((Bu = r), (Rt = Le(s.firstChild))) : (Rt = r)),
          ae(t, e, e.pendingProps.children, n),
          vl(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            vt &&
            ((r = s = Rt) &&
              ((s = ax(s, e.type, e.pendingProps, Ue)),
              s !== null
                ? ((e.stateNode = s),
                  (ne = e),
                  (Rt = Le(s.firstChild)),
                  (Ue = !1),
                  (r = !0))
                : (r = !1)),
            r || Dn(e)),
          xa(e),
          (r = e.type),
          (u = e.pendingProps),
          (d = t !== null ? t.memoizedProps : null),
          (s = u.children),
          zu(r, u) ? (s = null) : d !== null && zu(r, d) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((r = jr(t, e, xv, null, null, n)), (rs._currentValue = r)),
          vl(t, e),
          ae(t, e, s, n),
          e.child
        );
      case 6:
        return (
          t === null &&
            vt &&
            ((t = n = Rt) &&
              ((n = sx(n, e.pendingProps, Ue)),
              n !== null
                ? ((e.stateNode = n), (ne = e), (Rt = null), (t = !0))
                : (t = !1)),
            t || Dn(e)),
          null
        );
      case 13:
        return Zd(t, e, n);
      case 4:
        return (
          re(e, e.stateNode.containerInfo),
          (s = e.pendingProps),
          t === null ? (e.child = di(e, null, s, n)) : ae(t, e, s, n),
          e.child
        );
      case 11:
        return Bd(t, e, e.type, e.pendingProps, n);
      case 7:
        return ae(t, e, e.pendingProps, n), e.child;
      case 8:
        return ae(t, e, e.pendingProps.children, n), e.child;
      case 12:
        return ae(t, e, e.pendingProps.children, n), e.child;
      case 10:
        return (
          (s = e.pendingProps),
          Nn(e, e.type, s.value),
          ae(t, e, s.children, n),
          e.child
        );
      case 9:
        return (
          (r = e.type._context),
          (s = e.pendingProps.children),
          ui(e),
          (r = ie(r)),
          (s = s(r)),
          (e.flags |= 1),
          ae(t, e, s, n),
          e.child
        );
      case 14:
        return Ud(t, e, e.type, e.pendingProps, n);
      case 15:
        return Hd(t, e, e.type, e.pendingProps, n);
      case 19:
        return Kd(t, e, n);
      case 31:
        return Cv(t, e, n);
      case 22:
        return Ld(t, e, n, e.pendingProps);
      case 24:
        return (
          ui(e),
          (s = ie(Ft)),
          t === null
            ? ((r = br()),
              r === null &&
                ((r = zt),
                (u = vr()),
                (r.pooledCache = u),
                u.refCount++,
                u !== null && (r.pooledCacheLanes |= n),
                (r = u)),
              (e.memoizedState = { parent: s, cache: r }),
              Tr(e),
              Nn(e, Ft, r))
            : ((t.lanes & n) !== 0 && (Ar(t, e), Ga(e, null, null, n), qa()),
              (r = t.memoizedState),
              (u = e.memoizedState),
              r.parent !== s
                ? ((r = { parent: s, cache: s }),
                  (e.memoizedState = r),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = r),
                  Nn(e, Ft, s))
                : ((s = u.cache),
                  Nn(e, Ft, s),
                  s !== r.cache && gr(e, [Ft], n, !0))),
          ae(t, e, e.pendingProps.children, n),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function pn(t) {
    t.flags |= 4;
  }
  function au(t, e, n, s, r) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (r & 335544128) === r))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Sm()) t.flags |= 8192;
        else throw ((hi = il), Sr);
    } else t.flags &= -16777217;
  }
  function Jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !cp(e)))
      if (Sm()) t.flags |= 8192;
      else throw ((hi = il), Sr);
  }
  function bl(t, e) {
    e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Df() : 536870912), (t.lanes |= e), (Ii |= e));
  }
  function ka(t, e) {
    if (!vt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null; )
            e.alternate !== null && (n = e), (e = e.sibling);
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var s = null; n !== null; )
            n.alternate !== null && (s = n), (n = n.sibling);
          s === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (s.sibling = null);
      }
  }
  function Ot(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      s = 0;
    if (e)
      for (var r = t.child; r !== null; )
        (n |= r.lanes | r.childLanes),
          (s |= r.subtreeFlags & 65011712),
          (s |= r.flags & 65011712),
          (r.return = t),
          (r = r.sibling);
    else
      for (r = t.child; r !== null; )
        (n |= r.lanes | r.childLanes),
          (s |= r.subtreeFlags),
          (s |= r.flags),
          (r.return = t),
          (r = r.sibling);
    return (t.subtreeFlags |= s), (t.childLanes = n), e;
  }
  function Nv(t, e, n) {
    var s = e.pendingProps;
    switch ((hr(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ot(e), null;
      case 1:
        return Ot(e), null;
      case 3:
        return (
          (n = e.stateNode),
          (s = null),
          t !== null && (s = t.memoizedState.cache),
          e.memoizedState.cache !== s && (e.flags |= 2048),
          fn(Ft),
          Yt(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
            (Yi(e)
              ? pn(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), mr())),
          Ot(e),
          null
        );
      case 26:
        var r = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (pn(e),
              u !== null ? (Ot(e), Jd(e, u)) : (Ot(e), au(e, r, null, s, n)))
            : u
            ? u !== t.memoizedState
              ? (pn(e), Ot(e), Jd(e, u))
              : (Ot(e), (e.flags &= -16777217))
            : ((t = t.memoizedProps),
              t !== s && pn(e),
              Ot(e),
              au(e, r, t, s, n)),
          null
        );
      case 27:
        if (
          (zs(e),
          (n = ft.current),
          (r = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== s && pn(e);
        else {
          if (!s) {
            if (e.stateNode === null) throw Error(o(166));
            return Ot(e), null;
          }
          (t = P.current),
            Yi(e) ? Dh(e) : ((t = np(r, s, n)), (e.stateNode = t), pn(e));
        }
        return Ot(e), null;
      case 5:
        if ((zs(e), (r = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== s && pn(e);
        else {
          if (!s) {
            if (e.stateNode === null) throw Error(o(166));
            return Ot(e), null;
          }
          if (((u = P.current), Yi(e))) Dh(e);
          else {
            var d = _l(ft.current);
            switch (u) {
              case 1:
                u = d.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                u = d.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    u = d.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    u = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    (u = d.createElement("div")),
                      (u.innerHTML = "<script></script>"),
                      (u = u.removeChild(u.firstChild));
                    break;
                  case "select":
                    (u =
                      typeof s.is == "string"
                        ? d.createElement("select", { is: s.is })
                        : d.createElement("select")),
                      s.multiple
                        ? (u.multiple = !0)
                        : s.size && (u.size = s.size);
                    break;
                  default:
                    u =
                      typeof s.is == "string"
                        ? d.createElement(r, { is: s.is })
                        : d.createElement(r);
                }
            }
            (u[ee] = e), (u[he] = s);
            t: for (d = e.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6) u.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                (d.child.return = d), (d = d.child);
                continue;
              }
              if (d === e) break t;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === e) break t;
                d = d.return;
              }
              (d.sibling.return = d.return), (d = d.sibling);
            }
            e.stateNode = u;
            t: switch ((se(u, r, s), r)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                s = !!s.autoFocus;
                break t;
              case "img":
                s = !0;
                break t;
              default:
                s = !1;
            }
            s && pn(e);
          }
        }
        return (
          Ot(e),
          au(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== s && pn(e);
        else {
          if (typeof s != "string" && e.stateNode === null) throw Error(o(166));
          if (((t = ft.current), Yi(e))) {
            if (
              ((t = e.stateNode),
              (n = e.memoizedProps),
              (s = null),
              (r = ne),
              r !== null)
            )
              switch (r.tag) {
                case 27:
                case 5:
                  s = r.memoizedProps;
              }
            (t[ee] = e),
              (t = !!(
                t.nodeValue === n ||
                (s !== null && s.suppressHydrationWarning === !0) ||
                Zm(t.nodeValue, n)
              )),
              t || Dn(e, !0);
          } else (t = _l(t).createTextNode(s)), (t[ee] = e), (e.stateNode = t);
        }
        return Ot(e), null;
      case 31:
        if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((s = Yi(e)), n !== null)) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(o(557));
              t[ee] = e;
            } else
              oi(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Ot(e), (t = !1);
          } else
            (n = mr()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (t = !0);
          if (!t) return e.flags & 256 ? (we(e), e) : (we(e), null);
          if ((e.flags & 128) !== 0) throw Error(o(558));
        }
        return Ot(e), null;
      case 13:
        if (
          ((s = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((r = Yi(e)), s !== null && s.dehydrated !== null)) {
            if (t === null) {
              if (!r) throw Error(o(318));
              if (
                ((r = e.memoizedState),
                (r = r !== null ? r.dehydrated : null),
                !r)
              )
                throw Error(o(317));
              r[ee] = e;
            } else
              oi(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Ot(e), (r = !1);
          } else
            (r = mr()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = r),
              (r = !0);
          if (!r) return e.flags & 256 ? (we(e), e) : (we(e), null);
        }
        return (
          we(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = n), e)
            : ((n = s !== null),
              (t = t !== null && t.memoizedState !== null),
              n &&
                ((s = e.child),
                (r = null),
                s.alternate !== null &&
                  s.alternate.memoizedState !== null &&
                  s.alternate.memoizedState.cachePool !== null &&
                  (r = s.alternate.memoizedState.cachePool.pool),
                (u = null),
                s.memoizedState !== null &&
                  s.memoizedState.cachePool !== null &&
                  (u = s.memoizedState.cachePool.pool),
                u !== r && (s.flags |= 2048)),
              n !== t && n && (e.child.flags |= 8192),
              bl(e, e.updateQueue),
              Ot(e),
              null)
        );
      case 4:
        return Yt(), t === null && wu(e.stateNode.containerInfo), Ot(e), null;
      case 10:
        return fn(e.type), Ot(e), null;
      case 19:
        if ((H(qt), (s = e.memoizedState), s === null)) return Ot(e), null;
        if (((r = (e.flags & 128) !== 0), (u = s.rendering), u === null))
          if (r) ka(s, !1);
          else {
            if (Ut !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((u = ol(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      ka(s, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      bl(e, t),
                      e.subtreeFlags = 0,
                      t = n,
                      n = e.child;
                    n !== null;

                  )
                    Ah(n, t), (n = n.sibling);
                  return (
                    Z(qt, (qt.current & 1) | 2),
                    vt && un(e, s.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            s.tail !== null &&
              be() > Ml &&
              ((e.flags |= 128), (r = !0), ka(s, !1), (e.lanes = 4194304));
          }
        else {
          if (!r)
            if (((t = ol(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (r = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                bl(e, t),
                ka(s, !0),
                s.tail === null &&
                  s.tailMode === "hidden" &&
                  !u.alternate &&
                  !vt)
              )
                return Ot(e), null;
            } else
              2 * be() - s.renderingStartTime > Ml &&
                n !== 536870912 &&
                ((e.flags |= 128), (r = !0), ka(s, !1), (e.lanes = 4194304));
          s.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = s.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (s.last = u));
        }
        return s.tail !== null
          ? ((t = s.tail),
            (s.rendering = t),
            (s.tail = t.sibling),
            (s.renderingStartTime = be()),
            (t.sibling = null),
            (n = qt.current),
            Z(qt, r ? (n & 1) | 2 : n & 1),
            vt && un(e, s.treeForkCount),
            t)
          : (Ot(e), null);
      case 22:
      case 23:
        return (
          we(e),
          Cr(),
          (s = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== s && (e.flags |= 8192)
            : s && (e.flags |= 8192),
          s
            ? (n & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Ot(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Ot(e),
          (n = e.updateQueue),
          n !== null && bl(e, n.retryQueue),
          (n = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          (s = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (s = e.memoizedState.cachePool.pool),
          s !== n && (e.flags |= 2048),
          t !== null && H(ci),
          null
        );
      case 24:
        return (
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          fn(Ft),
          Ot(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, e.tag));
  }
  function jv(t, e) {
    switch ((hr(e), e.tag)) {
      case 1:
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          fn(Ft),
          Yt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return zs(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if ((we(e), e.alternate === null)) throw Error(o(340));
          oi();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (we(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(o(340));
          oi();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return H(qt), null;
      case 4:
        return Yt(), null;
      case 10:
        return fn(e.type), null;
      case 22:
      case 23:
        return (
          we(e),
          Cr(),
          t !== null && H(ci),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return fn(Ft), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Pd(t, e) {
    switch ((hr(e), e.tag)) {
      case 3:
        fn(Ft), Yt();
        break;
      case 26:
      case 27:
      case 5:
        zs(e);
        break;
      case 4:
        Yt();
        break;
      case 31:
        e.memoizedState !== null && we(e);
        break;
      case 13:
        we(e);
        break;
      case 19:
        H(qt);
        break;
      case 10:
        fn(e.type);
        break;
      case 22:
      case 23:
        we(e), Cr(), t !== null && H(ci);
        break;
      case 24:
        fn(Ft);
    }
  }
  function Ja(t, e) {
    try {
      var n = e.updateQueue,
        s = n !== null ? n.lastEffect : null;
      if (s !== null) {
        var r = s.next;
        n = r;
        do {
          if ((n.tag & t) === t) {
            s = void 0;
            var u = n.create,
              d = n.inst;
            (s = u()), (d.destroy = s);
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (g) {
      wt(e, e.return, g);
    }
  }
  function _n(t, e, n) {
    try {
      var s = e.updateQueue,
        r = s !== null ? s.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        s = u;
        do {
          if ((s.tag & t) === t) {
            var d = s.inst,
              g = d.destroy;
            if (g !== void 0) {
              (d.destroy = void 0), (r = e);
              var T = n,
                D = g;
              try {
                D();
              } catch (O) {
                wt(r, T, O);
              }
            }
          }
          s = s.next;
        } while (s !== u);
      }
    } catch (O) {
      wt(e, e.return, O);
    }
  }
  function Wd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        qh(e, n);
      } catch (s) {
        wt(t, t.return, s);
      }
    }
  }
  function $d(t, e, n) {
    (n.props = pi(t.type, t.memoizedProps)), (n.state = t.memoizedState);
    try {
      n.componentWillUnmount();
    } catch (s) {
      wt(t, e, s);
    }
  }
  function Pa(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var s = t.stateNode;
            break;
          case 30:
            s = t.stateNode;
            break;
          default:
            s = t.stateNode;
        }
        typeof n == "function" ? (t.refCleanup = n(s)) : (n.current = s);
      }
    } catch (r) {
      wt(t, e, r);
    }
  }
  function Ie(t, e) {
    var n = t.ref,
      s = t.refCleanup;
    if (n !== null)
      if (typeof s == "function")
        try {
          s();
        } catch (r) {
          wt(t, e, r);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          wt(t, e, r);
        }
      else n.current = null;
  }
  function Id(t) {
    var e = t.type,
      n = t.memoizedProps,
      s = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && s.focus();
          break t;
        case "img":
          n.src ? (s.src = n.src) : n.srcSet && (s.srcset = n.srcSet);
      }
    } catch (r) {
      wt(t, t.return, r);
    }
  }
  function su(t, e, n) {
    try {
      var s = t.stateNode;
      $v(s, t.type, n, e), (s[he] = e);
    } catch (r) {
      wt(t, t.return, r);
    }
  }
  function tm(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Gn(t.type)) ||
      t.tag === 4
    );
  }
  function lu(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || tm(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && Gn(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ou(t, e, n) {
    var s = t.tag;
    if (s === 5 || s === 6)
      (t = t.stateNode),
        e
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
              ? n.ownerDocument.body
              : n
            ).insertBefore(t, e)
          : ((e =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n),
            e.appendChild(t),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = ln));
    else if (
      s !== 4 &&
      (s === 27 && Gn(t.type) && ((n = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (ou(t, e, n), t = t.sibling; t !== null; )
        ou(t, e, n), (t = t.sibling);
  }
  function Sl(t, e, n) {
    var s = t.tag;
    if (s === 5 || s === 6)
      (t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t);
    else if (
      s !== 4 &&
      (s === 27 && Gn(t.type) && (n = t.stateNode), (t = t.child), t !== null)
    )
      for (Sl(t, e, n), t = t.sibling; t !== null; )
        Sl(t, e, n), (t = t.sibling);
  }
  function em(t) {
    var e = t.stateNode,
      n = t.memoizedProps;
    try {
      for (var s = t.type, r = e.attributes; r.length; )
        e.removeAttributeNode(r[0]);
      se(e, s, n), (e[ee] = t), (e[he] = n);
    } catch (u) {
      wt(t, t.return, u);
    }
  }
  var yn = !1,
    Kt = !1,
    ru = !1,
    nm = typeof WeakSet == "function" ? WeakSet : Set,
    $t = null;
  function zv(t, e) {
    if (((t = t.containerInfo), (Nu = Gl), (t = mh(t)), er(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var s = n.getSelection && n.getSelection();
          if (s && s.rangeCount !== 0) {
            n = s.anchorNode;
            var r = s.anchorOffset,
              u = s.focusNode;
            s = s.focusOffset;
            try {
              n.nodeType, u.nodeType;
            } catch {
              n = null;
              break t;
            }
            var d = 0,
              g = -1,
              T = -1,
              D = 0,
              O = 0,
              U = t,
              j = null;
            e: for (;;) {
              for (
                var z;
                U !== n || (r !== 0 && U.nodeType !== 3) || (g = d + r),
                  U !== u || (s !== 0 && U.nodeType !== 3) || (T = d + s),
                  U.nodeType === 3 && (d += U.nodeValue.length),
                  (z = U.firstChild) !== null;

              )
                (j = U), (U = z);
              for (;;) {
                if (U === t) break e;
                if (
                  (j === n && ++D === r && (g = d),
                  j === u && ++O === s && (T = d),
                  (z = U.nextSibling) !== null)
                )
                  break;
                (U = j), (j = U.parentNode);
              }
              U = z;
            }
            n = g === -1 || T === -1 ? null : { start: g, end: T };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      ju = { focusedElem: t, selectionRange: n }, Gl = !1, $t = e;
      $t !== null;

    )
      if (
        ((e = $t), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        (t.return = e), ($t = t);
      else
        for (; $t !== null; ) {
          switch (((e = $t), (u = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (n = 0; n < t.length; n++)
                  (r = t[n]), (r.ref.impl = r.nextImpl);
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                (t = void 0),
                  (n = e),
                  (r = u.memoizedProps),
                  (u = u.memoizedState),
                  (s = n.stateNode);
                try {
                  var k = pi(n.type, r);
                  (t = s.getSnapshotBeforeUpdate(k, u)),
                    (s.__reactInternalSnapshotBeforeUpdate = t);
                } catch (it) {
                  wt(n, n.return, it);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (n = t.nodeType), n === 9)
                )
                  Ou(t);
                else if (n === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Ou(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(o(163));
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), ($t = t);
            break;
          }
          $t = e.return;
        }
  }
  function im(t, e, n) {
    var s = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        vn(t, n), s & 4 && Ja(5, n);
        break;
      case 1:
        if ((vn(t, n), s & 4))
          if (((t = n.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (d) {
              wt(n, n.return, d);
            }
          else {
            var r = pi(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(r, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (d) {
              wt(n, n.return, d);
            }
          }
        s & 64 && Wd(n), s & 512 && Pa(n, n.return);
        break;
      case 3:
        if ((vn(t, n), s & 64 && ((t = n.updateQueue), t !== null))) {
          if (((e = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            qh(t, e);
          } catch (d) {
            wt(n, n.return, d);
          }
        }
        break;
      case 27:
        e === null && s & 4 && em(n);
      case 26:
      case 5:
        vn(t, n), e === null && s & 4 && Id(n), s & 512 && Pa(n, n.return);
        break;
      case 12:
        vn(t, n);
        break;
      case 31:
        vn(t, n), s & 4 && lm(t, n);
        break;
      case 13:
        vn(t, n),
          s & 4 && om(t, n),
          s & 64 &&
            ((t = n.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((n = Yv.bind(null, n)), lx(t, n))));
        break;
      case 22:
        if (((s = n.memoizedState !== null || yn), !s)) {
          (e = (e !== null && e.memoizedState !== null) || Kt), (r = yn);
          var u = Kt;
          (yn = s),
            (Kt = e) && !u ? xn(t, n, (n.subtreeFlags & 8772) !== 0) : vn(t, n),
            (yn = r),
            (Kt = u);
        }
        break;
      case 30:
        break;
      default:
        vn(t, n);
    }
  }
  function am(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), am(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Ho(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var _t = null,
    me = !1;
  function gn(t, e, n) {
    for (n = n.child; n !== null; ) sm(t, e, n), (n = n.sibling);
  }
  function sm(t, e, n) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(ba, n);
      } catch {}
    switch (n.tag) {
      case 26:
        Kt || Ie(n, e),
          gn(t, e, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
        break;
      case 27:
        Kt || Ie(n, e);
        var s = _t,
          r = me;
        Gn(n.type) && ((_t = n.stateNode), (me = !1)),
          gn(t, e, n),
          ss(n.stateNode),
          (_t = s),
          (me = r);
        break;
      case 5:
        Kt || Ie(n, e);
      case 6:
        if (
          ((s = _t),
          (r = me),
          (_t = null),
          gn(t, e, n),
          (_t = s),
          (me = r),
          _t !== null)
        )
          if (me)
            try {
              (_t.nodeType === 9
                ? _t.body
                : _t.nodeName === "HTML"
                ? _t.ownerDocument.body
                : _t
              ).removeChild(n.stateNode);
            } catch (u) {
              wt(n, e, u);
            }
          else
            try {
              _t.removeChild(n.stateNode);
            } catch (u) {
              wt(n, e, u);
            }
        break;
      case 18:
        _t !== null &&
          (me
            ? ((t = _t),
              Wm(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t,
                n.stateNode
              ),
              oa(t))
            : Wm(_t, n.stateNode));
        break;
      case 4:
        (s = _t),
          (r = me),
          (_t = n.stateNode.containerInfo),
          (me = !0),
          gn(t, e, n),
          (_t = s),
          (me = r);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        _n(2, n, e), Kt || _n(4, n, e), gn(t, e, n);
        break;
      case 1:
        Kt ||
          (Ie(n, e),
          (s = n.stateNode),
          typeof s.componentWillUnmount == "function" && $d(n, e, s)),
          gn(t, e, n);
        break;
      case 21:
        gn(t, e, n);
        break;
      case 22:
        (Kt = (s = Kt) || n.memoizedState !== null), gn(t, e, n), (Kt = s);
        break;
      default:
        gn(t, e, n);
    }
  }
  function lm(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        oa(t);
      } catch (n) {
        wt(e, e.return, n);
      }
    }
  }
  function om(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        oa(t);
      } catch (n) {
        wt(e, e.return, n);
      }
  }
  function Rv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new nm()), e;
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new nm()),
          e
        );
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Tl(t, e) {
    var n = Rv(t);
    e.forEach(function (s) {
      if (!n.has(s)) {
        n.add(s);
        var r = qv.bind(null, t, s);
        s.then(r, r);
      }
    });
  }
  function pe(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var s = 0; s < n.length; s++) {
        var r = n[s],
          u = t,
          d = e,
          g = d;
        t: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (Gn(g.type)) {
                (_t = g.stateNode), (me = !1);
                break t;
              }
              break;
            case 5:
              (_t = g.stateNode), (me = !1);
              break t;
            case 3:
            case 4:
              (_t = g.stateNode.containerInfo), (me = !0);
              break t;
          }
          g = g.return;
        }
        if (_t === null) throw Error(o(160));
        sm(u, d, r),
          (_t = null),
          (me = !1),
          (u = r.alternate),
          u !== null && (u.return = null),
          (r.return = null);
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; ) rm(e, t), (e = e.sibling);
  }
  var Fe = null;
  function rm(t, e) {
    var n = t.alternate,
      s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        pe(e, t),
          ye(t),
          s & 4 && (_n(3, t, t.return), Ja(3, t), _n(5, t, t.return));
        break;
      case 1:
        pe(e, t),
          ye(t),
          s & 512 && (Kt || n === null || Ie(n, n.return)),
          s & 64 &&
            yn &&
            ((t = t.updateQueue),
            t !== null &&
              ((s = t.callbacks),
              s !== null &&
                ((n = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = n === null ? s : n.concat(s)))));
        break;
      case 26:
        var r = Fe;
        if (
          (pe(e, t),
          ye(t),
          s & 512 && (Kt || n === null || Ie(n, n.return)),
          s & 4)
        ) {
          var u = n !== null ? n.memoizedState : null;
          if (((s = t.memoizedState), n === null))
            if (s === null)
              if (t.stateNode === null) {
                t: {
                  (s = t.type),
                    (n = t.memoizedProps),
                    (r = r.ownerDocument || r);
                  e: switch (s) {
                    case "title":
                      (u = r.getElementsByTagName("title")[0]),
                        (!u ||
                          u[Aa] ||
                          u[ee] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = r.createElement(s)),
                          r.head.insertBefore(
                            u,
                            r.querySelector("head > title")
                          )),
                        se(u, s, n),
                        (u[ee] = t),
                        Wt(u),
                        (s = u);
                      break t;
                    case "link":
                      var d = rp("link", "href", r).get(s + (n.href || ""));
                      if (d) {
                        for (var g = 0; g < d.length; g++)
                          if (
                            ((u = d[g]),
                            u.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              u.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              u.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              u.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            d.splice(g, 1);
                            break e;
                          }
                      }
                      (u = r.createElement(s)),
                        se(u, s, n),
                        r.head.appendChild(u);
                      break;
                    case "meta":
                      if (
                        (d = rp("meta", "content", r).get(
                          s + (n.content || "")
                        ))
                      ) {
                        for (g = 0; g < d.length; g++)
                          if (
                            ((u = d[g]),
                            u.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              u.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              u.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              u.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            d.splice(g, 1);
                            break e;
                          }
                      }
                      (u = r.createElement(s)),
                        se(u, s, n),
                        r.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, s));
                  }
                  (u[ee] = t), Wt(u), (s = u);
                }
                t.stateNode = s;
              } else up(r, t.type, t.stateNode);
            else t.stateNode = op(r, s, t.memoizedProps);
          else
            u !== s
              ? (u === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : u.count--,
                s === null
                  ? up(r, t.type, t.stateNode)
                  : op(r, s, t.memoizedProps))
              : s === null &&
                t.stateNode !== null &&
                su(t, t.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        pe(e, t),
          ye(t),
          s & 512 && (Kt || n === null || Ie(n, n.return)),
          n !== null && s & 4 && su(t, t.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (
          (pe(e, t),
          ye(t),
          s & 512 && (Kt || n === null || Ie(n, n.return)),
          t.flags & 32)
        ) {
          r = t.stateNode;
          try {
            ji(r, "");
          } catch (k) {
            wt(t, t.return, k);
          }
        }
        s & 4 &&
          t.stateNode != null &&
          ((r = t.memoizedProps), su(t, r, n !== null ? n.memoizedProps : r)),
          s & 1024 && (ru = !0);
        break;
      case 6:
        if ((pe(e, t), ye(t), s & 4)) {
          if (t.stateNode === null) throw Error(o(162));
          (s = t.memoizedProps), (n = t.stateNode);
          try {
            n.nodeValue = s;
          } catch (k) {
            wt(t, t.return, k);
          }
        }
        break;
      case 3:
        if (
          ((Hl = null),
          (r = Fe),
          (Fe = Bl(e.containerInfo)),
          pe(e, t),
          (Fe = r),
          ye(t),
          s & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            oa(e.containerInfo);
          } catch (k) {
            wt(t, t.return, k);
          }
        ru && ((ru = !1), um(t));
        break;
      case 4:
        (s = Fe),
          (Fe = Bl(t.stateNode.containerInfo)),
          pe(e, t),
          ye(t),
          (Fe = s);
        break;
      case 12:
        pe(e, t), ye(t);
        break;
      case 31:
        pe(e, t),
          ye(t),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Tl(t, s)));
        break;
      case 13:
        pe(e, t),
          ye(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (El = be()),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Tl(t, s)));
        break;
      case 22:
        r = t.memoizedState !== null;
        var T = n !== null && n.memoizedState !== null,
          D = yn,
          O = Kt;
        if (
          ((yn = D || r),
          (Kt = O || T),
          pe(e, t),
          (Kt = O),
          (yn = D),
          ye(t),
          s & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = r ? e._visibility & -2 : e._visibility | 1,
              r && (n === null || T || yn || Kt || yi(t)),
              n = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (n === null) {
                T = n = e;
                try {
                  if (((u = T.stateNode), r))
                    (d = u.style),
                      typeof d.setProperty == "function"
                        ? d.setProperty("display", "none", "important")
                        : (d.display = "none");
                  else {
                    g = T.stateNode;
                    var U = T.memoizedProps.style,
                      j =
                        U != null && U.hasOwnProperty("display")
                          ? U.display
                          : null;
                    g.style.display =
                      j == null || typeof j == "boolean" ? "" : ("" + j).trim();
                  }
                } catch (k) {
                  wt(T, T.return, k);
                }
              }
            } else if (e.tag === 6) {
              if (n === null) {
                T = e;
                try {
                  T.stateNode.nodeValue = r ? "" : T.memoizedProps;
                } catch (k) {
                  wt(T, T.return, k);
                }
              }
            } else if (e.tag === 18) {
              if (n === null) {
                T = e;
                try {
                  var z = T.stateNode;
                  r ? $m(z, !0) : $m(T.stateNode, !1);
                } catch (k) {
                  wt(T, T.return, k);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              (e.child.return = e), (e = e.child);
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              n === e && (n = null), (e = e.return);
            }
            n === e && (n = null),
              (e.sibling.return = e.return),
              (e = e.sibling);
          }
        s & 4 &&
          ((s = t.updateQueue),
          s !== null &&
            ((n = s.retryQueue),
            n !== null && ((s.retryQueue = null), Tl(t, n))));
        break;
      case 19:
        pe(e, t),
          ye(t),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Tl(t, s)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        pe(e, t), ye(t);
    }
  }
  function ye(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, s = t.return; s !== null; ) {
          if (tm(s)) {
            n = s;
            break;
          }
          s = s.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var r = n.stateNode,
              u = lu(t);
            Sl(t, u, r);
            break;
          case 5:
            var d = n.stateNode;
            n.flags & 32 && (ji(d, ""), (n.flags &= -33));
            var g = lu(t);
            Sl(t, g, d);
            break;
          case 3:
          case 4:
            var T = n.stateNode.containerInfo,
              D = lu(t);
            ou(t, D, T);
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        wt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function um(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        um(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function vn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) im(t, e.alternate, e), (e = e.sibling);
  }
  function yi(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          _n(4, e, e.return), yi(e);
          break;
        case 1:
          Ie(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && $d(e, e.return, n),
            yi(e);
          break;
        case 27:
          ss(e.stateNode);
        case 26:
        case 5:
          Ie(e, e.return), yi(e);
          break;
        case 22:
          e.memoizedState === null && yi(e);
          break;
        case 30:
          yi(e);
          break;
        default:
          yi(e);
      }
      t = t.sibling;
    }
  }
  function xn(t, e, n) {
    for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var s = e.alternate,
        r = t,
        u = e,
        d = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          xn(r, u, n), Ja(4, u);
          break;
        case 1:
          if (
            (xn(r, u, n),
            (s = u),
            (r = s.stateNode),
            typeof r.componentDidMount == "function")
          )
            try {
              r.componentDidMount();
            } catch (D) {
              wt(s, s.return, D);
            }
          if (((s = u), (r = s.updateQueue), r !== null)) {
            var g = s.stateNode;
            try {
              var T = r.shared.hiddenCallbacks;
              if (T !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < T.length; r++)
                  Yh(T[r], g);
            } catch (D) {
              wt(s, s.return, D);
            }
          }
          n && d & 64 && Wd(u), Pa(u, u.return);
          break;
        case 27:
          em(u);
        case 26:
        case 5:
          xn(r, u, n), n && s === null && d & 4 && Id(u), Pa(u, u.return);
          break;
        case 12:
          xn(r, u, n);
          break;
        case 31:
          xn(r, u, n), n && d & 4 && lm(r, u);
          break;
        case 13:
          xn(r, u, n), n && d & 4 && om(r, u);
          break;
        case 22:
          u.memoizedState === null && xn(r, u, n), Pa(u, u.return);
          break;
        case 30:
          break;
        default:
          xn(r, u, n);
      }
      e = e.sibling;
    }
  }
  function uu(t, e) {
    var n = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (n = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== n && (t != null && t.refCount++, n != null && Ba(n));
  }
  function cu(t, e) {
    (t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ba(t));
  }
  function Ze(t, e, n, s) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) cm(t, e, n, s), (e = e.sibling);
  }
  function cm(t, e, n, s) {
    var r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ze(t, e, n, s), r & 2048 && Ja(9, e);
        break;
      case 1:
        Ze(t, e, n, s);
        break;
      case 3:
        Ze(t, e, n, s),
          r & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Ba(t)));
        break;
      case 12:
        if (r & 2048) {
          Ze(t, e, n, s), (t = e.stateNode);
          try {
            var u = e.memoizedProps,
              d = u.id,
              g = u.onPostCommit;
            typeof g == "function" &&
              g(
                d,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (T) {
            wt(e, e.return, T);
          }
        } else Ze(t, e, n, s);
        break;
      case 31:
        Ze(t, e, n, s);
        break;
      case 13:
        Ze(t, e, n, s);
        break;
      case 23:
        break;
      case 22:
        (u = e.stateNode),
          (d = e.alternate),
          e.memoizedState !== null
            ? u._visibility & 2
              ? Ze(t, e, n, s)
              : Wa(t, e)
            : u._visibility & 2
            ? Ze(t, e, n, s)
            : ((u._visibility |= 2),
              Pi(t, e, n, s, (e.subtreeFlags & 10256) !== 0 || !1)),
          r & 2048 && uu(d, e);
        break;
      case 24:
        Ze(t, e, n, s), r & 2048 && cu(e.alternate, e);
        break;
      default:
        Ze(t, e, n, s);
    }
  }
  function Pi(t, e, n, s, r) {
    for (
      r = r && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;

    ) {
      var u = t,
        d = e,
        g = n,
        T = s,
        D = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Pi(u, d, g, T, r), Ja(8, d);
          break;
        case 23:
          break;
        case 22:
          var O = d.stateNode;
          d.memoizedState !== null
            ? O._visibility & 2
              ? Pi(u, d, g, T, r)
              : Wa(u, d)
            : ((O._visibility |= 2), Pi(u, d, g, T, r)),
            r && D & 2048 && uu(d.alternate, d);
          break;
        case 24:
          Pi(u, d, g, T, r), r && D & 2048 && cu(d.alternate, d);
          break;
        default:
          Pi(u, d, g, T, r);
      }
      e = e.sibling;
    }
  }
  function Wa(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t,
          s = e,
          r = s.flags;
        switch (s.tag) {
          case 22:
            Wa(n, s), r & 2048 && uu(s.alternate, s);
            break;
          case 24:
            Wa(n, s), r & 2048 && cu(s.alternate, s);
            break;
          default:
            Wa(n, s);
        }
        e = e.sibling;
      }
  }
  var $a = 8192;
  function Wi(t, e, n) {
    if (t.subtreeFlags & $a)
      for (t = t.child; t !== null; ) fm(t, e, n), (t = t.sibling);
  }
  function fm(t, e, n) {
    switch (t.tag) {
      case 26:
        Wi(t, e, n),
          t.flags & $a &&
            t.memoizedState !== null &&
            vx(n, Fe, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        Wi(t, e, n);
        break;
      case 3:
      case 4:
        var s = Fe;
        (Fe = Bl(t.stateNode.containerInfo)), Wi(t, e, n), (Fe = s);
        break;
      case 22:
        t.memoizedState === null &&
          ((s = t.alternate),
          s !== null && s.memoizedState !== null
            ? ((s = $a), ($a = 16777216), Wi(t, e, n), ($a = s))
            : Wi(t, e, n));
        break;
      default:
        Wi(t, e, n);
    }
  }
  function hm(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do (e = t.sibling), (t.sibling = null), (t = e);
      while (t !== null);
    }
  }
  function Ia(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var s = e[n];
          ($t = s), mm(s, t);
        }
      hm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) dm(t), (t = t.sibling);
  }
  function dm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ia(t), t.flags & 2048 && _n(9, t, t.return);
        break;
      case 3:
        Ia(t);
        break;
      case 12:
        Ia(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Al(t))
          : Ia(t);
        break;
      default:
        Ia(t);
    }
  }
  function Al(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var s = e[n];
          ($t = s), mm(s, t);
        }
      hm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          _n(8, e, e.return), Al(e);
          break;
        case 22:
          (n = e.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), Al(e));
          break;
        default:
          Al(e);
      }
      t = t.sibling;
    }
  }
  function mm(t, e) {
    for (; $t !== null; ) {
      var n = $t;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          _n(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var s = n.memoizedState.cachePool.pool;
            s != null && s.refCount++;
          }
          break;
        case 24:
          Ba(n.memoizedState.cache);
      }
      if (((s = n.child), s !== null)) (s.return = n), ($t = s);
      else
        t: for (n = t; $t !== null; ) {
          s = $t;
          var r = s.sibling,
            u = s.return;
          if ((am(s), s === n)) {
            $t = null;
            break t;
          }
          if (r !== null) {
            (r.return = u), ($t = r);
            break t;
          }
          $t = u;
        }
    }
  }
  var Ov = {
      getCacheForType: function (t) {
        var e = ie(Ft),
          n = e.data.get(t);
        return n === void 0 && ((n = t()), e.data.set(t, n)), n;
      },
      cacheSignal: function () {
        return ie(Ft).controller.signal;
      },
    },
    Vv = typeof WeakMap == "function" ? WeakMap : Map,
    At = 0,
    zt = null,
    ht = null,
    mt = 0,
    Mt = 0,
    Ce = null,
    Bn = !1,
    $i = !1,
    fu = !1,
    bn = 0,
    Ut = 0,
    Un = 0,
    gi = 0,
    hu = 0,
    De = 0,
    Ii = 0,
    ts = null,
    ge = null,
    du = !1,
    El = 0,
    pm = 0,
    Ml = 1 / 0,
    wl = null,
    Hn = null,
    Jt = 0,
    Ln = null,
    ta = null,
    Sn = 0,
    mu = 0,
    pu = null,
    ym = null,
    es = 0,
    yu = null;
  function Ne() {
    return (At & 2) !== 0 && mt !== 0 ? mt & -mt : R.T !== null ? Tu() : Rf();
  }
  function gm() {
    if (De === 0)
      if ((mt & 536870912) === 0 || vt) {
        var t = Vs;
        (Vs <<= 1), (Vs & 3932160) === 0 && (Vs = 262144), (De = t);
      } else De = 536870912;
    return (t = Me.current), t !== null && (t.flags |= 32), De;
  }
  function ve(t, e, n) {
    ((t === zt && (Mt === 2 || Mt === 9)) || t.cancelPendingCommit !== null) &&
      (ea(t, 0), Yn(t, mt, De, !1)),
      Ta(t, n),
      ((At & 2) === 0 || t !== zt) &&
        (t === zt &&
          ((At & 2) === 0 && (gi |= n), Ut === 4 && Yn(t, mt, De, !1)),
        tn(t));
  }
  function vm(t, e, n) {
    if ((At & 6) !== 0) throw Error(o(327));
    var s = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Sa(t, e),
      r = s ? Uv(t, e) : vu(t, e, !0),
      u = s;
    do {
      if (r === 0) {
        $i && !s && Yn(t, e, 0, !1);
        break;
      } else {
        if (((n = t.current.alternate), u && !_v(n))) {
          (r = vu(t, e, !1)), (u = !1);
          continue;
        }
        if (r === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var d = 0;
          else
            (d = t.pendingLanes & -536870913),
              (d = d !== 0 ? d : d & 536870912 ? 536870912 : 0);
          if (d !== 0) {
            e = d;
            t: {
              var g = t;
              r = ts;
              var T = g.current.memoizedState.isDehydrated;
              if ((T && (ea(g, d).flags |= 256), (d = vu(g, d, !1)), d !== 2)) {
                if (fu && !T) {
                  (g.errorRecoveryDisabledLanes |= u), (gi |= u), (r = 4);
                  break t;
                }
                (u = ge),
                  (ge = r),
                  u !== null && (ge === null ? (ge = u) : ge.push.apply(ge, u));
              }
              r = d;
            }
            if (((u = !1), r !== 2)) continue;
          }
        }
        if (r === 1) {
          ea(t, 0), Yn(t, e, 0, !0);
          break;
        }
        t: {
          switch (((s = t), (u = r), u)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Yn(s, e, De, !Bn);
              break t;
            case 2:
              ge = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && ((r = El + 300 - be()), 10 < r)) {
            if ((Yn(s, e, De, !Bn), Bs(s, 0, !0) !== 0)) break t;
            (Sn = e),
              (s.timeoutHandle = Jm(
                xm.bind(
                  null,
                  s,
                  n,
                  ge,
                  wl,
                  du,
                  e,
                  De,
                  gi,
                  Ii,
                  Bn,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                r
              ));
            break t;
          }
          xm(s, n, ge, wl, du, e, De, gi, Ii, Bn, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    tn(t);
  }
  function xm(t, e, n, s, r, u, d, g, T, D, O, U, j, z) {
    if (
      ((t.timeoutHandle = -1),
      (U = e.subtreeFlags),
      U & 8192 || (U & 16785408) === 16785408)
    ) {
      (U = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: ln,
      }),
        fm(e, u, U);
      var k =
        (u & 62914560) === u ? El - be() : (u & 4194048) === u ? pm - be() : 0;
      if (((k = xx(U, k)), k !== null)) {
        (Sn = u),
          (t.cancelPendingCommit = k(
            Cm.bind(null, t, e, u, n, s, r, d, g, T, O, U, null, j, z)
          )),
          Yn(t, u, d, !D);
        return;
      }
    }
    Cm(t, e, u, n, s, r, d, g, T);
  }
  function _v(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        e.flags & 16384 &&
        ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var s = 0; s < n.length; s++) {
          var r = n[s],
            u = r.getSnapshot;
          r = r.value;
          try {
            if (!Ae(u(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        (n.return = e), (e = n);
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function Yn(t, e, n, s) {
    (e &= ~hu),
      (e &= ~gi),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      s && (t.warmLanes |= e),
      (s = t.expirationTimes);
    for (var r = e; 0 < r; ) {
      var u = 31 - Te(r),
        d = 1 << u;
      (s[u] = -1), (r &= ~d);
    }
    n !== 0 && Nf(t, n, e);
  }
  function Cl() {
    return (At & 6) === 0 ? (ns(0), !1) : !0;
  }
  function gu() {
    if (ht !== null) {
      if (Mt === 0) var t = ht.return;
      else (t = ht), (cn = ri = null), Or(t), (Zi = null), (Ha = 0), (t = ht);
      for (; t !== null; ) Pd(t.alternate, t), (t = t.return);
      ht = null;
    }
  }
  function ea(t, e) {
    var n = t.timeoutHandle;
    n !== -1 && ((t.timeoutHandle = -1), ex(n)),
      (n = t.cancelPendingCommit),
      n !== null && ((t.cancelPendingCommit = null), n()),
      (Sn = 0),
      gu(),
      (zt = t),
      (ht = n = rn(t.current, null)),
      (mt = e),
      (Mt = 0),
      (Ce = null),
      (Bn = !1),
      ($i = Sa(t, e)),
      (fu = !1),
      (Ii = De = hu = gi = Un = Ut = 0),
      (ge = ts = null),
      (du = !1),
      (e & 8) !== 0 && (e |= e & 32);
    var s = t.entangledLanes;
    if (s !== 0)
      for (t = t.entanglements, s &= e; 0 < s; ) {
        var r = 31 - Te(s),
          u = 1 << r;
        (e |= t[r]), (s &= ~u);
      }
    return (bn = e), ks(), n;
  }
  function bm(t, e) {
    (ot = null),
      (R.H = Qa),
      e === Fi || e === nl
        ? ((e = Bh()), (Mt = 3))
        : e === Sr
        ? ((e = Bh()), (Mt = 4))
        : (Mt =
            e === Jr
              ? 8
              : e !== null &&
                typeof e == "object" &&
                typeof e.then == "function"
              ? 6
              : 1),
      (Ce = e),
      ht === null && ((Ut = 1), yl(t, Ve(e, t.current)));
  }
  function Sm() {
    var t = Me.current;
    return t === null
      ? !0
      : (mt & 4194048) === mt
      ? He === null
      : (mt & 62914560) === mt || (mt & 536870912) !== 0
      ? t === He
      : !1;
  }
  function Tm() {
    var t = R.H;
    return (R.H = Qa), t === null ? Qa : t;
  }
  function Am() {
    var t = R.A;
    return (R.A = Ov), t;
  }
  function Dl() {
    (Ut = 4),
      Bn || ((mt & 4194048) !== mt && Me.current !== null) || ($i = !0),
      ((Un & 134217727) === 0 && (gi & 134217727) === 0) ||
        zt === null ||
        Yn(zt, mt, De, !1);
  }
  function vu(t, e, n) {
    var s = At;
    At |= 2;
    var r = Tm(),
      u = Am();
    (zt !== t || mt !== e) && ((wl = null), ea(t, e)), (e = !1);
    var d = Ut;
    t: do
      try {
        if (Mt !== 0 && ht !== null) {
          var g = ht,
            T = Ce;
          switch (Mt) {
            case 8:
              gu(), (d = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Me.current === null && (e = !0);
              var D = Mt;
              if (((Mt = 0), (Ce = null), na(t, g, T, D), n && $i)) {
                d = 0;
                break t;
              }
              break;
            default:
              (D = Mt), (Mt = 0), (Ce = null), na(t, g, T, D);
          }
        }
        Bv(), (d = Ut);
        break;
      } catch (O) {
        bm(t, O);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (cn = ri = null),
      (At = s),
      (R.H = r),
      (R.A = u),
      ht === null && ((zt = null), (mt = 0), ks()),
      d
    );
  }
  function Bv() {
    for (; ht !== null; ) Em(ht);
  }
  function Uv(t, e) {
    var n = At;
    At |= 2;
    var s = Tm(),
      r = Am();
    zt !== t || mt !== e
      ? ((wl = null), (Ml = be() + 500), ea(t, e))
      : ($i = Sa(t, e));
    t: do
      try {
        if (Mt !== 0 && ht !== null) {
          e = ht;
          var u = Ce;
          e: switch (Mt) {
            case 1:
              (Mt = 0), (Ce = null), na(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Vh(u)) {
                (Mt = 0), (Ce = null), Mm(e);
                break;
              }
              (e = function () {
                (Mt !== 2 && Mt !== 9) || zt !== t || (Mt = 7), tn(t);
              }),
                u.then(e, e);
              break t;
            case 3:
              Mt = 7;
              break t;
            case 4:
              Mt = 5;
              break t;
            case 7:
              Vh(u)
                ? ((Mt = 0), (Ce = null), Mm(e))
                : ((Mt = 0), (Ce = null), na(t, e, u, 7));
              break;
            case 5:
              var d = null;
              switch (ht.tag) {
                case 26:
                  d = ht.memoizedState;
                case 5:
                case 27:
                  var g = ht;
                  if (d ? cp(d) : g.stateNode.complete) {
                    (Mt = 0), (Ce = null);
                    var T = g.sibling;
                    if (T !== null) ht = T;
                    else {
                      var D = g.return;
                      D !== null ? ((ht = D), Nl(D)) : (ht = null);
                    }
                    break e;
                  }
              }
              (Mt = 0), (Ce = null), na(t, e, u, 5);
              break;
            case 6:
              (Mt = 0), (Ce = null), na(t, e, u, 6);
              break;
            case 8:
              gu(), (Ut = 6);
              break t;
            default:
              throw Error(o(462));
          }
        }
        Hv();
        break;
      } catch (O) {
        bm(t, O);
      }
    while (!0);
    return (
      (cn = ri = null),
      (R.H = s),
      (R.A = r),
      (At = n),
      ht !== null ? 0 : ((zt = null), (mt = 0), ks(), Ut)
    );
  }
  function Hv() {
    for (; ht !== null && !o1(); ) Em(ht);
  }
  function Em(t) {
    var e = kd(t.alternate, t, bn);
    (t.memoizedProps = t.pendingProps), e === null ? Nl(t) : (ht = e);
  }
  function Mm(t) {
    var e = t,
      n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Gd(n, e, e.pendingProps, e.type, void 0, mt);
        break;
      case 11:
        e = Gd(n, e, e.pendingProps, e.type.render, e.ref, mt);
        break;
      case 5:
        Or(e);
      default:
        Pd(n, e), (e = ht = Ah(e, bn)), (e = kd(n, e, bn));
    }
    (t.memoizedProps = t.pendingProps), e === null ? Nl(t) : (ht = e);
  }
  function na(t, e, n, s) {
    (cn = ri = null), Or(e), (Zi = null), (Ha = 0);
    var r = e.return;
    try {
      if (wv(t, r, e, n, mt)) {
        (Ut = 1), yl(t, Ve(n, t.current)), (ht = null);
        return;
      }
    } catch (u) {
      if (r !== null) throw ((ht = r), u);
      (Ut = 1), yl(t, Ve(n, t.current)), (ht = null);
      return;
    }
    e.flags & 32768
      ? (vt || s === 1
          ? (t = !0)
          : $i || (mt & 536870912) !== 0
          ? (t = !1)
          : ((Bn = t = !0),
            (s === 2 || s === 9 || s === 3 || s === 6) &&
              ((s = Me.current),
              s !== null && s.tag === 13 && (s.flags |= 16384))),
        wm(e, t))
      : Nl(e);
  }
  function Nl(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        wm(e, Bn);
        return;
      }
      t = e.return;
      var n = Nv(e.alternate, e, bn);
      if (n !== null) {
        ht = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        ht = e;
        return;
      }
      ht = e = t;
    } while (e !== null);
    Ut === 0 && (Ut = 5);
  }
  function wm(t, e) {
    do {
      var n = jv(t.alternate, t);
      if (n !== null) {
        (n.flags &= 32767), (ht = n);
        return;
      }
      if (
        ((n = t.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        ht = t;
        return;
      }
      ht = t = n;
    } while (t !== null);
    (Ut = 6), (ht = null);
  }
  function Cm(t, e, n, s, r, u, d, g, T) {
    t.cancelPendingCommit = null;
    do jl();
    while (Jt !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      if (
        ((u = e.lanes | e.childLanes),
        (u |= lr),
        g1(t, n, u, d, g, T),
        t === zt && ((ht = zt = null), (mt = 0)),
        (ta = e),
        (Ln = t),
        (Sn = n),
        (mu = u),
        (pu = r),
        (ym = s),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Gv(Rs, function () {
              return Rm(), null;
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (s = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || s)
      ) {
        (s = R.T), (R.T = null), (r = F.p), (F.p = 2), (d = At), (At |= 4);
        try {
          zv(t, e, n);
        } finally {
          (At = d), (F.p = r), (R.T = s);
        }
      }
      (Jt = 1), Dm(), Nm(), jm();
    }
  }
  function Dm() {
    if (Jt === 1) {
      Jt = 0;
      var t = Ln,
        e = ta,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        (n = R.T), (R.T = null);
        var s = F.p;
        F.p = 2;
        var r = At;
        At |= 4;
        try {
          rm(e, t);
          var u = ju,
            d = mh(t.containerInfo),
            g = u.focusedElem,
            T = u.selectionRange;
          if (
            d !== g &&
            g &&
            g.ownerDocument &&
            dh(g.ownerDocument.documentElement, g)
          ) {
            if (T !== null && er(g)) {
              var D = T.start,
                O = T.end;
              if ((O === void 0 && (O = D), "selectionStart" in g))
                (g.selectionStart = D),
                  (g.selectionEnd = Math.min(O, g.value.length));
              else {
                var U = g.ownerDocument || document,
                  j = (U && U.defaultView) || window;
                if (j.getSelection) {
                  var z = j.getSelection(),
                    k = g.textContent.length,
                    it = Math.min(T.start, k),
                    Nt = T.end === void 0 ? it : Math.min(T.end, k);
                  !z.extend && it > Nt && ((d = Nt), (Nt = it), (it = d));
                  var M = hh(g, it),
                    A = hh(g, Nt);
                  if (
                    M &&
                    A &&
                    (z.rangeCount !== 1 ||
                      z.anchorNode !== M.node ||
                      z.anchorOffset !== M.offset ||
                      z.focusNode !== A.node ||
                      z.focusOffset !== A.offset)
                  ) {
                    var C = U.createRange();
                    C.setStart(M.node, M.offset),
                      z.removeAllRanges(),
                      it > Nt
                        ? (z.addRange(C), z.extend(A.node, A.offset))
                        : (C.setEnd(A.node, A.offset), z.addRange(C));
                  }
                }
              }
            }
            for (U = [], z = g; (z = z.parentNode); )
              z.nodeType === 1 &&
                U.push({ element: z, left: z.scrollLeft, top: z.scrollTop });
            for (
              typeof g.focus == "function" && g.focus(), g = 0;
              g < U.length;
              g++
            ) {
              var _ = U[g];
              (_.element.scrollLeft = _.left), (_.element.scrollTop = _.top);
            }
          }
          (Gl = !!Nu), (ju = Nu = null);
        } finally {
          (At = r), (F.p = s), (R.T = n);
        }
      }
      (t.current = e), (Jt = 2);
    }
  }
  function Nm() {
    if (Jt === 2) {
      Jt = 0;
      var t = Ln,
        e = ta,
        n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        (n = R.T), (R.T = null);
        var s = F.p;
        F.p = 2;
        var r = At;
        At |= 4;
        try {
          im(t, e.alternate, e);
        } finally {
          (At = r), (F.p = s), (R.T = n);
        }
      }
      Jt = 3;
    }
  }
  function jm() {
    if (Jt === 4 || Jt === 3) {
      (Jt = 0), r1();
      var t = Ln,
        e = ta,
        n = Sn,
        s = ym;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Jt = 5)
        : ((Jt = 0), (ta = Ln = null), zm(t, t.pendingLanes));
      var r = t.pendingLanes;
      if (
        (r === 0 && (Hn = null),
        Bo(n),
        (e = e.stateNode),
        Se && typeof Se.onCommitFiberRoot == "function")
      )
        try {
          Se.onCommitFiberRoot(ba, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (s !== null) {
        (e = R.T), (r = F.p), (F.p = 2), (R.T = null);
        try {
          for (var u = t.onRecoverableError, d = 0; d < s.length; d++) {
            var g = s[d];
            u(g.value, { componentStack: g.stack });
          }
        } finally {
          (R.T = e), (F.p = r);
        }
      }
      (Sn & 3) !== 0 && jl(),
        tn(t),
        (r = t.pendingLanes),
        (n & 261930) !== 0 && (r & 42) !== 0
          ? t === yu
            ? es++
            : ((es = 0), (yu = t))
          : (es = 0),
        ns(0);
    }
  }
  function zm(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ba(e)));
  }
  function jl() {
    return Dm(), Nm(), jm(), Rm();
  }
  function Rm() {
    if (Jt !== 5) return !1;
    var t = Ln,
      e = mu;
    mu = 0;
    var n = Bo(Sn),
      s = R.T,
      r = F.p;
    try {
      (F.p = 32 > n ? 32 : n), (R.T = null), (n = pu), (pu = null);
      var u = Ln,
        d = Sn;
      if (((Jt = 0), (ta = Ln = null), (Sn = 0), (At & 6) !== 0))
        throw Error(o(331));
      var g = At;
      if (
        ((At |= 4),
        dm(u.current),
        cm(u, u.current, d, n),
        (At = g),
        ns(0, !1),
        Se && typeof Se.onPostCommitFiberRoot == "function")
      )
        try {
          Se.onPostCommitFiberRoot(ba, u);
        } catch {}
      return !0;
    } finally {
      (F.p = r), (R.T = s), zm(t, e);
    }
  }
  function Om(t, e, n) {
    (e = Ve(n, e)),
      (e = kr(t.stateNode, e, 2)),
      (t = Rn(t, e, 2)),
      t !== null && (Ta(t, 2), tn(t));
  }
  function wt(t, e, n) {
    if (t.tag === 3) Om(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Om(e, t, n);
          break;
        } else if (e.tag === 1) {
          var s = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof s.componentDidCatch == "function" &&
              (Hn === null || !Hn.has(s)))
          ) {
            (t = Ve(n, t)),
              (n = Vd(2)),
              (s = Rn(e, n, 2)),
              s !== null && (_d(n, s, e, t), Ta(s, 2), tn(s));
            break;
          }
        }
        e = e.return;
      }
  }
  function xu(t, e, n) {
    var s = t.pingCache;
    if (s === null) {
      s = t.pingCache = new Vv();
      var r = new Set();
      s.set(e, r);
    } else (r = s.get(e)), r === void 0 && ((r = new Set()), s.set(e, r));
    r.has(n) ||
      ((fu = !0), r.add(n), (t = Lv.bind(null, t, e, n)), e.then(t, t));
  }
  function Lv(t, e, n) {
    var s = t.pingCache;
    s !== null && s.delete(e),
      (t.pingedLanes |= t.suspendedLanes & n),
      (t.warmLanes &= ~n),
      zt === t &&
        (mt & n) === n &&
        (Ut === 4 || (Ut === 3 && (mt & 62914560) === mt && 300 > be() - El)
          ? (At & 2) === 0 && ea(t, 0)
          : (hu |= n),
        Ii === mt && (Ii = 0)),
      tn(t);
  }
  function Vm(t, e) {
    e === 0 && (e = Df()), (t = si(t, e)), t !== null && (Ta(t, e), tn(t));
  }
  function Yv(t) {
    var e = t.memoizedState,
      n = 0;
    e !== null && (n = e.retryLane), Vm(t, n);
  }
  function qv(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var s = t.stateNode,
          r = t.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        s = t.stateNode;
        break;
      case 22:
        s = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    s !== null && s.delete(e), Vm(t, n);
  }
  function Gv(t, e) {
    return Ro(t, e);
  }
  var zl = null,
    ia = null,
    bu = !1,
    Rl = !1,
    Su = !1,
    qn = 0;
  function tn(t) {
    t !== ia &&
      t.next === null &&
      (ia === null ? (zl = ia = t) : (ia = ia.next = t)),
      (Rl = !0),
      bu || ((bu = !0), Fv());
  }
  function ns(t, e) {
    if (!Su && Rl) {
      Su = !0;
      do
        for (var n = !1, s = zl; s !== null; ) {
          if (t !== 0) {
            var r = s.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var d = s.suspendedLanes,
                g = s.pingedLanes;
              (u = (1 << (31 - Te(42 | t) + 1)) - 1),
                (u &= r & ~(d & ~g)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0);
            }
            u !== 0 && ((n = !0), Hm(s, u));
          } else
            (u = mt),
              (u = Bs(
                s,
                s === zt ? u : 0,
                s.cancelPendingCommit !== null || s.timeoutHandle !== -1
              )),
              (u & 3) === 0 || Sa(s, u) || ((n = !0), Hm(s, u));
          s = s.next;
        }
      while (n);
      Su = !1;
    }
  }
  function Xv() {
    _m();
  }
  function _m() {
    Rl = bu = !1;
    var t = 0;
    qn !== 0 && tx() && (t = qn);
    for (var e = be(), n = null, s = zl; s !== null; ) {
      var r = s.next,
        u = Bm(s, e);
      u === 0
        ? ((s.next = null),
          n === null ? (zl = r) : (n.next = r),
          r === null && (ia = n))
        : ((n = s), (t !== 0 || (u & 3) !== 0) && (Rl = !0)),
        (s = r);
    }
    (Jt !== 0 && Jt !== 5) || ns(t), qn !== 0 && (qn = 0);
  }
  function Bm(t, e) {
    for (
      var n = t.suspendedLanes,
        s = t.pingedLanes,
        r = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;

    ) {
      var d = 31 - Te(u),
        g = 1 << d,
        T = r[d];
      T === -1
        ? ((g & n) === 0 || (g & s) !== 0) && (r[d] = y1(g, e))
        : T <= e && (t.expiredLanes |= g),
        (u &= ~g);
    }
    if (
      ((e = zt),
      (n = mt),
      (n = Bs(
        t,
        t === e ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      (s = t.callbackNode),
      n === 0 ||
        (t === e && (Mt === 2 || Mt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        s !== null && s !== null && Oo(s),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((n & 3) === 0 || Sa(t, n)) {
      if (((e = n & -n), e === t.callbackPriority)) return e;
      switch ((s !== null && Oo(s), Bo(n))) {
        case 2:
        case 8:
          n = wf;
          break;
        case 32:
          n = Rs;
          break;
        case 268435456:
          n = Cf;
          break;
        default:
          n = Rs;
      }
      return (
        (s = Um.bind(null, t)),
        (n = Ro(n, s)),
        (t.callbackPriority = e),
        (t.callbackNode = n),
        e
      );
    }
    return (
      s !== null && s !== null && Oo(s),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Um(t, e) {
    if (Jt !== 0 && Jt !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var n = t.callbackNode;
    if (jl() && t.callbackNode !== n) return null;
    var s = mt;
    return (
      (s = Bs(
        t,
        t === zt ? s : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      s === 0
        ? null
        : (vm(t, s, e),
          Bm(t, be()),
          t.callbackNode != null && t.callbackNode === n
            ? Um.bind(null, t)
            : null)
    );
  }
  function Hm(t, e) {
    if (jl()) return null;
    vm(t, e, !0);
  }
  function Fv() {
    nx(function () {
      (At & 6) !== 0 ? Ro(Mf, Xv) : _m();
    });
  }
  function Tu() {
    if (qn === 0) {
      var t = Gi;
      t === 0 && ((t = Os), (Os <<= 1), (Os & 261888) === 0 && (Os = 256)),
        (qn = t);
    }
    return qn;
  }
  function Lm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
      ? t
      : Ys("" + t);
  }
  function Ym(t, e) {
    var n = e.ownerDocument.createElement("input");
    return (
      (n.name = e.name),
      (n.value = e.value),
      t.id && n.setAttribute("form", t.id),
      e.parentNode.insertBefore(n, e),
      (t = new FormData(t)),
      n.parentNode.removeChild(n),
      t
    );
  }
  function Zv(t, e, n, s, r) {
    if (e === "submit" && n && n.stateNode === r) {
      var u = Lm((r[he] || null).action),
        d = s.submitter;
      d &&
        ((e = (e = d[he] || null)
          ? Lm(e.formAction)
          : d.getAttribute("formAction")),
        e !== null && ((u = e), (d = null)));
      var g = new Fs("action", "action", null, s, r);
      t.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (s.defaultPrevented) {
                if (qn !== 0) {
                  var T = d ? Ym(r, d) : new FormData(r);
                  Gr(
                    n,
                    { pending: !0, data: T, method: r.method, action: u },
                    null,
                    T
                  );
                }
              } else
                typeof u == "function" &&
                  (g.preventDefault(),
                  (T = d ? Ym(r, d) : new FormData(r)),
                  Gr(
                    n,
                    { pending: !0, data: T, method: r.method, action: u },
                    u,
                    T
                  ));
            },
            currentTarget: r,
          },
        ],
      });
    }
  }
  for (var Au = 0; Au < sr.length; Au++) {
    var Eu = sr[Au],
      Qv = Eu.toLowerCase(),
      Kv = Eu[0].toUpperCase() + Eu.slice(1);
    Xe(Qv, "on" + Kv);
  }
  Xe(gh, "onAnimationEnd"),
    Xe(vh, "onAnimationIteration"),
    Xe(xh, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(uv, "onTransitionRun"),
    Xe(cv, "onTransitionStart"),
    Xe(fv, "onTransitionCancel"),
    Xe(bh, "onTransitionEnd"),
    Di("onMouseEnter", ["mouseout", "mouseover"]),
    Di("onMouseLeave", ["mouseout", "mouseover"]),
    Di("onPointerEnter", ["pointerout", "pointerover"]),
    Di("onPointerLeave", ["pointerout", "pointerover"]),
    ei(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    ei(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    ei("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ei(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    ei(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    ei(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var is =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    kv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(is)
    );
  function qm(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var s = t[n],
        r = s.event;
      s = s.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var d = s.length - 1; 0 <= d; d--) {
            var g = s[d],
              T = g.instance,
              D = g.currentTarget;
            if (((g = g.listener), T !== u && r.isPropagationStopped()))
              break t;
            (u = g), (r.currentTarget = D);
            try {
              u(r);
            } catch (O) {
              Ks(O);
            }
            (r.currentTarget = null), (u = T);
          }
        else
          for (d = 0; d < s.length; d++) {
            if (
              ((g = s[d]),
              (T = g.instance),
              (D = g.currentTarget),
              (g = g.listener),
              T !== u && r.isPropagationStopped())
            )
              break t;
            (u = g), (r.currentTarget = D);
            try {
              u(r);
            } catch (O) {
              Ks(O);
            }
            (r.currentTarget = null), (u = T);
          }
      }
    }
  }
  function dt(t, e) {
    var n = e[Uo];
    n === void 0 && (n = e[Uo] = new Set());
    var s = t + "__bubble";
    n.has(s) || (Gm(e, t, 2, !1), n.add(s));
  }
  function Mu(t, e, n) {
    var s = 0;
    e && (s |= 4), Gm(n, t, s, e);
  }
  var Ol = "_reactListening" + Math.random().toString(36).slice(2);
  function wu(t) {
    if (!t[Ol]) {
      (t[Ol] = !0),
        _f.forEach(function (n) {
          n !== "selectionchange" && (kv.has(n) || Mu(n, !1, t), Mu(n, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ol] || ((e[Ol] = !0), Mu("selectionchange", !1, e));
    }
  }
  function Gm(t, e, n, s) {
    switch (gp(e)) {
      case 2:
        var r = Tx;
        break;
      case 8:
        r = Ax;
        break;
      default:
        r = qu;
    }
    (n = r.bind(null, e, n, t)),
      (r = void 0),
      !Qo ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (r = !0),
      s
        ? r !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: r })
          : t.addEventListener(e, n, !0)
        : r !== void 0
        ? t.addEventListener(e, n, { passive: r })
        : t.addEventListener(e, n, !1);
  }
  function Cu(t, e, n, s, r) {
    var u = s;
    if ((e & 1) === 0 && (e & 2) === 0 && s !== null)
      t: for (;;) {
        if (s === null) return;
        var d = s.tag;
        if (d === 3 || d === 4) {
          var g = s.stateNode.containerInfo;
          if (g === r) break;
          if (d === 4)
            for (d = s.return; d !== null; ) {
              var T = d.tag;
              if ((T === 3 || T === 4) && d.stateNode.containerInfo === r)
                return;
              d = d.return;
            }
          for (; g !== null; ) {
            if (((d = Mi(g)), d === null)) return;
            if (((T = d.tag), T === 5 || T === 6 || T === 26 || T === 27)) {
              s = u = d;
              continue t;
            }
            g = g.parentNode;
          }
        }
        s = s.return;
      }
    Kf(function () {
      var D = u,
        O = Fo(n),
        U = [];
      t: {
        var j = Sh.get(t);
        if (j !== void 0) {
          var z = Fs,
            k = t;
          switch (t) {
            case "keypress":
              if (Gs(n) === 0) break t;
            case "keydown":
            case "keyup":
              z = q1;
              break;
            case "focusin":
              (k = "focus"), (z = Po);
              break;
            case "focusout":
              (k = "blur"), (z = Po);
              break;
            case "beforeblur":
            case "afterblur":
              z = Po;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = Pf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = N1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = F1;
              break;
            case gh:
            case vh:
            case xh:
              z = R1;
              break;
            case bh:
              z = Q1;
              break;
            case "scroll":
            case "scrollend":
              z = C1;
              break;
            case "wheel":
              z = k1;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = V1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = $f;
              break;
            case "toggle":
            case "beforetoggle":
              z = P1;
          }
          var it = (e & 4) !== 0,
            Nt = !it && (t === "scroll" || t === "scrollend"),
            M = it ? (j !== null ? j + "Capture" : null) : j;
          it = [];
          for (var A = D, C; A !== null; ) {
            var _ = A;
            if (
              ((C = _.stateNode),
              (_ = _.tag),
              (_ !== 5 && _ !== 26 && _ !== 27) ||
                C === null ||
                M === null ||
                ((_ = Ma(A, M)), _ != null && it.push(as(A, _, C))),
              Nt)
            )
              break;
            A = A.return;
          }
          0 < it.length &&
            ((j = new z(j, k, null, n, O)),
            U.push({ event: j, listeners: it }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((j = t === "mouseover" || t === "pointerover"),
            (z = t === "mouseout" || t === "pointerout"),
            j &&
              n !== Xo &&
              (k = n.relatedTarget || n.fromElement) &&
              (Mi(k) || k[Ei]))
          )
            break t;
          if (
            (z || j) &&
            ((j =
              O.window === O
                ? O
                : (j = O.ownerDocument)
                ? j.defaultView || j.parentWindow
                : window),
            z
              ? ((k = n.relatedTarget || n.toElement),
                (z = D),
                (k = k ? Mi(k) : null),
                k !== null &&
                  ((Nt = h(k)),
                  (it = k.tag),
                  k !== Nt || (it !== 5 && it !== 27 && it !== 6)) &&
                  (k = null))
              : ((z = null), (k = D)),
            z !== k)
          ) {
            if (
              ((it = Pf),
              (_ = "onMouseLeave"),
              (M = "onMouseEnter"),
              (A = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((it = $f),
                (_ = "onPointerLeave"),
                (M = "onPointerEnter"),
                (A = "pointer")),
              (Nt = z == null ? j : Ea(z)),
              (C = k == null ? j : Ea(k)),
              (j = new it(_, A + "leave", z, n, O)),
              (j.target = Nt),
              (j.relatedTarget = C),
              (_ = null),
              Mi(O) === D &&
                ((it = new it(M, A + "enter", k, n, O)),
                (it.target = C),
                (it.relatedTarget = Nt),
                (_ = it)),
              (Nt = _),
              z && k)
            )
              e: {
                for (it = Jv, M = z, A = k, C = 0, _ = M; _; _ = it(_)) C++;
                _ = 0;
                for (var nt = A; nt; nt = it(nt)) _++;
                for (; 0 < C - _; ) (M = it(M)), C--;
                for (; 0 < _ - C; ) (A = it(A)), _--;
                for (; C--; ) {
                  if (M === A || (A !== null && M === A.alternate)) {
                    it = M;
                    break e;
                  }
                  (M = it(M)), (A = it(A));
                }
                it = null;
              }
            else it = null;
            z !== null && Xm(U, j, z, it, !1),
              k !== null && Nt !== null && Xm(U, Nt, k, it, !0);
          }
        }
        t: {
          if (
            ((j = D ? Ea(D) : window),
            (z = j.nodeName && j.nodeName.toLowerCase()),
            z === "select" || (z === "input" && j.type === "file"))
          )
            var St = lh;
          else if (ah(j))
            if (oh) St = lv;
            else {
              St = av;
              var $ = iv;
            }
          else
            (z = j.nodeName),
              !z ||
              z.toLowerCase() !== "input" ||
              (j.type !== "checkbox" && j.type !== "radio")
                ? D && Go(D.elementType) && (St = lh)
                : (St = sv);
          if (St && (St = St(t, D))) {
            sh(U, St, n, O);
            break t;
          }
          $ && $(t, j, D),
            t === "focusout" &&
              D &&
              j.type === "number" &&
              D.memoizedProps.value != null &&
              qo(j, "number", j.value);
        }
        switch ((($ = D ? Ea(D) : window), t)) {
          case "focusin":
            (ah($) || $.contentEditable === "true") &&
              ((Vi = $), (nr = D), (Oa = null));
            break;
          case "focusout":
            Oa = nr = Vi = null;
            break;
          case "mousedown":
            ir = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (ir = !1), ph(U, n, O);
            break;
          case "selectionchange":
            if (rv) break;
          case "keydown":
          case "keyup":
            ph(U, n, O);
        }
        var ct;
        if ($o)
          t: {
            switch (t) {
              case "compositionstart":
                var pt = "onCompositionStart";
                break t;
              case "compositionend":
                pt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                pt = "onCompositionUpdate";
                break t;
            }
            pt = void 0;
          }
        else
          Oi
            ? nh(t, n) && (pt = "onCompositionEnd")
            : t === "keydown" &&
              n.keyCode === 229 &&
              (pt = "onCompositionStart");
        pt &&
          (If &&
            n.locale !== "ko" &&
            (Oi || pt !== "onCompositionStart"
              ? pt === "onCompositionEnd" && Oi && (ct = kf())
              : ((Mn = O),
                (Ko = "value" in Mn ? Mn.value : Mn.textContent),
                (Oi = !0))),
          ($ = Vl(D, pt)),
          0 < $.length &&
            ((pt = new Wf(pt, t, null, n, O)),
            U.push({ event: pt, listeners: $ }),
            ct
              ? (pt.data = ct)
              : ((ct = ih(n)), ct !== null && (pt.data = ct)))),
          (ct = $1 ? I1(t, n) : tv(t, n)) &&
            ((pt = Vl(D, "onBeforeInput")),
            0 < pt.length &&
              (($ = new Wf("onBeforeInput", "beforeinput", null, n, O)),
              U.push({ event: $, listeners: pt }),
              ($.data = ct))),
          Zv(U, t, D, n, O);
      }
      qm(U, e);
    });
  }
  function as(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function Vl(t, e) {
    for (var n = e + "Capture", s = []; t !== null; ) {
      var r = t,
        u = r.stateNode;
      if (
        ((r = r.tag),
        (r !== 5 && r !== 26 && r !== 27) ||
          u === null ||
          ((r = Ma(t, n)),
          r != null && s.unshift(as(t, r, u)),
          (r = Ma(t, e)),
          r != null && s.push(as(t, r, u))),
        t.tag === 3)
      )
        return s;
      t = t.return;
    }
    return [];
  }
  function Jv(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Xm(t, e, n, s, r) {
    for (var u = e._reactName, d = []; n !== null && n !== s; ) {
      var g = n,
        T = g.alternate,
        D = g.stateNode;
      if (((g = g.tag), T !== null && T === s)) break;
      (g !== 5 && g !== 26 && g !== 27) ||
        D === null ||
        ((T = D),
        r
          ? ((D = Ma(n, u)), D != null && d.unshift(as(n, D, T)))
          : r || ((D = Ma(n, u)), D != null && d.push(as(n, D, T)))),
        (n = n.return);
    }
    d.length !== 0 && t.push({ event: e, listeners: d });
  }
  var Pv = /\r\n?/g,
    Wv = /\u0000|\uFFFD/g;
  function Fm(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Pv,
        `
`
      )
      .replace(Wv, "");
  }
  function Zm(t, e) {
    return (e = Fm(e)), Fm(t) === e;
  }
  function Dt(t, e, n, s, r, u) {
    switch (n) {
      case "children":
        typeof s == "string"
          ? e === "body" || (e === "textarea" && s === "") || ji(t, s)
          : (typeof s == "number" || typeof s == "bigint") &&
            e !== "body" &&
            ji(t, "" + s);
        break;
      case "className":
        Hs(t, "class", s);
        break;
      case "tabIndex":
        Hs(t, "tabindex", s);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hs(t, n, s);
        break;
      case "style":
        Zf(t, s, u);
        break;
      case "data":
        if (e !== "object") {
          Hs(t, "data", s);
          break;
        }
      case "src":
      case "href":
        if (s === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (
          s == null ||
          typeof s == "function" ||
          typeof s == "symbol" ||
          typeof s == "boolean"
        ) {
          t.removeAttribute(n);
          break;
        }
        (s = Ys("" + s)), t.setAttribute(n, s);
        break;
      case "action":
      case "formAction":
        if (typeof s == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" &&
            (n === "formAction"
              ? (e !== "input" && Dt(t, e, "name", r.name, r, null),
                Dt(t, e, "formEncType", r.formEncType, r, null),
                Dt(t, e, "formMethod", r.formMethod, r, null),
                Dt(t, e, "formTarget", r.formTarget, r, null))
              : (Dt(t, e, "encType", r.encType, r, null),
                Dt(t, e, "method", r.method, r, null),
                Dt(t, e, "target", r.target, r, null)));
        if (s == null || typeof s == "symbol" || typeof s == "boolean") {
          t.removeAttribute(n);
          break;
        }
        (s = Ys("" + s)), t.setAttribute(n, s);
        break;
      case "onClick":
        s != null && (t.onclick = ln);
        break;
      case "onScroll":
        s != null && dt("scroll", t);
        break;
      case "onScrollEnd":
        s != null && dt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s)) throw Error(o(61));
          if (((n = s.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "multiple":
        t.multiple = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "muted":
        t.muted = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          s == null ||
          typeof s == "function" ||
          typeof s == "boolean" ||
          typeof s == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (n = Ys("" + s)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        s != null && typeof s != "function" && typeof s != "symbol"
          ? t.setAttribute(n, "" + s)
          : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        s && typeof s != "function" && typeof s != "symbol"
          ? t.setAttribute(n, "")
          : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        s === !0
          ? t.setAttribute(n, "")
          : s !== !1 &&
            s != null &&
            typeof s != "function" &&
            typeof s != "symbol"
          ? t.setAttribute(n, s)
          : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        !isNaN(s) &&
        1 <= s
          ? t.setAttribute(n, s)
          : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s)
          ? t.removeAttribute(n)
          : t.setAttribute(n, s);
        break;
      case "popover":
        dt("beforetoggle", t), dt("toggle", t), Us(t, "popover", s);
        break;
      case "xlinkActuate":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", s);
        break;
      case "xlinkArcrole":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", s);
        break;
      case "xlinkRole":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:role", s);
        break;
      case "xlinkShow":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:show", s);
        break;
      case "xlinkTitle":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:title", s);
        break;
      case "xlinkType":
        sn(t, "http://www.w3.org/1999/xlink", "xlink:type", s);
        break;
      case "xmlBase":
        sn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", s);
        break;
      case "xmlLang":
        sn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", s);
        break;
      case "xmlSpace":
        sn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", s);
        break;
      case "is":
        Us(t, "is", s);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = M1.get(n) || n), Us(t, n, s));
    }
  }
  function Du(t, e, n, s, r, u) {
    switch (n) {
      case "style":
        Zf(t, s, u);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s)) throw Error(o(61));
          if (((n = s.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof s == "string"
          ? ji(t, s)
          : (typeof s == "number" || typeof s == "bigint") && ji(t, "" + s);
        break;
      case "onScroll":
        s != null && dt("scroll", t);
        break;
      case "onScrollEnd":
        s != null && dt("scrollend", t);
        break;
      case "onClick":
        s != null && (t.onclick = ln);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Bf.hasOwnProperty(n))
          t: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((r = n.endsWith("Capture")),
              (e = n.slice(2, r ? n.length - 7 : void 0)),
              (u = t[he] || null),
              (u = u != null ? u[n] : null),
              typeof u == "function" && t.removeEventListener(e, u, r),
              typeof s == "function")
            ) {
              typeof u != "function" &&
                u !== null &&
                (n in t
                  ? (t[n] = null)
                  : t.hasAttribute(n) && t.removeAttribute(n)),
                t.addEventListener(e, s, r);
              break t;
            }
            n in t
              ? (t[n] = s)
              : s === !0
              ? t.setAttribute(n, "")
              : Us(t, n, s);
          }
    }
  }
  function se(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        dt("error", t), dt("load", t);
        var s = !1,
          r = !1,
          u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var d = n[u];
            if (d != null)
              switch (u) {
                case "src":
                  s = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Dt(t, e, u, d, n, null);
              }
          }
        r && Dt(t, e, "srcSet", n.srcSet, n, null),
          s && Dt(t, e, "src", n.src, n, null);
        return;
      case "input":
        dt("invalid", t);
        var g = (u = d = r = null),
          T = null,
          D = null;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var O = n[s];
            if (O != null)
              switch (s) {
                case "name":
                  r = O;
                  break;
                case "type":
                  d = O;
                  break;
                case "checked":
                  T = O;
                  break;
                case "defaultChecked":
                  D = O;
                  break;
                case "value":
                  u = O;
                  break;
                case "defaultValue":
                  g = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null) throw Error(o(137, e));
                  break;
                default:
                  Dt(t, e, s, O, n, null);
              }
          }
        qf(t, u, g, T, D, d, r, !1);
        return;
      case "select":
        dt("invalid", t), (s = d = u = null);
        for (r in n)
          if (n.hasOwnProperty(r) && ((g = n[r]), g != null))
            switch (r) {
              case "value":
                u = g;
                break;
              case "defaultValue":
                d = g;
                break;
              case "multiple":
                s = g;
              default:
                Dt(t, e, r, g, n, null);
            }
        (e = u),
          (n = d),
          (t.multiple = !!s),
          e != null ? Ni(t, !!s, e, !1) : n != null && Ni(t, !!s, n, !0);
        return;
      case "textarea":
        dt("invalid", t), (u = r = s = null);
        for (d in n)
          if (n.hasOwnProperty(d) && ((g = n[d]), g != null))
            switch (d) {
              case "value":
                s = g;
                break;
              case "defaultValue":
                r = g;
                break;
              case "children":
                u = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(o(91));
                break;
              default:
                Dt(t, e, d, g, n, null);
            }
        Xf(t, s, r, u);
        return;
      case "option":
        for (T in n)
          n.hasOwnProperty(T) &&
            ((s = n[T]), s != null) &&
            (T === "selected"
              ? (t.selected =
                  s && typeof s != "function" && typeof s != "symbol")
              : Dt(t, e, T, s, n, null));
        return;
      case "dialog":
        dt("beforetoggle", t), dt("toggle", t), dt("cancel", t), dt("close", t);
        break;
      case "iframe":
      case "object":
        dt("load", t);
        break;
      case "video":
      case "audio":
        for (s = 0; s < is.length; s++) dt(is[s], t);
        break;
      case "image":
        dt("error", t), dt("load", t);
        break;
      case "details":
        dt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        dt("error", t), dt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in n)
          if (n.hasOwnProperty(D) && ((s = n[D]), s != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Dt(t, e, D, s, n, null);
            }
        return;
      default:
        if (Go(e)) {
          for (O in n)
            n.hasOwnProperty(O) &&
              ((s = n[O]), s !== void 0 && Du(t, e, O, s, n, void 0));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && ((s = n[g]), s != null && Dt(t, e, g, s, n, null));
  }
  function $v(t, e, n, s) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null,
          u = null,
          d = null,
          g = null,
          T = null,
          D = null,
          O = null;
        for (z in n) {
          var U = n[z];
          if (n.hasOwnProperty(z) && U != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = U;
              default:
                s.hasOwnProperty(z) || Dt(t, e, z, null, s, U);
            }
        }
        for (var j in s) {
          var z = s[j];
          if (((U = n[j]), s.hasOwnProperty(j) && (z != null || U != null)))
            switch (j) {
              case "type":
                u = z;
                break;
              case "name":
                r = z;
                break;
              case "checked":
                D = z;
                break;
              case "defaultChecked":
                O = z;
                break;
              case "value":
                d = z;
                break;
              case "defaultValue":
                g = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, e));
                break;
              default:
                z !== U && Dt(t, e, j, z, s, U);
            }
        }
        Yo(t, d, g, T, D, O, u, r);
        return;
      case "select":
        z = d = g = j = null;
        for (u in n)
          if (((T = n[u]), n.hasOwnProperty(u) && T != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                z = T;
              default:
                s.hasOwnProperty(u) || Dt(t, e, u, null, s, T);
            }
        for (r in s)
          if (
            ((u = s[r]),
            (T = n[r]),
            s.hasOwnProperty(r) && (u != null || T != null))
          )
            switch (r) {
              case "value":
                j = u;
                break;
              case "defaultValue":
                g = u;
                break;
              case "multiple":
                d = u;
              default:
                u !== T && Dt(t, e, r, u, s, T);
            }
        (e = g),
          (n = d),
          (s = z),
          j != null
            ? Ni(t, !!n, j, !1)
            : !!s != !!n &&
              (e != null ? Ni(t, !!n, e, !0) : Ni(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        z = j = null;
        for (g in n)
          if (
            ((r = n[g]),
            n.hasOwnProperty(g) && r != null && !s.hasOwnProperty(g))
          )
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, g, null, s, r);
            }
        for (d in s)
          if (
            ((r = s[d]),
            (u = n[d]),
            s.hasOwnProperty(d) && (r != null || u != null))
          )
            switch (d) {
              case "value":
                j = r;
                break;
              case "defaultValue":
                z = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                r !== u && Dt(t, e, d, r, s, u);
            }
        Gf(t, j, z);
        return;
      case "option":
        for (var k in n)
          (j = n[k]),
            n.hasOwnProperty(k) &&
              j != null &&
              !s.hasOwnProperty(k) &&
              (k === "selected" ? (t.selected = !1) : Dt(t, e, k, null, s, j));
        for (T in s)
          (j = s[T]),
            (z = n[T]),
            s.hasOwnProperty(T) &&
              j !== z &&
              (j != null || z != null) &&
              (T === "selected"
                ? (t.selected =
                    j && typeof j != "function" && typeof j != "symbol")
                : Dt(t, e, T, j, s, z));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var it in n)
          (j = n[it]),
            n.hasOwnProperty(it) &&
              j != null &&
              !s.hasOwnProperty(it) &&
              Dt(t, e, it, null, s, j);
        for (D in s)
          if (
            ((j = s[D]),
            (z = n[D]),
            s.hasOwnProperty(D) && j !== z && (j != null || z != null))
          )
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null) throw Error(o(137, e));
                break;
              default:
                Dt(t, e, D, j, s, z);
            }
        return;
      default:
        if (Go(e)) {
          for (var Nt in n)
            (j = n[Nt]),
              n.hasOwnProperty(Nt) &&
                j !== void 0 &&
                !s.hasOwnProperty(Nt) &&
                Du(t, e, Nt, void 0, s, j);
          for (O in s)
            (j = s[O]),
              (z = n[O]),
              !s.hasOwnProperty(O) ||
                j === z ||
                (j === void 0 && z === void 0) ||
                Du(t, e, O, j, s, z);
          return;
        }
    }
    for (var M in n)
      (j = n[M]),
        n.hasOwnProperty(M) &&
          j != null &&
          !s.hasOwnProperty(M) &&
          Dt(t, e, M, null, s, j);
    for (U in s)
      (j = s[U]),
        (z = n[U]),
        !s.hasOwnProperty(U) ||
          j === z ||
          (j == null && z == null) ||
          Dt(t, e, U, j, s, z);
  }
  function Qm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Iv() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, n = performance.getEntriesByType("resource"), s = 0;
        s < n.length;
        s++
      ) {
        var r = n[s],
          u = r.transferSize,
          d = r.initiatorType,
          g = r.duration;
        if (u && g && Qm(d)) {
          for (d = 0, g = r.responseEnd, s += 1; s < n.length; s++) {
            var T = n[s],
              D = T.startTime;
            if (D > g) break;
            var O = T.transferSize,
              U = T.initiatorType;
            O &&
              Qm(U) &&
              ((T = T.responseEnd), (d += O * (T < g ? 1 : (g - D) / (T - D))));
          }
          if ((--s, (e += (8 * (u + d)) / (r.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var Nu = null,
    ju = null;
  function _l(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Km(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function km(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function zu(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ru = null;
  function tx() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ru
        ? !1
        : ((Ru = t), !0)
      : ((Ru = null), !1);
  }
  var Jm = typeof setTimeout == "function" ? setTimeout : void 0,
    ex = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Pm = typeof Promise == "function" ? Promise : void 0,
    nx =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Pm < "u"
        ? function (t) {
            return Pm.resolve(null).then(t).catch(ix);
          }
        : Jm;
  function ix(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Gn(t) {
    return t === "head";
  }
  function Wm(t, e) {
    var n = e,
      s = 0;
    do {
      var r = n.nextSibling;
      if ((t.removeChild(n), r && r.nodeType === 8))
        if (((n = r.data), n === "/$" || n === "/&")) {
          if (s === 0) {
            t.removeChild(r), oa(e);
            return;
          }
          s--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          s++;
        else if (n === "html") ss(t.ownerDocument.documentElement);
        else if (n === "head") {
          (n = t.ownerDocument.head), ss(n);
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling,
              g = u.nodeName;
            u[Aa] ||
              g === "SCRIPT" ||
              g === "STYLE" ||
              (g === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(u),
              (u = d);
          }
        } else n === "body" && ss(t.ownerDocument.body);
      n = r;
    } while (n);
    oa(e);
  }
  function $m(t, e) {
    var n = t;
    t = 0;
    do {
      var s = n.nextSibling;
      if (
        (n.nodeType === 1
          ? e
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
            (e
              ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
              : (n.nodeValue = n._stashedText || "")),
        s && s.nodeType === 8)
      )
        if (((n = s.data), n === "/$")) {
          if (t === 0) break;
          t--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
      n = s;
    } while (n);
  }
  function Ou(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (((e = e.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ou(n), Ho(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function ax(t, e, n, s) {
    for (; t.nodeType === 1; ) {
      var r = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!s && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (s) {
        if (!t[Aa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== r.rel ||
                t.getAttribute("href") !==
                  (r.href == null || r.href === "" ? null : r.href) ||
                t.getAttribute("crossorigin") !==
                  (r.crossOrigin == null ? null : r.crossOrigin) ||
                t.getAttribute("title") !== (r.title == null ? null : r.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (r.src == null ? null : r.src) ||
                  t.getAttribute("type") !== (r.type == null ? null : r.type) ||
                  t.getAttribute("crossorigin") !==
                    (r.crossOrigin == null ? null : r.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = Le(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function sx(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !n) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Im(t, e) {
    for (; t.nodeType !== 8; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Vu(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function _u(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function lx(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading") e();
    else {
      var s = function () {
        e(), n.removeEventListener("DOMContentLoaded", s);
      };
      n.addEventListener("DOMContentLoaded", s), (t._reactRetry = s);
    }
  }
  function Le(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Bu = null;
  function tp(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0) return Le(t.nextSibling);
          e--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function ep(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else (n !== "/$" && n !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function np(t, e, n) {
    switch (((e = _l(n)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(o(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(o(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function ss(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    Ho(t);
  }
  var Ye = new Map(),
    ip = new Set();
  function Bl(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
      ? t
      : t.ownerDocument;
  }
  var Tn = F.d;
  F.d = { f: ox, r: rx, D: ux, C: cx, L: fx, m: hx, X: mx, S: dx, M: px };
  function ox() {
    var t = Tn.f(),
      e = Cl();
    return t || e;
  }
  function rx(t) {
    var e = wi(t);
    e !== null && e.tag === 5 && e.type === "form" ? bd(e) : Tn.r(t);
  }
  var aa = typeof document > "u" ? null : document;
  function ap(t, e, n) {
    var s = aa;
    if (s && typeof e == "string" && e) {
      var r = Re(e);
      (r = 'link[rel="' + t + '"][href="' + r + '"]'),
        typeof n == "string" && (r += '[crossorigin="' + n + '"]'),
        ip.has(r) ||
          (ip.add(r),
          (t = { rel: t, crossOrigin: n, href: e }),
          s.querySelector(r) === null &&
            ((e = s.createElement("link")),
            se(e, "link", t),
            Wt(e),
            s.head.appendChild(e)));
    }
  }
  function ux(t) {
    Tn.D(t), ap("dns-prefetch", t, null);
  }
  function cx(t, e) {
    Tn.C(t, e), ap("preconnect", t, e);
  }
  function fx(t, e, n) {
    Tn.L(t, e, n);
    var s = aa;
    if (s && t && e) {
      var r = 'link[rel="preload"][as="' + Re(e) + '"]';
      e === "image" && n && n.imageSrcSet
        ? ((r += '[imagesrcset="' + Re(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (r += '[imagesizes="' + Re(n.imageSizes) + '"]'))
        : (r += '[href="' + Re(t) + '"]');
      var u = r;
      switch (e) {
        case "style":
          u = sa(t);
          break;
        case "script":
          u = la(t);
      }
      Ye.has(u) ||
        ((t = x(
          {
            rel: "preload",
            href: e === "image" && n && n.imageSrcSet ? void 0 : t,
            as: e,
          },
          n
        )),
        Ye.set(u, t),
        s.querySelector(r) !== null ||
          (e === "style" && s.querySelector(ls(u))) ||
          (e === "script" && s.querySelector(os(u))) ||
          ((e = s.createElement("link")),
          se(e, "link", t),
          Wt(e),
          s.head.appendChild(e)));
    }
  }
  function hx(t, e) {
    Tn.m(t, e);
    var n = aa;
    if (n && t) {
      var s = e && typeof e.as == "string" ? e.as : "script",
        r =
          'link[rel="modulepreload"][as="' + Re(s) + '"][href="' + Re(t) + '"]',
        u = r;
      switch (s) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = la(t);
      }
      if (
        !Ye.has(u) &&
        ((t = x({ rel: "modulepreload", href: t }, e)),
        Ye.set(u, t),
        n.querySelector(r) === null)
      ) {
        switch (s) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(os(u))) return;
        }
        (s = n.createElement("link")),
          se(s, "link", t),
          Wt(s),
          n.head.appendChild(s);
      }
    }
  }
  function dx(t, e, n) {
    Tn.S(t, e, n);
    var s = aa;
    if (s && t) {
      var r = Ci(s).hoistableStyles,
        u = sa(t);
      e = e || "default";
      var d = r.get(u);
      if (!d) {
        var g = { loading: 0, preload: null };
        if ((d = s.querySelector(ls(u)))) g.loading = 5;
        else {
          (t = x({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
            (n = Ye.get(u)) && Uu(t, n);
          var T = (d = s.createElement("link"));
          Wt(T),
            se(T, "link", t),
            (T._p = new Promise(function (D, O) {
              (T.onload = D), (T.onerror = O);
            })),
            T.addEventListener("load", function () {
              g.loading |= 1;
            }),
            T.addEventListener("error", function () {
              g.loading |= 2;
            }),
            (g.loading |= 4),
            Ul(d, e, s);
        }
        (d = { type: "stylesheet", instance: d, count: 1, state: g }),
          r.set(u, d);
      }
    }
  }
  function mx(t, e) {
    Tn.X(t, e);
    var n = aa;
    if (n && t) {
      var s = Ci(n).hoistableScripts,
        r = la(t),
        u = s.get(r);
      u ||
        ((u = n.querySelector(os(r))),
        u ||
          ((t = x({ src: t, async: !0 }, e)),
          (e = Ye.get(r)) && Hu(t, e),
          (u = n.createElement("script")),
          Wt(u),
          se(u, "link", t),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        s.set(r, u));
    }
  }
  function px(t, e) {
    Tn.M(t, e);
    var n = aa;
    if (n && t) {
      var s = Ci(n).hoistableScripts,
        r = la(t),
        u = s.get(r);
      u ||
        ((u = n.querySelector(os(r))),
        u ||
          ((t = x({ src: t, async: !0, type: "module" }, e)),
          (e = Ye.get(r)) && Hu(t, e),
          (u = n.createElement("script")),
          Wt(u),
          se(u, "link", t),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        s.set(r, u));
    }
  }
  function sp(t, e, n, s) {
    var r = (r = ft.current) ? Bl(r) : null;
    if (!r) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((e = sa(n.href)),
            (n = Ci(r).hoistableStyles),
            (s = n.get(e)),
            s ||
              ((s = { type: "style", instance: null, count: 0, state: null }),
              n.set(e, s)),
            s)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          t = sa(n.href);
          var u = Ci(r).hoistableStyles,
            d = u.get(t);
          if (
            (d ||
              ((r = r.ownerDocument || r),
              (d = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, d),
              (u = r.querySelector(ls(t))) &&
                !u._p &&
                ((d.instance = u), (d.state.loading = 5)),
              Ye.has(t) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                Ye.set(t, n),
                u || yx(r, t, n, d.state))),
            e && s === null)
          )
            throw Error(o(528, ""));
          return d;
        }
        if (e && s !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (e = n.async),
          (n = n.src),
          typeof n == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = la(n)),
              (n = Ci(r).hoistableScripts),
              (s = n.get(e)),
              s ||
                ((s = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(e, s)),
              s)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, t));
    }
  }
  function sa(t) {
    return 'href="' + Re(t) + '"';
  }
  function ls(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function lp(t) {
    return x({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function yx(t, e, n, s) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (s.loading = 1)
      : ((e = t.createElement("link")),
        (s.preload = e),
        e.addEventListener("load", function () {
          return (s.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (s.loading |= 2);
        }),
        se(e, "link", n),
        Wt(e),
        t.head.appendChild(e));
  }
  function la(t) {
    return '[src="' + Re(t) + '"]';
  }
  function os(t) {
    return "script[async]" + t;
  }
  function op(t, e, n) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var s = t.querySelector('style[data-href~="' + Re(n.href) + '"]');
          if (s) return (e.instance = s), Wt(s), s;
          var r = x({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (s = (t.ownerDocument || t).createElement("style")),
            Wt(s),
            se(s, "style", r),
            Ul(s, n.precedence, t),
            (e.instance = s)
          );
        case "stylesheet":
          r = sa(n.href);
          var u = t.querySelector(ls(r));
          if (u) return (e.state.loading |= 4), (e.instance = u), Wt(u), u;
          (s = lp(n)),
            (r = Ye.get(r)) && Uu(s, r),
            (u = (t.ownerDocument || t).createElement("link")),
            Wt(u);
          var d = u;
          return (
            (d._p = new Promise(function (g, T) {
              (d.onload = g), (d.onerror = T);
            })),
            se(u, "link", s),
            (e.state.loading |= 4),
            Ul(u, n.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = la(n.src)),
            (r = t.querySelector(os(u)))
              ? ((e.instance = r), Wt(r), r)
              : ((s = n),
                (r = Ye.get(u)) && ((s = x({}, n)), Hu(s, r)),
                (t = t.ownerDocument || t),
                (r = t.createElement("script")),
                Wt(r),
                se(r, "link", s),
                t.head.appendChild(r),
                (e.instance = r))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((s = e.instance), (e.state.loading |= 4), Ul(s, n.precedence, t));
    return e.instance;
  }
  function Ul(t, e, n) {
    for (
      var s = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        r = s.length ? s[s.length - 1] : null,
        u = r,
        d = 0;
      d < s.length;
      d++
    ) {
      var g = s[d];
      if (g.dataset.precedence === e) u = g;
      else if (u !== r) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = n.nodeType === 9 ? n.head : n), e.insertBefore(t, e.firstChild));
  }
  function Uu(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title);
  }
  function Hu(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity);
  }
  var Hl = null;
  function rp(t, e, n) {
    if (Hl === null) {
      var s = new Map(),
        r = (Hl = new Map());
      r.set(n, s);
    } else (r = Hl), (s = r.get(n)), s || ((s = new Map()), r.set(n, s));
    if (s.has(t)) return s;
    for (
      s.set(t, null), n = n.getElementsByTagName(t), r = 0;
      r < n.length;
      r++
    ) {
      var u = n[r];
      if (
        !(
          u[Aa] ||
          u[ee] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var d = u.getAttribute(e) || "";
        d = t + d;
        var g = s.get(d);
        g ? g.push(u) : s.set(d, [u]);
      }
    }
    return s;
  }
  function up(t, e, n) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        n,
        e === "title" ? t.querySelector("head > title") : null
      );
  }
  function gx(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function cp(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function vx(t, e, n, s) {
    if (
      n.type === "stylesheet" &&
      (typeof s.media != "string" || matchMedia(s.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var r = sa(s.href),
          u = e.querySelector(ls(r));
        if (u) {
          (e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = Ll.bind(t)), e.then(t, t)),
            (n.state.loading |= 4),
            (n.instance = u),
            Wt(u);
          return;
        }
        (u = e.ownerDocument || e),
          (s = lp(s)),
          (r = Ye.get(r)) && Uu(s, r),
          (u = u.createElement("link")),
          Wt(u);
        var d = u;
        (d._p = new Promise(function (g, T) {
          (d.onload = g), (d.onerror = T);
        })),
          se(u, "link", s),
          (n.instance = u);
      }
      t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(n, e),
        (e = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (t.count++,
          (n = Ll.bind(t)),
          e.addEventListener("load", n),
          e.addEventListener("error", n));
    }
  }
  var Lu = 0;
  function xx(t, e) {
    return (
      t.stylesheets && t.count === 0 && ql(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (n) {
            var s = setTimeout(function () {
              if ((t.stylesheets && ql(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                (t.unsuspend = null), u();
              }
            }, 6e4 + e);
            0 < t.imgBytes && Lu === 0 && (Lu = 62500 * Iv());
            var r = setTimeout(function () {
              if (
                ((t.waitingForImages = !1),
                t.count === 0 &&
                  (t.stylesheets && ql(t, t.stylesheets), t.unsuspend))
              ) {
                var u = t.unsuspend;
                (t.unsuspend = null), u();
              }
            }, (t.imgBytes > Lu ? 50 : 800) + e);
            return (
              (t.unsuspend = n),
              function () {
                (t.unsuspend = null), clearTimeout(s), clearTimeout(r);
              }
            );
          }
        : null
    );
  }
  function Ll() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) ql(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var Yl = null;
  function ql(t, e) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Yl = new Map()),
        e.forEach(bx, t),
        (Yl = null),
        Ll.call(t));
  }
  function bx(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Yl.get(t);
      if (n) var s = n.get(null);
      else {
        (n = new Map()), Yl.set(t, n);
        for (
          var r = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            u = 0;
          u < r.length;
          u++
        ) {
          var d = r[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") &&
            (n.set(d.dataset.precedence, d), (s = d));
        }
        s && n.set(null, s);
      }
      (r = e.instance),
        (d = r.getAttribute("data-precedence")),
        (u = n.get(d) || s),
        u === s && n.set(null, r),
        n.set(d, r),
        this.count++,
        (s = Ll.bind(this)),
        r.addEventListener("load", s),
        r.addEventListener("error", s),
        u
          ? u.parentNode.insertBefore(r, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(r, t.firstChild)),
        (e.state.loading |= 4);
    }
  }
  var rs = {
    $$typeof: B,
    Provider: null,
    Consumer: null,
    _currentValue: K,
    _currentValue2: K,
    _threadCount: 0,
  };
  function Sx(t, e, n, s, r, u, d, g, T) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Vo(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Vo(0)),
      (this.hiddenUpdates = Vo(null)),
      (this.identifierPrefix = s),
      (this.onUncaughtError = r),
      (this.onCaughtError = u),
      (this.onRecoverableError = d),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = T),
      (this.incompleteTransitions = new Map());
  }
  function fp(t, e, n, s, r, u, d, g, T, D, O, U) {
    return (
      (t = new Sx(t, e, n, d, T, D, O, U, g)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = Ee(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = vr()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: s, isDehydrated: n, cache: e }),
      Tr(u),
      t
    );
  }
  function hp(t) {
    return t ? ((t = Ui), t) : Ui;
  }
  function dp(t, e, n, s, r, u) {
    (r = hp(r)),
      s.context === null ? (s.context = r) : (s.pendingContext = r),
      (s = zn(e)),
      (s.payload = { element: n }),
      (u = u === void 0 ? null : u),
      u !== null && (s.callback = u),
      (n = Rn(t, s, e)),
      n !== null && (ve(n, t, e), Ya(n, t, e));
  }
  function mp(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Yu(t, e) {
    mp(t, e), (t = t.alternate) && mp(t, e);
  }
  function pp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = si(t, 67108864);
      e !== null && ve(e, t, 67108864), Yu(t, 67108864);
    }
  }
  function yp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ne();
      e = _o(e);
      var n = si(t, e);
      n !== null && ve(n, t, e), Yu(t, e);
    }
  }
  var Gl = !0;
  function Tx(t, e, n, s) {
    var r = R.T;
    R.T = null;
    var u = F.p;
    try {
      (F.p = 2), qu(t, e, n, s);
    } finally {
      (F.p = u), (R.T = r);
    }
  }
  function Ax(t, e, n, s) {
    var r = R.T;
    R.T = null;
    var u = F.p;
    try {
      (F.p = 8), qu(t, e, n, s);
    } finally {
      (F.p = u), (R.T = r);
    }
  }
  function qu(t, e, n, s) {
    if (Gl) {
      var r = Gu(s);
      if (r === null) Cu(t, e, s, Xl, n), vp(t, s);
      else if (Mx(r, t, e, n, s)) s.stopPropagation();
      else if ((vp(t, s), e & 4 && -1 < Ex.indexOf(t))) {
        for (; r !== null; ) {
          var u = wi(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var d = ti(u.pendingLanes);
                  if (d !== 0) {
                    var g = u;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; d; ) {
                      var T = 1 << (31 - Te(d));
                      (g.entanglements[1] |= T), (d &= ~T);
                    }
                    tn(u), (At & 6) === 0 && ((Ml = be() + 500), ns(0));
                  }
                }
                break;
              case 31:
              case 13:
                (g = si(u, 2)), g !== null && ve(g, u, 2), Cl(), Yu(u, 2);
            }
          if (((u = Gu(s)), u === null && Cu(t, e, s, Xl, n), u === r)) break;
          r = u;
        }
        r !== null && s.stopPropagation();
      } else Cu(t, e, s, null, n);
    }
  }
  function Gu(t) {
    return (t = Fo(t)), Xu(t);
  }
  var Xl = null;
  function Xu(t) {
    if (((Xl = null), (t = Mi(t)), t !== null)) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (((t = f(e)), t !== null)) return t;
          t = null;
        } else if (n === 31) {
          if (((t = m(e)), t !== null)) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return (Xl = t), null;
  }
  function gp(t) {
    switch (t) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (u1()) {
          case Mf:
            return 2;
          case wf:
            return 8;
          case Rs:
          case c1:
            return 32;
          case Cf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Fu = !1,
    Xn = null,
    Fn = null,
    Zn = null,
    us = new Map(),
    cs = new Map(),
    Qn = [],
    Ex =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function vp(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Xn = null;
        break;
      case "dragenter":
      case "dragleave":
        Fn = null;
        break;
      case "mouseover":
      case "mouseout":
        Zn = null;
        break;
      case "pointerover":
      case "pointerout":
        us.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cs.delete(e.pointerId);
    }
  }
  function fs(t, e, n, s, r, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: n,
          eventSystemFlags: s,
          nativeEvent: u,
          targetContainers: [r],
        }),
        e !== null && ((e = wi(e)), e !== null && pp(e)),
        t)
      : ((t.eventSystemFlags |= s),
        (e = t.targetContainers),
        r !== null && e.indexOf(r) === -1 && e.push(r),
        t);
  }
  function Mx(t, e, n, s, r) {
    switch (e) {
      case "focusin":
        return (Xn = fs(Xn, t, e, n, s, r)), !0;
      case "dragenter":
        return (Fn = fs(Fn, t, e, n, s, r)), !0;
      case "mouseover":
        return (Zn = fs(Zn, t, e, n, s, r)), !0;
      case "pointerover":
        var u = r.pointerId;
        return us.set(u, fs(us.get(u) || null, t, e, n, s, r)), !0;
      case "gotpointercapture":
        return (
          (u = r.pointerId), cs.set(u, fs(cs.get(u) || null, t, e, n, s, r)), !0
        );
    }
    return !1;
  }
  function xp(t) {
    var e = Mi(t.target);
    if (e !== null) {
      var n = h(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = f(n)), e !== null)) {
            (t.blockedOn = e),
              Of(t.priority, function () {
                yp(n);
              });
            return;
          }
        } else if (e === 31) {
          if (((e = m(n)), e !== null)) {
            (t.blockedOn = e),
              Of(t.priority, function () {
                yp(n);
              });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Fl(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Gu(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var s = new n.constructor(n.type, n);
        (Xo = s), n.target.dispatchEvent(s), (Xo = null);
      } else return (e = wi(n)), e !== null && pp(e), (t.blockedOn = n), !1;
      e.shift();
    }
    return !0;
  }
  function bp(t, e, n) {
    Fl(t) && n.delete(e);
  }
  function wx() {
    (Fu = !1),
      Xn !== null && Fl(Xn) && (Xn = null),
      Fn !== null && Fl(Fn) && (Fn = null),
      Zn !== null && Fl(Zn) && (Zn = null),
      us.forEach(bp),
      cs.forEach(bp);
  }
  function Zl(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Fu ||
        ((Fu = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, wx)));
  }
  var Ql = null;
  function Sp(t) {
    Ql !== t &&
      ((Ql = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        Ql === t && (Ql = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e],
            s = t[e + 1],
            r = t[e + 2];
          if (typeof s != "function") {
            if (Xu(s || n) === null) continue;
            break;
          }
          var u = wi(n);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Gr(u, { pending: !0, data: r, method: n.method, action: s }, s, r));
        }
      }));
  }
  function oa(t) {
    function e(T) {
      return Zl(T, t);
    }
    Xn !== null && Zl(Xn, t),
      Fn !== null && Zl(Fn, t),
      Zn !== null && Zl(Zn, t),
      us.forEach(e),
      cs.forEach(e);
    for (var n = 0; n < Qn.length; n++) {
      var s = Qn[n];
      s.blockedOn === t && (s.blockedOn = null);
    }
    for (; 0 < Qn.length && ((n = Qn[0]), n.blockedOn === null); )
      xp(n), n.blockedOn === null && Qn.shift();
    if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
      for (s = 0; s < n.length; s += 3) {
        var r = n[s],
          u = n[s + 1],
          d = r[he] || null;
        if (typeof u == "function") d || Sp(n);
        else if (d) {
          var g = null;
          if (u && u.hasAttribute("formAction")) {
            if (((r = u), (d = u[he] || null))) g = d.formAction;
            else if (Xu(r) !== null) continue;
          } else g = d.action;
          typeof g == "function" ? (n[s + 1] = g) : (n.splice(s, 3), (s -= 3)),
            Sp(n);
        }
      }
  }
  function Tp() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (d) {
              return (r = d);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      r !== null && (r(), (r = null)), s || setTimeout(n, 20);
    }
    function n() {
      if (!s && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var s = !1,
        r = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(n, 100),
        function () {
          (s = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            r !== null && (r(), (r = null));
        }
      );
    }
  }
  function Zu(t) {
    this._internalRoot = t;
  }
  (Kl.prototype.render = Zu.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(o(409));
      var n = e.current,
        s = Ne();
      dp(n, s, t, e, null, null);
    }),
    (Kl.prototype.unmount = Zu.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          dp(t.current, 2, null, t, null, null), Cl(), (e[Ei] = null);
        }
      });
  function Kl(t) {
    this._internalRoot = t;
  }
  Kl.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Rf();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Qn.length && e !== 0 && e < Qn[n].priority; n++);
      Qn.splice(n, 0, t), n === 0 && xp(t);
    }
  };
  var Ap = a.version;
  if (Ap !== "19.2.3") throw Error(o(527, Ap, "19.2.3"));
  F.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(o(188))
        : ((t = Object.keys(t).join(",")), Error(o(268, t)));
    return (
      (t = p(e)),
      (t = t !== null ? v(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Cx = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.3",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var kl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!kl.isDisabled && kl.supportsFiber)
      try {
        (ba = kl.inject(Cx)), (Se = kl);
      } catch {}
  }
  return (
    (ds.createRoot = function (t, e) {
      if (!c(t)) throw Error(o(299));
      var n = !1,
        s = "",
        r = jd,
        u = zd,
        d = Rd;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (s = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (r = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (d = e.onRecoverableError)),
        (e = fp(t, 1, !1, null, null, n, s, null, r, u, d, Tp)),
        (t[Ei] = e.current),
        wu(t),
        new Zu(e)
      );
    }),
    (ds.hydrateRoot = function (t, e, n) {
      if (!c(t)) throw Error(o(299));
      var s = !1,
        r = "",
        u = jd,
        d = zd,
        g = Rd,
        T = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (s = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
          n.onCaughtError !== void 0 && (d = n.onCaughtError),
          n.onRecoverableError !== void 0 && (g = n.onRecoverableError),
          n.formState !== void 0 && (T = n.formState)),
        (e = fp(t, 1, !0, e, n ?? null, s, r, T, u, d, g, Tp)),
        (e.context = hp(null)),
        (n = e.current),
        (s = Ne()),
        (s = _o(s)),
        (r = zn(s)),
        (r.callback = null),
        Rn(n, r, s),
        (n = s),
        (e.current.lanes = n),
        Ta(e, n),
        tn(e),
        (t[Ei] = e.current),
        wu(t),
        new Kl(e)
      );
    }),
    (ds.version = "19.2.3"),
    ds
  );
}
var Op;
function Ux() {
  if (Op) return ku.exports;
  Op = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (a) {
        console.error(a);
      }
  }
  return i(), (ku.exports = Bx()), ku.exports;
}
var Hx = Ux();
const Fc = L.createContext({});
function Pn(i) {
  const a = L.useRef(null);
  return a.current === null && (a.current = i()), a.current;
}
const Lx = typeof window < "u",
  So = Lx ? L.useLayoutEffect : L.useEffect,
  To = L.createContext(null);
function Zc(i, a) {
  i.indexOf(a) === -1 && i.push(a);
}
function co(i, a) {
  const l = i.indexOf(a);
  l > -1 && i.splice(l, 1);
}
const Pe = (i, a, l) => (l > a ? a : l < i ? i : l);
let As = () => {};
const Wn = {},
  ry = (i) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);
function uy(i) {
  return typeof i == "object" && i !== null;
}
const cy = (i) => /^0[^.\s]+$/u.test(i);
function fy(i) {
  let a;
  return () => (a === void 0 && (a = i()), a);
}
const xe = (i) => i,
  Yx = (i, a) => (l) => a(i(l)),
  Cs = (...i) => i.reduce(Yx),
  ma = (i, a, l) => {
    const o = a - i;
    return o === 0 ? 1 : (l - i) / o;
  };
class Qc {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return Zc(this.subscriptions, a), () => co(this.subscriptions, a);
  }
  notify(a, l, o) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1) this.subscriptions[0](a, l, o);
      else
        for (let h = 0; h < c; h++) {
          const f = this.subscriptions[h];
          f && f(a, l, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const je = (i) => i * 1e3,
  qe = (i) => i / 1e3;
function Kc(i, a) {
  return a ? i * (1e3 / a) : 0;
}
const hy = (i, a, l) =>
    (((1 - 3 * l + 3 * a) * i + (3 * l - 6 * a)) * i + 3 * a) * i,
  qx = 1e-7,
  Gx = 12;
function Xx(i, a, l, o, c) {
  let h,
    f,
    m = 0;
  do (f = a + (l - a) / 2), (h = hy(f, o, c) - i), h > 0 ? (l = f) : (a = f);
  while (Math.abs(h) > qx && ++m < Gx);
  return f;
}
function Ds(i, a, l, o) {
  if (i === a && l === o) return xe;
  const c = (h) => Xx(h, 0, 1, i, l);
  return (h) => (h === 0 || h === 1 ? h : hy(c(h), a, o));
}
const dy = (i) => (a) => a <= 0.5 ? i(2 * a) / 2 : (2 - i(2 * (1 - a))) / 2,
  my = (i) => (a) => 1 - i(1 - a),
  py = Ds(0.33, 1.53, 0.69, 0.99),
  kc = my(py),
  yy = dy(kc),
  gy = (i) =>
    i >= 1
      ? 1
      : (i *= 2) < 1
      ? 0.5 * kc(i)
      : 0.5 * (2 - Math.pow(2, -10 * (i - 1))),
  Jc = (i) => 1 - Math.sin(Math.acos(i)),
  vy = my(Jc),
  xy = dy(Jc),
  Fx = Ds(0.42, 0, 1, 1),
  Zx = Ds(0, 0, 0.58, 1),
  by = Ds(0.42, 0, 0.58, 1),
  Qx = (i) => Array.isArray(i) && typeof i[0] != "number",
  Sy = (i) => Array.isArray(i) && typeof i[0] == "number",
  Kx = {
    linear: xe,
    easeIn: Fx,
    easeInOut: by,
    easeOut: Zx,
    circIn: Jc,
    circInOut: xy,
    circOut: vy,
    backIn: kc,
    backInOut: yy,
    backOut: py,
    anticipate: gy,
  },
  kx = (i) => typeof i == "string",
  Vp = (i) => {
    if (Sy(i)) {
      As(i.length === 4);
      const [a, l, o, c] = i;
      return Ds(a, l, o, c);
    } else if (kx(i)) return Kx[i];
    return i;
  },
  Jl = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function Jx(i, a) {
  let l = new Set(),
    o = new Set(),
    c = !1,
    h = !1;
  const f = new WeakSet();
  let m = { delta: 0, timestamp: 0, isProcessing: !1 };
  function y(v) {
    f.has(v) && (p.schedule(v), i()), v(m);
  }
  const p = {
    schedule: (v, x = !1, S = !1) => {
      const N = S && c ? l : o;
      return x && f.add(v), N.add(v), v;
    },
    cancel: (v) => {
      o.delete(v), f.delete(v);
    },
    process: (v) => {
      if (((m = v), c)) {
        h = !0;
        return;
      }
      c = !0;
      const x = l;
      (l = o),
        (o = x),
        l.forEach(y),
        l.clear(),
        (c = !1),
        h && ((h = !1), p.process(v));
    },
  };
  return p;
}
const Px = 40;
function Ty(i, a) {
  let l = !1,
    o = !0;
  const c = { delta: 0, timestamp: 0, isProcessing: !1 },
    h = () => (l = !0),
    f = Jl.reduce((B, G) => ((B[G] = Jx(h)), B), {}),
    {
      setup: m,
      read: y,
      resolveKeyframes: p,
      preUpdate: v,
      update: x,
      preRender: S,
      render: w,
      postRender: N,
    } = f,
    V = () => {
      const B = Wn.useManualTiming,
        G = B ? c.timestamp : performance.now();
      (l = !1),
        B ||
          (c.delta = o ? 1e3 / 60 : Math.max(Math.min(G - c.timestamp, Px), 1)),
        (c.timestamp = G),
        (c.isProcessing = !0),
        m.process(c),
        y.process(c),
        p.process(c),
        v.process(c),
        x.process(c),
        S.process(c),
        w.process(c),
        N.process(c),
        (c.isProcessing = !1),
        l && a && ((o = !1), i(V));
    },
    Y = () => {
      (l = !0), (o = !0), c.isProcessing || i(V);
    };
  return {
    schedule: Jl.reduce((B, G) => {
      const Q = f[G];
      return (
        (B[G] = (rt, et = !1, I = !1) => (l || Y(), Q.schedule(rt, et, I))), B
      );
    }, {}),
    cancel: (B) => {
      for (let G = 0; G < Jl.length; G++) f[Jl[G]].cancel(B);
    },
    state: c,
    steps: f,
  };
}
const {
  schedule: xt,
  cancel: Ge,
  state: It,
  steps: $u,
} = Ty(typeof requestAnimationFrame < "u" ? requestAnimationFrame : xe, !0);
let no;
function Wx() {
  no = void 0;
}
const ce = {
    now: () => (
      no === void 0 &&
        ce.set(
          It.isProcessing || Wn.useManualTiming
            ? It.timestamp
            : performance.now()
        ),
      no
    ),
    set: (i) => {
      (no = i), queueMicrotask(Wx);
    },
  },
  Ay = (i) => (a) => typeof a == "string" && a.startsWith(i),
  Ey = Ay("--"),
  $x = Ay("var(--"),
  Pc = (i) => ($x(i) ? Ix.test(i.split("/*")[0].trim()) : !1),
  Ix =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function _p(i) {
  return typeof i != "string" ? !1 : i.split("/*")[0].includes("var(--");
}
const ya = {
    test: (i) => typeof i == "number",
    parse: parseFloat,
    transform: (i) => i,
  },
  Es = { ...ya, transform: (i) => Pe(0, 1, i) },
  Pl = { ...ya, default: 1 },
  gs = (i) => Math.round(i * 1e5) / 1e5,
  Wc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function t2(i) {
  return i == null;
}
const e2 =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  $c = (i, a) => (l) =>
    !!(
      (typeof l == "string" && e2.test(l) && l.startsWith(i)) ||
      (a && !t2(l) && Object.prototype.hasOwnProperty.call(l, a))
    ),
  My = (i, a, l) => (o) => {
    if (typeof o != "string") return o;
    const [c, h, f, m] = o.match(Wc);
    return {
      [i]: parseFloat(c),
      [a]: parseFloat(h),
      [l]: parseFloat(f),
      alpha: m !== void 0 ? parseFloat(m) : 1,
    };
  },
  n2 = (i) => Pe(0, 255, i),
  Iu = { ...ya, transform: (i) => Math.round(n2(i)) },
  bi = {
    test: $c("rgb", "red"),
    parse: My("red", "green", "blue"),
    transform: ({ red: i, green: a, blue: l, alpha: o = 1 }) =>
      "rgba(" +
      Iu.transform(i) +
      ", " +
      Iu.transform(a) +
      ", " +
      Iu.transform(l) +
      ", " +
      gs(Es.transform(o)) +
      ")",
  };
function i2(i) {
  let a = "",
    l = "",
    o = "",
    c = "";
  return (
    i.length > 5
      ? ((a = i.substring(1, 3)),
        (l = i.substring(3, 5)),
        (o = i.substring(5, 7)),
        (c = i.substring(7, 9)))
      : ((a = i.substring(1, 2)),
        (l = i.substring(2, 3)),
        (o = i.substring(3, 4)),
        (c = i.substring(4, 5)),
        (a += a),
        (l += l),
        (o += o),
        (c += c)),
    {
      red: parseInt(a, 16),
      green: parseInt(l, 16),
      blue: parseInt(o, 16),
      alpha: c ? parseInt(c, 16) / 255 : 1,
    }
  );
}
const gc = { test: $c("#"), parse: i2, transform: bi.transform },
  Ns = (i) => ({
    test: (a) =>
      typeof a == "string" && a.endsWith(i) && a.split(" ").length === 1,
    parse: parseFloat,
    transform: (a) => `${a}${i}`,
  }),
  kn = Ns("deg"),
  an = Ns("%"),
  J = Ns("px"),
  a2 = Ns("vh"),
  s2 = Ns("vw"),
  Bp = {
    ...an,
    parse: (i) => an.parse(i) / 100,
    transform: (i) => an.transform(i * 100),
  },
  ca = {
    test: $c("hsl", "hue"),
    parse: My("hue", "saturation", "lightness"),
    transform: ({ hue: i, saturation: a, lightness: l, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(i) +
      ", " +
      an.transform(gs(a)) +
      ", " +
      an.transform(gs(l)) +
      ", " +
      gs(Es.transform(o)) +
      ")",
  },
  kt = {
    test: (i) => bi.test(i) || gc.test(i) || ca.test(i),
    parse: (i) =>
      bi.test(i) ? bi.parse(i) : ca.test(i) ? ca.parse(i) : gc.parse(i),
    transform: (i) =>
      typeof i == "string"
        ? i
        : i.hasOwnProperty("red")
        ? bi.transform(i)
        : ca.transform(i),
    getAnimatableNone: (i) => {
      const a = kt.parse(i);
      return (a.alpha = 0), kt.transform(a);
    },
  },
  l2 =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function o2(i) {
  return (
    isNaN(i) &&
    typeof i == "string" &&
    (i.match(Wc)?.length || 0) + (i.match(l2)?.length || 0) > 0
  );
}
const wy = "number",
  Cy = "color",
  r2 = "var",
  u2 = "var(",
  Up = "${}",
  c2 =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function pa(i) {
  const a = i.toString(),
    l = [],
    o = { color: [], number: [], var: [] },
    c = [];
  let h = 0;
  const m = a
    .replace(
      c2,
      (y) => (
        kt.test(y)
          ? (o.color.push(h), c.push(Cy), l.push(kt.parse(y)))
          : y.startsWith(u2)
          ? (o.var.push(h), c.push(r2), l.push(y))
          : (o.number.push(h), c.push(wy), l.push(parseFloat(y))),
        ++h,
        Up
      )
    )
    .split(Up);
  return { values: l, split: m, indexes: o, types: c };
}
function f2(i) {
  return pa(i).values;
}
function Dy({ split: i, types: a }) {
  const l = i.length;
  return (o) => {
    let c = "";
    for (let h = 0; h < l; h++)
      if (((c += i[h]), o[h] !== void 0)) {
        const f = a[h];
        f === wy
          ? (c += gs(o[h]))
          : f === Cy
          ? (c += kt.transform(o[h]))
          : (c += o[h]);
      }
    return c;
  };
}
function h2(i) {
  return Dy(pa(i));
}
const d2 = (i) =>
    typeof i == "number" ? 0 : kt.test(i) ? kt.getAnimatableNone(i) : i,
  m2 = (i, a) =>
    typeof i == "number" ? (a?.trim().endsWith("/") ? i : 0) : d2(i);
function p2(i) {
  const a = pa(i);
  return Dy(a)(a.values.map((o, c) => m2(o, a.split[c])));
}
const Je = {
  test: o2,
  parse: f2,
  createTransformer: h2,
  getAnimatableNone: p2,
};
function tc(i, a, l) {
  return (
    l < 0 && (l += 1),
    l > 1 && (l -= 1),
    l < 1 / 6
      ? i + (a - i) * 6 * l
      : l < 1 / 2
      ? a
      : l < 2 / 3
      ? i + (a - i) * (2 / 3 - l) * 6
      : i
  );
}
function y2({ hue: i, saturation: a, lightness: l, alpha: o }) {
  (i /= 360), (a /= 100), (l /= 100);
  let c = 0,
    h = 0,
    f = 0;
  if (!a) c = h = f = l;
  else {
    const m = l < 0.5 ? l * (1 + a) : l + a - l * a,
      y = 2 * l - m;
    (c = tc(y, m, i + 1 / 3)), (h = tc(y, m, i)), (f = tc(y, m, i - 1 / 3));
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(h * 255),
    blue: Math.round(f * 255),
    alpha: o,
  };
}
function fo(i, a) {
  return (l) => (l > 0 ? a : i);
}
const Vt = (i, a, l) => i + (a - i) * l,
  ec = (i, a, l) => {
    const o = i * i,
      c = l * (a * a - o) + o;
    return c < 0 ? 0 : Math.sqrt(c);
  },
  g2 = [gc, bi, ca],
  v2 = (i) => g2.find((a) => a.test(i));
function Hp(i) {
  const a = v2(i);
  if (!a) return !1;
  let l = a.parse(i);
  return a === ca && (l = y2(l)), l;
}
const Lp = (i, a) => {
    const l = Hp(i),
      o = Hp(a);
    if (!l || !o) return fo(i, a);
    const c = { ...l };
    return (h) => (
      (c.red = ec(l.red, o.red, h)),
      (c.green = ec(l.green, o.green, h)),
      (c.blue = ec(l.blue, o.blue, h)),
      (c.alpha = Vt(l.alpha, o.alpha, h)),
      bi.transform(c)
    );
  },
  vc = new Set(["none", "hidden"]);
function x2(i, a) {
  return vc.has(i) ? (l) => (l <= 0 ? i : a) : (l) => (l >= 1 ? a : i);
}
function b2(i, a) {
  return (l) => Vt(i, a, l);
}
function Ic(i) {
  return typeof i == "number"
    ? b2
    : typeof i == "string"
    ? Pc(i)
      ? fo
      : kt.test(i)
      ? Lp
      : A2
    : Array.isArray(i)
    ? Ny
    : typeof i == "object"
    ? kt.test(i)
      ? Lp
      : S2
    : fo;
}
function Ny(i, a) {
  const l = [...i],
    o = l.length,
    c = i.map((h, f) => Ic(h)(h, a[f]));
  return (h) => {
    for (let f = 0; f < o; f++) l[f] = c[f](h);
    return l;
  };
}
function S2(i, a) {
  const l = { ...i, ...a },
    o = {};
  for (const c in l)
    i[c] !== void 0 && a[c] !== void 0 && (o[c] = Ic(i[c])(i[c], a[c]));
  return (c) => {
    for (const h in o) l[h] = o[h](c);
    return l;
  };
}
function T2(i, a) {
  const l = [],
    o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < a.values.length; c++) {
    const h = a.types[c],
      f = i.indexes[h][o[h]],
      m = i.values[f] ?? 0;
    (l[c] = m), o[h]++;
  }
  return l;
}
const A2 = (i, a) => {
  const l = Je.createTransformer(a),
    o = pa(i),
    c = pa(a);
  return o.indexes.var.length === c.indexes.var.length &&
    o.indexes.color.length === c.indexes.color.length &&
    o.indexes.number.length >= c.indexes.number.length
    ? (vc.has(i) && !c.values.length) || (vc.has(a) && !o.values.length)
      ? x2(i, a)
      : Cs(Ny(T2(o, c), c.values), l)
    : fo(i, a);
};
function jy(i, a, l) {
  return typeof i == "number" && typeof a == "number" && typeof l == "number"
    ? Vt(i, a, l)
    : Ic(i)(i, a);
}
const E2 = (i) => {
    const a = ({ timestamp: l }) => i(l);
    return {
      start: (l = !0) => xt.update(a, l),
      stop: () => Ge(a),
      now: () => (It.isProcessing ? It.timestamp : ce.now()),
    };
  },
  zy = (i, a, l = 10) => {
    let o = "";
    const c = Math.max(Math.round(a / l), 2);
    for (let h = 0; h < c; h++)
      o += Math.round(i(h / (c - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  },
  ho = 2e4;
function tf(i) {
  let a = 0;
  const l = 50;
  let o = i.next(a);
  for (; !o.done && a < ho; ) (a += l), (o = i.next(a));
  return a >= ho ? 1 / 0 : a;
}
function M2(i, a = 100, l) {
  const o = l({ ...i, keyframes: [0, a] }),
    c = Math.min(tf(o), ho);
  return {
    type: "keyframes",
    ease: (h) => o.next(c * h).value / a,
    duration: qe(c),
  };
}
const Ht = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
};
function xc(i, a) {
  return i * Math.sqrt(1 - a * a);
}
const w2 = 12;
function C2(i, a, l) {
  let o = l;
  for (let c = 1; c < w2; c++) o = o - i(o) / a(o);
  return o;
}
const nc = 0.001;
function D2({
  duration: i = Ht.duration,
  bounce: a = Ht.bounce,
  velocity: l = Ht.velocity,
  mass: o = Ht.mass,
}) {
  let c,
    h,
    f = 1 - a;
  (f = Pe(Ht.minDamping, Ht.maxDamping, f)),
    (i = Pe(Ht.minDuration, Ht.maxDuration, qe(i))),
    f < 1
      ? ((c = (p) => {
          const v = p * f,
            x = v * i,
            S = v - l,
            w = xc(p, f),
            N = Math.exp(-x);
          return nc - (S / w) * N;
        }),
        (h = (p) => {
          const x = p * f * i,
            S = x * l + l,
            w = Math.pow(f, 2) * Math.pow(p, 2) * i,
            N = Math.exp(-x),
            V = xc(Math.pow(p, 2), f);
          return ((-c(p) + nc > 0 ? -1 : 1) * ((S - w) * N)) / V;
        }))
      : ((c = (p) => {
          const v = Math.exp(-p * i),
            x = (p - l) * i + 1;
          return -nc + v * x;
        }),
        (h = (p) => {
          const v = Math.exp(-p * i),
            x = (l - p) * (i * i);
          return v * x;
        }));
  const m = 5 / i,
    y = C2(c, h, m);
  if (((i = je(i)), isNaN(y)))
    return { stiffness: Ht.stiffness, damping: Ht.damping, duration: i };
  {
    const p = Math.pow(y, 2) * o;
    return { stiffness: p, damping: f * 2 * Math.sqrt(o * p), duration: i };
  }
}
const N2 = ["duration", "bounce"],
  j2 = ["stiffness", "damping", "mass"];
function Yp(i, a) {
  return a.some((l) => i[l] !== void 0);
}
function z2(i) {
  let a = {
    velocity: Ht.velocity,
    stiffness: Ht.stiffness,
    damping: Ht.damping,
    mass: Ht.mass,
    isResolvedFromDuration: !1,
    ...i,
  };
  if (!Yp(i, j2) && Yp(i, N2))
    if (((a.velocity = 0), i.visualDuration)) {
      const l = i.visualDuration,
        o = (2 * Math.PI) / (l * 1.2),
        c = o * o,
        h = 2 * Pe(0.05, 1, 1 - (i.bounce || 0)) * Math.sqrt(c);
      a = { ...a, mass: Ht.mass, stiffness: c, damping: h };
    } else {
      const l = D2({ ...i, velocity: 0 });
      (a = { ...a, ...l, mass: Ht.mass }), (a.isResolvedFromDuration = !0);
    }
  return a;
}
function mo(i = Ht.visualDuration, a = Ht.bounce) {
  const l =
    typeof i != "object"
      ? { visualDuration: i, keyframes: [0, 1], bounce: a }
      : i;
  let { restSpeed: o, restDelta: c } = l;
  const h = l.keyframes[0],
    f = l.keyframes[l.keyframes.length - 1],
    m = { done: !1, value: h },
    {
      stiffness: y,
      damping: p,
      mass: v,
      duration: x,
      velocity: S,
      isResolvedFromDuration: w,
    } = z2({ ...l, velocity: -qe(l.velocity || 0) }),
    N = S || 0,
    V = p / (2 * Math.sqrt(y * v)),
    Y = f - h,
    q = qe(Math.sqrt(y / v)),
    X = Math.abs(Y) < 5;
  o || (o = X ? Ht.restSpeed.granular : Ht.restSpeed.default),
    c || (c = X ? Ht.restDelta.granular : Ht.restDelta.default);
  let B, G, Q, rt, et, I;
  if (V < 1)
    (Q = xc(q, V)),
      (rt = (N + V * q * Y) / Q),
      (B = (tt) => {
        const yt = Math.exp(-V * q * tt);
        return f - yt * (rt * Math.sin(Q * tt) + Y * Math.cos(Q * tt));
      }),
      (et = V * q * rt + Y * Q),
      (I = V * q * Y - rt * Q),
      (G = (tt) =>
        Math.exp(-V * q * tt) * (et * Math.sin(Q * tt) + I * Math.cos(Q * tt)));
  else if (V === 1) {
    B = (yt) => f - Math.exp(-q * yt) * (Y + (N + q * Y) * yt);
    const tt = N + q * Y;
    G = (yt) => Math.exp(-q * yt) * (q * tt * yt - N);
  } else {
    const tt = q * Math.sqrt(V * V - 1);
    B = (Xt) => {
      const Lt = Math.exp(-V * q * Xt),
        R = Math.min(tt * Xt, 300);
      return (
        f - (Lt * ((N + V * q * Y) * Math.sinh(R) + tt * Y * Math.cosh(R))) / tt
      );
    };
    const yt = (N + V * q * Y) / tt,
      bt = V * q * yt - Y * tt,
      te = V * q * Y - yt * tt;
    G = (Xt) => {
      const Lt = Math.exp(-V * q * Xt),
        R = Math.min(tt * Xt, 300);
      return Lt * (bt * Math.sinh(R) + te * Math.cosh(R));
    };
  }
  const at = {
    calculatedDuration: (w && x) || null,
    velocity: (tt) => je(G(tt)),
    next: (tt) => {
      if (!w && V < 1) {
        const bt = Math.exp(-V * q * tt),
          te = Math.sin(Q * tt),
          Xt = Math.cos(Q * tt),
          Lt = f - bt * (rt * te + Y * Xt),
          R = je(bt * (et * te + I * Xt));
        return (
          (m.done = Math.abs(R) <= o && Math.abs(f - Lt) <= c),
          (m.value = m.done ? f : Lt),
          m
        );
      }
      const yt = B(tt);
      if (w) m.done = tt >= x;
      else {
        const bt = je(G(tt));
        m.done = Math.abs(bt) <= o && Math.abs(f - yt) <= c;
      }
      return (m.value = m.done ? f : yt), m;
    },
    toString: () => {
      const tt = Math.min(tf(at), ho),
        yt = zy((bt) => at.next(tt * bt).value, tt, 30);
      return tt + "ms " + yt;
    },
    toTransition: () => {},
  };
  return at;
}
mo.applyToOptions = (i) => {
  const a = M2(i, 100, mo);
  return (
    (i.ease = a.ease), (i.duration = je(a.duration)), (i.type = "keyframes"), i
  );
};
const R2 = 5;
function Ry(i, a, l) {
  const o = Math.max(a - R2, 0);
  return Kc(l - i(o), a - o);
}
function bc({
  keyframes: i,
  velocity: a = 0,
  power: l = 0.8,
  timeConstant: o = 325,
  bounceDamping: c = 10,
  bounceStiffness: h = 500,
  modifyTarget: f,
  min: m,
  max: y,
  restDelta: p = 0.5,
  restSpeed: v,
}) {
  const x = i[0],
    S = { done: !1, value: x },
    w = (I) => (m !== void 0 && I < m) || (y !== void 0 && I > y),
    N = (I) =>
      m === void 0
        ? y
        : y === void 0 || Math.abs(m - I) < Math.abs(y - I)
        ? m
        : y;
  let V = l * a;
  const Y = x + V,
    q = f === void 0 ? Y : f(Y);
  q !== Y && (V = q - x);
  const X = (I) => -V * Math.exp(-I / o),
    B = (I) => q + X(I),
    G = (I) => {
      const at = X(I),
        tt = B(I);
      (S.done = Math.abs(at) <= p), (S.value = S.done ? q : tt);
    };
  let Q, rt;
  const et = (I) => {
    w(S.value) &&
      ((Q = I),
      (rt = mo({
        keyframes: [S.value, N(S.value)],
        velocity: Ry(B, I, S.value),
        damping: c,
        stiffness: h,
        restDelta: p,
        restSpeed: v,
      })));
  };
  return (
    et(0),
    {
      calculatedDuration: null,
      next: (I) => {
        let at = !1;
        return (
          !rt && Q === void 0 && ((at = !0), G(I), et(I)),
          Q !== void 0 && I >= Q ? rt.next(I - Q) : (!at && G(I), S)
        );
      },
    }
  );
}
function O2(i, a, l) {
  const o = [],
    c = l || Wn.mix || jy,
    h = i.length - 1;
  for (let f = 0; f < h; f++) {
    let m = c(i[f], i[f + 1]);
    if (a) {
      const y = Array.isArray(a) ? a[f] || xe : a;
      m = Cs(y, m);
    }
    o.push(m);
  }
  return o;
}
function ef(i, a, { clamp: l = !0, ease: o, mixer: c } = {}) {
  const h = i.length;
  if ((As(h === a.length), h === 1)) return () => a[0];
  if (h === 2 && a[0] === a[1]) return () => a[1];
  const f = i[0] === i[1];
  i[0] > i[h - 1] && ((i = [...i].reverse()), (a = [...a].reverse()));
  const m = O2(a, o, c),
    y = m.length,
    p = (v) => {
      if (f && v < i[0]) return a[0];
      let x = 0;
      if (y > 1) for (; x < i.length - 2 && !(v < i[x + 1]); x++);
      const S = ma(i[x], i[x + 1], v);
      return m[x](S);
    };
  return l ? (v) => p(Pe(i[0], i[h - 1], v)) : p;
}
function V2(i, a) {
  const l = i[i.length - 1];
  for (let o = 1; o <= a; o++) {
    const c = ma(0, a, o);
    i.push(Vt(l, 1, c));
  }
}
function Oy(i) {
  const a = [0];
  return V2(a, i.length - 1), a;
}
function _2(i, a) {
  return i.map((l) => l * a);
}
function B2(i, a) {
  return i.map(() => a || by).splice(0, i.length - 1);
}
function vs({
  duration: i = 300,
  keyframes: a,
  times: l,
  ease: o = "easeInOut",
}) {
  const c = Qx(o) ? o.map(Vp) : Vp(o),
    h = { done: !1, value: a[0] },
    f = _2(l && l.length === a.length ? l : Oy(a), i),
    m = ef(f, a, { ease: Array.isArray(c) ? c : B2(a, c) });
  return {
    calculatedDuration: i,
    next: (y) => ((h.value = m(y)), (h.done = y >= i), h),
  };
}
const U2 = (i) => i !== null;
function Ao(i, { repeat: a, repeatType: l = "loop" }, o, c = 1) {
  const h = i.filter(U2),
    m = c < 0 || (a && l !== "loop" && a % 2 === 1) ? 0 : h.length - 1;
  return !m || o === void 0 ? h[m] : o;
}
const H2 = { decay: bc, inertia: bc, tween: vs, keyframes: vs, spring: mo };
function Vy(i) {
  typeof i.type == "string" && (i.type = H2[i.type]);
}
class nf {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((a) => {
      this.resolve = a;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(a, l) {
    return this.finished.then(a, l);
  }
}
const L2 = (i) => i / 100;
class po extends nf {
  constructor(a) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.delayState = { done: !1, value: void 0 }),
      (this.stop = () => {
        const { motionValue: l } = this.options;
        l && l.updatedAt !== ce.now() && this.tick(ce.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }),
      (this.options = a),
      this.initAnimation(),
      this.play(),
      a.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: a } = this;
    Vy(a);
    const {
      type: l = vs,
      repeat: o = 0,
      repeatDelay: c = 0,
      repeatType: h,
      velocity: f = 0,
    } = a;
    let { keyframes: m } = a;
    const y = l || vs;
    y !== vs &&
      typeof m[0] != "number" &&
      ((this.mixKeyframes = Cs(L2, jy(m[0], m[1]))), (m = [0, 100]));
    const p = y({ ...a, keyframes: m });
    h === "mirror" &&
      (this.mirroredGenerator = y({
        ...a,
        keyframes: [...m].reverse(),
        velocity: -f,
      })),
      p.calculatedDuration === null && (p.calculatedDuration = tf(p));
    const { calculatedDuration: v } = p;
    (this.calculatedDuration = v),
      (this.resolvedDuration = v + c),
      (this.totalDuration = this.resolvedDuration * (o + 1) - c),
      (this.generator = p);
  }
  updateTime(a) {
    const l = Math.round(a - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = l);
  }
  tick(a, l = !1) {
    const {
      generator: o,
      totalDuration: c,
      mixKeyframes: h,
      mirroredGenerator: f,
      resolvedDuration: m,
      calculatedDuration: y,
    } = this;
    if (this.startTime === null) return o.next(0);
    const {
      delay: p = 0,
      keyframes: v,
      repeat: x,
      repeatType: S,
      repeatDelay: w,
      type: N,
      onUpdate: V,
      finalKeyframe: Y,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, a))
      : this.speed < 0 &&
        (this.startTime = Math.min(a - c / this.speed, this.startTime)),
      l ? (this.currentTime = a) : this.updateTime(a);
    const q = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1),
      X = this.playbackSpeed >= 0 ? q < 0 : q > c;
    (this.currentTime = Math.max(q, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = c);
    let B = this.currentTime,
      G = o;
    if (x) {
      const I = Math.min(this.currentTime, c) / m;
      let at = Math.floor(I),
        tt = I % 1;
      !tt && I >= 1 && (tt = 1),
        tt === 1 && at--,
        (at = Math.min(at, x + 1)),
        at % 2 &&
          (S === "reverse"
            ? ((tt = 1 - tt), w && (tt -= w / m))
            : S === "mirror" && (G = f)),
        (B = Pe(0, 1, tt) * m);
    }
    let Q;
    X
      ? ((this.delayState.value = v[0]), (Q = this.delayState))
      : (Q = G.next(B)),
      h && !X && (Q.value = h(Q.value));
    let { done: rt } = Q;
    !X &&
      y !== null &&
      (rt =
        this.playbackSpeed >= 0
          ? this.currentTime >= c
          : this.currentTime <= 0);
    const et =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && rt));
    return (
      et && N !== bc && (Q.value = Ao(v, this.options, Y, this.speed)),
      V && V(Q.value),
      et && this.finish(),
      Q
    );
  }
  then(a, l) {
    return this.finished.then(a, l);
  }
  get duration() {
    return qe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + qe(a);
  }
  get time() {
    return qe(this.currentTime);
  }
  set time(a) {
    (a = je(a)),
      (this.currentTime = a),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = a)
        : this.driver &&
          (this.startTime = this.driver.now() - a / this.playbackSpeed),
      this.driver
        ? this.driver.start(!1)
        : ((this.startTime = 0),
          (this.state = "paused"),
          (this.holdTime = a),
          this.tick(a));
  }
  getGeneratorVelocity() {
    const a = this.currentTime;
    if (a <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(a);
    const l = this.generator.next(a).value;
    return Ry((o) => this.generator.next(o).value, a, l);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    const l = this.playbackSpeed !== a;
    l && this.driver && this.updateTime(ce.now()),
      (this.playbackSpeed = a),
      l && this.driver && (this.time = qe(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: a = E2, startTime: l } = this.options;
    this.driver || (this.driver = a((c) => this.tick(c))),
      this.options.onPlay?.();
    const o = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = o))
      : this.holdTime !== null
      ? (this.startTime = o - this.holdTime)
      : this.startTime || (this.startTime = l ?? o),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(ce.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.();
  }
  cancel() {
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(a) {
    return (this.startTime = 0), this.tick(a, !0);
  }
  attachTimeline(a) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      a.observe(this)
    );
  }
}
function Y2(i) {
  for (let a = 1; a < i.length; a++) i[a] ?? (i[a] = i[a - 1]);
}
const Si = (i) => (i * 180) / Math.PI,
  Sc = (i) => {
    const a = Si(Math.atan2(i[1], i[0]));
    return Tc(a);
  },
  q2 = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (i) => (Math.abs(i[0]) + Math.abs(i[3])) / 2,
    rotate: Sc,
    rotateZ: Sc,
    skewX: (i) => Si(Math.atan(i[1])),
    skewY: (i) => Si(Math.atan(i[2])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[2])) / 2,
  },
  Tc = (i) => ((i = i % 360), i < 0 && (i += 360), i),
  qp = Sc,
  Gp = (i) => Math.sqrt(i[0] * i[0] + i[1] * i[1]),
  Xp = (i) => Math.sqrt(i[4] * i[4] + i[5] * i[5]),
  G2 = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Gp,
    scaleY: Xp,
    scale: (i) => (Gp(i) + Xp(i)) / 2,
    rotateX: (i) => Tc(Si(Math.atan2(i[6], i[5]))),
    rotateY: (i) => Tc(Si(Math.atan2(-i[2], i[0]))),
    rotateZ: qp,
    rotate: qp,
    skewX: (i) => Si(Math.atan(i[4])),
    skewY: (i) => Si(Math.atan(i[1])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[4])) / 2,
  };
function Ac(i) {
  return i.includes("scale") ? 1 : 0;
}
function Ec(i, a) {
  if (!i || i === "none") return Ac(a);
  const l = i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (l) (o = G2), (c = l);
  else {
    const m = i.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (o = q2), (c = m);
  }
  if (!c) return Ac(a);
  const h = o[a],
    f = c[1].split(",").map(F2);
  return typeof h == "function" ? h(f) : f[h];
}
const X2 = (i, a) => {
  const { transform: l = "none" } = getComputedStyle(i);
  return Ec(l, a);
};
function F2(i) {
  return parseFloat(i.trim());
}
const ga = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  va = new Set(ga),
  Fp = (i) => i === ya || i === J,
  Z2 = new Set(["x", "y", "z"]),
  Q2 = ga.filter((i) => !Z2.has(i));
function K2(i) {
  const a = [];
  return (
    Q2.forEach((l) => {
      const o = i.getValue(l);
      o !== void 0 &&
        (a.push([l, o.get()]), o.set(l.startsWith("scale") ? 1 : 0));
    }),
    a
  );
}
const Jn = {
  width: (
    { x: i },
    { paddingLeft: a = "0", paddingRight: l = "0", boxSizing: o }
  ) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(a) - parseFloat(l);
  },
  height: (
    { y: i },
    { paddingTop: a = "0", paddingBottom: l = "0", boxSizing: o }
  ) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(a) - parseFloat(l);
  },
  top: (i, { top: a }) => parseFloat(a),
  left: (i, { left: a }) => parseFloat(a),
  bottom: ({ y: i }, { top: a }) => parseFloat(a) + (i.max - i.min),
  right: ({ x: i }, { left: a }) => parseFloat(a) + (i.max - i.min),
  x: (i, { transform: a }) => Ec(a, "x"),
  y: (i, { transform: a }) => Ec(a, "y"),
};
Jn.translateX = Jn.x;
Jn.translateY = Jn.y;
const Ti = new Set();
let Mc = !1,
  wc = !1,
  Cc = !1;
function _y() {
  if (wc) {
    const i = Array.from(Ti).filter((o) => o.needsMeasurement),
      a = new Set(i.map((o) => o.element)),
      l = new Map();
    a.forEach((o) => {
      const c = K2(o);
      c.length && (l.set(o, c), o.render());
    }),
      i.forEach((o) => o.measureInitialState()),
      a.forEach((o) => {
        o.render();
        const c = l.get(o);
        c &&
          c.forEach(([h, f]) => {
            o.getValue(h)?.set(f);
          });
      }),
      i.forEach((o) => o.measureEndState()),
      i.forEach((o) => {
        o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
      });
  }
  (wc = !1), (Mc = !1), Ti.forEach((i) => i.complete(Cc)), Ti.clear();
}
function By() {
  Ti.forEach((i) => {
    i.readKeyframes(), i.needsMeasurement && (wc = !0);
  });
}
function k2() {
  (Cc = !0), By(), _y(), (Cc = !1);
}
class af {
  constructor(a, l, o, c, h, f = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...a]),
      (this.onComplete = l),
      (this.name = o),
      (this.motionValue = c),
      (this.element = h),
      (this.isAsync = f);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? (Ti.add(this),
          Mc || ((Mc = !0), xt.read(By), xt.resolveKeyframes(_y)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: a,
      name: l,
      element: o,
      motionValue: c,
    } = this;
    if (a[0] === null) {
      const h = c?.get(),
        f = a[a.length - 1];
      if (h !== void 0) a[0] = h;
      else if (o && l) {
        const m = o.readValue(l, f);
        m != null && (a[0] = m);
      }
      a[0] === void 0 && (a[0] = f), c && h === void 0 && c.set(a[0]);
    }
    Y2(a);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(a = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, a),
      Ti.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Ti.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const J2 = (i) => i.startsWith("--");
function Uy(i, a, l) {
  J2(a) ? i.style.setProperty(a, l) : (i.style[a] = l);
}
const P2 = {};
function sf(i, a) {
  const l = fy(i);
  return () => P2[a] ?? l();
}
const lf = sf(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  Hy = sf(() => window.ViewTimeline !== void 0, "viewTimeline"),
  Ly = sf(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  ps = ([i, a, l, o]) => `cubic-bezier(${i}, ${a}, ${l}, ${o})`,
  Zp = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: ps([0, 0.65, 0.55, 1]),
    circOut: ps([0.55, 0, 1, 0.45]),
    backIn: ps([0.31, 0.01, 0.66, -0.59]),
    backOut: ps([0.33, 1.53, 0.69, 0.99]),
  };
function Yy(i, a) {
  if (i)
    return typeof i == "function"
      ? Ly()
        ? zy(i, a)
        : "ease-out"
      : Sy(i)
      ? ps(i)
      : Array.isArray(i)
      ? i.map((l) => Yy(l, a) || Zp.easeOut)
      : Zp[i];
}
function W2(
  i,
  a,
  l,
  {
    delay: o = 0,
    duration: c = 300,
    repeat: h = 0,
    repeatType: f = "loop",
    ease: m = "easeOut",
    times: y,
  } = {},
  p = void 0
) {
  const v = { [a]: l };
  y && (v.offset = y);
  const x = Yy(m, c);
  Array.isArray(x) && (v.easing = x);
  const S = {
    delay: o,
    duration: c,
    easing: Array.isArray(x) ? "linear" : x,
    fill: "both",
    iterations: h + 1,
    direction: f === "reverse" ? "alternate" : "normal",
  };
  return p && (S.pseudoElement = p), i.animate(v, S);
}
function qy(i) {
  return typeof i == "function" && "applyToOptions" in i;
}
function $2({ type: i, ...a }) {
  return qy(i) && Ly()
    ? i.applyToOptions(a)
    : (a.duration ?? (a.duration = 300), a.ease ?? (a.ease = "easeOut"), a);
}
class Gy extends nf {
  constructor(a) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !a)
    )
      return;
    const {
      element: l,
      name: o,
      keyframes: c,
      pseudoElement: h,
      allowFlatten: f = !1,
      finalKeyframe: m,
      onComplete: y,
    } = a;
    (this.isPseudoElement = !!h),
      (this.allowFlatten = f),
      (this.options = a),
      As(typeof a.type != "string");
    const p = $2(a);
    (this.animation = W2(l, o, c, p, h)),
      p.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !h)) {
          const v = Ao(c, this.options, m, this.speed);
          this.updateMotionValue && this.updateMotionValue(v),
            Uy(l, o, v),
            this.animation.cancel();
        }
        y?.(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: a } = this;
    a === "idle" ||
      a === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const a = this.options?.element;
    !this.isPseudoElement && a?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const a = this.animation.effect?.getComputedTiming?.().duration || 0;
    return qe(Number(a));
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + qe(a);
  }
  get time() {
    return qe(Number(this.animation.currentTime) || 0);
  }
  set time(a) {
    const l = this.finishedTime !== null;
    (this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = je(a)),
      l && this.animation.pause();
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(a) {
    a < 0 && (this.finishedTime = null), (this.animation.playbackRate = a);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(a) {
    this.manualStartTime = this.animation.startTime = a;
  }
  attachTimeline({ timeline: a, rangeStart: l, rangeEnd: o, observe: c }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      a && lf()
        ? ((this.animation.timeline = a),
          l && (this.animation.rangeStart = l),
          o && (this.animation.rangeEnd = o),
          xe)
        : c(this)
    );
  }
}
const Xy = { anticipate: gy, backInOut: yy, circInOut: xy };
function I2(i) {
  return i in Xy;
}
function tb(i) {
  typeof i.ease == "string" && I2(i.ease) && (i.ease = Xy[i.ease]);
}
const ic = 10;
class eb extends Gy {
  constructor(a) {
    tb(a),
      Vy(a),
      super(a),
      a.startTime !== void 0 &&
        a.autoplay !== !1 &&
        (this.startTime = a.startTime),
      (this.options = a);
  }
  updateMotionValue(a) {
    const {
      motionValue: l,
      onUpdate: o,
      onComplete: c,
      element: h,
      ...f
    } = this.options;
    if (!l) return;
    if (a !== void 0) {
      l.set(a);
      return;
    }
    const m = new po({ ...f, autoplay: !1 }),
      y = Math.max(ic, ce.now() - this.startTime),
      p = Pe(0, ic, y - ic),
      v = m.sample(y).value,
      { name: x } = this.options;
    h && x && Uy(h, x, v),
      l.setWithVelocity(m.sample(Math.max(0, y - p)).value, v, p),
      m.stop();
  }
}
const Qp = (i, a) =>
  a === "zIndex"
    ? !1
    : !!(
        typeof i == "number" ||
        Array.isArray(i) ||
        (typeof i == "string" &&
          (Je.test(i) || i === "0") &&
          !i.startsWith("url("))
      );
function nb(i) {
  const a = i[0];
  if (i.length === 1) return !0;
  for (let l = 0; l < i.length; l++) if (i[l] !== a) return !0;
}
function ib(i, a, l, o) {
  const c = i[0];
  if (c === null) return !1;
  if (a === "display" || a === "visibility") return !0;
  const h = i[i.length - 1],
    f = Qp(c, a),
    m = Qp(h, a);
  return !f || !m ? !1 : nb(i) || ((l === "spring" || qy(l)) && o);
}
function Dc(i) {
  (i.duration = 0), (i.type = "keyframes");
}
const Fy = new Set(["opacity", "clipPath", "filter", "transform"]),
  ab = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function sb(i) {
  for (let a = 0; a < i.length; a++)
    if (typeof i[a] == "string" && ab.test(i[a])) return !0;
  return !1;
}
const lb = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ]),
  ob = fy(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function rb(i) {
  const {
    motionValue: a,
    name: l,
    repeatDelay: o,
    repeatType: c,
    damping: h,
    type: f,
    keyframes: m,
  } = i;
  if (!(a?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: p, transformTemplate: v } = a.owner.getProps();
  return (
    ob() &&
    l &&
    (Fy.has(l) || (lb.has(l) && sb(m))) &&
    (l !== "transform" || !v) &&
    !p &&
    !o &&
    c !== "mirror" &&
    h !== 0 &&
    f !== "inertia"
  );
}
const ub = 40;
class cb extends nf {
  constructor({
    autoplay: a = !0,
    delay: l = 0,
    type: o = "keyframes",
    repeat: c = 0,
    repeatDelay: h = 0,
    repeatType: f = "loop",
    keyframes: m,
    name: y,
    motionValue: p,
    element: v,
    ...x
  }) {
    super(),
      (this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel();
      }),
      (this.createdAt = ce.now());
    const S = {
        autoplay: a,
        delay: l,
        type: o,
        repeat: c,
        repeatDelay: h,
        repeatType: f,
        name: y,
        motionValue: p,
        element: v,
        ...x,
      },
      w = v?.KeyframeResolver || af;
    (this.keyframeResolver = new w(
      m,
      (N, V, Y) => this.onKeyframesResolved(N, V, S, !Y),
      y,
      p,
      v
    )),
      this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(a, l, o, c) {
    this.keyframeResolver = void 0;
    const {
      name: h,
      type: f,
      velocity: m,
      delay: y,
      isHandoff: p,
      onUpdate: v,
    } = o;
    this.resolvedAt = ce.now();
    let x = !0;
    ib(a, h, f, m) ||
      ((x = !1),
      (Wn.instantAnimations || !y) && v?.(Ao(a, o, l)),
      (a[0] = a[a.length - 1]),
      Dc(o),
      (o.repeat = 0));
    const w = {
        startTime: c
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > ub
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: l,
        ...o,
        keyframes: a,
      },
      N = x && !p && rb(w),
      V = w.motionValue?.owner?.current;
    let Y;
    if (N)
      try {
        Y = new eb({ ...w, element: V });
      } catch {
        Y = new po(w);
      }
    else Y = new po(w);
    Y.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(xe),
      this.pendingTimeline &&
        ((this.stopTimeline = Y.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = Y);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(a, l) {
    return this.finished.finally(a).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), k2()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(a) {
    this.animation.time = a;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(a) {
    this.animation.speed = a;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(a) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(a))
        : (this.pendingTimeline = a),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Zy(i, a, l, o = 0, c = 1) {
  const h = Array.from(i)
      .sort((p, v) => p.sortNodePosition(v))
      .indexOf(a),
    f = i.size,
    m = (f - 1) * o;
  return typeof l == "function" ? l(h, f) : c === 1 ? h * o : m - h * o;
}
const fb = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function hb(i) {
  const a = fb.exec(i);
  if (!a) return [,];
  const [, l, o, c] = a;
  return [`--${l ?? o}`, c];
}
function Qy(i, a, l = 1) {
  const [o, c] = hb(i);
  if (!o) return;
  const h = window.getComputedStyle(a).getPropertyValue(o);
  if (h) {
    const f = h.trim();
    return ry(f) ? parseFloat(f) : f;
  }
  return Pc(c) ? Qy(c, a, l + 1) : c;
}
const db = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  mb = (i) => ({
    type: "spring",
    stiffness: 550,
    damping: i === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  pb = { type: "keyframes", duration: 0.8 },
  yb = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  gb = (i, { keyframes: a }) =>
    a.length > 2
      ? pb
      : va.has(i)
      ? i.startsWith("scale")
        ? mb(a[1])
        : db
      : yb;
function Ky(i, a) {
  if (i?.inherit && a) {
    const { inherit: l, ...o } = i;
    return { ...a, ...o };
  }
  return i;
}
function of(i, a) {
  const l = i?.[a] ?? i?.default ?? i;
  return l !== i ? Ky(l, i) : l;
}
const vb = new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
]);
function xb(i) {
  for (const a in i) if (!vb.has(a)) return !0;
  return !1;
}
const rf =
  (i, a, l, o = {}, c, h) =>
  (f) => {
    const m = of(o, i) || {},
      y = m.delay || o.delay || 0;
    let { elapsed: p = 0 } = o;
    p = p - je(y);
    const v = {
      keyframes: Array.isArray(l) ? l : [null, l],
      ease: "easeOut",
      velocity: a.getVelocity(),
      ...m,
      delay: -p,
      onUpdate: (S) => {
        a.set(S), m.onUpdate && m.onUpdate(S);
      },
      onComplete: () => {
        f(), m.onComplete && m.onComplete();
      },
      name: i,
      motionValue: a,
      element: h ? void 0 : c,
    };
    xb(m) || Object.assign(v, gb(i, v)),
      v.duration && (v.duration = je(v.duration)),
      v.repeatDelay && (v.repeatDelay = je(v.repeatDelay)),
      v.from !== void 0 && (v.keyframes[0] = v.from);
    let x = !1;
    if (
      ((v.type === !1 || (v.duration === 0 && !v.repeatDelay)) &&
        (Dc(v), v.delay === 0 && (x = !0)),
      (Wn.instantAnimations || Wn.skipAnimations || c?.shouldSkipAnimations) &&
        ((x = !0), Dc(v), (v.delay = 0)),
      (v.allowFlatten = !m.type && !m.ease),
      x && !h && a.get() !== void 0)
    ) {
      const S = Ao(v.keyframes, m);
      if (S !== void 0) {
        xt.update(() => {
          v.onUpdate(S), v.onComplete();
        });
        return;
      }
    }
    return m.isSync ? new po(v) : new cb(v);
  };
function Kp(i) {
  const a = [{}, {}];
  return (
    i?.values.forEach((l, o) => {
      (a[0][o] = l.get()), (a[1][o] = l.getVelocity());
    }),
    a
  );
}
function uf(i, a, l, o) {
  if (typeof a == "function") {
    const [c, h] = Kp(o);
    a = a(l !== void 0 ? l : i.custom, c, h);
  }
  if (
    (typeof a == "string" && (a = i.variants && i.variants[a]),
    typeof a == "function")
  ) {
    const [c, h] = Kp(o);
    a = a(l !== void 0 ? l : i.custom, c, h);
  }
  return a;
}
function Ai(i, a, l) {
  const o = i.getProps();
  return uf(o, a, l !== void 0 ? l : o.custom, i);
}
const ky = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...ga,
  ]),
  kp = 30,
  bb = (i) => !isNaN(parseFloat(i)),
  xs = { current: void 0 };
class Sb {
  constructor(a, l = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (o) => {
        const c = ce.now();
        if (
          (this.updatedAt !== c && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(o),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const h of this.dependents) h.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(a),
      (this.owner = l.owner);
  }
  setCurrent(a) {
    (this.current = a),
      (this.updatedAt = ce.now()),
      this.canTrackVelocity === null &&
        a !== void 0 &&
        (this.canTrackVelocity = bb(this.current));
  }
  setPrevFrameValue(a = this.current) {
    (this.prevFrameValue = a), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(a) {
    return this.on("change", a);
  }
  on(a, l) {
    this.events[a] || (this.events[a] = new Qc());
    const o = this.events[a].add(l);
    return a === "change"
      ? () => {
          o(),
            xt.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : o;
  }
  clearListeners() {
    for (const a in this.events) this.events[a].clear();
  }
  attach(a, l) {
    (this.passiveEffect = a), (this.stopPassiveEffect = l);
  }
  set(a) {
    this.passiveEffect
      ? this.passiveEffect(a, this.updateAndNotify)
      : this.updateAndNotify(a);
  }
  setWithVelocity(a, l, o) {
    this.set(l),
      (this.prev = void 0),
      (this.prevFrameValue = a),
      (this.prevUpdatedAt = this.updatedAt - o);
  }
  jump(a, l = !0) {
    this.updateAndNotify(a),
      (this.prev = a),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      l && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(a) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(a);
  }
  removeDependent(a) {
    this.dependents && this.dependents.delete(a);
  }
  get() {
    return xs.current && xs.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const a = ce.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      a - this.updatedAt > kp
    )
      return 0;
    const l = Math.min(this.updatedAt - this.prevUpdatedAt, kp);
    return Kc(parseFloat(this.current) - parseFloat(this.prevFrameValue), l);
  }
  start(a) {
    return (
      this.stop(),
      new Promise((l) => {
        (this.hasAnimated = !0),
          (this.animation = a(l)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function ke(i, a) {
  return new Sb(i, a);
}
const Nc = (i) => Array.isArray(i);
function Tb(i, a, l) {
  i.hasValue(a) ? i.getValue(a).set(l) : i.addValue(a, ke(l));
}
function Ab(i) {
  return Nc(i) ? i[i.length - 1] || 0 : i;
}
function Eb(i, a) {
  const l = Ai(i, a);
  let { transitionEnd: o = {}, transition: c = {}, ...h } = l || {};
  h = { ...h, ...o };
  for (const f in h) {
    const m = Ab(h[f]);
    Tb(i, f, m);
  }
}
const le = (i) => !!(i && i.getVelocity);
function Mb(i) {
  return !!(le(i) && i.add);
}
function jc(i, a) {
  const l = i.getValue("willChange");
  if (Mb(l)) return l.add(a);
  if (!l && Wn.WillChange) {
    const o = new Wn.WillChange("auto");
    i.addValue("willChange", o), o.add(a);
  }
}
function cf(i) {
  return i.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const wb = "framerAppearId",
  Jy = "data-" + cf(wb);
function Py(i) {
  return i.props[Jy];
}
function Cb({ protectedKeys: i, needsAnimating: a }, l) {
  const o = i.hasOwnProperty(l) && a[l] !== !0;
  return (a[l] = !1), o;
}
function Wy(i, a, { delay: l = 0, transitionOverride: o, type: c } = {}) {
  let { transition: h, transitionEnd: f, ...m } = a;
  const y = i.getDefaultTransition();
  h = h ? Ky(h, y) : y;
  const p = h?.reduceMotion;
  o && (h = o);
  const v = [],
    x = c && i.animationState && i.animationState.getState()[c];
  for (const S in m) {
    const w = i.getValue(S, i.latestValues[S] ?? null),
      N = m[S];
    if (N === void 0 || (x && Cb(x, S))) continue;
    const V = { delay: l, ...of(h || {}, S) },
      Y = w.get();
    if (
      Y !== void 0 &&
      !w.isAnimating() &&
      !Array.isArray(N) &&
      N === Y &&
      !V.velocity
    ) {
      xt.update(() => w.set(N));
      continue;
    }
    let q = !1;
    if (window.MotionHandoffAnimation) {
      const G = Py(i);
      if (G) {
        const Q = window.MotionHandoffAnimation(G, S, xt);
        Q !== null && ((V.startTime = Q), (q = !0));
      }
    }
    jc(i, S);
    const X = p ?? i.shouldReduceMotion;
    w.start(rf(S, w, N, X && ky.has(S) ? { type: !1 } : V, i, q));
    const B = w.animation;
    B && v.push(B);
  }
  if (f) {
    const S = () =>
      xt.update(() => {
        f && Eb(i, f);
      });
    v.length ? Promise.all(v).then(S) : S();
  }
  return v;
}
function zc(i, a, l = {}) {
  const o = Ai(i, a, l.type === "exit" ? i.presenceContext?.custom : void 0);
  let { transition: c = i.getDefaultTransition() || {} } = o || {};
  l.transitionOverride && (c = l.transitionOverride);
  const h = o ? () => Promise.all(Wy(i, o, l)) : () => Promise.resolve(),
    f =
      i.variantChildren && i.variantChildren.size
        ? (y = 0) => {
            const {
              delayChildren: p = 0,
              staggerChildren: v,
              staggerDirection: x,
            } = c;
            return Db(i, a, y, p, v, x, l);
          }
        : () => Promise.resolve(),
    { when: m } = c;
  if (m) {
    const [y, p] = m === "beforeChildren" ? [h, f] : [f, h];
    return y().then(() => p());
  } else return Promise.all([h(), f(l.delay)]);
}
function Db(i, a, l = 0, o = 0, c = 0, h = 1, f) {
  const m = [];
  for (const y of i.variantChildren)
    y.notify("AnimationStart", a),
      m.push(
        zc(y, a, {
          ...f,
          delay:
            l +
            (typeof o == "function" ? 0 : o) +
            Zy(i.variantChildren, y, o, c, h),
        }).then(() => y.notify("AnimationComplete", a))
      );
  return Promise.all(m);
}
function Nb(i, a, l = {}) {
  i.notify("AnimationStart", a);
  let o;
  if (Array.isArray(a)) {
    const c = a.map((h) => zc(i, h, l));
    o = Promise.all(c);
  } else if (typeof a == "string") o = zc(i, a, l);
  else {
    const c = typeof a == "function" ? Ai(i, a, l.custom) : a;
    o = Promise.all(Wy(i, c, l));
  }
  return o.then(() => {
    i.notify("AnimationComplete", a);
  });
}
const jb = { test: (i) => i === "auto", parse: (i) => i },
  $y = (i) => (a) => a.test(i),
  Iy = [ya, J, an, kn, s2, a2, jb],
  Jp = (i) => Iy.find($y(i));
function zb(i) {
  return typeof i == "number"
    ? i === 0
    : i !== null
    ? i === "none" || i === "0" || cy(i)
    : !0;
}
const Rb = new Set(["brightness", "contrast", "saturate", "opacity"]);
function Ob(i) {
  const [a, l] = i.slice(0, -1).split("(");
  if (a === "drop-shadow") return i;
  const [o] = l.match(Wc) || [];
  if (!o) return i;
  const c = l.replace(o, "");
  let h = Rb.has(a) ? 1 : 0;
  return o !== l && (h *= 100), a + "(" + h + c + ")";
}
const Vb = /\b([a-z-]*)\(.*?\)/gu,
  Rc = {
    ...Je,
    getAnimatableNone: (i) => {
      const a = i.match(Vb);
      return a ? a.map(Ob).join(" ") : i;
    },
  },
  Oc = {
    ...Je,
    getAnimatableNone: (i) => {
      const a = Je.parse(i);
      return Je.createTransformer(i)(
        a.map((o) =>
          typeof o == "number"
            ? 0
            : typeof o == "object"
            ? { ...o, alpha: 1 }
            : o
        )
      );
    },
  },
  Pp = { ...ya, transform: Math.round },
  _b = {
    rotate: kn,
    rotateX: kn,
    rotateY: kn,
    rotateZ: kn,
    scale: Pl,
    scaleX: Pl,
    scaleY: Pl,
    scaleZ: Pl,
    skew: kn,
    skewX: kn,
    skewY: kn,
    distance: J,
    translateX: J,
    translateY: J,
    translateZ: J,
    x: J,
    y: J,
    z: J,
    perspective: J,
    transformPerspective: J,
    opacity: Es,
    originX: Bp,
    originY: Bp,
    originZ: J,
  },
  ff = {
    borderWidth: J,
    borderTopWidth: J,
    borderRightWidth: J,
    borderBottomWidth: J,
    borderLeftWidth: J,
    borderRadius: J,
    borderTopLeftRadius: J,
    borderTopRightRadius: J,
    borderBottomRightRadius: J,
    borderBottomLeftRadius: J,
    width: J,
    maxWidth: J,
    height: J,
    maxHeight: J,
    top: J,
    right: J,
    bottom: J,
    left: J,
    inset: J,
    insetBlock: J,
    insetBlockStart: J,
    insetBlockEnd: J,
    insetInline: J,
    insetInlineStart: J,
    insetInlineEnd: J,
    padding: J,
    paddingTop: J,
    paddingRight: J,
    paddingBottom: J,
    paddingLeft: J,
    paddingBlock: J,
    paddingBlockStart: J,
    paddingBlockEnd: J,
    paddingInline: J,
    paddingInlineStart: J,
    paddingInlineEnd: J,
    margin: J,
    marginTop: J,
    marginRight: J,
    marginBottom: J,
    marginLeft: J,
    marginBlock: J,
    marginBlockStart: J,
    marginBlockEnd: J,
    marginInline: J,
    marginInlineStart: J,
    marginInlineEnd: J,
    fontSize: J,
    backgroundPositionX: J,
    backgroundPositionY: J,
    ..._b,
    zIndex: Pp,
    fillOpacity: Es,
    strokeOpacity: Es,
    numOctaves: Pp,
  },
  Bb = {
    ...ff,
    color: kt,
    backgroundColor: kt,
    outlineColor: kt,
    fill: kt,
    stroke: kt,
    borderColor: kt,
    borderTopColor: kt,
    borderRightColor: kt,
    borderBottomColor: kt,
    borderLeftColor: kt,
    filter: Rc,
    WebkitFilter: Rc,
    mask: Oc,
    WebkitMask: Oc,
  },
  tg = (i) => Bb[i],
  Ub = new Set([Rc, Oc]);
function eg(i, a) {
  let l = tg(i);
  return (
    Ub.has(l) || (l = Je), l.getAnimatableNone ? l.getAnimatableNone(a) : void 0
  );
}
const Hb = new Set(["auto", "none", "0"]);
function Lb(i, a, l) {
  let o = 0,
    c;
  for (; o < i.length && !c; ) {
    const h = i[o];
    typeof h == "string" && !Hb.has(h) && pa(h).values.length && (c = i[o]),
      o++;
  }
  if (c && l) for (const h of a) i[h] = eg(l, c);
}
class Yb extends af {
  constructor(a, l, o, c, h) {
    super(a, l, o, c, h, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, element: l, name: o } = this;
    if (!l || !l.current) return;
    super.readKeyframes();
    for (let v = 0; v < a.length; v++) {
      let x = a[v];
      if (typeof x == "string" && ((x = x.trim()), Pc(x))) {
        const S = Qy(x, l.current);
        S !== void 0 && (a[v] = S),
          v === a.length - 1 && (this.finalKeyframe = x);
      }
    }
    if ((this.resolveNoneKeyframes(), !ky.has(o) || a.length !== 2)) return;
    const [c, h] = a,
      f = Jp(c),
      m = Jp(h),
      y = _p(c),
      p = _p(h);
    if (y !== p && Jn[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== m)
      if (Fp(f) && Fp(m))
        for (let v = 0; v < a.length; v++) {
          const x = a[v];
          typeof x == "string" && (a[v] = parseFloat(x));
        }
      else Jn[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: l } = this,
      o = [];
    for (let c = 0; c < a.length; c++) (a[c] === null || zb(a[c])) && o.push(c);
    o.length && Lb(a, o, l);
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: l, name: o } = this;
    if (!a || !a.current) return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Jn[o](
        a.measureViewportBox(),
        window.getComputedStyle(a.current)
      )),
      (l[0] = this.measuredOrigin);
    const c = l[l.length - 1];
    c !== void 0 && a.getValue(o, c).jump(c, !1);
  }
  measureEndState() {
    const { element: a, name: l, unresolvedKeyframes: o } = this;
    if (!a || !a.current) return;
    const c = a.getValue(l);
    c && c.jump(this.measuredOrigin, !1);
    const h = o.length - 1,
      f = o[h];
    (o[h] = Jn[l](a.measureViewportBox(), window.getComputedStyle(a.current))),
      f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([m, y]) => {
          a.getValue(m).set(y);
        }),
      this.resolveNoneKeyframes();
  }
}
function hf(i, a, l) {
  if (i == null) return [];
  if (i instanceof EventTarget) return [i];
  if (typeof i == "string") {
    const c = document.querySelectorAll(i);
    return c ? Array.from(c) : [];
  }
  return Array.from(i).filter((o) => o != null);
}
const ng = (i, a) => (a && typeof i == "number" ? a.transform(i) : i);
function bs(i) {
  return uy(i) && "offsetHeight" in i && !("ownerSVGElement" in i);
}
const { schedule: df } = Ty(queueMicrotask, !1),
  Ke = { x: !1, y: !1 };
function ig() {
  return Ke.x || Ke.y;
}
function qb(i) {
  return i === "x" || i === "y"
    ? Ke[i]
      ? null
      : ((Ke[i] = !0),
        () => {
          Ke[i] = !1;
        })
    : Ke.x || Ke.y
    ? null
    : ((Ke.x = Ke.y = !0),
      () => {
        Ke.x = Ke.y = !1;
      });
}
function ag(i, a) {
  const l = hf(i),
    o = new AbortController(),
    c = { passive: !0, ...a, signal: o.signal };
  return [l, c, () => o.abort()];
}
function Gb(i) {
  return !(i.pointerType === "touch" || ig());
}
function Xb(i, a, l = {}) {
  const [o, c, h] = ag(i, l);
  return (
    o.forEach((f) => {
      let m = !1,
        y = !1,
        p;
      const v = () => {
          f.removeEventListener("pointerleave", N);
        },
        x = (Y) => {
          p && (p(Y), (p = void 0)), v();
        },
        S = (Y) => {
          (m = !1),
            window.removeEventListener("pointerup", S),
            window.removeEventListener("pointercancel", S),
            y && ((y = !1), x(Y));
        },
        w = () => {
          (m = !0),
            window.addEventListener("pointerup", S, c),
            window.addEventListener("pointercancel", S, c);
        },
        N = (Y) => {
          if (Y.pointerType !== "touch") {
            if (m) {
              y = !0;
              return;
            }
            x(Y);
          }
        },
        V = (Y) => {
          if (!Gb(Y)) return;
          y = !1;
          const q = a(f, Y);
          typeof q == "function" &&
            ((p = q), f.addEventListener("pointerleave", N, c));
        };
      f.addEventListener("pointerenter", V, c),
        f.addEventListener("pointerdown", w, c);
    }),
    h
  );
}
const sg = (i, a) => (a ? (i === a ? !0 : sg(i, a.parentElement)) : !1),
  mf = (i) =>
    i.pointerType === "mouse"
      ? typeof i.button != "number" || i.button <= 0
      : i.isPrimary !== !1,
  Fb = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function Zb(i) {
  return Fb.has(i.tagName) || i.isContentEditable === !0;
}
const Qb = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Kb(i) {
  return Qb.has(i.tagName) || i.isContentEditable === !0;
}
const io = new WeakSet();
function Wp(i) {
  return (a) => {
    a.key === "Enter" && i(a);
  };
}
function ac(i, a) {
  i.dispatchEvent(
    new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 })
  );
}
const kb = (i, a) => {
  const l = i.currentTarget;
  if (!l) return;
  const o = Wp(() => {
    if (io.has(l)) return;
    ac(l, "down");
    const c = Wp(() => {
        ac(l, "up");
      }),
      h = () => ac(l, "cancel");
    l.addEventListener("keyup", c, a), l.addEventListener("blur", h, a);
  });
  l.addEventListener("keydown", o, a),
    l.addEventListener("blur", () => l.removeEventListener("keydown", o), a);
};
function $p(i) {
  return mf(i) && !ig();
}
const Ip = new WeakSet();
function Jb(i, a, l = {}) {
  const [o, c, h] = ag(i, l),
    f = (m) => {
      const y = m.currentTarget;
      if (!$p(m) || Ip.has(m)) return;
      io.add(y), l.stopPropagation && Ip.add(m);
      const p = a(y, m),
        v = (w, N) => {
          window.removeEventListener("pointerup", x),
            window.removeEventListener("pointercancel", S),
            io.has(y) && io.delete(y),
            $p(w) && typeof p == "function" && p(w, { success: N });
        },
        x = (w) => {
          v(
            w,
            y === window ||
              y === document ||
              l.useGlobalTarget ||
              sg(y, w.target)
          );
        },
        S = (w) => {
          v(w, !1);
        };
      window.addEventListener("pointerup", x, c),
        window.addEventListener("pointercancel", S, c);
    };
  return (
    o.forEach((m) => {
      (l.useGlobalTarget ? window : m).addEventListener("pointerdown", f, c),
        bs(m) &&
          (m.addEventListener("focus", (p) => kb(p, c)),
          !Zb(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
    }),
    h
  );
}
function pf(i) {
  return uy(i) && "ownerSVGElement" in i;
}
const ao = new WeakMap();
let so;
const lg = (i, a, l) => (o, c) =>
    c && c[0]
      ? c[0][i + "Size"]
      : pf(o) && "getBBox" in o
      ? o.getBBox()[a]
      : o[l],
  Pb = lg("inline", "width", "offsetWidth"),
  Wb = lg("block", "height", "offsetHeight");
function $b({ target: i, borderBoxSize: a }) {
  ao.get(i)?.forEach((l) => {
    l(i, {
      get width() {
        return Pb(i, a);
      },
      get height() {
        return Wb(i, a);
      },
    });
  });
}
function Ib(i) {
  i.forEach($b);
}
function tS() {
  typeof ResizeObserver > "u" || (so = new ResizeObserver(Ib));
}
function eS(i, a) {
  so || tS();
  const l = hf(i);
  return (
    l.forEach((o) => {
      let c = ao.get(o);
      c || ((c = new Set()), ao.set(o, c)), c.add(a), so?.observe(o);
    }),
    () => {
      l.forEach((o) => {
        const c = ao.get(o);
        c?.delete(a), c?.size || so?.unobserve(o);
      });
    }
  );
}
const lo = new Set();
let fa;
function nS() {
  (fa = () => {
    const i = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    lo.forEach((a) => a(i));
  }),
    window.addEventListener("resize", fa);
}
function iS(i) {
  return (
    lo.add(i),
    fa || nS(),
    () => {
      lo.delete(i),
        !lo.size &&
          typeof fa == "function" &&
          (window.removeEventListener("resize", fa), (fa = void 0));
    }
  );
}
function Vc(i, a) {
  return typeof i == "function" ? iS(i) : eS(i, a);
}
function og(i, a) {
  let l;
  const o = () => {
    const { currentTime: c } = a,
      f = (c === null ? 0 : c.value) / 100;
    l !== f && i(f), (l = f);
  };
  return xt.preUpdate(o, !0), () => Ge(o);
}
function aS(i) {
  return pf(i) && i.tagName === "svg";
}
function sS(...i) {
  const a = !Array.isArray(i[0]),
    l = a ? 0 : -1,
    o = i[0 + l],
    c = i[1 + l],
    h = i[2 + l],
    f = i[3 + l],
    m = ef(c, h, f);
  return a ? m(o) : m;
}
const lS = [...Iy, kt, Je],
  oS = (i) => lS.find($y(i)),
  t0 = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  ha = () => ({ x: t0(), y: t0() }),
  e0 = () => ({ min: 0, max: 0 }),
  Pt = () => ({ x: e0(), y: e0() }),
  rS = new WeakMap();
function Eo(i) {
  return i !== null && typeof i == "object" && typeof i.start == "function";
}
function Ms(i) {
  return typeof i == "string" || Array.isArray(i);
}
const yf = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  gf = ["initial", ...yf];
function Mo(i) {
  return Eo(i.animate) || gf.some((a) => Ms(i[a]));
}
function rg(i) {
  return !!(Mo(i) || i.variants);
}
function uS(i, a, l) {
  for (const o in a) {
    const c = a[o],
      h = l[o];
    if (le(c)) i.addValue(o, c);
    else if (le(h)) i.addValue(o, ke(c, { owner: i }));
    else if (h !== c)
      if (i.hasValue(o)) {
        const f = i.getValue(o);
        f.liveStyle === !0 ? f.jump(c) : f.hasAnimated || f.set(c);
      } else {
        const f = i.getStaticValue(o);
        i.addValue(o, ke(f !== void 0 ? f : c, { owner: i }));
      }
  }
  for (const o in l) a[o] === void 0 && i.removeValue(o);
  return a;
}
const _c = { current: null },
  ug = { current: !1 },
  cS = typeof window < "u";
function fS() {
  if (((ug.current = !0), !!cS))
    if (window.matchMedia) {
      const i = window.matchMedia("(prefers-reduced-motion)"),
        a = () => (_c.current = i.matches);
      i.addEventListener("change", a), a();
    } else _c.current = !1;
}
const n0 = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let yo = {};
function cg(i) {
  yo = i;
}
function hS() {
  return yo;
}
class dS {
  scrapeMotionValuesFromProps(a, l, o) {
    return {};
  }
  constructor(
    {
      parent: a,
      props: l,
      presenceContext: o,
      reducedMotionConfig: c,
      skipAnimations: h,
      blockInitialAnimation: f,
      visualState: m,
    },
    y = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = af),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const w = ce.now();
        this.renderScheduledAt < w &&
          ((this.renderScheduledAt = w), xt.render(this.render, !1, !0));
      });
    const { latestValues: p, renderState: v } = m;
    (this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = l.initial ? { ...p } : {}),
      (this.renderState = v),
      (this.parent = a),
      (this.props = l),
      (this.presenceContext = o),
      (this.depth = a ? a.depth + 1 : 0),
      (this.reducedMotionConfig = c),
      (this.skipAnimationsConfig = h),
      (this.options = y),
      (this.blockInitialAnimation = !!f),
      (this.isControllingVariants = Mo(l)),
      (this.isVariantNode = rg(l)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(a && a.current));
    const { willChange: x, ...S } = this.scrapeMotionValuesFromProps(
      l,
      {},
      this
    );
    for (const w in S) {
      const N = S[w];
      p[w] !== void 0 && le(N) && N.set(p[w]);
    }
  }
  mount(a) {
    if (this.hasBeenMounted)
      for (const l in this.initialValues)
        this.values.get(l)?.jump(this.initialValues[l]),
          (this.latestValues[l] = this.initialValues[l]);
    (this.current = a),
      rS.set(a, this),
      this.projection && !this.projection.instance && this.projection.mount(a),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((l, o) => this.bindToMotionValue(o, l)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
        ? (this.shouldReduceMotion = !0)
        : (ug.current || fS(), (this.shouldReduceMotion = _c.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0);
  }
  unmount() {
    this.projection && this.projection.unmount(),
      Ge(this.notifyUpdate),
      Ge(this.render),
      this.valueSubscriptions.forEach((a) => a()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this);
    for (const a in this.events) this.events[a].clear();
    for (const a in this.features) {
      const l = this.features[a];
      l && (l.unmount(), (l.isMounted = !1));
    }
    this.current = null;
  }
  addChild(a) {
    this.children.add(a),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(a);
  }
  removeChild(a) {
    this.children.delete(a),
      this.enteringChildren && this.enteringChildren.delete(a);
  }
  bindToMotionValue(a, l) {
    if (
      (this.valueSubscriptions.has(a) && this.valueSubscriptions.get(a)(),
      l.accelerate && Fy.has(a) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: f,
          keyframes: m,
          times: y,
          ease: p,
          duration: v,
        } = l.accelerate,
        x = new Gy({
          element: this.current,
          name: a,
          keyframes: m,
          times: y,
          ease: p,
          duration: je(v),
        }),
        S = f(x);
      this.valueSubscriptions.set(a, () => {
        S(), x.cancel();
      });
      return;
    }
    const o = va.has(a);
    o && this.onBindTransform && this.onBindTransform();
    const c = l.on("change", (f) => {
      (this.latestValues[a] = f),
        this.props.onUpdate && xt.preRender(this.notifyUpdate),
        o && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let h;
    typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (h = window.MotionCheckAppearSync(this, a, l)),
      this.valueSubscriptions.set(a, () => {
        c(), h && h(), l.owner && l.stop();
      });
  }
  sortNodePosition(a) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== a.type
      ? 0
      : this.sortInstanceNodePosition(this.current, a.current);
  }
  updateFeatures() {
    let a = "animation";
    for (a in yo) {
      const l = yo[a];
      if (!l) continue;
      const { isEnabled: o, Feature: c } = l;
      if (
        (!this.features[a] &&
          c &&
          o(this.props) &&
          (this.features[a] = new c(this)),
        this.features[a])
      ) {
        const h = this.features[a];
        h.isMounted ? h.update() : (h.mount(), (h.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Pt();
  }
  getStaticValue(a) {
    return this.latestValues[a];
  }
  setStaticValue(a, l) {
    this.latestValues[a] = l;
  }
  update(a, l) {
    (a.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = a),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = l);
    for (let o = 0; o < n0.length; o++) {
      const c = n0[o];
      this.propEventSubscriptions[c] &&
        (this.propEventSubscriptions[c](),
        delete this.propEventSubscriptions[c]);
      const h = "on" + c,
        f = a[h];
      f && (this.propEventSubscriptions[c] = this.on(c, f));
    }
    (this.prevMotionValues = uS(
      this,
      this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(a) {
    return this.props.variants ? this.props.variants[a] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(a) {
    const l = this.getClosestVariantNode();
    if (l)
      return (
        l.variantChildren && l.variantChildren.add(a),
        () => l.variantChildren.delete(a)
      );
  }
  addValue(a, l) {
    const o = this.values.get(a);
    l !== o &&
      (o && this.removeValue(a),
      this.bindToMotionValue(a, l),
      this.values.set(a, l),
      (this.latestValues[a] = l.get()));
  }
  removeValue(a) {
    this.values.delete(a);
    const l = this.valueSubscriptions.get(a);
    l && (l(), this.valueSubscriptions.delete(a)),
      delete this.latestValues[a],
      this.removeValueFromRenderState(a, this.renderState);
  }
  hasValue(a) {
    return this.values.has(a);
  }
  getValue(a, l) {
    if (this.props.values && this.props.values[a]) return this.props.values[a];
    let o = this.values.get(a);
    return (
      o === void 0 &&
        l !== void 0 &&
        ((o = ke(l === null ? void 0 : l, { owner: this })),
        this.addValue(a, o)),
      o
    );
  }
  readValue(a, l) {
    let o =
      this.latestValues[a] !== void 0 || !this.current
        ? this.latestValues[a]
        : this.getBaseTargetFromProps(this.props, a) ??
          this.readValueFromInstance(this.current, a, this.options);
    return (
      o != null &&
        (typeof o == "string" && (ry(o) || cy(o))
          ? (o = parseFloat(o))
          : !oS(o) && Je.test(l) && (o = eg(a, l)),
        this.setBaseTarget(a, le(o) ? o.get() : o)),
      le(o) ? o.get() : o
    );
  }
  setBaseTarget(a, l) {
    this.baseTarget[a] = l;
  }
  getBaseTarget(a) {
    const { initial: l } = this.props;
    let o;
    if (typeof l == "string" || typeof l == "object") {
      const h = uf(this.props, l, this.presenceContext?.custom);
      h && (o = h[a]);
    }
    if (l && o !== void 0) return o;
    const c = this.getBaseTargetFromProps(this.props, a);
    return c !== void 0 && !le(c)
      ? c
      : this.initialValues[a] !== void 0 && o === void 0
      ? void 0
      : this.baseTarget[a];
  }
  on(a, l) {
    return this.events[a] || (this.events[a] = new Qc()), this.events[a].add(l);
  }
  notify(a, ...l) {
    this.events[a] && this.events[a].notify(...l);
  }
  scheduleRenderMicrotask() {
    df.render(this.render);
  }
}
class fg extends dS {
  constructor() {
    super(...arguments), (this.KeyframeResolver = Yb);
  }
  sortInstanceNodePosition(a, l) {
    return a.compareDocumentPosition(l) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(a, l) {
    const o = a.style;
    return o ? o[l] : void 0;
  }
  removeValueFromRenderState(a, { vars: l, style: o }) {
    delete l[a], delete o[a];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: a } = this.props;
    le(a) &&
      (this.childSubscription = a.on("change", (l) => {
        this.current && (this.current.textContent = `${l}`);
      }));
  }
}
class $n {
  constructor(a) {
    (this.isMounted = !1), (this.node = a);
  }
  update() {}
}
function hg({ top: i, left: a, right: l, bottom: o }) {
  return { x: { min: a, max: l }, y: { min: i, max: o } };
}
function mS({ x: i, y: a }) {
  return { top: a.min, right: i.max, bottom: a.max, left: i.min };
}
function pS(i, a) {
  if (!a) return i;
  const l = a({ x: i.left, y: i.top }),
    o = a({ x: i.right, y: i.bottom });
  return { top: l.y, left: l.x, bottom: o.y, right: o.x };
}
function sc(i) {
  return i === void 0 || i === 1;
}
function Bc({ scale: i, scaleX: a, scaleY: l }) {
  return !sc(i) || !sc(a) || !sc(l);
}
function xi(i) {
  return (
    Bc(i) ||
    dg(i) ||
    i.z ||
    i.rotate ||
    i.rotateX ||
    i.rotateY ||
    i.skewX ||
    i.skewY
  );
}
function dg(i) {
  return i0(i.x) || i0(i.y);
}
function i0(i) {
  return i && i !== "0%";
}
function go(i, a, l) {
  const o = i - l,
    c = a * o;
  return l + c;
}
function a0(i, a, l, o, c) {
  return c !== void 0 && (i = go(i, c, o)), go(i, l, o) + a;
}
function Uc(i, a = 0, l = 1, o, c) {
  (i.min = a0(i.min, a, l, o, c)), (i.max = a0(i.max, a, l, o, c));
}
function mg(i, { x: a, y: l }) {
  Uc(i.x, a.translate, a.scale, a.originPoint),
    Uc(i.y, l.translate, l.scale, l.originPoint);
}
const s0 = 0.999999999999,
  l0 = 1.0000000000001;
function yS(i, a, l, o = !1) {
  const c = l.length;
  if (!c) return;
  a.x = a.y = 1;
  let h, f;
  for (let m = 0; m < c; m++) {
    (h = l[m]), (f = h.projectionDelta);
    const { visualElement: y } = h.options;
    (y && y.props.style && y.props.style.display === "contents") ||
      (o &&
        h.options.layoutScroll &&
        h.scroll &&
        h !== h.root &&
        (nn(i.x, -h.scroll.offset.x), nn(i.y, -h.scroll.offset.y)),
      f && ((a.x *= f.x.scale), (a.y *= f.y.scale), mg(i, f)),
      o && xi(h.latestValues) && oo(i, h.latestValues, h.layout?.layoutBox));
  }
  a.x < l0 && a.x > s0 && (a.x = 1), a.y < l0 && a.y > s0 && (a.y = 1);
}
function nn(i, a) {
  (i.min += a), (i.max += a);
}
function o0(i, a, l, o, c = 0.5) {
  const h = Vt(i.min, i.max, c);
  Uc(i, a, l, h, o);
}
function r0(i, a) {
  return typeof i == "string" ? (parseFloat(i) / 100) * (a.max - a.min) : i;
}
function oo(i, a, l) {
  const o = l ?? i;
  o0(i.x, r0(a.x, o.x), a.scaleX, a.scale, a.originX),
    o0(i.y, r0(a.y, o.y), a.scaleY, a.scale, a.originY);
}
function pg(i, a) {
  return hg(pS(i.getBoundingClientRect(), a));
}
function gS(i, a, l) {
  const o = pg(i, l),
    { scroll: c } = a;
  return c && (nn(o.x, c.offset.x), nn(o.y, c.offset.y)), o;
}
const vS = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  xS = ga.length;
function bS(i, a, l) {
  let o = "",
    c = !0;
  for (let h = 0; h < xS; h++) {
    const f = ga[h],
      m = i[f];
    if (m === void 0) continue;
    let y = !0;
    if (typeof m == "number") y = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(m);
      y = f.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!y || l) {
      const p = ng(m, ff[f]);
      if (!y) {
        c = !1;
        const v = vS[f] || f;
        o += `${v}(${p}) `;
      }
      l && (a[f] = p);
    }
  }
  return (o = o.trim()), l ? (o = l(a, c ? "" : o)) : c && (o = "none"), o;
}
function vf(i, a, l) {
  const { style: o, vars: c, transformOrigin: h } = i;
  let f = !1,
    m = !1;
  for (const y in a) {
    const p = a[y];
    if (va.has(y)) {
      f = !0;
      continue;
    } else if (Ey(y)) {
      c[y] = p;
      continue;
    } else {
      const v = ng(p, ff[y]);
      y.startsWith("origin") ? ((m = !0), (h[y] = v)) : (o[y] = v);
    }
  }
  if (
    (a.transform ||
      (f || l
        ? (o.transform = bS(a, i.transform, l))
        : o.transform && (o.transform = "none")),
    m)
  ) {
    const { originX: y = "50%", originY: p = "50%", originZ: v = 0 } = h;
    o.transformOrigin = `${y} ${p} ${v}`;
  }
}
function yg(i, { style: a, vars: l }, o, c) {
  const h = i.style;
  let f;
  for (f in a) h[f] = a[f];
  c?.applyProjectionStyles(h, o);
  for (f in l) h.setProperty(f, l[f]);
}
function u0(i, a) {
  return a.max === a.min ? 0 : (i / (a.max - a.min)) * 100;
}
const ms = {
    correct: (i, a) => {
      if (!a.target) return i;
      if (typeof i == "string")
        if (J.test(i)) i = parseFloat(i);
        else return i;
      const l = u0(i, a.target.x),
        o = u0(i, a.target.y);
      return `${l}% ${o}%`;
    },
  },
  SS = {
    correct: (i, { treeScale: a, projectionDelta: l }) => {
      const o = i,
        c = Je.parse(i);
      if (c.length > 5) return o;
      const h = Je.createTransformer(i),
        f = typeof c[0] != "number" ? 1 : 0,
        m = l.x.scale * a.x,
        y = l.y.scale * a.y;
      (c[0 + f] /= m), (c[1 + f] /= y);
      const p = Vt(m, y, 0.5);
      return (
        typeof c[2 + f] == "number" && (c[2 + f] /= p),
        typeof c[3 + f] == "number" && (c[3 + f] /= p),
        h(c)
      );
    },
  },
  Hc = {
    borderRadius: {
      ...ms,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: ms,
    borderTopRightRadius: ms,
    borderBottomLeftRadius: ms,
    borderBottomRightRadius: ms,
    boxShadow: SS,
  };
function gg(i, { layout: a, layoutId: l }) {
  return (
    va.has(i) ||
    i.startsWith("origin") ||
    ((a || l !== void 0) && (!!Hc[i] || i === "opacity"))
  );
}
function xf(i, a, l) {
  const o = i.style,
    c = a?.style,
    h = {};
  if (!o) return h;
  for (const f in o)
    (le(o[f]) ||
      (c && le(c[f])) ||
      gg(f, i) ||
      l?.getValue(f)?.liveStyle !== void 0) &&
      (h[f] = o[f]);
  return h;
}
function TS(i) {
  return window.getComputedStyle(i);
}
class AS extends fg {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = yg);
  }
  readValueFromInstance(a, l) {
    if (va.has(l)) return this.projection?.isProjecting ? Ac(l) : X2(a, l);
    {
      const o = TS(a),
        c = (Ey(l) ? o.getPropertyValue(l) : o[l]) || 0;
      return typeof c == "string" ? c.trim() : c;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: l }) {
    return pg(a, l);
  }
  build(a, l, o) {
    vf(a, l, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(a, l, o) {
    return xf(a, l, o);
  }
}
const ES = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  MS = { offset: "strokeDashoffset", array: "strokeDasharray" };
function wS(i, a, l = 1, o = 0, c = !0) {
  i.pathLength = 1;
  const h = c ? ES : MS;
  (i[h.offset] = `${-o}`), (i[h.array] = `${a} ${l}`);
}
const CS = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function vg(
  i,
  {
    attrX: a,
    attrY: l,
    attrScale: o,
    pathLength: c,
    pathSpacing: h = 1,
    pathOffset: f = 0,
    ...m
  },
  y,
  p,
  v
) {
  if ((vf(i, m, p), y)) {
    i.style.viewBox && (i.attrs.viewBox = i.style.viewBox);
    return;
  }
  (i.attrs = i.style), (i.style = {});
  const { attrs: x, style: S } = i;
  x.transform && ((S.transform = x.transform), delete x.transform),
    (S.transform || x.transformOrigin) &&
      ((S.transformOrigin = x.transformOrigin ?? "50% 50%"),
      delete x.transformOrigin),
    S.transform &&
      ((S.transformBox = v?.transformBox ?? "fill-box"), delete x.transformBox);
  for (const w of CS) x[w] !== void 0 && ((S[w] = x[w]), delete x[w]);
  a !== void 0 && (x.x = a),
    l !== void 0 && (x.y = l),
    o !== void 0 && (x.scale = o),
    c !== void 0 && wS(x, c, h, f, !1);
}
const xg = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  bg = (i) => typeof i == "string" && i.toLowerCase() === "svg";
function DS(i, a, l, o) {
  yg(i, a, void 0, o);
  for (const c in a.attrs) i.setAttribute(xg.has(c) ? c : cf(c), a.attrs[c]);
}
function Sg(i, a, l) {
  const o = xf(i, a, l);
  for (const c in i)
    if (le(i[c]) || le(a[c])) {
      const h =
        ga.indexOf(c) !== -1
          ? "attr" + c.charAt(0).toUpperCase() + c.substring(1)
          : c;
      o[h] = i[c];
    }
  return o;
}
class NS extends fg {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Pt);
  }
  getBaseTargetFromProps(a, l) {
    return a[l];
  }
  readValueFromInstance(a, l) {
    if (va.has(l)) {
      const o = tg(l);
      return (o && o.default) || 0;
    }
    return (l = xg.has(l) ? l : cf(l)), a.getAttribute(l);
  }
  scrapeMotionValuesFromProps(a, l, o) {
    return Sg(a, l, o);
  }
  build(a, l, o) {
    vg(a, l, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(a, l, o, c) {
    DS(a, l, o, c);
  }
  mount(a) {
    (this.isSVGTag = bg(a.tagName)), super.mount(a);
  }
}
const jS = gf.length;
function Tg(i) {
  if (!i) return;
  if (!i.isControllingVariants) {
    const l = i.parent ? Tg(i.parent) || {} : {};
    return i.props.initial !== void 0 && (l.initial = i.props.initial), l;
  }
  const a = {};
  for (let l = 0; l < jS; l++) {
    const o = gf[l],
      c = i.props[o];
    (Ms(c) || c === !1) && (a[o] = c);
  }
  return a;
}
function Ag(i, a) {
  if (!Array.isArray(a)) return !1;
  const l = a.length;
  if (l !== i.length) return !1;
  for (let o = 0; o < l; o++) if (a[o] !== i[o]) return !1;
  return !0;
}
const zS = [...yf].reverse(),
  RS = yf.length;
function OS(i) {
  return (a) =>
    Promise.all(a.map(({ animation: l, options: o }) => Nb(i, l, o)));
}
function VS(i) {
  let a = OS(i),
    l = c0(),
    o = !0,
    c = !1;
  const h = (p) => (v, x) => {
    const S = Ai(i, x, p === "exit" ? i.presenceContext?.custom : void 0);
    if (S) {
      const { transition: w, transitionEnd: N, ...V } = S;
      v = { ...v, ...V, ...N };
    }
    return v;
  };
  function f(p) {
    a = p(i);
  }
  function m(p) {
    const { props: v } = i,
      x = Tg(i.parent) || {},
      S = [],
      w = new Set();
    let N = {},
      V = 1 / 0;
    for (let q = 0; q < RS; q++) {
      const X = zS[q],
        B = l[X],
        G = v[X] !== void 0 ? v[X] : x[X],
        Q = Ms(G),
        rt = X === p ? B.isActive : null;
      rt === !1 && (V = q);
      let et = G === x[X] && G !== v[X] && Q;
      if (
        (et && (o || c) && i.manuallyAnimateOnMount && (et = !1),
        (B.protectedKeys = { ...N }),
        (!B.isActive && rt === null) ||
          (!G && !B.prevProp) ||
          Eo(G) ||
          typeof G == "boolean")
      )
        continue;
      if (X === "exit" && B.isActive && rt !== !0) {
        B.prevResolvedValues && (N = { ...N, ...B.prevResolvedValues });
        continue;
      }
      const I = _S(B.prevProp, G);
      let at = I || (X === p && B.isActive && !et && Q) || (q > V && Q),
        tt = !1;
      const yt = Array.isArray(G) ? G : [G];
      let bt = yt.reduce(h(X), {});
      rt === !1 && (bt = {});
      const { prevResolvedValues: te = {} } = B,
        Xt = { ...te, ...bt },
        Lt = (K) => {
          (at = !0),
            w.has(K) && ((tt = !0), w.delete(K)),
            (B.needsAnimating[K] = !0);
          const ut = i.getValue(K);
          ut && (ut.liveStyle = !1);
        };
      for (const K in Xt) {
        const ut = bt[K],
          gt = te[K];
        if (N.hasOwnProperty(K)) continue;
        let E = !1;
        Nc(ut) && Nc(gt) ? (E = !Ag(ut, gt)) : (E = ut !== gt),
          E
            ? ut != null
              ? Lt(K)
              : w.add(K)
            : ut !== void 0 && w.has(K)
            ? Lt(K)
            : (B.protectedKeys[K] = !0);
      }
      (B.prevProp = G),
        (B.prevResolvedValues = bt),
        B.isActive && (N = { ...N, ...bt }),
        (o || c) && i.blockInitialAnimation && (at = !1);
      const R = et && I;
      at &&
        (!R || tt) &&
        S.push(
          ...yt.map((K) => {
            const ut = { type: X };
            if (
              typeof K == "string" &&
              (o || c) &&
              !R &&
              i.manuallyAnimateOnMount &&
              i.parent
            ) {
              const { parent: gt } = i,
                E = Ai(gt, K);
              if (gt.enteringChildren && E) {
                const { delayChildren: H } = E.transition || {};
                ut.delay = Zy(gt.enteringChildren, i, H);
              }
            }
            return { animation: K, options: ut };
          })
        );
    }
    if (w.size) {
      const q = {};
      if (typeof v.initial != "boolean") {
        const X = Ai(i, Array.isArray(v.initial) ? v.initial[0] : v.initial);
        X && X.transition && (q.transition = X.transition);
      }
      w.forEach((X) => {
        const B = i.getBaseTarget(X),
          G = i.getValue(X);
        G && (G.liveStyle = !0), (q[X] = B ?? null);
      }),
        S.push({ animation: q });
    }
    let Y = !!S.length;
    return (
      o &&
        (v.initial === !1 || v.initial === v.animate) &&
        !i.manuallyAnimateOnMount &&
        (Y = !1),
      (o = !1),
      (c = !1),
      Y ? a(S) : Promise.resolve()
    );
  }
  function y(p, v) {
    if (l[p].isActive === v) return Promise.resolve();
    i.variantChildren?.forEach((S) => S.animationState?.setActive(p, v)),
      (l[p].isActive = v);
    const x = m(p);
    for (const S in l) l[S].protectedKeys = {};
    return x;
  }
  return {
    animateChanges: m,
    setActive: y,
    setAnimateFunction: f,
    getState: () => l,
    reset: () => {
      (l = c0()), (c = !0);
    },
  };
}
function _S(i, a) {
  return typeof a == "string" ? a !== i : Array.isArray(a) ? !Ag(a, i) : !1;
}
function vi(i = !1) {
  return {
    isActive: i,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function c0() {
  return {
    animate: vi(!0),
    whileInView: vi(),
    whileHover: vi(),
    whileTap: vi(),
    whileDrag: vi(),
    whileFocus: vi(),
    exit: vi(),
  };
}
function Lc(i, a) {
  (i.min = a.min), (i.max = a.max);
}
function Qe(i, a) {
  Lc(i.x, a.x), Lc(i.y, a.y);
}
function f0(i, a) {
  (i.translate = a.translate),
    (i.scale = a.scale),
    (i.originPoint = a.originPoint),
    (i.origin = a.origin);
}
const Eg = 1e-4,
  BS = 1 - Eg,
  US = 1 + Eg,
  Mg = 0.01,
  HS = 0 - Mg,
  LS = 0 + Mg;
function fe(i) {
  return i.max - i.min;
}
function YS(i, a, l) {
  return Math.abs(i - a) <= l;
}
function h0(i, a, l, o = 0.5) {
  (i.origin = o),
    (i.originPoint = Vt(a.min, a.max, i.origin)),
    (i.scale = fe(l) / fe(a)),
    (i.translate = Vt(l.min, l.max, i.origin) - i.originPoint),
    ((i.scale >= BS && i.scale <= US) || isNaN(i.scale)) && (i.scale = 1),
    ((i.translate >= HS && i.translate <= LS) || isNaN(i.translate)) &&
      (i.translate = 0);
}
function Ss(i, a, l, o) {
  h0(i.x, a.x, l.x, o ? o.originX : void 0),
    h0(i.y, a.y, l.y, o ? o.originY : void 0);
}
function d0(i, a, l, o = 0) {
  const c = o ? Vt(l.min, l.max, o) : l.min;
  (i.min = c + a.min), (i.max = i.min + fe(a));
}
function qS(i, a, l, o) {
  d0(i.x, a.x, l.x, o?.x), d0(i.y, a.y, l.y, o?.y);
}
function m0(i, a, l, o = 0) {
  const c = o ? Vt(l.min, l.max, o) : l.min;
  (i.min = a.min - c), (i.max = i.min + fe(a));
}
function vo(i, a, l, o) {
  m0(i.x, a.x, l.x, o?.x), m0(i.y, a.y, l.y, o?.y);
}
function p0(i, a, l, o, c) {
  return (
    (i -= a), (i = go(i, 1 / l, o)), c !== void 0 && (i = go(i, 1 / c, o)), i
  );
}
function GS(i, a = 0, l = 1, o = 0.5, c, h = i, f = i) {
  if (
    (an.test(a) &&
      ((a = parseFloat(a)), (a = Vt(f.min, f.max, a / 100) - f.min)),
    typeof a != "number")
  )
    return;
  let m = Vt(h.min, h.max, o);
  i === h && (m -= a),
    (i.min = p0(i.min, a, l, m, c)),
    (i.max = p0(i.max, a, l, m, c));
}
function y0(i, a, [l, o, c], h, f) {
  GS(i, a[l], a[o], a[c], a.scale, h, f);
}
const XS = ["x", "scaleX", "originX"],
  FS = ["y", "scaleY", "originY"];
function g0(i, a, l, o) {
  y0(i.x, a, XS, l ? l.x : void 0, o ? o.x : void 0),
    y0(i.y, a, FS, l ? l.y : void 0, o ? o.y : void 0);
}
function v0(i) {
  return i.translate === 0 && i.scale === 1;
}
function wg(i) {
  return v0(i.x) && v0(i.y);
}
function x0(i, a) {
  return i.min === a.min && i.max === a.max;
}
function ZS(i, a) {
  return x0(i.x, a.x) && x0(i.y, a.y);
}
function b0(i, a) {
  return (
    Math.round(i.min) === Math.round(a.min) &&
    Math.round(i.max) === Math.round(a.max)
  );
}
function Cg(i, a) {
  return b0(i.x, a.x) && b0(i.y, a.y);
}
function S0(i) {
  return fe(i.x) / fe(i.y);
}
function T0(i, a) {
  return (
    i.translate === a.translate &&
    i.scale === a.scale &&
    i.originPoint === a.originPoint
  );
}
function en(i) {
  return [i("x"), i("y")];
}
function QS(i, a, l) {
  let o = "";
  const c = i.x.translate / a.x,
    h = i.y.translate / a.y,
    f = l?.z || 0;
  if (
    ((c || h || f) && (o = `translate3d(${c}px, ${h}px, ${f}px) `),
    (a.x !== 1 || a.y !== 1) && (o += `scale(${1 / a.x}, ${1 / a.y}) `),
    l)
  ) {
    const {
      transformPerspective: p,
      rotate: v,
      rotateX: x,
      rotateY: S,
      skewX: w,
      skewY: N,
    } = l;
    p && (o = `perspective(${p}px) ${o}`),
      v && (o += `rotate(${v}deg) `),
      x && (o += `rotateX(${x}deg) `),
      S && (o += `rotateY(${S}deg) `),
      w && (o += `skewX(${w}deg) `),
      N && (o += `skewY(${N}deg) `);
  }
  const m = i.x.scale * a.x,
    y = i.y.scale * a.y;
  return (m !== 1 || y !== 1) && (o += `scale(${m}, ${y})`), o || "none";
}
const Dg = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomLeftRadius",
    "borderBottomRightRadius",
  ],
  KS = Dg.length,
  A0 = (i) => (typeof i == "string" ? parseFloat(i) : i),
  E0 = (i) => typeof i == "number" || J.test(i);
function kS(i, a, l, o, c, h) {
  c
    ? ((i.opacity = Vt(0, l.opacity ?? 1, JS(o))),
      (i.opacityExit = Vt(a.opacity ?? 1, 0, PS(o))))
    : h && (i.opacity = Vt(a.opacity ?? 1, l.opacity ?? 1, o));
  for (let f = 0; f < KS; f++) {
    const m = Dg[f];
    let y = M0(a, m),
      p = M0(l, m);
    if (y === void 0 && p === void 0) continue;
    y || (y = 0),
      p || (p = 0),
      y === 0 || p === 0 || E0(y) === E0(p)
        ? ((i[m] = Math.max(Vt(A0(y), A0(p), o), 0)),
          (an.test(p) || an.test(y)) && (i[m] += "%"))
        : (i[m] = p);
  }
  (a.rotate || l.rotate) && (i.rotate = Vt(a.rotate || 0, l.rotate || 0, o));
}
function M0(i, a) {
  return i[a] !== void 0 ? i[a] : i.borderRadius;
}
const JS = Ng(0, 0.5, vy),
  PS = Ng(0.5, 0.95, xe);
function Ng(i, a, l) {
  return (o) => (o < i ? 0 : o > a ? 1 : l(ma(i, a, o)));
}
function WS(i, a, l) {
  const o = le(i) ? i : ke(i);
  return o.start(rf("", o, a, l)), o.animation;
}
function ws(i, a, l, o = { passive: !0 }) {
  return i.addEventListener(a, l, o), () => i.removeEventListener(a, l);
}
const $S = (i, a) => i.depth - a.depth;
class IS {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(a) {
    Zc(this.children, a), (this.isDirty = !0);
  }
  remove(a) {
    co(this.children, a), (this.isDirty = !0);
  }
  forEach(a) {
    this.isDirty && this.children.sort($S),
      (this.isDirty = !1),
      this.children.forEach(a);
  }
}
function tT(i, a) {
  const l = ce.now(),
    o = ({ timestamp: c }) => {
      const h = c - l;
      h >= a && (Ge(o), i(h - a));
    };
  return xt.setup(o, !0), () => Ge(o);
}
function ro(i) {
  return le(i) ? i.get() : i;
}
class eT {
  constructor() {
    this.members = [];
  }
  add(a) {
    Zc(this.members, a);
    for (let l = this.members.length - 1; l >= 0; l--) {
      const o = this.members[l];
      if (o === a || o === this.lead || o === this.prevLead) continue;
      const c = o.instance;
      (!c || c.isConnected === !1) &&
        !o.snapshot &&
        (co(this.members, o), o.unmount());
    }
    a.scheduleRender();
  }
  remove(a) {
    if (
      (co(this.members, a),
      a === this.prevLead && (this.prevLead = void 0),
      a === this.lead)
    ) {
      const l = this.members[this.members.length - 1];
      l && this.promote(l);
    }
  }
  relegate(a) {
    for (let l = this.members.indexOf(a) - 1; l >= 0; l--) {
      const o = this.members[l];
      if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(a, l) {
    const o = this.lead;
    if (a !== o && ((this.prevLead = o), (this.lead = a), a.show(), o)) {
      o.updateSnapshot(), a.scheduleRender();
      const { layoutDependency: c } = o.options,
        { layoutDependency: h } = a.options;
      (c === void 0 || c !== h) &&
        ((a.resumeFrom = o),
        l && (o.preserveOpacity = !0),
        o.snapshot &&
          ((a.snapshot = o.snapshot),
          (a.snapshot.latestValues = o.animationValues || o.latestValues)),
        a.root?.isUpdating && (a.isLayoutDirty = !0)),
        a.options.crossfade === !1 && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((a) => {
      a.options.onExitComplete?.(), a.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((a) => a.instance && a.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const uo = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  lc = ["", "X", "Y", "Z"],
  nT = 1e3;
let iT = 0;
function oc(i, a, l, o) {
  const { latestValues: c } = a;
  c[i] && ((l[i] = c[i]), a.setStaticValue(i, 0), o && (o[i] = 0));
}
function jg(i) {
  if (((i.hasCheckedOptimisedAppear = !0), i.root === i)) return;
  const { visualElement: a } = i.options;
  if (!a) return;
  const l = Py(a);
  if (window.MotionHasOptimisedAnimation(l, "transform")) {
    const { layout: c, layoutId: h } = i.options;
    window.MotionCancelOptimisedAnimation(l, "transform", xt, !(c || h));
  }
  const { parent: o } = i;
  o && !o.hasCheckedOptimisedAppear && jg(o);
}
function zg({
  attachResizeListener: i,
  defaultParent: a,
  measureScroll: l,
  checkIsScrollRoot: o,
  resetTransform: c,
}) {
  return class {
    constructor(f = {}, m = a?.()) {
      (this.id = iT++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(lT),
            this.nodes.forEach(hT),
            this.nodes.forEach(dT),
            this.nodes.forEach(oT);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = f),
        (this.root = m ? m.root || m : this),
        (this.path = m ? [...m.path, m] : []),
        (this.parent = m),
        (this.depth = m ? m.depth + 1 : 0);
      for (let y = 0; y < this.path.length; y++)
        this.path[y].shouldResetTransform = !0;
      this.root === this && (this.nodes = new IS());
    }
    addEventListener(f, m) {
      return (
        this.eventHandlers.has(f) || this.eventHandlers.set(f, new Qc()),
        this.eventHandlers.get(f).add(m)
      );
    }
    notifyListeners(f, ...m) {
      const y = this.eventHandlers.get(f);
      y && y.notify(...m);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    mount(f) {
      if (this.instance) return;
      (this.isSVG = pf(f) && !aS(f)), (this.instance = f);
      const { layoutId: m, layout: y, visualElement: p } = this.options;
      if (
        (p && !p.current && p.mount(f),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (y || m) && (this.isLayoutDirty = !0),
        i)
      ) {
        let v,
          x = 0;
        const S = () => (this.root.updateBlockedByResize = !1);
        xt.read(() => {
          x = window.innerWidth;
        }),
          i(f, () => {
            const w = window.innerWidth;
            w !== x &&
              ((x = w),
              (this.root.updateBlockedByResize = !0),
              v && v(),
              (v = tT(S, 250)),
              uo.hasAnimatedSinceResize &&
                ((uo.hasAnimatedSinceResize = !1), this.nodes.forEach(D0)));
          });
      }
      m && this.root.registerSharedNode(m, this),
        this.options.animate !== !1 &&
          p &&
          (m || y) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: v,
              hasLayoutChanged: x,
              hasRelativeLayoutChanged: S,
              layout: w,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const N =
                  this.options.transition || p.getDefaultTransition() || vT,
                { onLayoutAnimationStart: V, onLayoutAnimationComplete: Y } =
                  p.getProps(),
                q = !this.targetLayout || !Cg(this.targetLayout, w),
                X = !x && S;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                X ||
                (x && (q || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const B = { ...of(N, "layout"), onPlay: V, onComplete: Y };
                (p.shouldReduceMotion || this.options.layoutRoot) &&
                  ((B.delay = 0), (B.type = !1)),
                  this.startAnimation(B),
                  this.setAnimationOrigin(v, X);
              } else
                x || D0(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = w;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Ge(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(mT),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          jg(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let v = 0; v < this.path.length; v++) {
        const x = this.path[v];
        (x.shouldResetTransform = !0),
          (typeof x.latestValues.x == "string" ||
            typeof x.latestValues.y == "string") &&
            (x.isLayoutDirty = !0),
          x.updateScroll("snapshot"),
          x.options.layoutRoot && x.willUpdate(!1);
      }
      const { layoutId: m, layout: y } = this.options;
      if (m === void 0 && !y) return;
      const p = this.getTransformTemplate();
      (this.prevTransformTemplateValue = p ? p(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        f && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        const y = this.updateBlockedByResize;
        this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          y && this.nodes.forEach(uT),
          this.nodes.forEach(w0);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(C0);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(cT),
            this.nodes.forEach(fT),
            this.nodes.forEach(aT),
            this.nodes.forEach(sT))
          : this.nodes.forEach(C0),
        this.clearAllSnapshots();
      const m = ce.now();
      (It.delta = Pe(0, 1e3 / 60, m - It.timestamp)),
        (It.timestamp = m),
        (It.isProcessing = !0),
        $u.update.process(It),
        $u.preRender.process(It),
        $u.render.process(It),
        (It.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), df.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(rT), this.sharedNodes.forEach(pT);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        xt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      xt.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !fe(this.snapshot.measuredBox.x) &&
          !fe(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let y = 0; y < this.path.length; y++) this.path[y].updateScroll();
      const f = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        this.layoutCorrected || (this.layoutCorrected = Pt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: m } = this.options;
      m &&
        m.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          f ? f.layoutBox : void 0
        );
    }
    updateScroll(f = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === f &&
          (m = !1),
        m && this.instance)
      ) {
        const y = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: f,
          isRoot: y,
          offset: l(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : y,
        };
      }
    }
    resetTransform() {
      if (!c) return;
      const f =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        m = this.projectionDelta && !wg(this.projectionDelta),
        y = this.getTransformTemplate(),
        p = y ? y(this.latestValues, "") : void 0,
        v = p !== this.prevTransformTemplateValue;
      f &&
        this.instance &&
        (m || xi(this.latestValues) || v) &&
        (c(this.instance, p),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(f = !0) {
      const m = this.measurePageBox();
      let y = this.removeElementScroll(m);
      return (
        f && (y = this.removeTransform(y)),
        xT(y),
        {
          animationId: this.root.animationId,
          measuredBox: m,
          layoutBox: y,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: f } = this.options;
      if (!f) return Pt();
      const m = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(bT))) {
        const { scroll: p } = this.root;
        p && (nn(m.x, p.offset.x), nn(m.y, p.offset.y));
      }
      return m;
    }
    removeElementScroll(f) {
      const m = Pt();
      if ((Qe(m, f), this.scroll?.wasRoot)) return m;
      for (let y = 0; y < this.path.length; y++) {
        const p = this.path[y],
          { scroll: v, options: x } = p;
        p !== this.root &&
          v &&
          x.layoutScroll &&
          (v.wasRoot && Qe(m, f), nn(m.x, v.offset.x), nn(m.y, v.offset.y));
      }
      return m;
    }
    applyTransform(f, m = !1, y) {
      const p = y || Pt();
      Qe(p, f);
      for (let v = 0; v < this.path.length; v++) {
        const x = this.path[v];
        !m &&
          x.options.layoutScroll &&
          x.scroll &&
          x !== x.root &&
          (nn(p.x, -x.scroll.offset.x), nn(p.y, -x.scroll.offset.y)),
          xi(x.latestValues) && oo(p, x.latestValues, x.layout?.layoutBox);
      }
      return (
        xi(this.latestValues) &&
          oo(p, this.latestValues, this.layout?.layoutBox),
        p
      );
    }
    removeTransform(f) {
      const m = Pt();
      Qe(m, f);
      for (let y = 0; y < this.path.length; y++) {
        const p = this.path[y];
        if (!xi(p.latestValues)) continue;
        let v;
        p.instance &&
          (Bc(p.latestValues) && p.updateSnapshot(),
          (v = Pt()),
          Qe(v, p.measurePageBox())),
          g0(m, p.latestValues, p.snapshot?.layoutBox, v);
      }
      return xi(this.latestValues) && g0(m, this.latestValues), m;
    }
    setTargetDelta(f) {
      (this.targetDelta = f),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(f) {
      this.options = {
        ...this.options,
        ...f,
        crossfade: f.crossfade !== void 0 ? f.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== It.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      const m = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = m.isSharedProjectionDirty);
      const y = !!this.resumingFrom || this !== m;
      if (
        !(
          f ||
          (y && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: v, layoutId: x } = this.options;
      if (!this.layout || !(v || x)) return;
      this.resolvedRelativeTargetAt = It.timestamp;
      const S = this.getClosestProjectingParent();
      S &&
        this.linkedParentVersion !== S.layoutVersion &&
        !S.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (this.options.layoutAnchor !== !1 && S && S.layout
            ? this.createRelativeTarget(
                S,
                this.layout.layoutBox,
                S.layout.layoutBox
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Pt()), (this.targetWithTransforms = Pt())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              qS(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0
              ))
            : this.targetDelta
            ? (this.resumingFrom
                ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                : Qe(this.target, this.layout.layoutBox),
              mg(this.target, this.targetDelta))
            : Qe(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            S &&
            !!S.resumingFrom == !!this.resumingFrom &&
            !S.options.layoutScroll &&
            S.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(S, this.target, S.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Bc(this.parent.latestValues) ||
          dg(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(f, m, y) {
      (this.relativeParent = f),
        (this.linkedParentVersion = f.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Pt()),
        (this.relativeTargetOrigin = Pt()),
        vo(
          this.relativeTargetOrigin,
          m,
          y,
          this.options.layoutAnchor || void 0
        ),
        Qe(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const f = this.getLead(),
        m = !!this.resumingFrom || this !== f;
      let y = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (y = !1),
        m &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (y = !1),
        this.resolvedRelativeTargetAt === It.timestamp && (y = !1),
        y)
      )
        return;
      const { layout: p, layoutId: v } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(p || v))
      )
        return;
      Qe(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x,
        S = this.treeScale.y;
      yS(this.layoutCorrected, this.treeScale, this.path, m),
        f.layout &&
          !f.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((f.target = f.layout.layoutBox), (f.targetWithTransforms = Pt()));
      const { target: w } = f;
      if (!w) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (f0(this.prevProjectionDelta.x, this.projectionDelta.x),
          f0(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Ss(this.projectionDelta, this.layoutCorrected, w, this.latestValues),
        (this.treeScale.x !== x ||
          this.treeScale.y !== S ||
          !T0(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !T0(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", w));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      if ((this.options.visualElement?.scheduleRender(), f)) {
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = ha()),
        (this.projectionDelta = ha()),
        (this.projectionDeltaWithTransform = ha());
    }
    setAnimationOrigin(f, m = !1) {
      const y = this.snapshot,
        p = y ? y.latestValues : {},
        v = { ...this.latestValues },
        x = ha();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !m);
      const S = Pt(),
        w = y ? y.source : void 0,
        N = this.layout ? this.layout.source : void 0,
        V = w !== N,
        Y = this.getStack(),
        q = !Y || Y.members.length <= 1,
        X = !!(V && !q && this.options.crossfade === !0 && !this.path.some(gT));
      this.animationProgress = 0;
      let B;
      (this.mixTargetDelta = (G) => {
        const Q = G / 1e3;
        N0(x.x, f.x, Q),
          N0(x.y, f.y, Q),
          this.setTargetDelta(x),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (vo(
              S,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0
            ),
            yT(this.relativeTarget, this.relativeTargetOrigin, S, Q),
            B && ZS(this.relativeTarget, B) && (this.isProjectionDirty = !1),
            B || (B = Pt()),
            Qe(B, this.relativeTarget)),
          V &&
            ((this.animationValues = v), kS(v, p, this.latestValues, Q, X, q)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = Q);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (Ge(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = xt.update(() => {
          (uo.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = ke(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = WS(this.motionValue, [0, 1e3], {
              ...f,
              velocity: 0,
              isSync: !0,
              onUpdate: (m) => {
                this.mixTargetDelta(m), f.onUpdate && f.onUpdate(m);
              },
              onStop: () => {},
              onComplete: () => {
                f.onComplete && f.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const f = this.getStack();
      f && f.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(nT),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let {
        targetWithTransforms: m,
        target: y,
        layout: p,
        latestValues: v,
      } = f;
      if (!(!m || !y || !p)) {
        if (
          this !== f &&
          this.layout &&
          p &&
          Rg(this.options.animationType, this.layout.layoutBox, p.layoutBox)
        ) {
          y = this.target || Pt();
          const x = fe(this.layout.layoutBox.x);
          (y.x.min = f.target.x.min), (y.x.max = y.x.min + x);
          const S = fe(this.layout.layoutBox.y);
          (y.y.min = f.target.y.min), (y.y.max = y.y.min + S);
        }
        Qe(m, y),
          oo(m, v),
          Ss(this.projectionDeltaWithTransform, this.layoutCorrected, m, v);
      }
    }
    registerSharedNode(f, m) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new eT()),
        this.sharedNodes.get(f).add(m);
      const p = m.options.initialPromotionConfig;
      m.promote({
        transition: p ? p.transition : void 0,
        preserveFollowOpacity:
          p && p.shouldPreserveFollowOpacity
            ? p.shouldPreserveFollowOpacity(m)
            : void 0,
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f) return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: m, preserveFollowOpacity: y } = {}) {
      const p = this.getStack();
      p && p.promote(this, y),
        f && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        m && this.setOptions({ transition: m });
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f) return;
      let m = !1;
      const { latestValues: y } = f;
      if (
        ((y.z ||
          y.rotate ||
          y.rotateX ||
          y.rotateY ||
          y.rotateZ ||
          y.skewX ||
          y.skewY) &&
          (m = !0),
        !m)
      )
        return;
      const p = {};
      y.z && oc("z", f, p, this.animationValues);
      for (let v = 0; v < lc.length; v++)
        oc(`rotate${lc[v]}`, f, p, this.animationValues),
          oc(`skew${lc[v]}`, f, p, this.animationValues);
      f.render();
      for (const v in p)
        f.setStaticValue(v, p[v]),
          this.animationValues && (this.animationValues[v] = p[v]);
      f.scheduleRender();
    }
    applyProjectionStyles(f, m) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        f.visibility = "hidden";
        return;
      }
      const y = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (f.visibility = ""),
          (f.opacity = ""),
          (f.pointerEvents = ro(m?.pointerEvents) || ""),
          (f.transform = y ? y(this.latestValues, "") : "none");
        return;
      }
      const p = this.getLead();
      if (!this.projectionDelta || !this.layout || !p.target) {
        this.options.layoutId &&
          ((f.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (f.pointerEvents = ro(m?.pointerEvents) || "")),
          this.hasProjected &&
            !xi(this.latestValues) &&
            ((f.transform = y ? y({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      f.visibility = "";
      const v = p.animationValues || p.latestValues;
      this.applyTransformsToTarget();
      let x = QS(this.projectionDeltaWithTransform, this.treeScale, v);
      y && (x = y(v, x)), (f.transform = x);
      const { x: S, y: w } = this.projectionDelta;
      (f.transformOrigin = `${S.origin * 100}% ${w.origin * 100}% 0`),
        p.animationValues
          ? (f.opacity =
              p === this
                ? v.opacity ?? this.latestValues.opacity ?? 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : v.opacityExit)
          : (f.opacity =
              p === this
                ? v.opacity !== void 0
                  ? v.opacity
                  : ""
                : v.opacityExit !== void 0
                ? v.opacityExit
                : 0);
      for (const N in Hc) {
        if (v[N] === void 0) continue;
        const { correct: V, applyTo: Y, isCSSVariable: q } = Hc[N],
          X = x === "none" ? v[N] : V(v[N], p);
        if (Y) {
          const B = Y.length;
          for (let G = 0; G < B; G++) f[Y[G]] = X;
        } else
          q ? (this.options.visualElement.renderState.vars[N] = X) : (f[N] = X);
      }
      this.options.layoutId &&
        (f.pointerEvents = p === this ? ro(m?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()),
        this.root.nodes.forEach(w0),
        this.root.sharedNodes.clear();
    }
  };
}
function aT(i) {
  i.updateLayout();
}
function sT(i) {
  const a = i.resumeFrom?.snapshot || i.snapshot;
  if (i.isLead() && i.layout && a && i.hasListeners("didUpdate")) {
    const { layoutBox: l, measuredBox: o } = i.layout,
      { animationType: c } = i.options,
      h = a.source !== i.layout.source;
    if (c === "size")
      en((v) => {
        const x = h ? a.measuredBox[v] : a.layoutBox[v],
          S = fe(x);
        (x.min = l[v].min), (x.max = x.min + S);
      });
    else if (c === "x" || c === "y") {
      const v = c === "x" ? "y" : "x";
      Lc(h ? a.measuredBox[v] : a.layoutBox[v], l[v]);
    } else
      Rg(c, a.layoutBox, l) &&
        en((v) => {
          const x = h ? a.measuredBox[v] : a.layoutBox[v],
            S = fe(l[v]);
          (x.max = x.min + S),
            i.relativeTarget &&
              !i.currentAnimation &&
              ((i.isProjectionDirty = !0),
              (i.relativeTarget[v].max = i.relativeTarget[v].min + S));
        });
    const f = ha();
    Ss(f, l, a.layoutBox);
    const m = ha();
    h ? Ss(m, i.applyTransform(o, !0), a.measuredBox) : Ss(m, l, a.layoutBox);
    const y = !wg(f);
    let p = !1;
    if (!i.resumeFrom) {
      const v = i.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: x, layout: S } = v;
        if (x && S) {
          const w = i.options.layoutAnchor || void 0,
            N = Pt();
          vo(N, a.layoutBox, x.layoutBox, w);
          const V = Pt();
          vo(V, l, S.layoutBox, w),
            Cg(N, V) || (p = !0),
            v.options.layoutRoot &&
              ((i.relativeTarget = V),
              (i.relativeTargetOrigin = N),
              (i.relativeParent = v));
        }
      }
    }
    i.notifyListeners("didUpdate", {
      layout: l,
      snapshot: a,
      delta: m,
      layoutDelta: f,
      hasLayoutChanged: y,
      hasRelativeLayoutChanged: p,
    });
  } else if (i.isLead()) {
    const { onExitComplete: l } = i.options;
    l && l();
  }
  i.options.transition = void 0;
}
function lT(i) {
  i.parent &&
    (i.isProjecting() || (i.isProjectionDirty = i.parent.isProjectionDirty),
    i.isSharedProjectionDirty ||
      (i.isSharedProjectionDirty = !!(
        i.isProjectionDirty ||
        i.parent.isProjectionDirty ||
        i.parent.isSharedProjectionDirty
      )),
    i.isTransformDirty || (i.isTransformDirty = i.parent.isTransformDirty));
}
function oT(i) {
  i.isProjectionDirty = i.isSharedProjectionDirty = i.isTransformDirty = !1;
}
function rT(i) {
  i.clearSnapshot();
}
function w0(i) {
  i.clearMeasurements();
}
function uT(i) {
  (i.isLayoutDirty = !0), i.updateLayout();
}
function C0(i) {
  i.isLayoutDirty = !1;
}
function cT(i) {
  i.isAnimationBlocked &&
    i.layout &&
    !i.isLayoutDirty &&
    ((i.snapshot = i.layout), (i.isLayoutDirty = !0));
}
function fT(i) {
  const { visualElement: a } = i.options;
  a && a.getProps().onBeforeLayoutMeasure && a.notify("BeforeLayoutMeasure"),
    i.resetTransform();
}
function D0(i) {
  i.finishAnimation(),
    (i.targetDelta = i.relativeTarget = i.target = void 0),
    (i.isProjectionDirty = !0);
}
function hT(i) {
  i.resolveTargetDelta();
}
function dT(i) {
  i.calcProjection();
}
function mT(i) {
  i.resetSkewAndRotation();
}
function pT(i) {
  i.removeLeadSnapshot();
}
function N0(i, a, l) {
  (i.translate = Vt(a.translate, 0, l)),
    (i.scale = Vt(a.scale, 1, l)),
    (i.origin = a.origin),
    (i.originPoint = a.originPoint);
}
function j0(i, a, l, o) {
  (i.min = Vt(a.min, l.min, o)), (i.max = Vt(a.max, l.max, o));
}
function yT(i, a, l, o) {
  j0(i.x, a.x, l.x, o), j0(i.y, a.y, l.y, o);
}
function gT(i) {
  return i.animationValues && i.animationValues.opacityExit !== void 0;
}
const vT = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  z0 = (i) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(i),
  R0 = z0("applewebkit/") && !z0("chrome/") ? Math.round : xe;
function O0(i) {
  (i.min = R0(i.min)), (i.max = R0(i.max));
}
function xT(i) {
  O0(i.x), O0(i.y);
}
function Rg(i, a, l) {
  return (
    i === "position" || (i === "preserve-aspect" && !YS(S0(a), S0(l), 0.2))
  );
}
function bT(i) {
  return i !== i.root && i.scroll?.wasRoot;
}
const ST = zg({
    attachResizeListener: (i, a) => ws(i, "resize", a),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  rc = { current: void 0 },
  Og = zg({
    measureScroll: (i) => ({ x: i.scrollLeft, y: i.scrollTop }),
    defaultParent: () => {
      if (!rc.current) {
        const i = new ST({});
        i.mount(window), i.setOptions({ layoutScroll: !0 }), (rc.current = i);
      }
      return rc.current;
    },
    resetTransform: (i, a) => {
      i.style.transform = a !== void 0 ? a : "none";
    },
    checkIsScrollRoot: (i) => window.getComputedStyle(i).position === "fixed",
  }),
  wo = L.createContext({
    transformPagePoint: (i) => i,
    isStatic: !1,
    reducedMotion: "never",
  });
function V0(i, a) {
  if (typeof i == "function") return i(a);
  i != null && (i.current = a);
}
function TT(...i) {
  return (a) => {
    let l = !1;
    const o = i.map((c) => {
      const h = V0(c, a);
      return !l && typeof h == "function" && (l = !0), h;
    });
    if (l)
      return () => {
        for (let c = 0; c < o.length; c++) {
          const h = o[c];
          typeof h == "function" ? h() : V0(i[c], null);
        }
      };
  };
}
function AT(...i) {
  return L.useCallback(TT(...i), i);
}
class ET extends L.Component {
  getSnapshotBeforeUpdate(a) {
    const l = this.props.childRef.current;
    if (
      bs(l) &&
      a.isPresent &&
      !this.props.isPresent &&
      this.props.pop !== !1
    ) {
      const o = l.offsetParent,
        c = (bs(o) && o.offsetWidth) || 0,
        h = (bs(o) && o.offsetHeight) || 0,
        f = getComputedStyle(l),
        m = this.props.sizeRef.current;
      (m.height = parseFloat(f.height)),
        (m.width = parseFloat(f.width)),
        (m.top = l.offsetTop),
        (m.left = l.offsetLeft),
        (m.right = c - m.width - m.left),
        (m.bottom = h - m.height - m.top);
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function MT({
  children: i,
  isPresent: a,
  anchorX: l,
  anchorY: o,
  root: c,
  pop: h,
}) {
  const f = L.useId(),
    m = L.useRef(null),
    y = L.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: p } = L.useContext(wo),
    v = i.props?.ref ?? i?.ref,
    x = AT(m, v);
  return (
    L.useInsertionEffect(() => {
      const {
        width: S,
        height: w,
        top: N,
        left: V,
        right: Y,
        bottom: q,
      } = y.current;
      if (a || h === !1 || !m.current || !S || !w) return;
      const X = l === "left" ? `left: ${V}` : `right: ${Y}`,
        B = o === "bottom" ? `bottom: ${q}` : `top: ${N}`;
      m.current.dataset.motionPopId = f;
      const G = document.createElement("style");
      p && (G.nonce = p);
      const Q = c ?? document.head;
      return (
        Q.appendChild(G),
        G.sheet &&
          G.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${w}px !important;
            ${X}px !important;
            ${B}px !important;
          }
        `),
        () => {
          m.current?.removeAttribute("data-motion-pop-id"),
            Q.contains(G) && Q.removeChild(G);
        }
      );
    }, [a]),
    b.jsx(ET, {
      isPresent: a,
      childRef: m,
      sizeRef: y,
      pop: h,
      children: h === !1 ? i : L.cloneElement(i, { ref: x }),
    })
  );
}
const wT = ({
  children: i,
  initial: a,
  isPresent: l,
  onExitComplete: o,
  custom: c,
  presenceAffectsLayout: h,
  mode: f,
  anchorX: m,
  anchorY: y,
  root: p,
}) => {
  const v = Pn(CT),
    x = L.useId();
  let S = !0,
    w = L.useMemo(
      () => (
        (S = !1),
        {
          id: x,
          initial: a,
          isPresent: l,
          custom: c,
          onExitComplete: (N) => {
            v.set(N, !0);
            for (const V of v.values()) if (!V) return;
            o && o();
          },
          register: (N) => (v.set(N, !1), () => v.delete(N)),
        }
      ),
      [l, v, o]
    );
  return (
    h && S && (w = { ...w }),
    L.useMemo(() => {
      v.forEach((N, V) => v.set(V, !1));
    }, [l]),
    L.useEffect(() => {
      !l && !v.size && o && o();
    }, [l]),
    (i = b.jsx(MT, {
      pop: f === "popLayout",
      isPresent: l,
      anchorX: m,
      anchorY: y,
      root: p,
      children: i,
    })),
    b.jsx(To.Provider, { value: w, children: i })
  );
};
function CT() {
  return new Map();
}
function Vg(i = !0) {
  const a = L.useContext(To);
  if (a === null) return [!0, null];
  const { isPresent: l, onExitComplete: o, register: c } = a,
    h = L.useId();
  L.useEffect(() => {
    if (i) return c(h);
  }, [i]);
  const f = L.useCallback(() => i && o && o(h), [h, o, i]);
  return !l && o ? [!1, f] : [!0];
}
const Wl = (i) => i.key || "";
function _0(i) {
  const a = [];
  return (
    L.Children.forEach(i, (l) => {
      L.isValidElement(l) && a.push(l);
    }),
    a
  );
}
const _g = ({
    children: i,
    custom: a,
    initial: l = !0,
    onExitComplete: o,
    presenceAffectsLayout: c = !0,
    mode: h = "sync",
    propagate: f = !1,
    anchorX: m = "left",
    anchorY: y = "top",
    root: p,
  }) => {
    const [v, x] = Vg(f),
      S = L.useMemo(() => _0(i), [i]),
      w = f && !v ? [] : S.map(Wl),
      N = L.useRef(!0),
      V = L.useRef(S),
      Y = Pn(() => new Map()),
      q = L.useRef(new Set()),
      [X, B] = L.useState(S),
      [G, Q] = L.useState(S);
    So(() => {
      (N.current = !1), (V.current = S);
      for (let I = 0; I < G.length; I++) {
        const at = Wl(G[I]);
        w.includes(at)
          ? (Y.delete(at), q.current.delete(at))
          : Y.get(at) !== !0 && Y.set(at, !1);
      }
    }, [G, w.length, w.join("-")]);
    const rt = [];
    if (S !== X) {
      let I = [...S];
      for (let at = 0; at < G.length; at++) {
        const tt = G[at],
          yt = Wl(tt);
        w.includes(yt) || (I.splice(at, 0, tt), rt.push(tt));
      }
      return h === "wait" && rt.length && (I = rt), Q(_0(I)), B(S), null;
    }
    const { forceRender: et } = L.useContext(Fc);
    return b.jsx(b.Fragment, {
      children: G.map((I) => {
        const at = Wl(I),
          tt = f && !v ? !1 : S === G || w.includes(at),
          yt = () => {
            if (q.current.has(at)) return;
            if (Y.has(at)) q.current.add(at), Y.set(at, !0);
            else return;
            let bt = !0;
            Y.forEach((te) => {
              te || (bt = !1);
            }),
              bt && (et?.(), Q(V.current), f && x?.(), o && o());
          };
        return b.jsx(
          wT,
          {
            isPresent: tt,
            initial: !N.current || l ? void 0 : !1,
            custom: a,
            presenceAffectsLayout: c,
            mode: h,
            root: p,
            onExitComplete: tt ? void 0 : yt,
            anchorX: m,
            anchorY: y,
            children: I,
          },
          at
        );
      }),
    });
  },
  Bg = L.createContext({ strict: !1 }),
  B0 = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let U0 = !1;
function DT() {
  if (U0) return;
  const i = {};
  for (const a in B0) i[a] = { isEnabled: (l) => B0[a].some((o) => !!l[o]) };
  cg(i), (U0 = !0);
}
function Ug() {
  return DT(), hS();
}
function NT(i) {
  const a = Ug();
  for (const l in i) a[l] = { ...a[l], ...i[l] };
  cg(a);
}
const jT = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function xo(i) {
  return (
    i.startsWith("while") ||
    (i.startsWith("drag") && i !== "draggable") ||
    i.startsWith("layout") ||
    i.startsWith("onTap") ||
    i.startsWith("onPan") ||
    i.startsWith("onLayout") ||
    jT.has(i)
  );
}
let Hg = (i) => !xo(i);
function zT(i) {
  typeof i == "function" && (Hg = (a) => (a.startsWith("on") ? !xo(a) : i(a)));
}
try {
  zT(require("@emotion/is-prop-valid").default);
} catch {}
function RT(i, a, l) {
  const o = {};
  for (const c in i)
    (c === "values" && typeof i.values == "object") ||
      le(i[c]) ||
      ((Hg(c) ||
        (l === !0 && xo(c)) ||
        (!a && !xo(c)) ||
        (i.draggable && c.startsWith("onDrag"))) &&
        (o[c] = i[c]));
  return o;
}
const Co = L.createContext({});
function OT(i, a) {
  if (Mo(i)) {
    const { initial: l, animate: o } = i;
    return {
      initial: l === !1 || Ms(l) ? l : void 0,
      animate: Ms(o) ? o : void 0,
    };
  }
  return i.inherit !== !1 ? a : {};
}
function VT(i) {
  const { initial: a, animate: l } = OT(i, L.useContext(Co));
  return L.useMemo(() => ({ initial: a, animate: l }), [H0(a), H0(l)]);
}
function H0(i) {
  return Array.isArray(i) ? i.join(" ") : i;
}
const bf = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Lg(i, a, l) {
  for (const o in a) !le(a[o]) && !gg(o, l) && (i[o] = a[o]);
}
function _T({ transformTemplate: i }, a) {
  return L.useMemo(() => {
    const l = bf();
    return vf(l, a, i), Object.assign({}, l.vars, l.style);
  }, [a]);
}
function BT(i, a) {
  const l = i.style || {},
    o = {};
  return Lg(o, l, i), Object.assign(o, _T(i, a)), o;
}
function UT(i, a) {
  const l = {},
    o = BT(i, a);
  return (
    i.drag &&
      i.dragListener !== !1 &&
      ((l.draggable = !1),
      (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
      (o.touchAction =
        i.drag === !0 ? "none" : `pan-${i.drag === "x" ? "y" : "x"}`)),
    i.tabIndex === void 0 &&
      (i.onTap || i.onTapStart || i.whileTap) &&
      (l.tabIndex = 0),
    (l.style = o),
    l
  );
}
const Yg = () => ({ ...bf(), attrs: {} });
function HT(i, a, l, o) {
  const c = L.useMemo(() => {
    const h = Yg();
    return (
      vg(h, a, bg(o), i.transformTemplate, i.style),
      { ...h.attrs, style: { ...h.style } }
    );
  }, [a]);
  if (i.style) {
    const h = {};
    Lg(h, i.style, i), (c.style = { ...h, ...c.style });
  }
  return c;
}
const LT = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Sf(i) {
  return typeof i != "string" || i.includes("-")
    ? !1
    : !!(LT.indexOf(i) > -1 || /[A-Z]/u.test(i));
}
function YT(i, a, l, { latestValues: o }, c, h = !1, f) {
  const y = (f ?? Sf(i) ? HT : UT)(a, o, c, i),
    p = RT(a, typeof i == "string", h),
    v = i !== L.Fragment ? { ...p, ...y, ref: l } : {},
    { children: x } = a,
    S = L.useMemo(() => (le(x) ? x.get() : x), [x]);
  return L.createElement(i, { ...v, children: S });
}
function qT({ scrapeMotionValuesFromProps: i, createRenderState: a }, l, o, c) {
  return { latestValues: GT(l, o, c, i), renderState: a() };
}
function GT(i, a, l, o) {
  const c = {},
    h = o(i, {});
  for (const S in h) c[S] = ro(h[S]);
  let { initial: f, animate: m } = i;
  const y = Mo(i),
    p = rg(i);
  a &&
    p &&
    !y &&
    i.inherit !== !1 &&
    (f === void 0 && (f = a.initial), m === void 0 && (m = a.animate));
  let v = l ? l.initial === !1 : !1;
  v = v || f === !1;
  const x = v ? m : f;
  if (x && typeof x != "boolean" && !Eo(x)) {
    const S = Array.isArray(x) ? x : [x];
    for (let w = 0; w < S.length; w++) {
      const N = uf(i, S[w]);
      if (N) {
        const { transitionEnd: V, transition: Y, ...q } = N;
        for (const X in q) {
          let B = q[X];
          if (Array.isArray(B)) {
            const G = v ? B.length - 1 : 0;
            B = B[G];
          }
          B !== null && (c[X] = B);
        }
        for (const X in V) c[X] = V[X];
      }
    }
  }
  return c;
}
const qg = (i) => (a, l) => {
    const o = L.useContext(Co),
      c = L.useContext(To),
      h = () => qT(i, a, o, c);
    return l ? h() : Pn(h);
  },
  XT = qg({ scrapeMotionValuesFromProps: xf, createRenderState: bf }),
  FT = qg({ scrapeMotionValuesFromProps: Sg, createRenderState: Yg }),
  ZT = Symbol.for("motionComponentSymbol");
function QT(i, a, l) {
  const o = L.useRef(l);
  L.useInsertionEffect(() => {
    o.current = l;
  });
  const c = L.useRef(null);
  return L.useCallback(
    (h) => {
      h && i.onMount?.(h);
      const f = o.current;
      if (typeof f == "function")
        if (h) {
          const m = f(h);
          typeof m == "function" && (c.current = m);
        } else c.current ? (c.current(), (c.current = null)) : f(h);
      else f && (f.current = h);
      a && (h ? a.mount(h) : a.unmount());
    },
    [a]
  );
}
const Gg = L.createContext({});
function ua(i) {
  return (
    i &&
    typeof i == "object" &&
    Object.prototype.hasOwnProperty.call(i, "current")
  );
}
function KT(i, a, l, o, c, h) {
  const { visualElement: f } = L.useContext(Co),
    m = L.useContext(Bg),
    y = L.useContext(To),
    p = L.useContext(wo),
    v = p.reducedMotion,
    x = p.skipAnimations,
    S = L.useRef(null),
    w = L.useRef(!1);
  (o = o || m.renderer),
    !S.current &&
      o &&
      ((S.current = o(i, {
        visualState: a,
        parent: f,
        props: l,
        presenceContext: y,
        blockInitialAnimation: y ? y.initial === !1 : !1,
        reducedMotionConfig: v,
        skipAnimations: x,
        isSVG: h,
      })),
      w.current && S.current && (S.current.manuallyAnimateOnMount = !0));
  const N = S.current,
    V = L.useContext(Gg);
  N &&
    !N.projection &&
    c &&
    (N.type === "html" || N.type === "svg") &&
    kT(S.current, l, c, V);
  const Y = L.useRef(!1);
  L.useInsertionEffect(() => {
    N && Y.current && N.update(l, y);
  });
  const q = l[Jy],
    X = L.useRef(
      !!q &&
        typeof window < "u" &&
        !window.MotionHandoffIsComplete?.(q) &&
        window.MotionHasOptimisedAnimation?.(q)
    );
  return (
    So(() => {
      (w.current = !0),
        N &&
          ((Y.current = !0),
          (window.MotionIsMounted = !0),
          N.updateFeatures(),
          N.scheduleRenderMicrotask(),
          X.current && N.animationState && N.animationState.animateChanges());
    }),
    L.useEffect(() => {
      N &&
        (!X.current && N.animationState && N.animationState.animateChanges(),
        X.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(q);
          }),
          (X.current = !1)),
        (N.enteringChildren = void 0));
    }),
    N
  );
}
function kT(i, a, l, o) {
  const {
    layoutId: c,
    layout: h,
    drag: f,
    dragConstraints: m,
    layoutScroll: y,
    layoutRoot: p,
    layoutAnchor: v,
    layoutCrossfade: x,
  } = a;
  (i.projection = new l(
    i.latestValues,
    a["data-framer-portal-id"] ? void 0 : Xg(i.parent)
  )),
    i.projection.setOptions({
      layoutId: c,
      layout: h,
      alwaysMeasureLayout: !!f || (m && ua(m)),
      visualElement: i,
      animationType: typeof h == "string" ? h : "both",
      initialPromotionConfig: o,
      crossfade: x,
      layoutScroll: y,
      layoutRoot: p,
      layoutAnchor: v,
    });
}
function Xg(i) {
  if (i) return i.options.allowProjection !== !1 ? i.projection : Xg(i.parent);
}
function uc(i, { forwardMotionProps: a = !1, type: l } = {}, o, c) {
  o && NT(o);
  const h = l ? l === "svg" : Sf(i),
    f = h ? FT : XT;
  function m(p, v) {
    let x;
    const S = { ...L.useContext(wo), ...p, layoutId: JT(p) },
      { isStatic: w } = S,
      N = VT(p),
      V = f(p, w);
    if (!w && typeof window < "u") {
      PT();
      const Y = WT(S);
      (x = Y.MeasureLayout),
        (N.visualElement = KT(i, V, S, c, Y.ProjectionNode, h));
    }
    return b.jsxs(Co.Provider, {
      value: N,
      children: [
        x && N.visualElement
          ? b.jsx(x, { visualElement: N.visualElement, ...S })
          : null,
        YT(i, p, QT(V, N.visualElement, v), V, w, a, h),
      ],
    });
  }
  m.displayName = `motion.${
    typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`
  }`;
  const y = L.forwardRef(m);
  return (y[ZT] = i), y;
}
function JT({ layoutId: i }) {
  const a = L.useContext(Fc).id;
  return a && i !== void 0 ? a + "-" + i : i;
}
function PT(i, a) {
  L.useContext(Bg).strict;
}
function WT(i) {
  const a = Ug(),
    { drag: l, layout: o } = a;
  if (!l && !o) return {};
  const c = { ...l, ...o };
  return {
    MeasureLayout:
      l?.isEnabled(i) || o?.isEnabled(i) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode,
  };
}
function $T(i, a) {
  if (typeof Proxy > "u") return uc;
  const l = new Map(),
    o = (h, f) => uc(h, f, i, a),
    c = (h, f) => o(h, f);
  return new Proxy(c, {
    get: (h, f) =>
      f === "create"
        ? o
        : (l.has(f) || l.set(f, uc(f, void 0, i, a)), l.get(f)),
  });
}
const IT = (i, a) =>
  a.isSVG ?? Sf(i)
    ? new NS(a)
    : new AS(a, { allowProjection: i !== L.Fragment });
class t5 extends $n {
  constructor(a) {
    super(a), a.animationState || (a.animationState = VS(a));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    Eo(a) && (this.unmountControls = a.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: a } = this.node.getProps(),
      { animate: l } = this.node.prevProps || {};
    a !== l && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let e5 = 0;
class n5 extends $n {
  constructor() {
    super(...arguments), (this.id = e5++), (this.isExitComplete = !1);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: a, onExitComplete: l } = this.node.presenceContext,
      { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || a === o) return;
    if (a && o === !1) {
      if (this.isExitComplete) {
        const { initial: h, custom: f } = this.node.getProps();
        if (typeof h == "string") {
          const m = Ai(this.node, h, f);
          if (m) {
            const { transition: y, transitionEnd: p, ...v } = m;
            for (const x in v) this.node.getValue(x)?.jump(v[x]);
          }
        }
        this.node.animationState.reset(),
          this.node.animationState.animateChanges();
      } else this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const c = this.node.animationState.setActive("exit", !a);
    l &&
      !a &&
      c.then(() => {
        (this.isExitComplete = !0), l(this.id);
      });
  }
  mount() {
    const { register: a, onExitComplete: l } = this.node.presenceContext || {};
    l && l(this.id), a && (this.unmount = a(this.id));
  }
  unmount() {}
}
const i5 = { animation: { Feature: t5 }, exit: { Feature: n5 } };
function js(i) {
  return { point: { x: i.pageX, y: i.pageY } };
}
const a5 = (i) => (a) => mf(a) && i(a, js(a));
function Ts(i, a, l, o) {
  return ws(i, a, a5(l), o);
}
const Fg = ({ current: i }) => (i ? i.ownerDocument.defaultView : null),
  L0 = (i, a) => Math.abs(i - a);
function s5(i, a) {
  const l = L0(i.x, a.x),
    o = L0(i.y, a.y);
  return Math.sqrt(l ** 2 + o ** 2);
}
const Y0 = new Set(["auto", "scroll"]);
class Zg {
  constructor(
    a,
    l,
    {
      transformPagePoint: o,
      contextWindow: c = window,
      dragSnapToOrigin: h = !1,
      distanceThreshold: f = 3,
      element: m,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.lastRawMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (w) => {
        this.handleScroll(w.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo &&
          (this.lastMoveEventInfo = $l(
            this.lastRawMoveEventInfo,
            this.transformPagePoint
          ));
        const w = cc(this.lastMoveEventInfo, this.history),
          N = this.startEvent !== null,
          V = s5(w.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!N && !V) return;
        const { point: Y } = w,
          { timestamp: q } = It;
        this.history.push({ ...Y, timestamp: q });
        const { onStart: X, onMove: B } = this.handlers;
        N ||
          (X && X(this.lastMoveEvent, w),
          (this.startEvent = this.lastMoveEvent)),
          B && B(this.lastMoveEvent, w);
      }),
      (this.handlePointerMove = (w, N) => {
        (this.lastMoveEvent = w),
          (this.lastRawMoveEventInfo = N),
          (this.lastMoveEventInfo = $l(N, this.transformPagePoint)),
          xt.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (w, N) => {
        this.end();
        const { onEnd: V, onSessionEnd: Y, resumeAnimation: q } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && q && q(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const X = cc(
          w.type === "pointercancel"
            ? this.lastMoveEventInfo
            : $l(N, this.transformPagePoint),
          this.history
        );
        this.startEvent && V && V(w, X), Y && Y(w, X);
      }),
      !mf(a))
    )
      return;
    (this.dragSnapToOrigin = h),
      (this.handlers = l),
      (this.transformPagePoint = o),
      (this.distanceThreshold = f),
      (this.contextWindow = c || window);
    const y = js(a),
      p = $l(y, this.transformPagePoint),
      { point: v } = p,
      { timestamp: x } = It;
    this.history = [{ ...v, timestamp: x }];
    const { onSessionStart: S } = l;
    S && S(a, cc(p, this.history)),
      (this.removeListeners = Cs(
        Ts(this.contextWindow, "pointermove", this.handlePointerMove),
        Ts(this.contextWindow, "pointerup", this.handlePointerUp),
        Ts(this.contextWindow, "pointercancel", this.handlePointerUp)
      )),
      m && this.startScrollTracking(m);
  }
  startScrollTracking(a) {
    let l = a.parentElement;
    for (; l; ) {
      const o = getComputedStyle(l);
      (Y0.has(o.overflowX) || Y0.has(o.overflowY)) &&
        this.scrollPositions.set(l, { x: l.scrollLeft, y: l.scrollTop }),
        (l = l.parentElement);
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll);
      });
  }
  handleScroll(a) {
    const l = this.scrollPositions.get(a);
    if (!l) return;
    const o = a === window,
      c = o
        ? { x: window.scrollX, y: window.scrollY }
        : { x: a.scrollLeft, y: a.scrollTop },
      h = { x: c.x - l.x, y: c.y - l.y };
    (h.x === 0 && h.y === 0) ||
      (o
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += h.x),
          (this.lastMoveEventInfo.point.y += h.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= h.x), (this.history[0].y -= h.y)),
      this.scrollPositions.set(a, c),
      xt.update(this.updatePoint, !0));
  }
  updateHandlers(a) {
    this.handlers = a;
  }
  end() {
    this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      Ge(this.updatePoint);
  }
}
function $l(i, a) {
  return a ? { point: a(i.point) } : i;
}
function q0(i, a) {
  return { x: i.x - a.x, y: i.y - a.y };
}
function cc({ point: i }, a) {
  return {
    point: i,
    delta: q0(i, Qg(a)),
    offset: q0(i, l5(a)),
    velocity: o5(a, 0.1),
  };
}
function l5(i) {
  return i[0];
}
function Qg(i) {
  return i[i.length - 1];
}
function o5(i, a) {
  if (i.length < 2) return { x: 0, y: 0 };
  let l = i.length - 1,
    o = null;
  const c = Qg(i);
  for (; l >= 0 && ((o = i[l]), !(c.timestamp - o.timestamp > je(a))); ) l--;
  if (!o) return { x: 0, y: 0 };
  o === i[0] &&
    i.length > 2 &&
    c.timestamp - o.timestamp > je(a) * 2 &&
    (o = i[1]);
  const h = qe(c.timestamp - o.timestamp);
  if (h === 0) return { x: 0, y: 0 };
  const f = { x: (c.x - o.x) / h, y: (c.y - o.y) / h };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
function r5(i, { min: a, max: l }, o) {
  return (
    a !== void 0 && i < a
      ? (i = o ? Vt(a, i, o.min) : Math.max(i, a))
      : l !== void 0 && i > l && (i = o ? Vt(l, i, o.max) : Math.min(i, l)),
    i
  );
}
function G0(i, a, l) {
  return {
    min: a !== void 0 ? i.min + a : void 0,
    max: l !== void 0 ? i.max + l - (i.max - i.min) : void 0,
  };
}
function u5(i, { top: a, left: l, bottom: o, right: c }) {
  return { x: G0(i.x, l, c), y: G0(i.y, a, o) };
}
function X0(i, a) {
  let l = a.min - i.min,
    o = a.max - i.max;
  return a.max - a.min < i.max - i.min && ([l, o] = [o, l]), { min: l, max: o };
}
function c5(i, a) {
  return { x: X0(i.x, a.x), y: X0(i.y, a.y) };
}
function f5(i, a) {
  let l = 0.5;
  const o = fe(i),
    c = fe(a);
  return (
    c > o
      ? (l = ma(a.min, a.max - o, i.min))
      : o > c && (l = ma(i.min, i.max - c, a.min)),
    Pe(0, 1, l)
  );
}
function h5(i, a) {
  const l = {};
  return (
    a.min !== void 0 && (l.min = a.min - i.min),
    a.max !== void 0 && (l.max = a.max - i.min),
    l
  );
}
const Yc = 0.35;
function d5(i = Yc) {
  return (
    i === !1 ? (i = 0) : i === !0 && (i = Yc),
    { x: F0(i, "left", "right"), y: F0(i, "top", "bottom") }
  );
}
function F0(i, a, l) {
  return { min: Z0(i, a), max: Z0(i, l) };
}
function Z0(i, a) {
  return typeof i == "number" ? i : i[a] || 0;
}
const m5 = new WeakMap();
class p5 {
  constructor(a) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Pt()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = a);
  }
  start(a, { snapToCursor: l = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1) return;
    const h = (x) => {
        l && this.snapToCursor(js(x).point), this.stopAnimation();
      },
      f = (x, S) => {
        const { drag: w, dragPropagation: N, onDragStart: V } = this.getProps();
        if (
          w &&
          !N &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = qb(w)),
          !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = x),
          (this.latestPanInfo = S),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          en((q) => {
            let X = this.getAxisMotionValue(q).get() || 0;
            if (an.test(X)) {
              const { projection: B } = this.visualElement;
              if (B && B.layout) {
                const G = B.layout.layoutBox[q];
                G && (X = fe(G) * (parseFloat(X) / 100));
              }
            }
            this.originPoint[q] = X;
          }),
          V && xt.update(() => V(x, S), !1, !0),
          jc(this.visualElement, "transform");
        const { animationState: Y } = this.visualElement;
        Y && Y.setActive("whileDrag", !0);
      },
      m = (x, S) => {
        (this.latestPointerEvent = x), (this.latestPanInfo = S);
        const {
          dragPropagation: w,
          dragDirectionLock: N,
          onDirectionLock: V,
          onDrag: Y,
        } = this.getProps();
        if (!w && !this.openDragLock) return;
        const { offset: q } = S;
        if (N && this.currentDirection === null) {
          (this.currentDirection = g5(q)),
            this.currentDirection !== null && V && V(this.currentDirection);
          return;
        }
        this.updateAxis("x", S.point, q),
          this.updateAxis("y", S.point, q),
          this.visualElement.render(),
          Y && xt.update(() => Y(x, S), !1, !0);
      },
      y = (x, S) => {
        (this.latestPointerEvent = x),
          (this.latestPanInfo = S),
          this.stop(x, S),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      p = () => {
        const { dragSnapToOrigin: x } = this.getProps();
        (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: v } = this.getProps();
    this.panSession = new Zg(
      a,
      {
        onSessionStart: h,
        onStart: f,
        onMove: m,
        onSessionEnd: y,
        resumeAnimation: p,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: v,
        distanceThreshold: o,
        contextWindow: Fg(this.visualElement),
        element: this.visualElement.current,
      }
    );
  }
  stop(a, l) {
    const o = a || this.latestPointerEvent,
      c = l || this.latestPanInfo,
      h = this.isDragging;
    if ((this.cancel(), !h || !c || !o)) return;
    const { velocity: f } = c;
    this.startAnimation(f);
    const { onDragEnd: m } = this.getProps();
    m && xt.postRender(() => m(o, c));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: a, animationState: l } = this.visualElement;
    a && (a.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      l && l.setActive("whileDrag", !1);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), (this.panSession = void 0);
  }
  updateAxis(a, l, o) {
    const { drag: c } = this.getProps();
    if (!o || !Il(a, c, this.currentDirection)) return;
    const h = this.getAxisMotionValue(a);
    let f = this.originPoint[a] + o[a];
    this.constraints &&
      this.constraints[a] &&
      (f = r5(f, this.constraints[a], this.elastic[a])),
      h.set(f);
  }
  resolveConstraints() {
    const { dragConstraints: a, dragElastic: l } = this.getProps(),
      o =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      c = this.constraints;
    a && ua(a)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : a && o
      ? (this.constraints = u5(o.layoutBox, a))
      : (this.constraints = !1),
      (this.elastic = d5(l)),
      c !== this.constraints &&
        !ua(a) &&
        o &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        en((h) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(h) &&
            (this.constraints[h] = h5(o.layoutBox[h], this.constraints[h]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: a, onMeasureDragConstraints: l } = this.getProps();
    if (!a || !ua(a)) return !1;
    const o = a.current,
      { projection: c } = this.visualElement;
    if (!c || !c.layout) return !1;
    const h = gS(o, c.root, this.visualElement.getTransformPagePoint());
    let f = c5(c.layout.layoutBox, h);
    if (l) {
      const m = l(mS(f));
      (this.hasMutatedConstraints = !!m), m && (f = hg(m));
    }
    return f;
  }
  startAnimation(a) {
    const {
        drag: l,
        dragMomentum: o,
        dragElastic: c,
        dragTransition: h,
        dragSnapToOrigin: f,
        onDragTransitionEnd: m,
      } = this.getProps(),
      y = this.constraints || {},
      p = en((v) => {
        if (!Il(v, l, this.currentDirection)) return;
        let x = (y && y[v]) || {};
        (f === !0 || f === v) && (x = { min: 0, max: 0 });
        const S = c ? 200 : 1e6,
          w = c ? 40 : 1e7,
          N = {
            type: "inertia",
            velocity: o ? a[v] : 0,
            bounceStiffness: S,
            bounceDamping: w,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...h,
            ...x,
          };
        return this.startAxisValueAnimation(v, N);
      });
    return Promise.all(p).then(m);
  }
  startAxisValueAnimation(a, l) {
    const o = this.getAxisMotionValue(a);
    return (
      jc(this.visualElement, a), o.start(rf(a, o, 0, l, this.visualElement, !1))
    );
  }
  stopAnimation() {
    en((a) => this.getAxisMotionValue(a).stop());
  }
  getAxisMotionValue(a) {
    const l = `_drag${a.toUpperCase()}`,
      o = this.visualElement.getProps(),
      c = o[l];
    return (
      c ||
      this.visualElement.getValue(a, (o.initial ? o.initial[a] : void 0) || 0)
    );
  }
  snapToCursor(a) {
    en((l) => {
      const { drag: o } = this.getProps();
      if (!Il(l, o, this.currentDirection)) return;
      const { projection: c } = this.visualElement,
        h = this.getAxisMotionValue(l);
      if (c && c.layout) {
        const { min: f, max: m } = c.layout.layoutBox[l],
          y = h.get() || 0;
        h.set(a[l] - Vt(f, m, 0.5) + y);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: a, dragConstraints: l } = this.getProps(),
      { projection: o } = this.visualElement;
    if (!ua(l) || !o || !this.constraints) return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    en((f) => {
      const m = this.getAxisMotionValue(f);
      if (m && this.constraints !== !1) {
        const y = m.get();
        c[f] = f5({ min: y, max: y }, this.constraints[f]);
      }
    });
    const { transformTemplate: h } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = h ? h({}, "") : "none"),
      o.root && o.root.updateScroll(),
      o.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      en((f) => {
        if (!Il(f, a, null)) return;
        const m = this.getAxisMotionValue(f),
          { min: y, max: p } = this.constraints[f];
        m.set(Vt(y, p, c[f]));
      }),
      this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    m5.set(this.visualElement, this);
    const a = this.visualElement.current,
      l = Ts(a, "pointerdown", (p) => {
        const { drag: v, dragListener: x = !0 } = this.getProps(),
          S = p.target,
          w = S !== a && Kb(S);
        v && x && !w && this.start(p);
      });
    let o;
    const c = () => {
        const { dragConstraints: p } = this.getProps();
        ua(p) &&
          p.current &&
          ((this.constraints = this.resolveRefConstraints()),
          o ||
            (o = y5(a, p.current, () =>
              this.scalePositionWithinConstraints()
            )));
      },
      { projection: h } = this.visualElement,
      f = h.addEventListener("measure", c);
    h && !h.layout && (h.root && h.root.updateScroll(), h.updateLayout()),
      xt.read(c);
    const m = ws(window, "resize", () => this.scalePositionWithinConstraints()),
      y = h.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: v }) => {
          this.isDragging &&
            v &&
            (en((x) => {
              const S = this.getAxisMotionValue(x);
              S &&
                ((this.originPoint[x] += p[x].translate),
                S.set(S.get() + p[x].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      m(), l(), f(), y && y(), o && o();
    };
  }
  getProps() {
    const a = this.visualElement.getProps(),
      {
        drag: l = !1,
        dragDirectionLock: o = !1,
        dragPropagation: c = !1,
        dragConstraints: h = !1,
        dragElastic: f = Yc,
        dragMomentum: m = !0,
      } = a;
    return {
      ...a,
      drag: l,
      dragDirectionLock: o,
      dragPropagation: c,
      dragConstraints: h,
      dragElastic: f,
      dragMomentum: m,
    };
  }
}
function Q0(i) {
  let a = !0;
  return () => {
    if (a) {
      a = !1;
      return;
    }
    i();
  };
}
function y5(i, a, l) {
  const o = Vc(i, Q0(l)),
    c = Vc(a, Q0(l));
  return () => {
    o(), c();
  };
}
function Il(i, a, l) {
  return (a === !0 || a === i) && (l === null || l === i);
}
function g5(i, a = 10) {
  let l = null;
  return Math.abs(i.y) > a ? (l = "y") : Math.abs(i.x) > a && (l = "x"), l;
}
class v5 extends $n {
  constructor(a) {
    super(a),
      (this.removeGroupControls = xe),
      (this.removeListeners = xe),
      (this.controls = new p5(a));
  }
  mount() {
    const { dragControls: a } = this.node.getProps();
    a && (this.removeGroupControls = a.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || xe);
  }
  update() {
    const { dragControls: a } = this.node.getProps(),
      { dragControls: l } = this.node.prevProps || {};
    a !== l &&
      (this.removeGroupControls(),
      a && (this.removeGroupControls = a.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession();
  }
}
const fc = (i) => (a, l) => {
  i && xt.update(() => i(a, l), !1, !0);
};
class x5 extends $n {
  constructor() {
    super(...arguments), (this.removePointerDownListener = xe);
  }
  onPointerDown(a) {
    this.session = new Zg(a, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Fg(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: a,
      onPanStart: l,
      onPan: o,
      onPanEnd: c,
    } = this.node.getProps();
    return {
      onSessionStart: fc(a),
      onStart: fc(l),
      onMove: fc(o),
      onEnd: (h, f) => {
        delete this.session, c && xt.postRender(() => c(h, f));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Ts(this.node.current, "pointerdown", (a) =>
      this.onPointerDown(a)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let hc = !1;
class b5 extends L.Component {
  componentDidMount() {
    const {
        visualElement: a,
        layoutGroup: l,
        switchLayoutGroup: o,
        layoutId: c,
      } = this.props,
      { projection: h } = a;
    h &&
      (l.group && l.group.add(h),
      o && o.register && c && o.register(h),
      hc && h.root.didUpdate(),
      h.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      h.setOptions({
        ...h.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (uo.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(a) {
    const {
        layoutDependency: l,
        visualElement: o,
        drag: c,
        isPresent: h,
      } = this.props,
      { projection: f } = o;
    return (
      f &&
        ((f.isPresent = h),
        a.layoutDependency !== l &&
          f.setOptions({ ...f.options, layoutDependency: l }),
        (hc = !0),
        c || a.layoutDependency !== l || l === void 0 || a.isPresent !== h
          ? f.willUpdate()
          : this.safeToRemove(),
        a.isPresent !== h &&
          (h
            ? f.promote()
            : f.relegate() ||
              xt.postRender(() => {
                const m = f.getStack();
                (!m || !m.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { visualElement: a, layoutAnchor: l } = this.props,
      { projection: o } = a;
    o &&
      ((o.options.layoutAnchor = l),
      o.root.didUpdate(),
      df.postRender(() => {
        !o.currentAnimation && o.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: a,
        layoutGroup: l,
        switchLayoutGroup: o,
      } = this.props,
      { projection: c } = a;
    (hc = !0),
      c &&
        (c.scheduleCheckAfterUnmount(),
        l && l.group && l.group.remove(c),
        o && o.deregister && o.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: a } = this.props;
    a && a();
  }
  render() {
    return null;
  }
}
function Kg(i) {
  const [a, l] = Vg(),
    o = L.useContext(Fc);
  return b.jsx(b5, {
    ...i,
    layoutGroup: o,
    switchLayoutGroup: L.useContext(Gg),
    isPresent: a,
    safeToRemove: l,
  });
}
const S5 = {
  pan: { Feature: x5 },
  drag: { Feature: v5, ProjectionNode: Og, MeasureLayout: Kg },
};
function K0(i, a, l) {
  const { props: o } = i;
  i.animationState &&
    o.whileHover &&
    i.animationState.setActive("whileHover", l === "Start");
  const c = "onHover" + l,
    h = o[c];
  h && xt.postRender(() => h(a, js(a)));
}
class T5 extends $n {
  mount() {
    const { current: a } = this.node;
    a &&
      (this.unmount = Xb(
        a,
        (l, o) => (K0(this.node, o, "Start"), (c) => K0(this.node, c, "End"))
      ));
  }
  unmount() {}
}
class A5 extends $n {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let a = !1;
    try {
      a = this.node.current.matches(":focus-visible");
    } catch {
      a = !0;
    }
    !a ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Cs(
      ws(this.node.current, "focus", () => this.onFocus()),
      ws(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function k0(i, a, l) {
  const { props: o } = i;
  if (i.current instanceof HTMLButtonElement && i.current.disabled) return;
  i.animationState &&
    o.whileTap &&
    i.animationState.setActive("whileTap", l === "Start");
  const c = "onTap" + (l === "End" ? "" : l),
    h = o[c];
  h && xt.postRender(() => h(a, js(a)));
}
class E5 extends $n {
  mount() {
    const { current: a } = this.node;
    if (!a) return;
    const { globalTapTarget: l, propagate: o } = this.node.props;
    this.unmount = Jb(
      a,
      (c, h) => (
        k0(this.node, h, "Start"),
        (f, { success: m }) => k0(this.node, f, m ? "End" : "Cancel")
      ),
      { useGlobalTarget: l, stopPropagation: o?.tap === !1 }
    );
  }
  unmount() {}
}
const qc = new WeakMap(),
  dc = new WeakMap(),
  M5 = (i) => {
    const a = qc.get(i.target);
    a && a(i);
  },
  w5 = (i) => {
    i.forEach(M5);
  };
function C5({ root: i, ...a }) {
  const l = i || document;
  dc.has(l) || dc.set(l, {});
  const o = dc.get(l),
    c = JSON.stringify(a);
  return o[c] || (o[c] = new IntersectionObserver(w5, { root: i, ...a })), o[c];
}
function D5(i, a, l) {
  const o = C5(a);
  return (
    qc.set(i, l),
    o.observe(i),
    () => {
      qc.delete(i), o.unobserve(i);
    }
  );
}
const N5 = { some: 0, all: 1 };
class j5 extends $n {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: a = {} } = this.node.getProps(),
      { root: l, margin: o, amount: c = "some", once: h } = a,
      f = {
        root: l ? l.current : void 0,
        rootMargin: o,
        threshold: typeof c == "number" ? c : N5[c],
      },
      m = (y) => {
        const { isIntersecting: p } = y;
        if (
          this.isInView === p ||
          ((this.isInView = p), h && !p && this.hasEnteredView)
        )
          return;
        p && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", p);
        const { onViewportEnter: v, onViewportLeave: x } = this.node.getProps(),
          S = p ? v : x;
        S && S(y);
      };
    this.stopObserver = D5(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: a, prevProps: l } = this.node;
    ["amount", "margin", "root"].some(z5(a, l)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1);
  }
}
function z5({ viewport: i = {} }, { viewport: a = {} } = {}) {
  return (l) => i[l] !== a[l];
}
const R5 = {
    inView: { Feature: j5 },
    tap: { Feature: E5 },
    focus: { Feature: A5 },
    hover: { Feature: T5 },
  },
  O5 = { layout: { ProjectionNode: Og, MeasureLayout: Kg } },
  V5 = { ...i5, ...R5, ...S5, ...O5 },
  W = $T(V5, IT);
function bo(i) {
  return typeof window > "u" ? !1 : i ? Hy() : lf();
}
const _5 = 50,
  J0 = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
  }),
  B5 = () => ({ time: 0, x: J0(), y: J0() }),
  U5 = {
    x: { length: "Width", position: "Left" },
    y: { length: "Height", position: "Top" },
  };
function P0(i, a, l, o) {
  const c = l[a],
    { length: h, position: f } = U5[a],
    m = c.current,
    y = l.time;
  (c.current = Math.abs(i[`scroll${f}`])),
    (c.scrollLength = i[`scroll${h}`] - i[`client${h}`]),
    (c.offset.length = 0),
    (c.offset[0] = 0),
    (c.offset[1] = c.scrollLength),
    (c.progress = ma(0, c.scrollLength, c.current));
  const p = o - y;
  c.velocity = p > _5 ? 0 : Kc(c.current - m, p);
}
function H5(i, a, l) {
  P0(i, "x", a, l), P0(i, "y", a, l), (a.time = l);
}
function L5(i, a) {
  const l = { x: 0, y: 0 };
  let o = i;
  for (; o && o !== a; )
    if (bs(o))
      (l.x += o.offsetLeft), (l.y += o.offsetTop), (o = o.offsetParent);
    else if (o.tagName === "svg") {
      const c = o.getBoundingClientRect();
      o = o.parentElement;
      const h = o.getBoundingClientRect();
      (l.x += c.left - h.left), (l.y += c.top - h.top);
    } else if (o instanceof SVGGraphicsElement) {
      const { x: c, y: h } = o.getBBox();
      (l.x += c), (l.y += h);
      let f = null,
        m = o.parentNode;
      for (; !f; ) m.tagName === "svg" && (f = m), (m = o.parentNode);
      o = f;
    } else break;
  return l;
}
const Gc = { start: 0, center: 0.5, end: 1 };
function W0(i, a, l = 0) {
  let o = 0;
  if ((i in Gc && (i = Gc[i]), typeof i == "string")) {
    const c = parseFloat(i);
    i.endsWith("px")
      ? (o = c)
      : i.endsWith("%")
      ? (i = c / 100)
      : i.endsWith("vw")
      ? (o = (c / 100) * document.documentElement.clientWidth)
      : i.endsWith("vh")
      ? (o = (c / 100) * document.documentElement.clientHeight)
      : (i = c);
  }
  return typeof i == "number" && (o = a * i), l + o;
}
const Y5 = [0, 0];
function q5(i, a, l, o) {
  let c = Array.isArray(i) ? i : Y5,
    h = 0,
    f = 0;
  return (
    typeof i == "number"
      ? (c = [i, i])
      : typeof i == "string" &&
        ((i = i.trim()),
        i.includes(" ") ? (c = i.split(" ")) : (c = [i, Gc[i] ? i : "0"])),
    (h = W0(c[0], l, o)),
    (f = W0(c[1], a)),
    h - f
  );
}
const ys = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  },
  G5 = { x: 0, y: 0 };
function X5(i) {
  return "getBBox" in i && i.tagName !== "svg"
    ? i.getBBox()
    : { width: i.clientWidth, height: i.clientHeight };
}
function F5(i, a, l) {
  const { offset: o = ys.All } = l,
    { target: c = i, axis: h = "y" } = l,
    f = h === "y" ? "height" : "width",
    m = c !== i ? L5(c, i) : G5,
    y = c === i ? { width: i.scrollWidth, height: i.scrollHeight } : X5(c),
    p = { width: i.clientWidth, height: i.clientHeight };
  a[h].offset.length = 0;
  let v = !a[h].interpolate;
  const x = o.length;
  for (let S = 0; S < x; S++) {
    const w = q5(o[S], p[f], y[f], m[h]);
    !v && w !== a[h].interpolatorOffsets[S] && (v = !0), (a[h].offset[S] = w);
  }
  v &&
    ((a[h].interpolate = ef(a[h].offset, Oy(o), { clamp: !1 })),
    (a[h].interpolatorOffsets = [...a[h].offset])),
    (a[h].progress = Pe(0, 1, a[h].interpolate(a[h].current)));
}
function Z5(i, a = i, l) {
  if (((l.x.targetOffset = 0), (l.y.targetOffset = 0), a !== i)) {
    let o = a;
    for (; o && o !== i; )
      (l.x.targetOffset += o.offsetLeft),
        (l.y.targetOffset += o.offsetTop),
        (o = o.offsetParent);
  }
  (l.x.targetLength = a === i ? a.scrollWidth : a.clientWidth),
    (l.y.targetLength = a === i ? a.scrollHeight : a.clientHeight),
    (l.x.containerLength = i.clientWidth),
    (l.y.containerLength = i.clientHeight);
}
function Q5(i, a, l, o = {}) {
  return {
    measure: (c) => {
      Z5(i, o.target, l), H5(i, l, c), (o.offset || o.target) && F5(i, l, o);
    },
    notify: () => a(l),
  };
}
const ra = new WeakMap(),
  $0 = new WeakMap(),
  mc = new WeakMap(),
  I0 = new WeakMap(),
  to = new WeakMap(),
  ty = (i) => (i === document.scrollingElement ? window : i);
function kg(
  i,
  {
    container: a = document.scrollingElement,
    trackContentSize: l = !1,
    ...o
  } = {}
) {
  if (!a) return xe;
  let c = mc.get(a);
  c || ((c = new Set()), mc.set(a, c));
  const h = B5(),
    f = Q5(a, i, h, o);
  if ((c.add(f), !ra.has(a))) {
    const y = () => {
        for (const S of c) S.measure(It.timestamp);
        xt.preUpdate(p);
      },
      p = () => {
        for (const S of c) S.notify();
      },
      v = () => xt.read(y);
    ra.set(a, v);
    const x = ty(a);
    window.addEventListener("resize", v),
      a !== document.documentElement && $0.set(a, Vc(a, v)),
      x.addEventListener("scroll", v),
      v();
  }
  if (l && !to.has(a)) {
    const y = ra.get(a),
      p = { width: a.scrollWidth, height: a.scrollHeight };
    I0.set(a, p);
    const v = () => {
        const S = a.scrollWidth,
          w = a.scrollHeight;
        (p.width !== S || p.height !== w) &&
          (y(), (p.width = S), (p.height = w));
      },
      x = xt.read(v, !0);
    to.set(a, x);
  }
  const m = ra.get(a);
  return (
    xt.read(m, !1, !0),
    () => {
      Ge(m);
      const y = mc.get(a);
      if (!y || (y.delete(f), y.size)) return;
      const p = ra.get(a);
      ra.delete(a),
        p &&
          (ty(a).removeEventListener("scroll", p),
          $0.get(a)?.(),
          window.removeEventListener("resize", p));
      const v = to.get(a);
      v && (Ge(v), to.delete(a)), I0.delete(a);
    }
  );
}
const K5 = [
    [ys.Enter, "entry"],
    [ys.Exit, "exit"],
    [ys.Any, "cover"],
    [ys.All, "contain"],
  ],
  ey = { start: 0, end: 1 };
function k5(i) {
  const a = i.trim().split(/\s+/);
  if (a.length !== 2) return;
  const l = ey[a[0]],
    o = ey[a[1]];
  if (!(l === void 0 || o === void 0)) return [l, o];
}
function J5(i) {
  if (i.length !== 2) return;
  const a = [];
  for (const l of i)
    if (Array.isArray(l)) a.push(l);
    else if (typeof l == "string") {
      const o = k5(l);
      if (!o) return;
      a.push(o);
    } else return;
  return a;
}
function P5(i, a) {
  const l = J5(i);
  if (!l) return !1;
  for (let o = 0; o < 2; o++) {
    const c = l[o],
      h = a[o];
    if (c[0] !== h[0] || c[1] !== h[1]) return !1;
  }
  return !0;
}
function Tf(i) {
  if (!i) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [a, l] of K5)
    if (P5(i, a)) return { rangeStart: `${l} 0%`, rangeEnd: `${l} 100%` };
}
const ny = new Map();
function iy(i) {
  const a = { value: 0 },
    l = kg((o) => {
      a.value = o[i.axis].progress * 100;
    }, i);
  return { currentTime: a, cancel: l };
}
function Jg({ source: i, container: a, ...l }) {
  const { axis: o } = l;
  i && (a = i);
  let c = ny.get(a);
  c || ((c = new Map()), ny.set(a, c));
  const h = l.target ?? "self";
  let f = c.get(h);
  f || ((f = {}), c.set(h, f));
  const m = o + (l.offset ?? []).join(",");
  return (
    f[m] ||
      (l.target && bo(l.target)
        ? Tf(l.offset)
          ? (f[m] = new ViewTimeline({ subject: l.target, axis: o }))
          : (f[m] = iy({ container: a, ...l }))
        : bo()
        ? (f[m] = new ScrollTimeline({ source: a, axis: o }))
        : (f[m] = iy({ container: a, ...l }))),
    f[m]
  );
}
function W5(i, a) {
  const l = Jg(a),
    o = a.target ? Tf(a.offset) : void 0,
    c = a.target ? bo(a.target) && !!o : bo();
  return i.attachTimeline({
    timeline: c ? l : void 0,
    ...(o && c && { rangeStart: o.rangeStart, rangeEnd: o.rangeEnd }),
    observe: (h) => (
      h.pause(),
      og((f) => {
        h.time = h.iterationDuration * f;
      }, l)
    ),
  });
}
function $5(i) {
  return i.length === 2;
}
function I5(i, a) {
  return $5(i)
    ? kg((l) => {
        i(l[a.axis].progress, l);
      }, a)
    : og(i, Jg(a));
}
function Pg(
  i,
  { axis: a = "y", container: l = document.scrollingElement, ...o } = {}
) {
  if (!l) return xe;
  const c = { axis: a, container: l, ...o };
  return typeof i == "function" ? I5(i, c) : W5(i, c);
}
const t3 = () => ({
    scrollX: ke(0),
    scrollY: ke(0),
    scrollXProgress: ke(0),
    scrollYProgress: ke(0),
  }),
  eo = (i) => (i ? !i.current : !1);
function ay(i, a, l, o) {
  return {
    factory: (c) =>
      Pg(c, {
        ...a,
        axis: i,
        container: l?.current || void 0,
        target: o?.current || void 0,
      }),
    times: [0, 1],
    keyframes: [0, 1],
    ease: (c) => c,
    duration: 1,
  };
}
function e3(i, a) {
  return typeof window > "u" ? !1 : i ? Hy() && !!Tf(a) : lf();
}
function Wg({ container: i, target: a, ...l } = {}) {
  const o = Pn(t3);
  e3(a, l.offset) &&
    ((o.scrollXProgress.accelerate = ay("x", l, i, a)),
    (o.scrollYProgress.accelerate = ay("y", l, i, a)));
  const c = L.useRef(null),
    h = L.useRef(!1),
    f = L.useCallback(
      () => (
        (c.current = Pg(
          (m, { x: y, y: p }) => {
            o.scrollX.set(y.current),
              o.scrollXProgress.set(y.progress),
              o.scrollY.set(p.current),
              o.scrollYProgress.set(p.progress);
          },
          {
            ...l,
            container: i?.current || void 0,
            target: a?.current || void 0,
          }
        )),
        () => {
          c.current?.();
        }
      ),
      [i, a, JSON.stringify(l.offset)]
    );
  return (
    So(() => {
      if (((h.current = !1), eo(i) || eo(a))) {
        h.current = !0;
        return;
      } else return f();
    }, [f]),
    L.useEffect(() => {
      if (h.current) return As(!eo(i)), As(!eo(a)), f();
    }, [f]),
    o
  );
}
function n3(i) {
  const a = Pn(() => ke(i)),
    { isStatic: l } = L.useContext(wo);
  if (l) {
    const [, o] = L.useState(i);
    L.useEffect(() => a.on("change", o), []);
  }
  return a;
}
function $g(i, a) {
  const l = n3(a()),
    o = () => l.set(a());
  return (
    o(),
    So(() => {
      const c = () => xt.preRender(o, !1, !0),
        h = i.map((f) => f.on("change", c));
      return () => {
        h.forEach((f) => f()), Ge(o);
      };
    }),
    l
  );
}
function i3(i) {
  (xs.current = []), i();
  const a = $g(xs.current, i);
  return (xs.current = void 0), a;
}
function da(i, a, l, o) {
  if (typeof i == "function") return i3(i);
  if (l !== void 0 && !Array.isArray(l) && typeof a != "function")
    return a3(i, a, l, o);
  const f = typeof a == "function" ? a : sS(a, l, o),
    m = Array.isArray(i) ? sy(i, f) : sy([i], ([p]) => f(p)),
    y = Array.isArray(i) ? void 0 : i.accelerate;
  return (
    y &&
      !y.isTransformed &&
      typeof a != "function" &&
      Array.isArray(l) &&
      o?.clamp !== !1 &&
      (m.accelerate = { ...y, times: a, keyframes: l, isTransformed: !0 }),
    m
  );
}
function sy(i, a) {
  const l = Pn(() => []);
  return $g(i, () => {
    l.length = 0;
    const o = i.length;
    for (let c = 0; c < o; c++) l[c] = i[c].get();
    return a(l);
  });
}
function a3(i, a, l, o) {
  const c = Pn(() => Object.keys(l)),
    h = Pn(() => ({}));
  for (const f of c) h[f] = da(i, a, l[f], o);
  return h;
}
const s3 = { some: 0, all: 1 };
function l3(i, a, { root: l, margin: o, amount: c = "some" } = {}) {
  const h = hf(i),
    f = new WeakMap(),
    m = (p) => {
      p.forEach((v) => {
        const x = f.get(v.target);
        if (v.isIntersecting !== !!x)
          if (v.isIntersecting) {
            const S = a(v.target, v);
            typeof S == "function" ? f.set(v.target, S) : y.unobserve(v.target);
          } else typeof x == "function" && (x(v), f.delete(v.target));
      });
    },
    y = new IntersectionObserver(m, {
      root: l,
      rootMargin: o,
      threshold: typeof c == "number" ? c : s3[c],
    });
  return h.forEach((p) => y.observe(p)), () => y.disconnect();
}
function o3(
  i,
  { root: a, margin: l, amount: o, once: c = !1, initial: h = !1 } = {}
) {
  const [f, m] = L.useState(h);
  return (
    L.useEffect(() => {
      if (!i.current || (c && f)) return;
      const y = () => (m(!0), c ? void 0 : () => m(!1)),
        p = { root: (a && a.current) || void 0, margin: l, amount: o };
      return l3(i.current, y, p);
    }, [a, i, l, c, o]),
    f
  );
}
const r3 = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  u3 = (i) =>
    i.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, l, o) =>
      o ? o.toUpperCase() : l.toLowerCase()
    ),
  ly = (i) => {
    const a = u3(i);
    return a.charAt(0).toUpperCase() + a.slice(1);
  },
  Ig = (...i) =>
    i
      .filter((a, l, o) => !!a && a.trim() !== "" && o.indexOf(a) === l)
      .join(" ")
      .trim(),
  c3 = (i) => {
    for (const a in i)
      if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
  };
var f3 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const h3 = L.forwardRef(
  (
    {
      color: i = "currentColor",
      size: a = 24,
      strokeWidth: l = 2,
      absoluteStrokeWidth: o,
      className: c = "",
      children: h,
      iconNode: f,
      ...m
    },
    y
  ) =>
    L.createElement(
      "svg",
      {
        ref: y,
        ...f3,
        width: a,
        height: a,
        stroke: i,
        strokeWidth: o ? (Number(l) * 24) / Number(a) : l,
        className: Ig("lucide", c),
        ...(!h && !c3(m) && { "aria-hidden": "true" }),
        ...m,
      },
      [
        ...f.map(([p, v]) => L.createElement(p, v)),
        ...(Array.isArray(h) ? h : [h]),
      ]
    )
);
const jt = (i, a) => {
  const l = L.forwardRef(({ className: o, ...c }, h) =>
    L.createElement(h3, {
      ref: h,
      iconNode: a,
      className: Ig(`lucide-${r3(ly(i))}`, `lucide-${i}`, o),
      ...c,
    })
  );
  return (l.displayName = ly(i)), l;
};
const d3 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  m3 = jt("arrow-right", d3);
const p3 = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }],
  ],
  oy = jt("arrow-up-right", p3);
const y3 = [
    ["path", { d: "M10 12h4", key: "a56b0p" }],
    ["path", { d: "M10 8h4", key: "1sr2af" }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
    [
      "path",
      {
        d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
        key: "secmi2",
      },
    ],
    ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }],
  ],
  g3 = jt("building-2", y3);
const v3 = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
    ],
    ["path", { d: "M3 10h18", key: "8toen8" }],
  ],
  x3 = jt("calendar", v3);
const b3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  S3 = jt("check", b3);
const T3 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
  A3 = jt("chevron-left", T3);
const E3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  M3 = jt("chevron-right", E3);
const w3 = [
    ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
    ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }],
  ],
  C3 = jt("code", w3);
const D3 = [
    [
      "path",
      {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef",
      },
    ],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }],
  ],
  N3 = jt("github", D3);
const j3 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
    ],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  z3 = jt("globe", j3);
const R3 = [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0",
      },
    ],
  ],
  t1 = jt("heart", R3);
const O3 = [
    [
      "rect",
      {
        width: "20",
        height: "20",
        x: "2",
        y: "2",
        rx: "5",
        ry: "5",
        key: "2e1cvw",
      },
    ],
    [
      "path",
      { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" },
    ],
    ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
  ],
  V3 = jt("instagram", O3);
const _3 = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  B3 = jt("lightbulb", _3);
const U3 = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  H3 = jt("linkedin", U3);
const L3 = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
  ],
  e1 = jt("mail", L3);
const Y3 = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  q3 = jt("map-pin", Y3);
const G3 = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  X3 = jt("menu", G3);
const F3 = [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p",
      },
    ],
  ],
  Z3 = jt("message-square", F3);
const Q3 = [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
        key: "9njp5v",
      },
    ],
  ],
  n1 = jt("phone", Q3);
const K3 = [
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
        key: "m3kijz",
      },
    ],
    [
      "path",
      {
        d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
        key: "1fmvmk",
      },
    ],
    ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", key: "1f8sc4" }],
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
  ],
  k3 = jt("rocket", K3);
const J3 = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  P3 = jt("send", J3);
const W3 = [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr",
      },
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
  ],
  i1 = jt("sparkles", W3);
const $3 = [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
  ],
  a1 = jt("trending-up", $3);
const I3 = [
    [
      "path",
      {
        d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
        key: "pff0z6",
      },
    ],
  ],
  tA = jt("twitter", I3);
const eA = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  nA = jt("user", eA);
const iA = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  aA = jt("users", iA);
const sA = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  lA = jt("x", sA);
const oA = [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db",
      },
    ],
  ],
  s1 = jt("zap", oA),
  pc = [
    { name: "Home", href: "#home" },
    { name: "Events", href: "#features" },
    { name: "Join Us", href: "#form" },
    { name: "Contact", href: "#footer" },
  ],
  rA = () => {
    const [i, a] = L.useState(!1),
      [l, o] = L.useState(!1),
      [c, h] = L.useState("Home");
    L.useEffect(() => {
      const m = () => {
        a(window.scrollY > 50);
      };
      return (
        window.addEventListener("scroll", m, { passive: !0 }),
        () => window.removeEventListener("scroll", m)
      );
    }, []);
    const f = (m, y) => {
      h(m), o(!1);
      const p = document.querySelector(y);
      p && p.scrollIntoView({ behavior: "smooth" });
    };
    return b.jsxs(b.Fragment, {
      children: [
        b.jsx(W.nav, {
          "code-path": "src/sections/Navbar.tsx:38:7",
          initial: { y: -100, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 },
          className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            i ? "py-3" : "py-5"
          }`,
          children: b.jsx("div", {
            "code-path": "src/sections/Navbar.tsx:48:9",
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: b.jsxs("div", {
              "code-path": "src/sections/Navbar.tsx:49:11",
              className: `flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
                i
                  ? "glass-strong shadow-lg shadow-purple-500/10"
                  : "bg-transparent"
              }`,
              children: [
                b.jsxs(W.a, {
                  "code-path": "src/sections/Navbar.tsx:57:13",
                  href: "#home",
                  className: "flex items-center gap-2 group",
                  whileHover: { scale: 1.02 },
                  whileTap: { scale: 0.98 },
                  children: [
                    b.jsxs("div", {
                      "code-path": "src/sections/Navbar.tsx:63:15",
                      className:
                        "relative w-10 h-10 flex items-center justify-center",
                      children: [
                        b.jsx("div", {
                          "code-path": "src/sections/Navbar.tsx:64:17",
                          className:
                            "absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl opacity-80 group-hover:opacity-100 transition-opacity",
                        }),
                        b.jsx(s1, {
                          "code-path": "src/sections/Navbar.tsx:65:17",
                          className: "relative w-5 h-5 text-white",
                        }),
                      ],
                    }),
                    b.jsx("span", {
                      "code-path": "src/sections/Navbar.tsx:67:15",
                      className: "font-display font-bold text-xl tracking-wide",
                      children: "frosh",
                    }),
                  ],
                }),
                b.jsx("div", {
                  "code-path": "src/sections/Navbar.tsx:73:13",
                  className: "hidden md:flex items-center gap-1",
                  children: pc.map((m) =>
                    b.jsxs(
                      W.button,
                      {
                        "code-path": "src/sections/Navbar.tsx:75:17",
                        onClick: () => f(m.name, m.href),
                        className: `relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                          c === m.name
                            ? "text-white"
                            : "text-white/60 hover:text-white"
                        }`,
                        whileHover: { scale: 1.05 },
                        whileTap: { scale: 0.95 },
                        children: [
                          c === m.name &&
                            b.jsx(W.div, {
                              "code-path": "src/sections/Navbar.tsx:87:21",
                              layoutId: "activeNav",
                              className:
                                "absolute inset-0 bg-white/10 rounded-lg",
                              transition: {
                                type: "spring",
                                bounce: 0.2,
                                duration: 0.6,
                              },
                            }),
                          b.jsx("span", {
                            "code-path": "src/sections/Navbar.tsx:93:19",
                            className: "relative z-10",
                            children: m.name,
                          }),
                        ],
                      },
                      m.name
                    )
                  ),
                }),
                b.jsx("div", {
                  "code-path": "src/sections/Navbar.tsx:99:13",
                  className: "hidden md:block",
                  children: b.jsxs(W.a, {
                    "code-path": "src/sections/Navbar.tsx:100:15",
                    href: "#form",
                    onClick: () => f("Join Us", "#form"),
                    className:
                      "relative px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-500 text-white text-sm font-medium rounded-xl overflow-hidden group",
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    children: [
                      b.jsx("span", {
                        "code-path": "src/sections/Navbar.tsx:107:17",
                        className:
                          "absolute inset-0 bg-gradient-to-r from-purple-500 to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                      }),
                      b.jsx("span", {
                        "code-path": "src/sections/Navbar.tsx:108:17",
                        className: "relative z-10",
                        children: "Apply Now",
                      }),
                    ],
                  }),
                }),
                b.jsx(W.button, {
                  "code-path": "src/sections/Navbar.tsx:113:13",
                  onClick: () => o(!l),
                  className:
                    "md:hidden p-2 text-white/80 hover:text-white transition-colors",
                  whileHover: { scale: 1.1 },
                  whileTap: { scale: 0.9 },
                  children: l
                    ? b.jsx(lA, {
                        "code-path": "src/sections/Navbar.tsx:119:35",
                        className: "w-6 h-6",
                      })
                    : b.jsx(X3, {
                        "code-path": "src/sections/Navbar.tsx:119:63",
                        className: "w-6 h-6",
                      }),
                }),
              ],
            }),
          }),
        }),
        b.jsx(_g, {
          "code-path": "src/sections/Navbar.tsx:126:7",
          children:
            l &&
            b.jsx(W.div, {
              "code-path": "src/sections/Navbar.tsx:128:11",
              initial: { opacity: 0, y: -20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -20 },
              transition: { duration: 0.3 },
              className: "fixed inset-x-0 top-20 z-40 px-4 md:hidden",
              children: b.jsx("div", {
                "code-path": "src/sections/Navbar.tsx:135:13",
                className:
                  "glass-strong rounded-2xl p-4 shadow-xl shadow-purple-500/10",
                children: b.jsxs("div", {
                  "code-path": "src/sections/Navbar.tsx:136:15",
                  className: "flex flex-col gap-2",
                  children: [
                    pc.map((m, y) =>
                      b.jsx(
                        W.button,
                        {
                          "code-path": "src/sections/Navbar.tsx:138:19",
                          initial: { opacity: 0, x: -20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { delay: y * 0.1 },
                          onClick: () => f(m.name, m.href),
                          className: `px-4 py-3 text-left text-base font-medium rounded-xl transition-colors ${
                            c === m.name
                              ? "bg-purple-500/20 text-white"
                              : "text-white/70 hover:bg-white/5 hover:text-white"
                          }`,
                          children: m.name,
                        },
                        m.name
                      )
                    ),
                    b.jsx(W.a, {
                      "code-path": "src/sections/Navbar.tsx:153:17",
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: pc.length * 0.1 },
                      href: "#form",
                      onClick: () => f("Join Us", "#form"),
                      className:
                        "mt-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white text-center font-medium rounded-xl",
                      children: "Apply Now",
                    }),
                  ],
                }),
              }),
            }),
        }),
      ],
    });
  },
  uA = () => {
    const i = L.useRef(null),
      [a, l] = L.useState({ x: 0, y: 0 }),
      { scrollYProgress: o } = Wg({
        target: i,
        offset: ["start start", "end start"],
      }),
      c = da(o, [0, 0.5], [1, 0]),
      h = da(o, [0, 0.5], [0, -100]),
      f = da(o, [0, 0.5], [1, 0.95]);
    L.useEffect(() => {
      const v = (x) => {
        const S = (x.clientX / window.innerWidth - 0.5) * 20,
          w = (x.clientY / window.innerHeight - 0.5) * 20;
        l({ x: S, y: w });
      };
      return (
        window.addEventListener("mousemove", v),
        () => window.removeEventListener("mousemove", v)
      );
    }, []);
    const m = "Join the Future of Innovation".split(""),
      y = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.03, delayChildren: 0.3 },
        },
      },
      p = {
        hidden: { opacity: 0, y: 50, rotateX: -90 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
        },
      };
    return b.jsxs("section", {
      "code-path": "src/sections/Hero.tsx:56:5",
      ref: i,
      id: "home",
      className:
        "relative min-h-screen flex items-center justify-center overflow-hidden",
      children: [
        b.jsx(W.div, {
          "code-path": "src/sections/Hero.tsx:62:7",
          className:
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none",
          style: { x: a.x * 0.5, y: a.y * 0.5 },
          children: b.jsx("div", {
            "code-path": "src/sections/Hero.tsx:69:9",
            className:
              "absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-neon-blue/20 rounded-full blur-3xl animate-pulse-glow",
          }),
        }),
        b.jsx(W.div, {
          "code-path": "src/sections/Hero.tsx:73:7",
          className: "absolute top-1/4 right-1/4 w-64 h-64 pointer-events-none",
          animate: { y: [0, -30, 0], rotate: [0, 5, 0] },
          transition: { duration: 8, repeat: 1 / 0, ease: "easeInOut" },
          children: b.jsx("img", {
            "code-path": "src/sections/Hero.tsx:85:9",
            src: "/hero-decoration.jpg",
            alt: "",
            className: "w-full h-full object-contain opacity-40",
          }),
        }),
        b.jsx(W.div, {
          "code-path": "src/sections/Hero.tsx:92:7",
          className:
            "absolute bottom-1/4 left-1/4 w-48 h-48 pointer-events-none",
          animate: { y: [0, 20, 0], rotate: [0, -5, 0] },
          transition: {
            duration: 6,
            repeat: 1 / 0,
            ease: "easeInOut",
            delay: 1,
          },
          children: b.jsx("img", {
            "code-path": "src/sections/Hero.tsx:105:9",
            src: "/floating-orb.jpg",
            alt: "",
            className: "w-full h-full object-contain opacity-30",
          }),
        }),
        b.jsxs(W.div, {
          "code-path": "src/sections/Hero.tsx:113:7",
          className:
            "relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto",
          style: { opacity: c, y: h, scale: f },
          children: [
            b.jsxs(W.div, {
              "code-path": "src/sections/Hero.tsx:118:9",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.1 },
              className:
                "inline-flex items-center gap-2 px-4 py-2 mb-8 glass rounded-full",
              children: [
                b.jsx(i1, {
                  "code-path": "src/sections/Hero.tsx:124:11",
                  className: "w-4 h-4 text-purple-400",
                }),
                b.jsx("span", {
                  "code-path": "src/sections/Hero.tsx:125:11",
                  className: "text-sm text-white/80",
                  children: "Applications Open for 2025",
                }),
              ],
            }),
            b.jsx(W.h1, {
              "code-path": "src/sections/Hero.tsx:129:9",
              variants: y,
              initial: "hidden",
              animate: "visible",
              className:
                "font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 perspective-1000",
              style: {
                transform: `rotateX(${a.y * 0.1}deg) rotateY(${a.x * 0.1}deg)`,
              },
              children: m.map((v, x) =>
                b.jsx(
                  W.span,
                  {
                    "code-path": "src/sections/Hero.tsx:139:13",
                    variants: p,
                    className: `inline-block ${v === " " ? "w-4" : ""} ${
                      x >= 9 && x <= 15 ? "gradient-text" : "text-white"
                    }`,
                    style: { transformStyle: "preserve-3d" },
                    children: v === " " ? " " : v,
                  },
                  x
                )
              ),
            }),
            b.jsxs(W.p, {
              "code-path": "src/sections/Hero.tsx:153:9",
              initial: { opacity: 0, y: 20, filter: "blur(10px)" },
              animate: { opacity: 1, y: 0, filter: "blur(0px)" },
              transition: { duration: 1, delay: 0.8, ease: [0.19, 1, 0.22, 1] },
              className:
                "text-lg sm:text-xl md:text-2xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed",
              children: [
                "Be part of a community that's shaping tomorrow. Join",
                " ",
                b.jsx("span", {
                  "code-path": "src/sections/Hero.tsx:161:11",
                  className: "text-white font-medium",
                  children: "frosh",
                }),
                ", the premier tech society for innovators, creators, and dreamers.",
              ],
            }),
            b.jsxs(W.div, {
              "code-path": "src/sections/Hero.tsx:166:9",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 1 },
              className:
                "flex flex-col sm:flex-row items-center justify-center gap-4",
              children: [
                b.jsxs(W.a, {
                  "code-path": "src/sections/Hero.tsx:172:11",
                  href: "#form",
                  className:
                    "group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-2xl overflow-hidden shadow-lg shadow-purple-500/25",
                  whileHover: { scale: 1.02 },
                  whileTap: { scale: 0.98 },
                  children: [
                    b.jsx("span", {
                      "code-path": "src/sections/Hero.tsx:178:13",
                      className:
                        "absolute inset-0 bg-gradient-to-r from-purple-500 via-neon-blue to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    }),
                    b.jsx("span", {
                      "code-path": "src/sections/Hero.tsx:179:13",
                      className:
                        "absolute inset-0 btn-shimmer opacity-0 group-hover:opacity-100",
                    }),
                    b.jsxs("span", {
                      "code-path": "src/sections/Hero.tsx:180:13",
                      className: "relative z-10 flex items-center gap-2",
                      children: [
                        "Get Started",
                        b.jsx(m3, {
                          "code-path": "src/sections/Hero.tsx:182:15",
                          className:
                            "w-5 h-5 group-hover:translate-x-1 transition-transform",
                        }),
                      ],
                    }),
                  ],
                }),
                b.jsx(W.a, {
                  "code-path": "src/sections/Hero.tsx:186:11",
                  href: "#features",
                  className:
                    "px-8 py-4 text-white/80 font-medium rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all",
                  whileHover: { scale: 1.02 },
                  whileTap: { scale: 0.98 },
                  children: "Learn More",
                }),
              ],
            }),
            b.jsx(W.div, {
              "code-path": "src/sections/Hero.tsx:197:9",
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 1.2 },
              className: "mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto",
              children: [
                { value: "500+", label: "Members" },
                { value: "50+", label: "Projects" },
                { value: "20+", label: "Events" },
              ].map((v, x) =>
                b.jsxs(
                  W.div,
                  {
                    "code-path": "src/sections/Hero.tsx:208:13",
                    initial: { opacity: 0, scale: 0.8 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { delay: 1.4 + x * 0.1 },
                    className: "text-center",
                    children: [
                      b.jsx("div", {
                        "code-path": "src/sections/Hero.tsx:215:15",
                        className:
                          "font-display text-2xl sm:text-3xl font-bold gradient-text",
                        children: v.value,
                      }),
                      b.jsx("div", {
                        "code-path": "src/sections/Hero.tsx:218:15",
                        className: "text-sm text-white/50 mt-1",
                        children: v.label,
                      }),
                    ],
                  },
                  v.label
                )
              ),
            }),
          ],
        }),
        b.jsx(W.div, {
          "code-path": "src/sections/Hero.tsx:225:7",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 2 },
          className: "absolute bottom-8 left-1/2 -translate-x-1/2",
          children: b.jsx(W.div, {
            "code-path": "src/sections/Hero.tsx:231:9",
            animate: { y: [0, 10, 0] },
            transition: { duration: 2, repeat: 1 / 0 },
            className:
              "w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2",
            children: b.jsx(W.div, {
              "code-path": "src/sections/Hero.tsx:236:11",
              animate: { opacity: [0.5, 1, 0.5], y: [0, 8, 0] },
              transition: { duration: 2, repeat: 1 / 0 },
              className: "w-1.5 h-1.5 bg-purple-400 rounded-full",
            }),
          }),
        }),
      ],
    });
  },
  cA = [
    {
      icon: B3,
      title: "Innovation",
      description:
        "Work on cutting-edge projects that push the boundaries of technology and creativity.",
      color: "from-purple-500 to-purple-600",
      glowColor: "shadow-purple-500/30",
    },
    {
      icon: aA,
      title: "Community",
      description:
        "Connect with like-minded individuals who share your passion for technology.",
      color: "from-neon-blue to-blue-600",
      glowColor: "shadow-blue-500/30",
    },
    {
      icon: a1,
      title: "Growth",
      description:
        "Develop your skills and accelerate your career with mentorship and resources.",
      color: "from-pink-500 to-rose-600",
      glowColor: "shadow-pink-500/30",
    },
    {
      icon: C3,
      title: "Hackathons",
      description:
        "Participate in exciting coding competitions and build amazing projects.",
      color: "from-emerald-500 to-teal-600",
      glowColor: "shadow-emerald-500/30",
    },
    {
      icon: k3,
      title: "Startups",
      description:
        "Get support for your startup ideas and connect with potential investors.",
      color: "from-orange-500 to-amber-600",
      glowColor: "shadow-orange-500/30",
    },
    {
      icon: z3,
      title: "Network",
      description:
        "Build a professional network that will benefit you throughout your career.",
      color: "from-cyan-500 to-sky-600",
      glowColor: "shadow-cyan-500/30",
    },
  ],
  fA = () => {
    const i = L.useRef(null),
      a = o3(i, { once: !0, margin: "-100px" }),
      { scrollYProgress: l } = Wg({
        target: i,
        offset: ["start end", "end start"],
      }),
      o = da(l, [0, 0.3], [100, 0]),
      c = da(l, [0, 0.2], [0, 1]);
    return b.jsxs("section", {
      "code-path": "src/sections/Features.tsx:63:5",
      ref: i,
      id: "features",
      className: "relative py-32 overflow-hidden",
      children: [
        b.jsxs(W.div, {
          "code-path": "src/sections/Features.tsx:69:7",
          style: { y: o, opacity: c },
          className: "text-center mb-20 px-4",
          children: [
            b.jsxs(W.div, {
              "code-path": "src/sections/Features.tsx:73:9",
              initial: { opacity: 0, scale: 0.9 },
              animate: a ? { opacity: 1, scale: 1 } : {},
              transition: { duration: 0.6 },
              className:
                "inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full",
              children: [
                b.jsx("span", {
                  "code-path": "src/sections/Features.tsx:79:11",
                  className: "w-2 h-2 bg-purple-400 rounded-full animate-pulse",
                }),
                b.jsx("span", {
                  "code-path": "src/sections/Features.tsx:80:11",
                  className: "text-sm text-white/70",
                  children: "Why Join Us",
                }),
              ],
            }),
            b.jsxs(W.h2, {
              "code-path": "src/sections/Features.tsx:83:9",
              initial: { opacity: 0, y: 30 },
              animate: a ? { opacity: 1, y: 0 } : {},
              transition: { duration: 0.8, delay: 0.1 },
              className:
                "font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6",
              children: [
                b.jsx("span", {
                  "code-path": "src/sections/Features.tsx:89:11",
                  className: "text-white",
                  children: "Unlock Your ",
                }),
                b.jsx("span", {
                  "code-path": "src/sections/Features.tsx:90:11",
                  className: "gradient-text",
                  children: "Potential",
                }),
              ],
            }),
            b.jsx(W.p, {
              "code-path": "src/sections/Features.tsx:93:9",
              initial: { opacity: 0, y: 20 },
              animate: a ? { opacity: 1, y: 0 } : {},
              transition: { duration: 0.8, delay: 0.2 },
              className: "text-lg text-white/50 max-w-2xl mx-auto",
              children:
                "Discover the benefits of being part of frosh and how we can help you achieve your goals in the tech industry.",
            }),
          ],
        }),
        b.jsx("div", {
          "code-path": "src/sections/Features.tsx:105:7",
          className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
          children: b.jsx("div", {
            "code-path": "src/sections/Features.tsx:106:9",
            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
            children: cA.map((h, f) =>
              b.jsx(
                hA,
                {
                  "code-path": "src/sections/Features.tsx:108:13",
                  feature: h,
                  index: f,
                  isInView: a,
                },
                h.title
              )
            ),
          }),
        }),
        b.jsx("div", {
          "code-path": "src/sections/Features.tsx:119:7",
          className:
            "absolute top-1/2 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none",
        }),
        b.jsx("div", {
          "code-path": "src/sections/Features.tsx:120:7",
          className:
            "absolute bottom-0 right-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none",
        }),
      ],
    });
  },
  hA = ({ feature: i, index: a, isInView: l }) => {
    const o = L.useRef(null),
      c = i.icon;
    return b.jsx(W.div, {
      "code-path": "src/sections/Features.tsx:136:5",
      ref: o,
      initial: { opacity: 0, y: 50, rotateX: -15 },
      animate: l ? { opacity: 1, y: 0, rotateX: 0 } : {},
      transition: { duration: 0.8, delay: a * 0.1, ease: [0.19, 1, 0.22, 1] },
      whileHover: { y: -10, scale: 1.02 },
      className: "group relative",
      children: b.jsxs("div", {
        "code-path": "src/sections/Features.tsx:148:7",
        className:
          "relative h-full glass rounded-3xl p-8 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-purple-500/10",
        children: [
          b.jsx("div", {
            "code-path": "src/sections/Features.tsx:150:9",
            className:
              "absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
            children: b.jsx("div", {
              "code-path": "src/sections/Features.tsx:151:11",
              className: `absolute inset-0 bg-gradient-to-br ${i.color} opacity-20 rounded-3xl`,
            }),
          }),
          b.jsx(W.div, {
            "code-path": "src/sections/Features.tsx:155:9",
            className: `relative w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${i.color} flex items-center justify-center ${i.glowColor} shadow-lg`,
            whileHover: { rotate: 5, scale: 1.1 },
            transition: { type: "spring", stiffness: 300 },
            children: b.jsx(c, {
              "code-path": "src/sections/Features.tsx:160:11",
              className: "w-7 h-7 text-white",
            }),
          }),
          b.jsx("h3", {
            "code-path": "src/sections/Features.tsx:164:9",
            className:
              "relative font-display text-xl font-semibold text-white mb-3",
            children: i.title,
          }),
          b.jsx("p", {
            "code-path": "src/sections/Features.tsx:167:9",
            className: "relative text-white/60 leading-relaxed",
            children: i.description,
          }),
          b.jsx("div", {
            "code-path": "src/sections/Features.tsx:172:9",
            className:
              "absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            children: b.jsx(W.div, {
              "code-path": "src/sections/Features.tsx:173:11",
              animate: { x: [0, 5, 0] },
              transition: { duration: 1.5, repeat: 1 / 0 },
              className: `w-8 h-8 rounded-full bg-gradient-to-br ${i.color} flex items-center justify-center`,
              children: b.jsx(a1, {
                "code-path": "src/sections/Features.tsx:178:13",
                className: "w-4 h-4 text-white",
              }),
            }),
          }),
          b.jsx("div", {
            "code-path": "src/sections/Features.tsx:183:9",
            className: `absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${i.color} opacity-0 group-hover:opacity-20 blur-[60px] transition-opacity duration-500`,
          }),
        ],
      }),
    });
  },
  dA = {
    fullName: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    interests: [],
    message: "",
  },
  mA = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Mechanical",
    "Civil",
    "Electrical",
    "Other",
  ],
  pA = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"],
  yA = [
    "Web Development",
    "Mobile Apps",
    "AI/ML",
    "Data Science",
    "Cybersecurity",
    "Cloud Computing",
    "DevOps",
    "UI/UX Design",
    "Blockchain",
    "IoT",
    "Game Development",
    "Open Source",
  ],
  gA = () => {
    const [i, a] = L.useState(1),
      [l, o] = L.useState(dA),
      [c, h] = L.useState(!1),
      [f, m] = L.useState(!1),
      [y, p] = L.useState(null),
      v = L.useRef(null),
      x = 4,
      S = (B, G) => {
        o((Q) => ({ ...Q, [B]: G }));
      },
      w = (B) => {
        o((G) => ({
          ...G,
          interests: G.interests.includes(B)
            ? G.interests.filter((Q) => Q !== B)
            : [...G.interests, B],
        }));
      },
      N = () => {
        i < x && a(i + 1);
      },
      V = () => {
        i > 1 && a(i - 1);
      },
      Y = async () => {
        h(!0), await new Promise((B) => setTimeout(B, 2e3)), h(!1), m(!0);
      },
      q = () => {
        let B = 0;
        return (
          l.fullName && (B += 10),
          l.email && (B += 10),
          l.phone && (B += 10),
          l.department && (B += 10),
          l.year && (B += 10),
          l.interests.length > 0 && (B += 20),
          l.message && (B += 20),
          f && (B = 100),
          B
        );
      },
      X = () => {
        switch (i) {
          case 1:
            return l.fullName && l.email && l.phone;
          case 2:
            return l.department && l.year;
          case 3:
            return l.interests.length > 0;
          case 4:
            return l.message.length >= 20;
          default:
            return !1;
        }
      };
    return f
      ? b.jsx(TA, { "code-path": "src/sections/Form.tsx:133:12" })
      : b.jsx("section", {
          "code-path": "src/sections/Form.tsx:137:5",
          id: "form",
          className: "relative py-32 overflow-hidden",
          children: b.jsxs("div", {
            "code-path": "src/sections/Form.tsx:138:7",
            className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              b.jsxs(W.div, {
                "code-path": "src/sections/Form.tsx:140:9",
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { duration: 0.8 },
                className: "text-center mb-12",
                children: [
                  b.jsxs("div", {
                    "code-path": "src/sections/Form.tsx:147:11",
                    className:
                      "inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full",
                    children: [
                      b.jsx(i1, {
                        "code-path": "src/sections/Form.tsx:148:13",
                        className: "w-4 h-4 text-purple-400",
                      }),
                      b.jsx("span", {
                        "code-path": "src/sections/Form.tsx:149:13",
                        className: "text-sm text-white/70",
                        children: "Join the Community",
                      }),
                    ],
                  }),
                  b.jsxs("h2", {
                    "code-path": "src/sections/Form.tsx:151:11",
                    className:
                      "font-display text-4xl sm:text-5xl font-bold mb-4",
                    children: [
                      b.jsx("span", {
                        "code-path": "src/sections/Form.tsx:152:13",
                        className: "text-white",
                        children: "Apply ",
                      }),
                      b.jsx("span", {
                        "code-path": "src/sections/Form.tsx:153:13",
                        className: "gradient-text",
                        children: "Now",
                      }),
                    ],
                  }),
                  b.jsx("p", {
                    "code-path": "src/sections/Form.tsx:155:11",
                    className: "text-white/50",
                    children:
                      "Fill out the form below to join frosh and start your journey.",
                  }),
                ],
              }),
              b.jsxs(W.div, {
                "code-path": "src/sections/Form.tsx:161:9",
                ref: v,
                initial: { opacity: 0, y: 50 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { duration: 0.8, delay: 0.2 },
                className: "relative",
                children: [
                  b.jsxs("div", {
                    "code-path": "src/sections/Form.tsx:170:11",
                    className: "mb-8",
                    children: [
                      b.jsxs("div", {
                        "code-path": "src/sections/Form.tsx:171:13",
                        className:
                          "flex justify-between text-sm text-white/50 mb-2",
                        children: [
                          b.jsx("span", {
                            "code-path": "src/sections/Form.tsx:172:15",
                            children: "Progress",
                          }),
                          b.jsxs("span", {
                            "code-path": "src/sections/Form.tsx:173:15",
                            children: [q(), "%"],
                          }),
                        ],
                      }),
                      b.jsx("div", {
                        "code-path": "src/sections/Form.tsx:175:13",
                        className:
                          "h-2 bg-white/10 rounded-full overflow-hidden",
                        children: b.jsx(W.div, {
                          "code-path": "src/sections/Form.tsx:176:15",
                          className:
                            "h-full bg-gradient-to-r from-purple-500 to-neon-blue rounded-full",
                          initial: { width: 0 },
                          animate: { width: `${q()}%` },
                          transition: {
                            duration: 0.5,
                            ease: [0.19, 1, 0.22, 1],
                          },
                          children: b.jsx("div", {
                            "code-path": "src/sections/Form.tsx:182:17",
                            className: "h-full progress-shine",
                          }),
                        }),
                      }),
                    ],
                  }),
                  b.jsx("div", {
                    "code-path": "src/sections/Form.tsx:188:11",
                    className: "flex justify-center gap-2 mb-8",
                    children: Array.from({ length: x }).map((B, G) =>
                      b.jsx(
                        W.div,
                        {
                          "code-path": "src/sections/Form.tsx:190:15",
                          className: `w-3 h-3 rounded-full transition-colors ${
                            G + 1 === i
                              ? "bg-purple-500"
                              : G + 1 < i
                              ? "bg-purple-500/50"
                              : "bg-white/20"
                          }`,
                          animate: G + 1 === i ? { scale: [1, 1.2, 1] } : {},
                          transition: { duration: 0.3 },
                        },
                        G
                      )
                    ),
                  }),
                  b.jsxs("div", {
                    "code-path": "src/sections/Form.tsx:206:11",
                    className: "glass rounded-3xl p-8 sm:p-10",
                    children: [
                      b.jsx(_g, {
                        "code-path": "src/sections/Form.tsx:207:13",
                        mode: "wait",
                        children: b.jsxs(
                          W.div,
                          {
                            "code-path": "src/sections/Form.tsx:208:15",
                            initial: { opacity: 0, x: 20 },
                            animate: { opacity: 1, x: 0 },
                            exit: { opacity: 0, x: -20 },
                            transition: { duration: 0.3 },
                            children: [
                              i === 1 &&
                                b.jsx(vA, {
                                  "code-path": "src/sections/Form.tsx:216:19",
                                  formData: l,
                                  updateFormData: S,
                                  focusedField: y,
                                  setFocusedField: p,
                                }),
                              i === 2 &&
                                b.jsx(xA, {
                                  "code-path": "src/sections/Form.tsx:224:19",
                                  formData: l,
                                  updateFormData: S,
                                }),
                              i === 3 &&
                                b.jsx(bA, {
                                  "code-path": "src/sections/Form.tsx:230:19",
                                  formData: l,
                                  toggleInterest: w,
                                }),
                              i === 4 &&
                                b.jsx(SA, {
                                  "code-path": "src/sections/Form.tsx:236:19",
                                  formData: l,
                                  updateFormData: S,
                                  focusedField: y,
                                  setFocusedField: p,
                                }),
                            ],
                          },
                          i
                        ),
                      }),
                      b.jsxs("div", {
                        "code-path": "src/sections/Form.tsx:247:13",
                        className: "flex justify-between mt-10",
                        children: [
                          b.jsxs(W.button, {
                            "code-path": "src/sections/Form.tsx:248:15",
                            onClick: V,
                            disabled: i === 1,
                            className: `flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                              i === 1
                                ? "opacity-0 pointer-events-none"
                                : "text-white/70 hover:text-white hover:bg-white/5"
                            }`,
                            whileHover: { x: -5 },
                            whileTap: { scale: 0.95 },
                            children: [
                              b.jsx(A3, {
                                "code-path": "src/sections/Form.tsx:259:17",
                                className: "w-5 h-5",
                              }),
                              "Back",
                            ],
                          }),
                          i < x
                            ? b.jsxs(W.button, {
                                "code-path": "src/sections/Form.tsx:264:17",
                                onClick: N,
                                disabled: !X(),
                                className: `flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all ${
                                  X()
                                    ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg shadow-purple-500/25"
                                    : "bg-white/10 text-white/40 cursor-not-allowed"
                                }`,
                                whileHover: X() ? { scale: 1.02 } : {},
                                whileTap: X() ? { scale: 0.98 } : {},
                                children: [
                                  "Next",
                                  b.jsx(M3, {
                                    "code-path": "src/sections/Form.tsx:276:19",
                                    className: "w-5 h-5",
                                  }),
                                ],
                              })
                            : b.jsx(W.button, {
                                "code-path": "src/sections/Form.tsx:279:17",
                                onClick: Y,
                                disabled: !X() || c,
                                className: `flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all ${
                                  X() && !c
                                    ? "bg-gradient-to-r from-purple-600 to-neon-blue text-white shadow-lg shadow-purple-500/25"
                                    : "bg-white/10 text-white/40 cursor-not-allowed"
                                }`,
                                whileHover: X() && !c ? { scale: 1.02 } : {},
                                whileTap: X() && !c ? { scale: 0.98 } : {},
                                children: c
                                  ? b.jsxs(b.Fragment, {
                                      children: [
                                        b.jsx(W.div, {
                                          "code-path":
                                            "src/sections/Form.tsx:292:23",
                                          animate: { rotate: 360 },
                                          transition: {
                                            duration: 1,
                                            repeat: 1 / 0,
                                            ease: "linear",
                                          },
                                          className:
                                            "w-5 h-5 border-2 border-white/30 border-t-white rounded-full",
                                        }),
                                        "Submitting...",
                                      ],
                                    })
                                  : b.jsxs(b.Fragment, {
                                      children: [
                                        b.jsx(P3, {
                                          "code-path":
                                            "src/sections/Form.tsx:301:23",
                                          className: "w-5 h-5",
                                        }),
                                        "Submit Application",
                                      ],
                                    }),
                              }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
  },
  vA = ({
    formData: i,
    updateFormData: a,
    focusedField: l,
    setFocusedField: o,
  }) =>
    b.jsxs("div", {
      "code-path": "src/sections/Form.tsx:324:3",
      className: "space-y-6",
      children: [
        b.jsx("h3", {
          "code-path": "src/sections/Form.tsx:325:5",
          className: "font-display text-2xl font-semibold text-white mb-6",
          children: "Personal Information",
        }),
        b.jsxs("div", {
          "code-path": "src/sections/Form.tsx:329:5",
          className: "space-y-5",
          children: [
            b.jsx(yc, {
              "code-path": "src/sections/Form.tsx:330:7",
              label: "Full Name",
              icon: nA,
              value: i.fullName,
              onChange: (c) => a("fullName", c),
              isFocused: l === "fullName",
              onFocus: () => o?.("fullName"),
              onBlur: () => o?.(null),
              placeholder: "John Doe",
            }),
            b.jsx(yc, {
              "code-path": "src/sections/Form.tsx:341:7",
              label: "Email Address",
              icon: e1,
              type: "email",
              value: i.email,
              onChange: (c) => a("email", c),
              isFocused: l === "email",
              onFocus: () => o?.("email"),
              onBlur: () => o?.(null),
              placeholder: "john@example.com",
            }),
            b.jsx(yc, {
              "code-path": "src/sections/Form.tsx:353:7",
              label: "Phone Number",
              icon: n1,
              type: "tel",
              value: i.phone,
              onChange: (c) => a("phone", c),
              isFocused: l === "phone",
              onFocus: () => o?.("phone"),
              onBlur: () => o?.(null),
              placeholder: "+1 234 567 890",
            }),
          ],
        }),
      ],
    }),
  xA = ({ formData: i, updateFormData: a }) =>
    b.jsxs("div", {
      "code-path": "src/sections/Form.tsx:369:3",
      className: "space-y-6",
      children: [
        b.jsx("h3", {
          "code-path": "src/sections/Form.tsx:370:5",
          className: "font-display text-2xl font-semibold text-white mb-6",
          children: "Academic Details",
        }),
        b.jsxs("div", {
          "code-path": "src/sections/Form.tsx:374:5",
          className: "space-y-5",
          children: [
            b.jsxs("div", {
              "code-path": "src/sections/Form.tsx:375:7",
              children: [
                b.jsxs("label", {
                  "code-path": "src/sections/Form.tsx:376:9",
                  className: "block text-sm text-white/60 mb-3",
                  children: [
                    b.jsx(g3, {
                      "code-path": "src/sections/Form.tsx:377:11",
                      className: "w-4 h-4 inline mr-2",
                    }),
                    "Department / Branch",
                  ],
                }),
                b.jsx("div", {
                  "code-path": "src/sections/Form.tsx:380:9",
                  className: "grid grid-cols-2 gap-3",
                  children: mA.map((l) =>
                    b.jsx(
                      W.button,
                      {
                        "code-path": "src/sections/Form.tsx:382:13",
                        onClick: () => a("department", l),
                        className: `px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          i.department === l
                            ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                            : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                        }`,
                        whileHover: { scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        children: l,
                      },
                      l
                    )
                  ),
                }),
              ],
            }),
            b.jsxs("div", {
              "code-path": "src/sections/Form.tsx:399:7",
              children: [
                b.jsxs("label", {
                  "code-path": "src/sections/Form.tsx:400:9",
                  className: "block text-sm text-white/60 mb-3",
                  children: [
                    b.jsx(x3, {
                      "code-path": "src/sections/Form.tsx:401:11",
                      className: "w-4 h-4 inline mr-2",
                    }),
                    "Year of Study",
                  ],
                }),
                b.jsx("div", {
                  "code-path": "src/sections/Form.tsx:404:9",
                  className: "flex flex-wrap gap-3",
                  children: pA.map((l) =>
                    b.jsx(
                      W.button,
                      {
                        "code-path": "src/sections/Form.tsx:406:13",
                        onClick: () => a("year", l),
                        className: `px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                          i.year === l
                            ? "bg-neon-blue text-black shadow-lg shadow-blue-500/25"
                            : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                        }`,
                        whileHover: { scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        children: l,
                      },
                      l
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  bA = ({ formData: i, toggleInterest: a }) =>
    b.jsxs("div", {
      "code-path": "src/sections/Form.tsx:427:3",
      className: "space-y-6",
      children: [
        b.jsx("h3", {
          "code-path": "src/sections/Form.tsx:428:5",
          className: "font-display text-2xl font-semibold text-white mb-6",
          children: "Your Interests",
        }),
        b.jsxs("p", {
          "code-path": "src/sections/Form.tsx:431:5",
          className: "text-white/50 text-sm mb-4",
          children: [
            b.jsx(t1, {
              "code-path": "src/sections/Form.tsx:432:7",
              className: "w-4 h-4 inline mr-2",
            }),
            "Select all that apply",
          ],
        }),
        b.jsx("div", {
          "code-path": "src/sections/Form.tsx:436:5",
          className: "flex flex-wrap gap-3",
          children: yA.map((l) =>
            b.jsxs(
              W.button,
              {
                "code-path": "src/sections/Form.tsx:438:9",
                onClick: () => a(l),
                className: `px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i.interests.includes(l)
                    ? "bg-gradient-to-r from-purple-500 to-neon-blue text-white shadow-lg"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                }`,
                whileHover: { scale: 1.05 },
                whileTap: { scale: 0.95 },
                children: [
                  i.interests.includes(l) &&
                    b.jsx(S3, {
                      "code-path": "src/sections/Form.tsx:450:13",
                      className: "w-3 h-3 inline mr-1",
                    }),
                  l,
                ],
              },
              l
            )
          ),
        }),
        i.interests.length > 0 &&
          b.jsxs(W.p, {
            "code-path": "src/sections/Form.tsx:458:7",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "text-sm text-purple-400",
            children: [
              i.interests.length,
              " interest",
              i.interests.length > 1 ? "s" : "",
              " selected",
            ],
          }),
      ],
    }),
  SA = ({
    formData: i,
    updateFormData: a,
    focusedField: l,
    setFocusedField: o,
  }) =>
    b.jsxs("div", {
      "code-path": "src/sections/Form.tsx:470:3",
      className: "space-y-6",
      children: [
        b.jsx("h3", {
          "code-path": "src/sections/Form.tsx:471:5",
          className: "font-display text-2xl font-semibold text-white mb-6",
          children: "Why Join frosh?",
        }),
        b.jsxs("div", {
          "code-path": "src/sections/Form.tsx:475:5",
          children: [
            b.jsxs("label", {
              "code-path": "src/sections/Form.tsx:476:7",
              className: "block text-sm text-white/60 mb-3",
              children: [
                b.jsx(Z3, {
                  "code-path": "src/sections/Form.tsx:477:9",
                  className: "w-4 h-4 inline mr-2",
                }),
                "Tell us about yourself and why you want to join",
              ],
            }),
            b.jsxs("div", {
              "code-path": "src/sections/Form.tsx:480:7",
              className: "relative",
              children: [
                b.jsx("textarea", {
                  "code-path": "src/sections/Form.tsx:481:9",
                  value: i.message,
                  onChange: (c) => a("message", c.target.value),
                  onFocus: () => o?.("message"),
                  onBlur: () => o?.(null),
                  placeholder: "I want to join frosh because...",
                  rows: 5,
                  className: `w-full px-5 py-4 bg-white/5 border rounded-2xl text-white placeholder-white/30 resize-none transition-all duration-300 ${
                    l === "message"
                      ? "border-purple-500 shadow-lg shadow-purple-500/20"
                      : "border-white/10 hover:border-white/20"
                  }`,
                }),
                b.jsxs("div", {
                  "code-path": "src/sections/Form.tsx:494:9",
                  className: "absolute bottom-4 right-4 text-xs text-white/40",
                  children: [i.message.length, " chars"],
                }),
              ],
            }),
            b.jsx("p", {
              "code-path": "src/sections/Form.tsx:498:7",
              className: "text-sm text-white/40 mt-2",
              children: "Minimum 20 characters recommended",
            }),
          ],
        }),
      ],
    }),
  yc = ({
    label: i,
    icon: a,
    type: l = "text",
    value: o,
    onChange: c,
    isFocused: h,
    onFocus: f,
    onBlur: m,
    placeholder: y,
  }) => {
    const p = h || o.length > 0;
    return b.jsxs("div", {
      "code-path": "src/sections/Form.tsx:532:5",
      className: "relative",
      children: [
        b.jsx(W.label, {
          "code-path": "src/sections/Form.tsx:533:7",
          className:
            "absolute left-12 text-white/50 pointer-events-none origin-left",
          animate: {
            y: p ? -28 : 14,
            scale: p ? 0.85 : 1,
            color: h ? "rgba(168, 85, 247, 1)" : "rgba(255, 255, 255, 0.5)",
          },
          transition: { duration: 0.2 },
          children: i,
        }),
        b.jsxs("div", {
          "code-path": "src/sections/Form.tsx:544:7",
          className: "relative",
          children: [
            b.jsx(a, {
              "code-path": "src/sections/Form.tsx:545:9",
              className: `absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                h ? "text-purple-400" : "text-white/40"
              }`,
            }),
            b.jsx("input", {
              "code-path": "src/sections/Form.tsx:548:9",
              type: l,
              value: o,
              onChange: (v) => c(v.target.value),
              onFocus: f,
              onBlur: m,
              placeholder: h ? y : "",
              className: `w-full pl-12 pr-4 py-4 bg-white/5 border rounded-2xl text-white transition-all duration-300 ${
                h
                  ? "border-purple-500 shadow-lg shadow-purple-500/20"
                  : "border-white/10 hover:border-white/20"
              }`,
            }),
            h &&
              b.jsx(W.div, {
                "code-path": "src/sections/Form.tsx:562:11",
                layoutId: "inputGlow",
                className:
                  "absolute inset-0 rounded-2xl bg-purple-500/10 -z-10",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
              }),
          ],
        }),
      ],
    });
  },
  TA = () =>
    b.jsx("section", {
      "code-path": "src/sections/Form.tsx:577:3",
      id: "form",
      className: "relative py-32 overflow-hidden",
      children: b.jsx("div", {
        "code-path": "src/sections/Form.tsx:578:5",
        className: "max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
        children: b.jsxs(W.div, {
          "code-path": "src/sections/Form.tsx:579:7",
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
          className: "glass rounded-3xl p-12",
          children: [
            b.jsx(W.div, {
              "code-path": "src/sections/Form.tsx:585:9",
              initial: { scale: 0 },
              animate: { scale: 1 },
              transition: { delay: 0.3, type: "spring", stiffness: 200 },
              className:
                "w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 to-neon-blue flex items-center justify-center shadow-2xl shadow-purple-500/30",
              children: b.jsx("svg", {
                "code-path": "src/sections/Form.tsx:591:11",
                className: "w-12 h-12 text-white",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "3",
                children: b.jsx(W.path, {
                  "code-path": "src/sections/Form.tsx:592:13",
                  d: "M5 13l4 4L19 7",
                  className: "animate-checkmark",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                }),
              }),
            }),
            b.jsx(W.h3, {
              "code-path": "src/sections/Form.tsx:601:9",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.5 },
              className: "font-display text-3xl font-bold text-white mb-4",
              children: "Application Submitted!",
            }),
            b.jsx(W.p, {
              "code-path": "src/sections/Form.tsx:610:9",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.6 },
              className: "text-white/60 mb-8",
              children:
                "Thank you for applying to frosh! We'll review your application and get back to you soon.",
            }),
            b.jsx(W.div, {
              "code-path": "src/sections/Form.tsx:619:9",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.7 },
              className: "flex justify-center gap-4",
              children: b.jsx("a", {
                "code-path": "src/sections/Form.tsx:625:11",
                href: "#home",
                onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
                className:
                  "px-6 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors",
                children: "Back to Home",
              }),
            }),
          ],
        }),
      }),
    }),
  AA = [
    { name: "GitHub", icon: N3, href: "#" },
    { name: "Twitter", icon: tA, href: "#" },
    { name: "LinkedIn", icon: H3, href: "#" },
    { name: "Instagram", icon: V3, href: "#" },
  ],
  EA = [
    { name: "Home", href: "#home" },
    { name: "Events", href: "#features" },
    { name: "Join Us", href: "#form" },
    { name: "Contact", href: "#footer" },
  ],
  MA = [
    { name: "Documentation", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Team", href: "#" },
  ],
  wA = () => {
    const i = (a) => {
      if (a.startsWith("#")) {
        const l = document.querySelector(a);
        l && l.scrollIntoView({ behavior: "smooth" });
      }
    };
    return b.jsxs("footer", {
      "code-path": "src/sections/Footer.tsx:47:5",
      id: "footer",
      className: "relative pt-24 pb-8 overflow-hidden",
      children: [
        b.jsx("div", {
          "code-path": "src/sections/Footer.tsx:49:7",
          className:
            "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent",
        }),
        b.jsxs("div", {
          "code-path": "src/sections/Footer.tsx:51:7",
          className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
          children: [
            b.jsxs("div", {
              "code-path": "src/sections/Footer.tsx:53:9",
              className:
                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16",
              children: [
                b.jsxs(W.div, {
                  "code-path": "src/sections/Footer.tsx:55:11",
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6 },
                  className: "lg:col-span-1",
                  children: [
                    b.jsxs("a", {
                      "code-path": "src/sections/Footer.tsx:62:13",
                      href: "#home",
                      className: "flex items-center gap-2 mb-6 group",
                      children: [
                        b.jsxs("div", {
                          "code-path": "src/sections/Footer.tsx:63:15",
                          className:
                            "relative w-12 h-12 flex items-center justify-center",
                          children: [
                            b.jsx("div", {
                              "code-path": "src/sections/Footer.tsx:64:17",
                              className:
                                "absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl opacity-80 group-hover:opacity-100 transition-opacity",
                            }),
                            b.jsx(s1, {
                              "code-path": "src/sections/Footer.tsx:65:17",
                              className: "relative w-6 h-6 text-white",
                            }),
                          ],
                        }),
                        b.jsx("span", {
                          "code-path": "src/sections/Footer.tsx:67:15",
                          className:
                            "font-display font-bold text-2xl tracking-wide",
                          children: "frosh",
                        }),
                      ],
                    }),
                    b.jsx("p", {
                      "code-path": "src/sections/Footer.tsx:69:13",
                      className: "text-white/50 mb-6 leading-relaxed",
                      children:
                        "Empowering the next generation of innovators, creators, and tech leaders. Join us in shaping the future.",
                    }),
                    b.jsx("div", {
                      "code-path": "src/sections/Footer.tsx:75:13",
                      className: "flex gap-3",
                      children: AA.map((a) =>
                        b.jsx(
                          W.a,
                          {
                            "code-path": "src/sections/Footer.tsx:77:17",
                            href: a.href,
                            className:
                              "w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-purple-500/20 transition-all",
                            whileHover: { scale: 1.1, y: -2 },
                            whileTap: { scale: 0.95 },
                            "aria-label": a.name,
                            children: b.jsx(a.icon, {
                              "code-path": "src/sections/Footer.tsx:85:19",
                              className: "w-5 h-5",
                            }),
                          },
                          a.name
                        )
                      ),
                    }),
                  ],
                }),
                b.jsxs(W.div, {
                  "code-path": "src/sections/Footer.tsx:92:11",
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6, delay: 0.1 },
                  children: [
                    b.jsx("h4", {
                      "code-path": "src/sections/Footer.tsx:98:13",
                      className:
                        "font-display font-semibold text-lg text-white mb-6",
                      children: "Quick Links",
                    }),
                    b.jsx("ul", {
                      "code-path": "src/sections/Footer.tsx:101:13",
                      className: "space-y-3",
                      children: EA.map((a) =>
                        b.jsx(
                          "li",
                          {
                            "code-path": "src/sections/Footer.tsx:103:17",
                            children: b.jsxs("button", {
                              "code-path": "src/sections/Footer.tsx:104:19",
                              onClick: () => i(a.href),
                              className:
                                "group flex items-center gap-2 text-white/50 hover:text-white transition-colors",
                              children: [
                                b.jsx("span", {
                                  "code-path": "src/sections/Footer.tsx:108:21",
                                  children: a.name,
                                }),
                                b.jsx(oy, {
                                  "code-path": "src/sections/Footer.tsx:109:21",
                                  className:
                                    "w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity",
                                }),
                              ],
                            }),
                          },
                          a.name
                        )
                      ),
                    }),
                  ],
                }),
                b.jsxs(W.div, {
                  "code-path": "src/sections/Footer.tsx:117:11",
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6, delay: 0.2 },
                  children: [
                    b.jsx("h4", {
                      "code-path": "src/sections/Footer.tsx:123:13",
                      className:
                        "font-display font-semibold text-lg text-white mb-6",
                      children: "Resources",
                    }),
                    b.jsx("ul", {
                      "code-path": "src/sections/Footer.tsx:126:13",
                      className: "space-y-3",
                      children: MA.map((a) =>
                        b.jsx(
                          "li",
                          {
                            "code-path": "src/sections/Footer.tsx:128:17",
                            children: b.jsxs("a", {
                              "code-path": "src/sections/Footer.tsx:129:19",
                              href: a.href,
                              className:
                                "group flex items-center gap-2 text-white/50 hover:text-white transition-colors",
                              children: [
                                b.jsx("span", {
                                  "code-path": "src/sections/Footer.tsx:133:21",
                                  children: a.name,
                                }),
                                b.jsx(oy, {
                                  "code-path": "src/sections/Footer.tsx:134:21",
                                  className:
                                    "w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity",
                                }),
                              ],
                            }),
                          },
                          a.name
                        )
                      ),
                    }),
                  ],
                }),
                b.jsxs(W.div, {
                  "code-path": "src/sections/Footer.tsx:142:11",
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6, delay: 0.3 },
                  children: [
                    b.jsx("h4", {
                      "code-path": "src/sections/Footer.tsx:148:13",
                      className:
                        "font-display font-semibold text-lg text-white mb-6",
                      children: "Contact Us",
                    }),
                    b.jsxs("ul", {
                      "code-path": "src/sections/Footer.tsx:151:13",
                      className: "space-y-4",
                      children: [
                        b.jsxs("li", {
                          "code-path": "src/sections/Footer.tsx:152:15",
                          className: "flex items-start gap-3",
                          children: [
                            b.jsx(q3, {
                              "code-path": "src/sections/Footer.tsx:153:17",
                              className: "w-5 h-5 text-purple-400 mt-0.5",
                            }),
                            b.jsxs("span", {
                              "code-path": "src/sections/Footer.tsx:154:17",
                              className: "text-white/50",
                              children: [
                                "Tech Building, Room 301",
                                b.jsx("br", {
                                  "code-path": "src/sections/Footer.tsx:155:42",
                                }),
                                "University Campus",
                              ],
                            }),
                          ],
                        }),
                        b.jsxs("li", {
                          "code-path": "src/sections/Footer.tsx:159:15",
                          className: "flex items-center gap-3",
                          children: [
                            b.jsx(e1, {
                              "code-path": "src/sections/Footer.tsx:160:17",
                              className: "w-5 h-5 text-purple-400",
                            }),
                            b.jsx("a", {
                              "code-path": "src/sections/Footer.tsx:161:17",
                              href: "mailto:hello@frosh.tech",
                              className:
                                "text-white/50 hover:text-white transition-colors",
                              children: "hello@frosh.tech",
                            }),
                          ],
                        }),
                        b.jsxs("li", {
                          "code-path": "src/sections/Footer.tsx:168:15",
                          className: "flex items-center gap-3",
                          children: [
                            b.jsx(n1, {
                              "code-path": "src/sections/Footer.tsx:169:17",
                              className: "w-5 h-5 text-purple-400",
                            }),
                            b.jsx("a", {
                              "code-path": "src/sections/Footer.tsx:170:17",
                              href: "tel:+1234567890",
                              className:
                                "text-white/50 hover:text-white transition-colors",
                              children: "+1 (234) 567-890",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            b.jsx(W.div, {
              "code-path": "src/sections/Footer.tsx:182:9",
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0 },
              transition: { duration: 0.6, delay: 0.4 },
              className: "glass rounded-2xl p-8 mb-12",
              children: b.jsxs("div", {
                "code-path": "src/sections/Footer.tsx:189:11",
                className:
                  "flex flex-col md:flex-row items-center justify-between gap-6",
                children: [
                  b.jsxs("div", {
                    "code-path": "src/sections/Footer.tsx:190:13",
                    children: [
                      b.jsx("h4", {
                        "code-path": "src/sections/Footer.tsx:191:15",
                        className:
                          "font-display font-semibold text-xl text-white mb-2",
                        children: "Stay Updated",
                      }),
                      b.jsx("p", {
                        "code-path": "src/sections/Footer.tsx:194:15",
                        className: "text-white/50",
                        children:
                          "Subscribe to our newsletter for the latest events and opportunities.",
                      }),
                    ],
                  }),
                  b.jsxs("div", {
                    "code-path": "src/sections/Footer.tsx:198:13",
                    className: "flex w-full md:w-auto gap-3",
                    children: [
                      b.jsx("input", {
                        "code-path": "src/sections/Footer.tsx:199:15",
                        type: "email",
                        placeholder: "Enter your email",
                        className:
                          "flex-1 md:w-64 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500 focus:outline-none transition-colors",
                      }),
                      b.jsx(W.button, {
                        "code-path": "src/sections/Footer.tsx:204:15",
                        className:
                          "px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium rounded-xl",
                        whileHover: { scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        children: "Subscribe",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            b.jsx(W.div, {
              "code-path": "src/sections/Footer.tsx:216:9",
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: !0 },
              transition: { duration: 0.6, delay: 0.5 },
              className: "pt-8 border-t border-white/10",
              children: b.jsxs("div", {
                "code-path": "src/sections/Footer.tsx:223:11",
                className:
                  "flex flex-col md:flex-row items-center justify-between gap-4",
                children: [
                  b.jsxs("p", {
                    "code-path": "src/sections/Footer.tsx:224:13",
                    className: "text-white/40 text-sm flex items-center gap-1",
                    children: [
                      "Made with ",
                      b.jsx(t1, {
                        "code-path": "src/sections/Footer.tsx:225:25",
                        className: "w-4 h-4 text-red-500 fill-red-500",
                      }),
                      " by the frosh Team",
                    ],
                  }),
                  b.jsxs("div", {
                    "code-path": "src/sections/Footer.tsx:227:13",
                    className: "flex gap-6 text-sm text-white/40",
                    children: [
                      b.jsx("a", {
                        "code-path": "src/sections/Footer.tsx:228:15",
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "Privacy Policy",
                      }),
                      b.jsx("a", {
                        "code-path": "src/sections/Footer.tsx:231:15",
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "Terms of Service",
                      }),
                      b.jsx("a", {
                        "code-path": "src/sections/Footer.tsx:234:15",
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "Cookie Policy",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        b.jsx("div", {
          "code-path": "src/sections/Footer.tsx:243:7",
          className:
            "absolute bottom-0 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none",
        }),
        b.jsx("div", {
          "code-path": "src/sections/Footer.tsx:244:7",
          className:
            "absolute top-1/2 right-0 w-48 h-48 bg-neon-blue/5 rounded-full blur-[80px] pointer-events-none",
        }),
      ],
    });
  },
  CA = () => {
    const i = L.useRef(null),
      a = L.useRef([]),
      l = L.useRef({ x: 0, y: 0 }),
      o = L.useRef(null);
    return (
      L.useEffect(() => {
        const c = i.current;
        if (!c) return;
        const h = c.getContext("2d");
        if (!h) return;
        const f = () => {
            (c.width = window.innerWidth), (c.height = window.innerHeight);
          },
          m = () => {
            const w = Math.min(50, Math.floor((c.width * c.height) / 25e3));
            a.current = [];
            for (let N = 0; N < w; N++)
              a.current.push({
                x: Math.random() * c.width,
                y: Math.random() * c.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
              });
          },
          y = (w) => {
            h.beginPath(),
              h.arc(w.x, w.y, w.size, 0, Math.PI * 2),
              (h.fillStyle = `rgba(112, 0, 255, ${w.opacity})`),
              h.fill();
          },
          p = () => {
            const w = a.current,
              N = 150;
            for (let V = 0; V < w.length; V++) {
              for (let B = V + 1; B < w.length; B++) {
                const G = w[V].x - w[B].x,
                  Q = w[V].y - w[B].y,
                  rt = Math.sqrt(G * G + Q * Q);
                if (rt < N) {
                  const et = (1 - rt / N) * 0.15;
                  h.beginPath(),
                    h.moveTo(w[V].x, w[V].y),
                    h.lineTo(w[B].x, w[B].y),
                    (h.strokeStyle = `rgba(112, 0, 255, ${et})`),
                    (h.lineWidth = 0.5),
                    h.stroke();
                }
              }
              const Y = w[V].x - l.current.x,
                q = w[V].y - l.current.y,
                X = Math.sqrt(Y * Y + q * q);
              if (X < 200) {
                const B = (1 - X / 200) * 0.2;
                h.beginPath(),
                  h.moveTo(w[V].x, w[V].y),
                  h.lineTo(l.current.x, l.current.y),
                  (h.strokeStyle = `rgba(0, 212, 255, ${B})`),
                  (h.lineWidth = 0.5),
                  h.stroke();
              }
            }
          },
          v = () => {
            a.current.forEach((N) => {
              (N.x += N.vx),
                (N.y += N.vy),
                N.x < 0 && (N.x = c.width),
                N.x > c.width && (N.x = 0),
                N.y < 0 && (N.y = c.height),
                N.y > c.height && (N.y = 0);
              const V = l.current.x - N.x,
                Y = l.current.y - N.y;
              Math.sqrt(V * V + Y * Y) < 300 &&
                ((N.vx += V * 5e-5), (N.vy += Y * 5e-5)),
                (N.vx *= 0.99),
                (N.vy *= 0.99);
            });
          },
          x = () => {
            h.clearRect(0, 0, c.width, c.height),
              v(),
              p(),
              a.current.forEach(y),
              (o.current = requestAnimationFrame(x));
          },
          S = (w) => {
            l.current = { x: w.clientX, y: w.clientY };
          };
        return (
          f(),
          m(),
          x(),
          window.addEventListener("resize", () => {
            f(), m();
          }),
          window.addEventListener("mousemove", S),
          () => {
            o.current !== null && cancelAnimationFrame(o.current),
              window.removeEventListener("resize", f),
              window.removeEventListener("mousemove", S);
          }
        );
      }, []),
      b.jsx("canvas", {
        "code-path": "src/components/ParticleBackground.tsx:154:5",
        ref: i,
        className: "particles-container",
        style: { opacity: 0.8 },
      })
    );
  };
function DA() {
  const [i, a] = L.useState(!1),
    l = L.useRef(null);
  return (
    L.useEffect(() => {
      const o = setTimeout(() => a(!0), 100);
      return () => clearTimeout(o);
    }, []),
    b.jsxs("div", {
      "code-path": "src/App.tsx:22:5",
      className: "relative min-h-screen bg-black overflow-x-hidden",
      children: [
        b.jsx("div", {
          "code-path": "src/App.tsx:24:7",
          className: "noise-overlay",
        }),
        b.jsx(CA, { "code-path": "src/App.tsx:27:7" }),
        b.jsx("div", {
          "code-path": "src/App.tsx:30:7",
          className: "fixed inset-0 grid-bg pointer-events-none z-[1]",
        }),
        b.jsxs(W.div, {
          "code-path": "src/App.tsx:33:7",
          ref: l,
          initial: { opacity: 0 },
          animate: { opacity: i ? 1 : 0 },
          transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
          className: "relative z-10",
          children: [
            b.jsx(rA, { "code-path": "src/App.tsx:40:9" }),
            b.jsxs("main", {
              "code-path": "src/App.tsx:42:9",
              children: [
                b.jsx(uA, { "code-path": "src/App.tsx:43:11" }),
                b.jsx(fA, { "code-path": "src/App.tsx:44:11" }),
                b.jsx(gA, { "code-path": "src/App.tsx:45:11" }),
              ],
            }),
            b.jsx(wA, { "code-path": "src/App.tsx:48:9" }),
          ],
        }),
        b.jsx("div", {
          "code-path": "src/App.tsx:52:7",
          className:
            "fixed top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-[2] animate-pulse-glow",
        }),
        b.jsx("div", {
          "code-path": "src/App.tsx:53:7",
          className:
            "fixed bottom-20 right-10 w-80 h-80 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none z-[2] animate-pulse-glow",
          style: { animationDelay: "2s" },
        }),
        b.jsx("div", {
          "code-path": "src/App.tsx:54:7",
          className:
            "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-[150px] pointer-events-none z-[2]",
        }),
      ],
    })
  );
}
Hx.createRoot(document.getElementById("root")).render(
  b.jsx(L.StrictMode, {
    "code-path": "src/main.tsx:7:3",
    children: b.jsx(DA, { "code-path": "src/main.tsx:8:5" }),
  })
);
