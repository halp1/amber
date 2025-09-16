var t = (function (t) {
    "use strict";
    var e = {},
      r = Object.getOwnPropertyNames,
      n = Object.getOwnPropertySymbols,
      i = Object.prototype.hasOwnProperty;
    function o(t, e) {
      return function (r, n, i) {
        return t(r, n, i) && e(r, n, i);
      };
    }
    function s(t) {
      return function (e, r, n) {
        if (!e || !r || "object" != typeof e || "object" != typeof r) return t(e, r, n);
        var i = n.cache,
          o = i.get(e),
          s = i.get(r);
        if (o && s) return o === r && s === e;
        (i.set(e, r), i.set(r, e));
        var a = t(e, r, n);
        return (i.delete(e), i.delete(r), a);
      };
    }
    function a(t) {
      return r(t).concat(n(t));
    }
    var u =
      Object.hasOwn ||
      function (t, e) {
        return i.call(t, e);
      };
    function h(t, e) {
      return t || e ? t === e : t === e || (t != t && e != e);
    }
    var l = "_owner",
      c = Object.getOwnPropertyDescriptor,
      f = Object.keys;
    function d(t, e, r) {
      var n = t.length;
      if (e.length !== n) return !1;
      for (; n-- > 0; ) if (!r.equals(t[n], e[n], n, n, t, e, r)) return !1;
      return !0;
    }
    function p(t, e) {
      return h(t.getTime(), e.getTime());
    }
    function m(t, e, r) {
      if (t.size !== e.size) return !1;
      for (var n, i, o = {}, s = t.entries(), a = 0; (n = s.next()) && !n.done; ) {
        for (var u = e.entries(), h = !1, l = 0; (i = u.next()) && !i.done; ) {
          var c = n.value,
            f = c[0],
            d = c[1],
            p = i.value,
            m = p[0],
            g = p[1];
          (h ||
            o[l] ||
            !(h = r.equals(f, m, a, l, t, e, r) && r.equals(d, g, f, m, t, e, r)) ||
            (o[l] = !0),
            l++);
        }
        if (!h) return !1;
        a++;
      }
      return !0;
    }
    function g(t, e, r) {
      var n,
        i = f(t),
        o = i.length;
      if (f(e).length !== o) return !1;
      for (; o-- > 0; ) {
        if ((n = i[o]) === l && (t.$$typeof || e.$$typeof) && t.$$typeof !== e.$$typeof)
          return !1;
        if (!u(e, n) || !r.equals(t[n], e[n], n, n, t, e, r)) return !1;
      }
      return !0;
    }
    function v(t, e, r) {
      var n,
        i,
        o,
        s = a(t),
        h = s.length;
      if (a(e).length !== h) return !1;
      for (; h-- > 0; ) {
        if ((n = s[h]) === l && (t.$$typeof || e.$$typeof) && t.$$typeof !== e.$$typeof)
          return !1;
        if (!u(e, n)) return !1;
        if (!r.equals(t[n], e[n], n, n, t, e, r)) return !1;
        if (
          ((i = c(t, n)),
          (o = c(e, n)),
          (i || o) &&
            (!i ||
              !o ||
              i.configurable !== o.configurable ||
              i.enumerable !== o.enumerable ||
              i.writable !== o.writable))
        )
          return !1;
      }
      return !0;
    }
    function _(t, e) {
      return h(t.valueOf(), e.valueOf());
    }
    function y(t, e) {
      return t.source === e.source && t.flags === e.flags;
    }
    function b(t, e, r) {
      if (t.size !== e.size) return !1;
      for (var n, i, o = {}, s = t.values(); (n = s.next()) && !n.done; ) {
        for (var a = e.values(), u = !1, h = 0; (i = a.next()) && !i.done; )
          (u ||
            o[h] ||
            !(u = r.equals(n.value, i.value, n.value, i.value, t, e, r)) ||
            (o[h] = !0),
            h++);
        if (!u) return !1;
      }
      return !0;
    }
    function x(t, e) {
      var r = t.length;
      if (e.length !== r) return !1;
      for (; r-- > 0; ) if (t[r] !== e[r]) return !1;
      return !0;
    }
    var T = "[object Arguments]",
      E = "[object Boolean]",
      S = "[object Date]",
      A = "[object Map]",
      O = "[object Number]",
      R = "[object Object]",
      w = "[object RegExp]",
      M = "[object Set]",
      P = "[object String]",
      I = Array.isArray,
      C =
        "function" == typeof ArrayBuffer && ArrayBuffer.isView
          ? ArrayBuffer.isView
          : null,
      D = Object.assign,
      F = Object.prototype.toString.call.bind(Object.prototype.toString);
    var L = z(),
      N = z({ strict: !0 }),
      B = z({ circular: !0 }),
      U = z({ circular: !0, strict: !0 }),
      G = z({
        createInternalComparator: function () {
          return h;
        },
      }),
      k = z({
        strict: !0,
        createInternalComparator: function () {
          return h;
        },
      }),
      X = z({
        circular: !0,
        createInternalComparator: function () {
          return h;
        },
      }),
      j = z({
        circular: !0,
        createInternalComparator: function () {
          return h;
        },
        strict: !0,
      });
    function z(t) {
      void 0 === t && (t = {});
      var e,
        r = t.circular,
        n = void 0 !== r && r,
        i = t.createInternalComparator,
        a = t.createState,
        u = t.strict,
        h = void 0 !== u && u,
        l = (function (t) {
          var e = t.circular,
            r = t.createCustomConfig,
            n = t.strict,
            i = {
              areArraysEqual: n ? v : d,
              areDatesEqual: p,
              areMapsEqual: n ? o(m, v) : m,
              areObjectsEqual: n ? v : g,
              arePrimitiveWrappersEqual: _,
              areRegExpsEqual: y,
              areSetsEqual: n ? o(b, v) : b,
              areTypedArraysEqual: n ? v : x,
            };
          if ((r && (i = D({}, i, r(i))), e)) {
            var a = s(i.areArraysEqual),
              u = s(i.areMapsEqual),
              h = s(i.areObjectsEqual),
              l = s(i.areSetsEqual);
            i = D({}, i, {
              areArraysEqual: a,
              areMapsEqual: u,
              areObjectsEqual: h,
              areSetsEqual: l,
            });
          }
          return i;
        })(t),
        c = (function (t) {
          var e = t.areArraysEqual,
            r = t.areDatesEqual,
            n = t.areMapsEqual,
            i = t.areObjectsEqual,
            o = t.arePrimitiveWrappersEqual,
            s = t.areRegExpsEqual,
            a = t.areSetsEqual,
            u = t.areTypedArraysEqual;
          return function (t, h, l) {
            if (t === h) return !0;
            if (null == t || null == h || "object" != typeof t || "object" != typeof h)
              return t != t && h != h;
            var c = t.constructor;
            if (c !== h.constructor) return !1;
            if (c === Object) return i(t, h, l);
            if (I(t)) return e(t, h, l);
            if (null != C && C(t)) return u(t, h, l);
            if (c === Date) return r(t, h, l);
            if (c === RegExp) return s(t, h, l);
            if (c === Map) return n(t, h, l);
            if (c === Set) return a(t, h, l);
            var f = F(t);
            return f === S
              ? r(t, h, l)
              : f === w
                ? s(t, h, l)
                : f === A
                  ? n(t, h, l)
                  : f === M
                    ? a(t, h, l)
                    : f === R
                      ? "function" != typeof t.then &&
                        "function" != typeof h.then &&
                        i(t, h, l)
                      : f === T
                        ? i(t, h, l)
                        : (f === E || f === O || f === P) && o(t, h, l);
          };
        })(l);
      return (function (t) {
        var e = t.circular,
          r = t.comparator,
          n = t.createState,
          i = t.equals,
          o = t.strict;
        if (n)
          return function (t, s) {
            var a = n(),
              u = a.cache,
              h = void 0 === u ? (e ? new WeakMap() : void 0) : u,
              l = a.meta;
            return r(t, s, { cache: h, equals: i, meta: l, strict: o });
          };
        if (e)
          return function (t, e) {
            return r(t, e, { cache: new WeakMap(), equals: i, meta: void 0, strict: o });
          };
        var s = { cache: void 0, equals: i, meta: void 0, strict: o };
        return function (t, e) {
          return r(t, e, s);
        };
      })({
        circular: n,
        comparator: c,
        createState: a,
        equals: i
          ? i(c)
          : ((e = c),
            function (t, r, n, i, o, s, a) {
              return e(t, r, a);
            }),
        strict: h,
      });
    }
    var H = (e.circularDeepEqual = B),
      Y = (e.circularShallowEqual = X),
      V = (e.createCustomEqual = z),
      W = (e.deepEqual = L),
      q = (e.sameValueZeroEqual = h),
      Z = (e.shallowEqual = G),
      K = (e.strictCircularDeepEqual = U),
      J = (e.strictCircularShallowEqual = j),
      Q = (e.strictDeepEqual = N),
      $ = (e.strictShallowEqual = k);
    return (
      (t.circularDeepEqual = H),
      (t.circularShallowEqual = Y),
      (t.createCustomEqual = V),
      (t.deepEqual = W),
      (t.default = e),
      (t.sameValueZeroEqual = q),
      (t.shallowEqual = Z),
      (t.strictCircularDeepEqual = K),
      (t.strictCircularShallowEqual = J),
      (t.strictDeepEqual = Q),
      (t.strictShallowEqual = $),
      Object.defineProperty(t, "__esModule", { value: !0 }),
      t
    );
  })({}),
  e = Buffer,
  r = (function (t) {
    "use strict";
    var r, n, i;
    try {
      r = new TextDecoder();
    } catch (t) {}
    var o,
      s,
      a,
      u,
      h,
      l = 0,
      c = {},
      f = 0,
      d = 0,
      p = [],
      m = { useRecords: !1, mapsAsObjects: !0 };
    class g {}
    const v = new g();
    v.name = "MessagePack 0xC1";
    var _ = !1,
      y = 2;
    try {
      new Function("");
    } catch (t) {
      y = 1 / 0;
    }
    class b {
      constructor(t) {
        (t &&
          (!1 === t.useRecords && void 0 === t.mapsAsObjects && (t.mapsAsObjects = !0),
          t.sequential &&
            !1 !== t.trusted &&
            ((t.trusted = !0),
            t.structures ||
              0 == t.useRecords ||
              ((t.structures = []),
              t.maxSharedStructures || (t.maxSharedStructures = 0))),
          t.structures
            ? (t.structures.sharedLength = t.structures.length)
            : t.getStructures &&
              (((t.structures = []).uninitialized = !0), (t.structures.sharedLength = 0)),
          t.int64AsNumber && (t.int64AsType = "number")),
          Object.assign(this, t));
      }
      unpack(t, r) {
        if (n)
          return Z(
            () => (K(), this ? this.unpack(t, r) : b.prototype.unpack.call(m, t, r))
          );
        (t.buffer ||
          t.constructor !== ArrayBuffer ||
          (t = void 0 !== e ? e.from(t) : new Uint8Array(t)),
          "object" == typeof r
            ? ((i = r.end || t.length), (l = r.start || 0))
            : ((l = 0), (i = r > -1 ? r : t.length)),
          (d = 0),
          (s = null),
          (a = null),
          (n = t));
        try {
          h =
            t.dataView ||
            (t.dataView = new DataView(t.buffer, t.byteOffset, t.byteLength));
        } catch (e) {
          if (((n = null), t instanceof Uint8Array)) throw e;
          throw new Error(
            "Source must be a Uint8Array or Buffer but was a " +
              (t && "object" == typeof t ? t.constructor.name : typeof t)
          );
        }
        if (this instanceof b) {
          if (((c = this), this.structures)) return ((o = this.structures), x(r));
          (!o || o.length > 0) && (o = []);
        } else ((c = m), (!o || o.length > 0) && (o = []));
        return x(r);
      }
      unpackMultiple(t, e) {
        let r,
          n = 0;
        try {
          _ = !0;
          let i = t.length,
            o = this ? this.unpack(t, i) : $.unpack(t, i);
          if (!e) {
            for (r = [o]; l < i; ) ((n = l), r.push(x()));
            return r;
          }
          if (!1 === e(o, n, l)) return;
          for (; l < i; ) if (((n = l), !1 === e(x(), n, l))) return;
        } catch (t) {
          throw ((t.lastPosition = n), (t.values = r), t);
        } finally {
          ((_ = !1), K());
        }
      }
      _mergeStructures(t, e) {
        ((t = t || []), Object.isFrozen(t) && (t = t.map((t) => t.slice(0))));
        for (let e = 0, r = t.length; e < r; e++) {
          let r = t[e];
          r && ((r.isShared = !0), e >= 32 && (r.highByte = (e - 32) >> 5));
        }
        t.sharedLength = t.length;
        for (let r in e || [])
          if (r >= 0) {
            let n = t[r],
              i = e[r];
            i &&
              (n && ((t.restoreStructures || (t.restoreStructures = []))[r] = n),
              (t[r] = i));
          }
        return (this.structures = t);
      }
      decode(t, e) {
        return this.unpack(t, e);
      }
    }
    function x(t) {
      try {
        if (!c.trusted && !_) {
          let t = o.sharedLength || 0;
          t < o.length && (o.length = t);
        }
        let t;
        if (
          (c.randomAccessStructure && n[l] < 64 && n[l],
          (t = E()),
          a && ((l = a.postBundlePosition), (a = null)),
          _ && (o.restoreStructures = null),
          l == i)
        )
          (o && o.restoreStructures && T(), (o = null), (n = null), u && (u = null));
        else {
          if (l > i) throw new Error("Unexpected end of MessagePack data");
          if (!_) {
            let e;
            try {
              e = JSON.stringify(t, (t, e) => ("bigint" == typeof e ? `${e}n` : e)).slice(
                0,
                100
              );
            } catch (t) {
              e = "(JSON view not available " + t + ")";
            }
            throw new Error("Data read, but end of buffer not reached " + e);
          }
        }
        return t;
      } catch (t) {
        throw (
          o && o.restoreStructures && T(),
          K(),
          (t instanceof RangeError ||
            t.message.startsWith("Unexpected end of buffer") ||
            l > i) &&
            (t.incomplete = !0),
          t
        );
      }
    }
    function T() {
      for (let t in o.restoreStructures) o[t] = o.restoreStructures[t];
      o.restoreStructures = null;
    }
    function E() {
      let t = n[l++];
      if (t < 160) {
        if (t < 128) {
          if (t < 64) return t;
          {
            let e = o[63 & t] || (c.getStructures && R()[63 & t]);
            return e ? (e.read || (e.read = A(e, 63 & t)), e.read()) : t;
          }
        }
        if (t < 144) {
          if (((t -= 128), c.mapsAsObjects)) {
            let e = {};
            for (let r = 0; r < t; r++) {
              let t = j();
              ("__proto__" === t && (t = "__proto_"), (e[t] = E()));
            }
            return e;
          }
          {
            let e = new Map();
            for (let r = 0; r < t; r++) e.set(E(), E());
            return e;
          }
        }
        {
          t -= 144;
          let e = new Array(t);
          for (let r = 0; r < t; r++) e[r] = E();
          return c.freezeData ? Object.freeze(e) : e;
        }
      }
      if (t < 192) {
        let e = t - 160;
        if (d >= l) return s.slice(l - f, (l += e) - f);
        if (0 == d && i < 140) {
          let t = e < 16 ? B(e) : N(e);
          if (null != t) return t;
        }
        return w(e);
      }
      {
        let e;
        switch (t) {
          case 192:
            return null;
          case 193:
            return a
              ? ((e = E()),
                e > 0
                  ? a[1].slice(a.position1, (a.position1 += e))
                  : a[0].slice(a.position0, (a.position0 -= e)))
              : v;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (((e = n[l++]), void 0 === e)) throw new Error("Unexpected end of buffer");
            return G(e);
          case 197:
            return ((e = h.getUint16(l)), (l += 2), G(e));
          case 198:
            return ((e = h.getUint32(l)), (l += 4), G(e));
          case 199:
            return k(n[l++]);
          case 200:
            return ((e = h.getUint16(l)), (l += 2), k(e));
          case 201:
            return ((e = h.getUint32(l)), (l += 4), k(e));
          case 202:
            if (((e = h.getFloat32(l)), c.useFloat32 > 2)) {
              let t = J[((127 & n[l]) << 1) | (n[l + 1] >> 7)];
              return ((l += 4), ((t * e + (e > 0 ? 0.5 : -0.5)) | 0) / t);
            }
            return ((l += 4), e);
          case 203:
            return ((e = h.getFloat64(l)), (l += 8), e);
          case 204:
            return n[l++];
          case 205:
            return ((e = h.getUint16(l)), (l += 2), e);
          case 206:
            return ((e = h.getUint32(l)), (l += 4), e);
          case 207:
            return (
              "number" === c.int64AsType
                ? ((e = 4294967296 * h.getUint32(l)), (e += h.getUint32(l + 4)))
                : "string" === c.int64AsType
                  ? (e = h.getBigUint64(l).toString())
                  : "auto" === c.int64AsType
                    ? ((e = h.getBigUint64(l)),
                      e <= BigInt(2) << BigInt(52) && (e = Number(e)))
                    : (e = h.getBigUint64(l)),
              (l += 8),
              e
            );
          case 208:
            return h.getInt8(l++);
          case 209:
            return ((e = h.getInt16(l)), (l += 2), e);
          case 210:
            return ((e = h.getInt32(l)), (l += 4), e);
          case 211:
            return (
              "number" === c.int64AsType
                ? ((e = 4294967296 * h.getInt32(l)), (e += h.getUint32(l + 4)))
                : "string" === c.int64AsType
                  ? (e = h.getBigInt64(l).toString())
                  : "auto" === c.int64AsType
                    ? ((e = h.getBigInt64(l)),
                      e >= BigInt(-2) << BigInt(52) &&
                        e <= BigInt(2) << BigInt(52) &&
                        (e = Number(e)))
                    : (e = h.getBigInt64(l)),
              (l += 8),
              e
            );
          case 212:
            if (((e = n[l++]), 114 == e)) return H(63 & n[l++]);
            {
              let t = p[e];
              if (t)
                return t.read
                  ? (l++, t.read(E()))
                  : t.noBuffer
                    ? (l++, t())
                    : t(n.subarray(l, ++l));
              throw new Error("Unknown extension " + e);
            }
          case 213:
            return ((e = n[l]), 114 == e ? (l++, H(63 & n[l++], n[l++])) : k(2));
          case 214:
            return k(4);
          case 215:
            return k(8);
          case 216:
            return k(16);
          case 217:
            return ((e = n[l++]), d >= l ? s.slice(l - f, (l += e) - f) : M(e));
          case 218:
            return (
              (e = h.getUint16(l)),
              d >= (l += 2) ? s.slice(l - f, (l += e) - f) : P(e)
            );
          case 219:
            return (
              (e = h.getUint32(l)),
              d >= (l += 4) ? s.slice(l - f, (l += e) - f) : I(e)
            );
          case 220:
            return ((e = h.getUint16(l)), (l += 2), D(e));
          case 221:
            return ((e = h.getUint32(l)), (l += 4), D(e));
          case 222:
            return ((e = h.getUint16(l)), (l += 2), F(e));
          case 223:
            return ((e = h.getUint32(l)), (l += 4), F(e));
          default:
            if (t >= 224) return t - 256;
            if (void 0 === t) {
              let t = new Error("Unexpected end of MessagePack data");
              throw ((t.incomplete = !0), t);
            }
            throw new Error("Unknown MessagePack token " + t);
        }
      }
    }
    const S = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;
    function A(t, e) {
      function r() {
        if (r.count++ > y) {
          let r = (t.read = new Function(
            "r",
            "return function(){return " +
              (c.freezeData ? "Object.freeze" : "") +
              "({" +
              t
                .map((t) =>
                  "__proto__" === t
                    ? "__proto_:r()"
                    : S.test(t)
                      ? t + ":r()"
                      : "[" + JSON.stringify(t) + "]:r()"
                )
                .join(",") +
              "})}"
          )(E));
          return (0 === t.highByte && (t.read = O(e, t.read)), r());
        }
        let n = {};
        for (let e = 0, r = t.length; e < r; e++) {
          let r = t[e];
          ("__proto__" === r && (r = "__proto_"), (n[r] = E()));
        }
        return c.freezeData ? Object.freeze(n) : n;
      }
      return ((r.count = 0), 0 === t.highByte ? O(e, r) : r);
    }
    const O = (t, e) =>
      function () {
        let r = n[l++];
        if (0 === r) return e();
        let i = t < 32 ? -(t + (r << 5)) : t + (r << 5),
          s = o[i] || R()[i];
        if (!s) throw new Error("Record id is not defined for " + i);
        return (s.read || (s.read = A(s, t)), s.read());
      };
    function R() {
      let t = Z(() => ((n = null), c.getStructures()));
      return (o = c._mergeStructures(t, o));
    }
    var w = C,
      M = C,
      P = C,
      I = C;
    function C(t) {
      let e;
      if (t < 16 && (e = B(t))) return e;
      if (t > 64 && r) return r.decode(n.subarray(l, (l += t)));
      const i = l + t,
        o = [];
      for (e = ""; l < i; ) {
        const t = n[l++];
        if (128 & t)
          if (192 == (224 & t)) {
            const e = 63 & n[l++];
            o.push(((31 & t) << 6) | e);
          } else if (224 == (240 & t)) {
            const e = 63 & n[l++],
              r = 63 & n[l++];
            o.push(((31 & t) << 12) | (e << 6) | r);
          } else if (240 == (248 & t)) {
            let e =
              ((7 & t) << 18) |
              ((63 & n[l++]) << 12) |
              ((63 & n[l++]) << 6) |
              (63 & n[l++]);
            (e > 65535 &&
              ((e -= 65536),
              o.push(((e >>> 10) & 1023) | 55296),
              (e = 56320 | (1023 & e))),
              o.push(e));
          } else o.push(t);
        else o.push(t);
        o.length >= 4096 && ((e += L.apply(String, o)), (o.length = 0));
      }
      return (o.length > 0 && (e += L.apply(String, o)), e);
    }
    function D(t) {
      let e = new Array(t);
      for (let r = 0; r < t; r++) e[r] = E();
      return c.freezeData ? Object.freeze(e) : e;
    }
    function F(t) {
      if (c.mapsAsObjects) {
        let e = {};
        for (let r = 0; r < t; r++) {
          let t = j();
          ("__proto__" === t && (t = "__proto_"), (e[t] = E()));
        }
        return e;
      }
      {
        let e = new Map();
        for (let r = 0; r < t; r++) e.set(E(), E());
        return e;
      }
    }
    var L = String.fromCharCode;
    function N(t) {
      let e = l,
        r = new Array(t);
      for (let i = 0; i < t; i++) {
        const t = n[l++];
        if ((128 & t) > 0) return void (l = e);
        r[i] = t;
      }
      return L.apply(String, r);
    }
    function B(t) {
      if (t < 4) {
        if (t < 2) {
          if (0 === t) return "";
          {
            let t = n[l++];
            return (128 & t) > 1 ? void (l -= 1) : L(t);
          }
        }
        {
          let e = n[l++],
            r = n[l++];
          if ((128 & e) > 0 || (128 & r) > 0) return void (l -= 2);
          if (t < 3) return L(e, r);
          let i = n[l++];
          return (128 & i) > 0 ? void (l -= 3) : L(e, r, i);
        }
      }
      {
        let e = n[l++],
          r = n[l++],
          i = n[l++],
          o = n[l++];
        if ((128 & e) > 0 || (128 & r) > 0 || (128 & i) > 0 || (128 & o) > 0)
          return void (l -= 4);
        if (t < 6) {
          if (4 === t) return L(e, r, i, o);
          {
            let t = n[l++];
            return (128 & t) > 0 ? void (l -= 5) : L(e, r, i, o, t);
          }
        }
        if (t < 8) {
          let s = n[l++],
            a = n[l++];
          if ((128 & s) > 0 || (128 & a) > 0) return void (l -= 6);
          if (t < 7) return L(e, r, i, o, s, a);
          let u = n[l++];
          return (128 & u) > 0 ? void (l -= 7) : L(e, r, i, o, s, a, u);
        }
        {
          let s = n[l++],
            a = n[l++],
            u = n[l++],
            h = n[l++];
          if ((128 & s) > 0 || (128 & a) > 0 || (128 & u) > 0 || (128 & h) > 0)
            return void (l -= 8);
          if (t < 10) {
            if (8 === t) return L(e, r, i, o, s, a, u, h);
            {
              let t = n[l++];
              return (128 & t) > 0 ? void (l -= 9) : L(e, r, i, o, s, a, u, h, t);
            }
          }
          if (t < 12) {
            let c = n[l++],
              f = n[l++];
            if ((128 & c) > 0 || (128 & f) > 0) return void (l -= 10);
            if (t < 11) return L(e, r, i, o, s, a, u, h, c, f);
            let d = n[l++];
            return (128 & d) > 0 ? void (l -= 11) : L(e, r, i, o, s, a, u, h, c, f, d);
          }
          {
            let c = n[l++],
              f = n[l++],
              d = n[l++],
              p = n[l++];
            if ((128 & c) > 0 || (128 & f) > 0 || (128 & d) > 0 || (128 & p) > 0)
              return void (l -= 12);
            if (t < 14) {
              if (12 === t) return L(e, r, i, o, s, a, u, h, c, f, d, p);
              {
                let t = n[l++];
                return (128 & t) > 0
                  ? void (l -= 13)
                  : L(e, r, i, o, s, a, u, h, c, f, d, p, t);
              }
            }
            {
              let m = n[l++],
                g = n[l++];
              if ((128 & m) > 0 || (128 & g) > 0) return void (l -= 14);
              if (t < 15) return L(e, r, i, o, s, a, u, h, c, f, d, p, m, g);
              let v = n[l++];
              return (128 & v) > 0
                ? void (l -= 15)
                : L(e, r, i, o, s, a, u, h, c, f, d, p, m, g, v);
            }
          }
        }
      }
    }
    function U() {
      let t,
        e = n[l++];
      if (e < 192) t = e - 160;
      else
        switch (e) {
          case 217:
            t = n[l++];
            break;
          case 218:
            ((t = h.getUint16(l)), (l += 2));
            break;
          case 219:
            ((t = h.getUint32(l)), (l += 4));
            break;
          default:
            throw new Error("Expected string");
        }
      return C(t);
    }
    function G(t) {
      return c.copyBuffers
        ? Uint8Array.prototype.slice.call(n, l, (l += t))
        : n.subarray(l, (l += t));
    }
    function k(t) {
      let e = n[l++];
      if (p[e]) {
        let r,
          i = l;
        return p[e](
          n.subarray(l, (r = l += t)),
          (t) => {
            l = t;
            try {
              return E();
            } finally {
              l = r;
            }
          },
          i
        );
      }
      throw new Error("Unknown extension type " + e);
    }
    var X = new Array(4096);
    function j() {
      let t = n[l++];
      if (!(t >= 160 && t < 192)) return (l--, z(E()));
      if (((t -= 160), d >= l)) return s.slice(l - f, (l += t) - f);
      if (!(0 == d && i < 180)) return w(t);
      let e,
        r = 4095 & ((t << 5) ^ (t > 1 ? h.getUint16(l) : t > 0 ? n[l] : 0)),
        o = X[r],
        a = l,
        u = l + t - 3,
        c = 0;
      if (o && o.bytes == t) {
        for (; a < u; ) {
          if (((e = h.getUint32(a)), e != o[c++])) {
            a = 1879048192;
            break;
          }
          a += 4;
        }
        for (u += 3; a < u; )
          if (((e = n[a++]), e != o[c++])) {
            a = 1879048192;
            break;
          }
        if (a === u) return ((l = a), o.string);
        ((u -= 3), (a = l));
      }
      for (o = [], X[r] = o, o.bytes = t; a < u; )
        ((e = h.getUint32(a)), o.push(e), (a += 4));
      for (u += 3; a < u; ) ((e = n[a++]), o.push(e));
      let p = t < 16 ? B(t) : N(t);
      return (o.string = null != p ? p : w(t));
    }
    function z(t) {
      if ("string" == typeof t) return t;
      if ("number" == typeof t || "boolean" == typeof t || "bigint" == typeof t)
        return t.toString();
      if (null == t) return t + "";
      throw new Error("Invalid property type for record", typeof t);
    }
    const H = (t, e) => {
      let r = E().map(z),
        n = t;
      void 0 !== e && ((t = t < 32 ? -((e << 5) + t) : (e << 5) + t), (r.highByte = e));
      let i = o[t];
      return (
        i &&
          (i.isShared || _) &&
          ((o.restoreStructures || (o.restoreStructures = []))[t] = i),
        (o[t] = r),
        (r.read = A(r, n)),
        r.read()
      );
    };
    ((p[0] = () => {}),
      (p[0].noBuffer = !0),
      (p[66] = (t) => {
        let e = t.length,
          r = BigInt(128 & t[0] ? t[0] - 256 : t[0]);
        for (let n = 1; n < e; n++) ((r <<= 8n), (r += BigInt(t[n])));
        return r;
      }));
    let Y = { Error, TypeError, ReferenceError };
    ((p[101] = () => {
      let t = E();
      return (Y[t[0]] || Error)(t[1]);
    }),
      (p[105] = (t) => {
        if (!1 === c.structuredClone)
          throw new Error("Structured clone extension is disabled");
        let e = h.getUint32(l - 4);
        u || (u = new Map());
        let r,
          i = n[l];
        r = (i >= 144 && i < 160) || 220 == i || 221 == i ? [] : {};
        let o = { target: r };
        u.set(e, o);
        let s = E();
        return o.used ? Object.assign(r, s) : ((o.target = s), s);
      }),
      (p[112] = (t) => {
        if (!1 === c.structuredClone)
          throw new Error("Structured clone extension is disabled");
        let e = h.getUint32(l - 4),
          r = u.get(e);
        return ((r.used = !0), r.target);
      }),
      (p[115] = () => new Set(E())));
    const V = [
      "Int8",
      "Uint8",
      "Uint8Clamped",
      "Int16",
      "Uint16",
      "Int32",
      "Uint32",
      "Float32",
      "Float64",
      "BigInt64",
      "BigUint64",
    ].map((t) => t + "Array");
    let W = "object" == typeof globalThis ? globalThis : window;
    ((p[116] = (t) => {
      let e = t[0],
        r = V[e];
      if (!r) {
        if (16 === e) {
          let e = new ArrayBuffer(t.length - 1);
          return (new Uint8Array(e).set(t.subarray(1)), e);
        }
        throw new Error("Could not find typed array for code " + e);
      }
      return new W[r](Uint8Array.prototype.slice.call(t, 1).buffer);
    }),
      (p[120] = () => {
        let t = E();
        return new RegExp(t[0], t[1]);
      }));
    const q = [];
    function Z(t) {
      let e = i,
        r = l,
        p = f,
        m = d,
        g = s,
        v = u,
        y = a,
        b = new Uint8Array(n.slice(0, i)),
        x = o,
        T = o.slice(0, o.length),
        E = c,
        S = _,
        A = t();
      return (
        (i = e),
        (l = r),
        (f = p),
        (d = m),
        (s = g),
        (u = v),
        (a = y),
        (n = b),
        (_ = S),
        (o = x).splice(0, o.length, ...T),
        (c = E),
        (h = new DataView(n.buffer, n.byteOffset, n.byteLength)),
        A
      );
    }
    function K() {
      ((n = null), (u = null), (o = null));
    }
    ((p[98] = (t) => {
      let e = (t[0] << 24) + (t[1] << 16) + (t[2] << 8) + t[3],
        r = l;
      return (
        (l += e - t.length),
        (a = q),
        ((a = [U(), U()]).position0 = 0),
        (a.position1 = 0),
        (a.postBundlePosition = l),
        (l = r),
        E()
      );
    }),
      (p[255] = (t) =>
        4 == t.length
          ? new Date(1e3 * (16777216 * t[0] + (t[1] << 16) + (t[2] << 8) + t[3]))
          : 8 == t.length
            ? new Date(
                ((t[0] << 22) + (t[1] << 14) + (t[2] << 6) + (t[3] >> 2)) / 1e6 +
                  1e3 *
                    (4294967296 * (3 & t[3]) +
                      16777216 * t[4] +
                      (t[5] << 16) +
                      (t[6] << 8) +
                      t[7])
              )
            : 12 == t.length
              ? new Date(
                  ((t[0] << 24) + (t[1] << 16) + (t[2] << 8) + t[3]) / 1e6 +
                    1e3 *
                      ((128 & t[4] ? -281474976710656 : 0) +
                        1099511627776 * t[6] +
                        4294967296 * t[7] +
                        16777216 * t[8] +
                        (t[9] << 16) +
                        (t[10] << 8) +
                        t[11])
                )
              : new Date("invalid")));
    const J = new Array(147);
    for (let t = 0; t < 256; t++) J[t] = +("1e" + Math.floor(45.15 - 0.30103 * t));
    const Q = b;
    var $ = new b({ useRecords: !1 });
    const tt = $.unpack,
      et = $.unpackMultiple,
      rt = $.unpack,
      nt = { NEVER: 0, ALWAYS: 1, DECIMAL_ROUND: 3, DECIMAL_FIT: 4 };
    let it,
      ot,
      st,
      at = new Float32Array(1),
      ut = new Uint8Array(at.buffer, 0, 4);
    try {
      it = new TextEncoder();
    } catch (t) {}
    const ht = void 0 !== e,
      lt = ht
        ? function (t) {
            return e.allocUnsafeSlow(t);
          }
        : Uint8Array,
      ct = ht ? e : Uint8Array,
      ft = ht ? 4294967296 : 2144337920;
    let dt,
      pt,
      mt,
      gt,
      vt = 0,
      _t = null;
    const yt = /[\u0080-\uFFFF]/,
      bt = Symbol("record-id");
    class xt extends b {
      constructor(t) {
        let e, r, n, i;
        (super(t), (this.offset = 0));
        let o = ct.prototype.utf8Write
            ? function (t, e) {
                return dt.utf8Write(t, e, 4294967295);
              }
            : !(!it || !it.encodeInto) &&
              function (t, e) {
                return it.encodeInto(t, dt.subarray(e)).written;
              },
          s = this;
        t || (t = {});
        let a = t && t.sequential,
          u = t.structures || t.saveStructures,
          h = t.maxSharedStructures;
        if ((null == h && (h = u ? 32 : 0), h > 8160))
          throw new Error("Maximum maxSharedStructure is 8160");
        t.structuredClone && null == t.moreTypes && (this.moreTypes = !0);
        let l = t.maxOwnStructures;
        (null == l && (l = u ? 32 : 64),
          this.structures || 0 == t.useRecords || (this.structures = []));
        let c = h > 32 || l + h > 64,
          f = h + 64,
          d = h + l + 64;
        if (d > 8256)
          throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let p = [],
          m = 0,
          g = 0;
        this.pack = this.encode = function (t, o) {
          if (
            (dt ||
              ((dt = new lt(8192)),
              (mt = dt.dataView || (dt.dataView = new DataView(dt.buffer, 0, 8192))),
              (vt = 0)),
            (gt = dt.length - 10),
            gt - vt < 2048
              ? ((dt = new lt(dt.length)),
                (mt =
                  dt.dataView || (dt.dataView = new DataView(dt.buffer, 0, dt.length))),
                (gt = dt.length - 10),
                (vt = 0))
              : (vt = (vt + 7) & 2147483640),
            (e = vt),
            o & Nt && (vt += 255 & o),
            (i = s.structuredClone ? new Map() : null),
            s.bundleStrings && "string" != typeof t
              ? ((_t = []), (_t.size = 1 / 0))
              : (_t = null),
            (n = s.structures),
            n)
          ) {
            n.uninitialized && (n = s._mergeStructures(s.getStructures()));
            let t = n.sharedLength || 0;
            if (t > h)
              throw new Error(
                "Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
                  n.sharedLength
              );
            if (!n.transitions) {
              n.transitions = Object.create(null);
              for (let e = 0; e < t; e++) {
                let t = n[e];
                if (!t) continue;
                let r,
                  i = n.transitions;
                for (let e = 0, n = t.length; e < n; e++) {
                  let n = t[e];
                  ((r = i[n]), r || (r = i[n] = Object.create(null)), (i = r));
                }
                i[bt] = e + 64;
              }
              this.lastNamedStructuresLength = t;
            }
            a || (n.nextId = t + 64);
          }
          let u;
          r && (r = !1);
          try {
            s.randomAccessStructure && t && t.constructor && t.constructor === Object
              ? R(t)
              : y(t);
            let r = _t;
            if ((_t && At(e, y, 0), i && i.idsToInsert)) {
              let t = i.idsToInsert.sort((t, e) => (t.offset > e.offset ? 1 : -1)),
                n = t.length,
                o = -1;
              for (; r && n > 0; ) {
                let i = t[--n].offset + e;
                (i < r.stringsPosition + e && -1 === o && (o = 0),
                  i > r.position + e
                    ? o >= 0 && (o += 6)
                    : (o >= 0 &&
                        (mt.setUint32(r.position + e, mt.getUint32(r.position + e) + o),
                        (o = -1)),
                      (r = r.previous),
                      n++));
              }
              (o >= 0 &&
                r &&
                mt.setUint32(r.position + e, mt.getUint32(r.position + e) + o),
                (vt += 6 * t.length),
                vt > gt && S(vt),
                (s.offset = vt));
              let a = (function (t, e) {
                let r,
                  n = 6 * e.length,
                  i = t.length - n;
                for (; (r = e.pop()); ) {
                  let e = r.offset,
                    o = r.id;
                  (t.copyWithin(e + n, e, i), (n -= 6));
                  let s = e + n;
                  ((t[s++] = 214),
                    (t[s++] = 105),
                    (t[s++] = o >> 24),
                    (t[s++] = (o >> 16) & 255),
                    (t[s++] = (o >> 8) & 255),
                    (t[s++] = 255 & o),
                    (i = e));
                }
                return t;
              })(dt.subarray(e, vt), t);
              return ((i = null), a);
            }
            return (
              (s.offset = vt),
              o & Ft ? ((dt.start = e), (dt.end = vt), dt) : dt.subarray(e, vt)
            );
          } catch (t) {
            throw ((u = t), t);
          } finally {
            if (n && (v(), r && s.saveStructures)) {
              let r = n.sharedLength || 0,
                i = dt.subarray(e, vt),
                a = (function (t, e) {
                  return (
                    (t.isCompatible = (t) => {
                      let r = !t || (e.lastNamedStructuresLength || 0) === t.length;
                      return (r || e._mergeStructures(t), r);
                    }),
                    t
                  );
                })(n, s);
              if (!u)
                return !1 === s.saveStructures(a, a.isCompatible)
                  ? s.pack(t, o)
                  : ((s.lastNamedStructuresLength = r),
                    dt.length > 1073741824 && (dt = null),
                    i);
            }
            (dt.length > 1073741824 && (dt = null), o & Lt && (vt = e));
          }
        };
        const v = () => {
            g < 10 && g++;
            let t = n.sharedLength || 0;
            if ((n.length > t && !a && (n.length = t), m > 1e4))
              ((n.transitions = null), (g = 0), (m = 0), p.length > 0 && (p = []));
            else if (p.length > 0 && !a) {
              for (let t = 0, e = p.length; t < e; t++) p[t][bt] = 0;
              p = [];
            }
          },
          _ = (t) => {
            var e = t.length;
            e < 16
              ? (dt[vt++] = 144 | e)
              : e < 65536
                ? ((dt[vt++] = 220), (dt[vt++] = e >> 8), (dt[vt++] = 255 & e))
                : ((dt[vt++] = 221), mt.setUint32(vt, e), (vt += 4));
            for (let r = 0; r < e; r++) y(t[r]);
          },
          y = (t) => {
            vt > gt && (dt = S(vt));
            var r,
              n = typeof t;
            if ("string" === n) {
              let n,
                i = t.length;
              if (_t && i >= 4 && i < 4096) {
                if ((_t.size += i) > 21760) {
                  let t,
                    r,
                    n = (_t[0] ? 3 * _t[0].length + _t[1].length : 0) + 10;
                  (vt + n > gt && (dt = S(vt + n)),
                    _t.position
                      ? ((r = _t),
                        (dt[vt] = 200),
                        (vt += 3),
                        (dt[vt++] = 98),
                        (t = vt - e),
                        (vt += 4),
                        At(e, y, 0),
                        mt.setUint16(t + e - 3, vt - e - t))
                      : ((dt[vt++] = 214), (dt[vt++] = 98), (t = vt - e), (vt += 4)),
                    (_t = ["", ""]),
                    (_t.previous = r),
                    (_t.size = 0),
                    (_t.position = t));
                }
                let r = yt.test(t);
                return ((_t[r ? 0 : 1] += t), (dt[vt++] = 193), void y(r ? -i : i));
              }
              n = i < 32 ? 1 : i < 256 ? 2 : i < 65536 ? 3 : 5;
              let s = 3 * i;
              if ((vt + s > gt && (dt = S(vt + s)), i < 64 || !o)) {
                let e,
                  o,
                  s,
                  a = vt + n;
                for (e = 0; e < i; e++)
                  ((o = t.charCodeAt(e)),
                    o < 128
                      ? (dt[a++] = o)
                      : o < 2048
                        ? ((dt[a++] = (o >> 6) | 192), (dt[a++] = (63 & o) | 128))
                        : 55296 == (64512 & o) &&
                            56320 == (64512 & (s = t.charCodeAt(e + 1)))
                          ? ((o = 65536 + ((1023 & o) << 10) + (1023 & s)),
                            e++,
                            (dt[a++] = (o >> 18) | 240),
                            (dt[a++] = ((o >> 12) & 63) | 128),
                            (dt[a++] = ((o >> 6) & 63) | 128),
                            (dt[a++] = (63 & o) | 128))
                          : ((dt[a++] = (o >> 12) | 224),
                            (dt[a++] = ((o >> 6) & 63) | 128),
                            (dt[a++] = (63 & o) | 128)));
                r = a - vt - n;
              } else r = o(t, vt + n);
              (r < 32
                ? (dt[vt++] = 160 | r)
                : r < 256
                  ? (n < 2 && dt.copyWithin(vt + 2, vt + 1, vt + 1 + r),
                    (dt[vt++] = 217),
                    (dt[vt++] = r))
                  : r < 65536
                    ? (n < 3 && dt.copyWithin(vt + 3, vt + 2, vt + 2 + r),
                      (dt[vt++] = 218),
                      (dt[vt++] = r >> 8),
                      (dt[vt++] = 255 & r))
                    : (n < 5 && dt.copyWithin(vt + 5, vt + 3, vt + 3 + r),
                      (dt[vt++] = 219),
                      mt.setUint32(vt, r),
                      (vt += 4)),
                (vt += r));
            } else if ("number" === n)
              if (t >>> 0 === t)
                t < 32 ||
                (t < 128 && !1 === this.useRecords) ||
                (t < 64 && !this.randomAccessStructure)
                  ? (dt[vt++] = t)
                  : t < 256
                    ? ((dt[vt++] = 204), (dt[vt++] = t))
                    : t < 65536
                      ? ((dt[vt++] = 205), (dt[vt++] = t >> 8), (dt[vt++] = 255 & t))
                      : ((dt[vt++] = 206), mt.setUint32(vt, t), (vt += 4));
              else if ((t | 0) === t)
                t >= -32
                  ? (dt[vt++] = 256 + t)
                  : t >= -128
                    ? ((dt[vt++] = 208), (dt[vt++] = t + 256))
                    : t >= -32768
                      ? ((dt[vt++] = 209), mt.setInt16(vt, t), (vt += 2))
                      : ((dt[vt++] = 210), mt.setInt32(vt, t), (vt += 4));
              else {
                let e;
                if ((e = this.useFloat32) > 0 && t < 4294967296 && t >= -2147483648) {
                  let r;
                  if (
                    ((dt[vt++] = 202),
                    mt.setFloat32(vt, t),
                    e < 4 ||
                      ((r = t * J[((127 & dt[vt]) << 1) | (dt[vt + 1] >> 7)]) | 0) === r)
                  )
                    return void (vt += 4);
                  vt--;
                }
                ((dt[vt++] = 203), mt.setFloat64(vt, t), (vt += 8));
              }
            else if ("object" === n || "function" === n)
              if (t) {
                if (i) {
                  let r = i.get(t);
                  if (r) {
                    if (!r.id) {
                      let t = i.idsToInsert || (i.idsToInsert = []);
                      r.id = t.push(r);
                    }
                    return (
                      (dt[vt++] = 214),
                      (dt[vt++] = 112),
                      mt.setUint32(vt, r.id),
                      void (vt += 4)
                    );
                  }
                  i.set(t, { offset: vt - e });
                }
                let o = t.constructor;
                if (o === Object) E(t);
                else if (o === Array) _(t);
                else if (o === Map)
                  if (this.mapAsEmptyObject) dt[vt++] = 128;
                  else {
                    (r = t.size) < 16
                      ? (dt[vt++] = 128 | r)
                      : r < 65536
                        ? ((dt[vt++] = 222), (dt[vt++] = r >> 8), (dt[vt++] = 255 & r))
                        : ((dt[vt++] = 223), mt.setUint32(vt, r), (vt += 4));
                    for (let [e, r] of t) (y(e), y(r));
                  }
                else {
                  for (let r = 0, n = ot.length; r < n; r++) {
                    if (t instanceof st[r]) {
                      let n = ot[r];
                      if (n.write) {
                        n.type && ((dt[vt++] = 212), (dt[vt++] = n.type), (dt[vt++] = 0));
                        let e = n.write.call(this, t);
                        return void (e === t ? (Array.isArray(t) ? _(t) : E(t)) : y(e));
                      }
                      let i,
                        o = dt,
                        s = mt,
                        a = vt,
                        u = e;
                      dt = null;
                      try {
                        i = n.pack.call(
                          this,
                          t,
                          (t) => (
                            (dt = o),
                            (o = null),
                            (vt += t),
                            vt > gt && S(vt),
                            { target: dt, targetView: mt, position: vt - t }
                          ),
                          y
                        );
                      } finally {
                        o &&
                          ((dt = o), (mt = s), (vt = a), (e = u), (gt = dt.length - 10));
                      }
                      return void (
                        i &&
                        (i.length + vt > gt && S(i.length + vt),
                        (vt = St(i, dt, vt, n.type)))
                      );
                    }
                  }
                  if (Array.isArray(t)) _(t);
                  else {
                    if (t.toJSON) {
                      const e = t.toJSON();
                      if (e !== t) return y(e);
                    }
                    if ("function" === n)
                      return y(this.writeFunction && this.writeFunction(t));
                    E(t);
                  }
                }
              } else dt[vt++] = 192;
            else if ("boolean" === n) dt[vt++] = t ? 195 : 194;
            else if ("bigint" === n) {
              if (t < BigInt(1) << BigInt(63) && t >= -(BigInt(1) << BigInt(63)))
                ((dt[vt++] = 211), mt.setBigInt64(vt, t));
              else if (t < BigInt(1) << BigInt(64) && t > 0)
                ((dt[vt++] = 207), mt.setBigUint64(vt, t));
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.useBigIntExtension && t < 2n ** 1023n && t > -(2n ** 1023n)) {
                    ((dt[vt++] = 199), vt++, (dt[vt++] = 66));
                    let e,
                      r = [];
                    do {
                      let n = 0xffn & t;
                      ((e = (0x80n & n) === (t < 0n ? 0x80n : 0n)),
                        r.push(n),
                        (t >>= 8n));
                    } while ((0n !== t && -1n !== t) || !e);
                    dt[vt - 2] = r.length;
                    for (let t = r.length; t > 0; ) dt[vt++] = Number(r[--t]);
                    return;
                  }
                  throw new RangeError(
                    t +
                      " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension or set largeBigIntToFloat to convert to float-64"
                  );
                }
                ((dt[vt++] = 203), mt.setFloat64(vt, Number(t)));
              }
              vt += 8;
            } else {
              if ("undefined" !== n) throw new Error("Unknown type: " + n);
              this.encodeUndefinedAsNil
                ? (dt[vt++] = 192)
                : ((dt[vt++] = 212), (dt[vt++] = 0), (dt[vt++] = 0));
            }
          },
          b =
            this.variableMapSize || this.coercibleKeyAsNumber
              ? (t) => {
                  let e,
                    r = Object.keys(t),
                    n = r.length;
                  if (
                    (n < 16
                      ? (dt[vt++] = 128 | n)
                      : n < 65536
                        ? ((dt[vt++] = 222), (dt[vt++] = n >> 8), (dt[vt++] = 255 & n))
                        : ((dt[vt++] = 223), mt.setUint32(vt, n), (vt += 4)),
                    this.coercibleKeyAsNumber)
                  )
                    for (let i = 0; i < n; i++) {
                      e = r[i];
                      let n = Number(e);
                      (y(isNaN(n) ? e : n), y(t[e]));
                    }
                  else for (let i = 0; i < n; i++) (y((e = r[i])), y(t[e]));
                }
              : (t) => {
                  dt[vt++] = 222;
                  let r = vt - e;
                  vt += 2;
                  let n = 0;
                  for (let e in t)
                    ("function" != typeof t.hasOwnProperty || t.hasOwnProperty(e)) &&
                      (y(e), y(t[e]), n++);
                  ((dt[r++ + e] = n >> 8), (dt[r + e] = 255 & n));
                },
          x =
            !1 === this.useRecords
              ? b
              : t.progressiveRecords && !c
                ? (t) => {
                    let r,
                      i,
                      o = n.transitions || (n.transitions = Object.create(null)),
                      s = vt++ - e;
                    for (let a in t)
                      if ("function" != typeof t.hasOwnProperty || t.hasOwnProperty(a)) {
                        if (((r = o[a]), r)) o = r;
                        else {
                          let u = Object.keys(t),
                            h = o;
                          o = n.transitions;
                          let l = 0;
                          for (let t = 0, e = u.length; t < e; t++) {
                            let e = u[t];
                            ((r = o[e]),
                              r || ((r = o[e] = Object.create(null)), l++),
                              (o = r));
                          }
                          (s + e + 1 == vt ? (vt--, A(o, u, l)) : O(o, u, s, l),
                            (i = !0),
                            (o = h[a]));
                        }
                        y(t[a]);
                      }
                    if (!i) {
                      let r = o[bt];
                      r ? (dt[s + e] = r) : O(o, Object.keys(t), s, 0);
                    }
                  }
                : (t) => {
                    let e,
                      r = n.transitions || (n.transitions = Object.create(null)),
                      i = 0;
                    for (let n in t)
                      ("function" != typeof t.hasOwnProperty || t.hasOwnProperty(n)) &&
                        ((e = r[n]),
                        e || ((e = r[n] = Object.create(null)), i++),
                        (r = e));
                    let o = r[bt];
                    o
                      ? o >= 96 && c
                        ? ((dt[vt++] = 96 + (31 & (o -= 96))), (dt[vt++] = o >> 5))
                        : (dt[vt++] = o)
                      : A(r, r.__keys__ || Object.keys(t), i);
                    for (let e in t)
                      ("function" != typeof t.hasOwnProperty || t.hasOwnProperty(e)) &&
                        y(t[e]);
                  },
          T = "function" == typeof this.useRecords && this.useRecords,
          E = T
            ? (t) => {
                T(t) ? x(t) : b(t);
              }
            : x,
          S = (t) => {
            let r;
            if (t > 16777216) {
              if (t - e > ft)
                throw new Error("Packed buffer would be larger than maximum buffer size");
              r = Math.min(
                ft,
                4096 *
                  Math.round(
                    Math.max((t - e) * (t > 67108864 ? 1.25 : 2), 4194304) / 4096
                  )
              );
            } else r = (1 + (Math.max((t - e) << 2, dt.length - 1) >> 12)) << 12;
            let n = new lt(r);
            return (
              (mt = n.dataView || (n.dataView = new DataView(n.buffer, 0, r))),
              (t = Math.min(t, dt.length)),
              dt.copy ? dt.copy(n, 0, e, t) : n.set(dt.slice(e, t)),
              (vt -= e),
              (e = 0),
              (gt = n.length - 10),
              (dt = n)
            );
          },
          A = (t, e, i) => {
            let o = n.nextId;
            (o || (o = 64),
              o < f && this.shouldShareStructure && !this.shouldShareStructure(e)
                ? ((o = n.nextOwnId), o < d || (o = f), (n.nextOwnId = o + 1))
                : (o >= d && (o = f), (n.nextId = o + 1)));
            let s = (e.highByte = o >= 96 && c ? (o - 96) >> 5 : -1);
            ((t[bt] = o),
              (t.__keys__ = e),
              (n[o - 64] = e),
              o < f
                ? ((e.isShared = !0),
                  (n.sharedLength = o - 63),
                  (r = !0),
                  s >= 0 ? ((dt[vt++] = 96 + (31 & o)), (dt[vt++] = s)) : (dt[vt++] = o))
                : (s >= 0
                    ? ((dt[vt++] = 213),
                      (dt[vt++] = 114),
                      (dt[vt++] = 96 + (31 & o)),
                      (dt[vt++] = s))
                    : ((dt[vt++] = 212), (dt[vt++] = 114), (dt[vt++] = o)),
                  i && (m += g * i),
                  p.length >= l && (p.shift()[bt] = 0),
                  p.push(t),
                  y(e)));
          },
          O = (t, r, n, i) => {
            let o = dt,
              s = vt,
              a = gt,
              u = e;
            ((dt = pt),
              (vt = 0),
              (e = 0),
              dt || (pt = dt = new lt(8192)),
              (gt = dt.length - 10),
              A(t, r, i),
              (pt = dt));
            let h = vt;
            if (((dt = o), (vt = s), (gt = a), (e = u), h > 1)) {
              let t = vt + h - 1;
              t > gt && S(t);
              let r = n + e;
              (dt.copyWithin(r + h, r + 1, vt), dt.set(pt.slice(0, h), r), (vt = t));
            } else dt[n + e] = pt[0];
          },
          R = (t) => {
            let i = undefined(
              t,
              dt,
              e,
              vt,
              n,
              S,
              (t, e, n) => {
                if (n) return (r = !0);
                vt = e;
                let i = dt;
                return (
                  y(t),
                  v(),
                  i !== dt ? { position: vt, targetView: mt, target: dt } : vt
                );
              },
              this
            );
            if (0 === i) return E(t);
            vt = i;
          };
      }
      useBuffer(t) {
        ((dt = t),
          (mt = new DataView(dt.buffer, dt.byteOffset, dt.byteLength)),
          (vt = 0));
      }
      clearSharedData() {
        (this.structures && (this.structures = []),
          this.typedStructs && (this.typedStructs = []));
      }
    }
    function Tt(t, e, r, n) {
      let i = t.byteLength;
      if (i + 1 < 256) {
        var { target: o, position: s } = r(4 + i);
        ((o[s++] = 199), (o[s++] = i + 1));
      } else if (i + 1 < 65536) {
        var { target: o, position: s } = r(5 + i);
        ((o[s++] = 200), (o[s++] = (i + 1) >> 8), (o[s++] = (i + 1) & 255));
      } else {
        var { target: o, position: s, targetView: a } = r(7 + i);
        ((o[s++] = 201), a.setUint32(s, i + 1), (s += 4));
      }
      ((o[s++] = 116),
        (o[s++] = e),
        t.buffer || (t = new Uint8Array(t)),
        o.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), s));
    }
    function Et(t, e) {
      let r = t.byteLength;
      var n, i;
      if (r < 256) {
        var { target: n, position: i } = e(r + 2);
        ((n[i++] = 196), (n[i++] = r));
      } else if (r < 65536) {
        var { target: n, position: i } = e(r + 3);
        ((n[i++] = 197), (n[i++] = r >> 8), (n[i++] = 255 & r));
      } else {
        var { target: n, position: i, targetView: o } = e(r + 5);
        ((n[i++] = 198), o.setUint32(i, r), (i += 4));
      }
      n.set(t, i);
    }
    function St(t, e, r, n) {
      let i = t.length;
      switch (i) {
        case 1:
          e[r++] = 212;
          break;
        case 2:
          e[r++] = 213;
          break;
        case 4:
          e[r++] = 214;
          break;
        case 8:
          e[r++] = 215;
          break;
        case 16:
          e[r++] = 216;
          break;
        default:
          i < 256
            ? ((e[r++] = 199), (e[r++] = i))
            : i < 65536
              ? ((e[r++] = 200), (e[r++] = i >> 8), (e[r++] = 255 & i))
              : ((e[r++] = 201),
                (e[r++] = i >> 24),
                (e[r++] = (i >> 16) & 255),
                (e[r++] = (i >> 8) & 255),
                (e[r++] = 255 & i));
      }
      return ((e[r++] = n), e.set(t, r), (r += i));
    }
    function At(t, e, r) {
      if (_t.length > 0) {
        (mt.setUint32(_t.position + t, vt + r - _t.position - t),
          (_t.stringsPosition = vt - t));
        let n = _t;
        ((_t = null), e(n[0]), e(n[1]));
      }
    }
    ((st = [
      Date,
      Set,
      Error,
      RegExp,
      ArrayBuffer,
      Object.getPrototypeOf(Uint8Array.prototype).constructor,
      g,
    ]),
      (ot = [
        {
          pack(t, e, r) {
            let n = t.getTime() / 1e3;
            if (
              (this.useTimestamp32 || 0 === t.getMilliseconds()) &&
              n >= 0 &&
              n < 4294967296
            ) {
              let { target: t, targetView: r, position: i } = e(6);
              ((t[i++] = 214), (t[i++] = 255), r.setUint32(i, n));
            } else if (n > 0 && n < 4294967296) {
              let { target: r, targetView: i, position: o } = e(10);
              ((r[o++] = 215),
                (r[o++] = 255),
                i.setUint32(o, 4e6 * t.getMilliseconds() + ((n / 1e3 / 4294967296) | 0)),
                i.setUint32(o + 4, n));
            } else if (isNaN(n)) {
              if (this.onInvalidDate) return (e(0), r(this.onInvalidDate()));
              let { target: t, targetView: n, position: i } = e(3);
              ((t[i++] = 212), (t[i++] = 255), (t[i++] = 255));
            } else {
              let { target: r, targetView: i, position: o } = e(15);
              ((r[o++] = 199),
                (r[o++] = 12),
                (r[o++] = 255),
                i.setUint32(o, 1e6 * t.getMilliseconds()),
                i.setBigInt64(o + 4, BigInt(Math.floor(n))));
            }
          },
        },
        {
          pack(t, e, r) {
            if (this.setAsEmptyObject) return (e(0), r({}));
            let n = Array.from(t),
              { target: i, position: o } = e(this.moreTypes ? 3 : 0);
            (this.moreTypes && ((i[o++] = 212), (i[o++] = 115), (i[o++] = 0)), r(n));
          },
        },
        {
          pack(t, e, r) {
            let { target: n, position: i } = e(this.moreTypes ? 3 : 0);
            (this.moreTypes && ((n[i++] = 212), (n[i++] = 101), (n[i++] = 0)),
              r([t.name, t.message]));
          },
        },
        {
          pack(t, e, r) {
            let { target: n, position: i } = e(this.moreTypes ? 3 : 0);
            (this.moreTypes && ((n[i++] = 212), (n[i++] = 120), (n[i++] = 0)),
              r([t.source, t.flags]));
          },
        },
        {
          pack(t, r) {
            this.moreTypes ? Tt(t, 16, r) : Et(ht ? e.from(t) : new Uint8Array(t), r);
          },
        },
        {
          pack(t, e) {
            let r = t.constructor;
            r !== ct && this.moreTypes ? Tt(t, V.indexOf(r.name), e) : Et(t, e);
          },
        },
        {
          pack(t, e) {
            let { target: r, position: n } = e(1);
            r[n] = 193;
          },
        },
      ]));
    let Ot = new xt({ useRecords: !1 });
    const Rt = Ot.pack,
      wt = Ot.pack,
      Mt = xt,
      { NEVER: Pt, ALWAYS: It, DECIMAL_ROUND: Ct, DECIMAL_FIT: Dt } = nt,
      Ft = 512,
      Lt = 1024,
      Nt = 2048;
    const Bt = function (t, r = {}) {
        if (!t || "object" != typeof t)
          throw new Error(
            "first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise"
          );
        const n = new b(r);
        let i;
        const o = (t) => {
          let r;
          i && ((t = e.concat([i, t])), (i = void 0));
          try {
            r = n.unpackMultiple(t);
          } catch (e) {
            if (!e.incomplete) throw e;
            ((i = t.slice(e.lastPosition)), (r = e.values));
          }
          return r;
        };
        return "function" == typeof t[Symbol.iterator]
          ? (function* () {
              for (const e of t) yield* o(e);
            })()
          : "function" == typeof t[Symbol.asyncIterator]
            ? (async function* () {
                for await (const e of t) yield* o(e);
              })()
            : void 0;
      },
      Ut = function (t, e = {}) {
        if (t && "object" == typeof t) {
          if ("function" == typeof t[Symbol.iterator])
            return (function* (t, e) {
              const r = new xt(e);
              for (const e of t) yield r.pack(e);
            })(t, e);
          if ("function" == typeof t.then || "function" == typeof t[Symbol.asyncIterator])
            return (async function* (t, e) {
              const r = new xt(e);
              for await (const e of t) yield r.pack(e);
            })(t, e);
          throw new Error(
            "first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise"
          );
        }
        throw new Error(
          "first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable"
        );
      };
    return (
      (t.ALWAYS = It),
      (t.C1 = v),
      (t.DECIMAL_FIT = Dt),
      (t.DECIMAL_ROUND = Ct),
      (t.Decoder = Q),
      (t.Encoder = Mt),
      (t.FLOAT32_OPTIONS = nt),
      (t.NEVER = Pt),
      (t.Packr = xt),
      (t.REUSE_BUFFER_MODE = Ft),
      (t.Unpackr = b),
      (t.addExtension = function (t) {
        if (t.Class) {
          if (!t.pack && !t.write)
            throw new Error("Extension has no pack or write function");
          if (t.pack && !t.type)
            throw new Error(
              "Extension has no type (numeric code to identify the extension)"
            );
          (st.unshift(t.Class), ot.unshift(t));
        }
        !(function (t) {
          t.unpack ? (p[t.type] = t.unpack) : (p[t.type] = t);
        })(t);
      }),
      (t.clearSource = K),
      (t.decode = rt),
      (t.decodeIter = Bt),
      (t.encode = wt),
      (t.encodeIter = Ut),
      (t.isNativeAccelerationEnabled = !1),
      (t.mapsAsObjects = !0),
      (t.pack = Rt),
      (t.roundFloat32 = function (t) {
        at[0] = t;
        let e = J[((127 & ut[3]) << 1) | (ut[2] >> 7)];
        return ((e * t + (t > 0 ? 0.5 : -0.5)) | 0) / e;
      }),
      (t.unpack = tt),
      (t.unpackMultiple = et),
      (t.useRecords = !1),
      t
    );
  })({}),
  n = (function () {
    "use strict";
    function t(t) {
      return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
        ? (t.default.Bits ?? t)
        : (t.Bits ?? t);
    }
    var r = { Bits: i };
    const n = Number.MAX_SAFE_INTEGER.toString(2).length;
    function i(t) {
      if ("number" == typeof t) this.buffer = e.alloc(Math.ceil(t / 8));
      else {
        if (!(t instanceof e))
          throw new TypeError(
            "Initialize by specifying a bit-length or referencing a Buffer"
          );
        this.buffer = t;
      }
      ((this._length = 8 * this.buffer.length), (this._offset = 0));
    }
    return (
      (i.alloc = function (t, r, n) {
        return new i(e.alloc(t, r, n));
      }),
      (i.from = function (t, r, n) {
        return new i(e.from(t, r, n));
      }),
      Object.defineProperties(i.prototype, {
        buffer: { enumerable: !0, writable: !0 },
        _length: { writable: !0 },
        _offset: { writable: !0 },
      }),
      Object.defineProperty(i.prototype, "eof", {
        get: function () {
          return this._offset === this._length;
        },
        configurable: !0,
        enumerable: !0,
      }),
      Object.defineProperty(i.prototype, "length", {
        get: function () {
          return this._length;
        },
        configurable: !0,
        enumerable: !0,
      }),
      Object.defineProperty(i.prototype, "offset", {
        get: function () {
          return this._offset;
        },
        set: function (t) {
          if (t < 0) throw new RangeError("Cannot set offset below 0");
          if (t > this._length)
            throw new RangeError(
              `Cannot set offset to ${t}, buffer length is ${this._length}`
            );
          return ((this._offset = Math.floor(t)), this);
        },
        configurable: !0,
        enumerable: !0,
      }),
      Object.defineProperty(i.prototype, "remaining", {
        get: function () {
          return this._length - this._offset;
        },
        configurable: !0,
        enumerable: !0,
      }),
      (i.prototype.clear = function (t = 0) {
        return (this.buffer.fill(t), (this._offset = 0), this);
      }),
      (i.prototype.clearBit = function (t) {
        return (this.insert(0, 1, t), this);
      }),
      (i.prototype.flipBit = function (t) {
        const e = 1 ^ this.peek(1, t);
        return (this.modifyBit(e, t), e);
      }),
      (i.prototype.getBit = function (t) {
        return this.peek(1, t);
      }),
      (i.prototype.insert = function (t, e = 1, r) {
        if ((r = "number" == typeof r ? 0 | r : this._offset) + e > this._length)
          throw new RangeError(
            `Cannot write ${e} bits, only ${this.remaining} bit(s) left`
          );
        if (e > n) throw new RangeError(`Cannot write ${e} bits, max is ${n}`);
        let i = e;
        for (; i > 0; ) {
          const e = r >> 3,
            n = 7 & r,
            o = Math.min(8 - n, i),
            s = (1 << o) - 1,
            a = 8 - o - n,
            u = ((t >>> (i - o)) & s) << a;
          ((this.buffer[e] = (this.buffer[e] & ~(s << a)) | u), (r += o), (i -= o));
        }
        return r;
      }),
      (i.prototype.modifyBit = function (t, e) {
        return (this.insert(t, 1, e), this);
      }),
      (i.prototype.peek = function (t = 1, e) {
        if ((e = "number" == typeof e ? 0 | e : this._offset) + t > this._length)
          throw new RangeError(
            `Cannot read ${t} bits, only ${this.remaining} bit(s) left`
          );
        if (t > n)
          throw new RangeError(`Reading ${t} bits would overflow result, max is ${n}`);
        const r = 7 & e,
          i = Math.min(8 - r, t),
          o = (1 << i) - 1;
        let s = (this.buffer[e >> 3] >> (8 - i - r)) & o;
        e += i;
        let a = t - i;
        for (; a >= 8; ) ((s <<= 8), (s |= this.buffer[e >> 3]), (e += 8), (a -= 8));
        if (a > 0) {
          const t = 8 - a;
          ((s <<= a), (s |= (this.buffer[e >> 3] >> t) & (255 >> t)));
        }
        return s;
      }),
      (i.prototype.read = function (t = 1) {
        const e = this.peek(t, this._offset);
        return ((this._offset += t), e);
      }),
      (i.prototype.seek = function (t, e = 1) {
        switch (e) {
          case 2:
            this.offset += t;
            break;
          case 3:
            this.offset = this.length - t;
            break;
          default:
            this.offset = t;
        }
        return this;
      }),
      (i.prototype.setBit = function (t) {
        return (this.insert(1, 1, t), this);
      }),
      (i.prototype.skip = function (t) {
        return this.seek(t, 2);
      }),
      (i.prototype.testBit = function (t) {
        return !!this.peek(1, t);
      }),
      (i.prototype.toString = function (t = "utf8") {
        return this.buffer.toString(t);
      }),
      (i.prototype.write = function (t, e = 1) {
        return ((this._offset = this.insert(t, e, this._offset)), this);
      }),
      t(r)
    );
  })(),
  i = (function (t) {
    "use strict";
    var e = function () {
      return (
        (e =
          Object.assign ||
          function (t) {
            for (var e, r = 1, n = arguments.length; r < n; r++)
              for (var i in (e = arguments[r]))
                Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
            return t;
          }),
        e.apply(this, arguments)
      );
    };
    function r(t, e, r, n) {
      return new (r || (r = Promise))(function (i, o) {
        function s(t) {
          try {
            u(n.next(t));
          } catch (t) {
            o(t);
          }
        }
        function a(t) {
          try {
            u(n.throw(t));
          } catch (t) {
            o(t);
          }
        }
        function u(t) {
          var e;
          t.done
            ? i(t.value)
            : ((e = t.value),
              e instanceof r
                ? e
                : new r(function (t) {
                    t(e);
                  })).then(s, a);
        }
        u((n = n.apply(t, e || [])).next());
      });
    }
    function n(t, e) {
      var r,
        n,
        i,
        o,
        s = {
          label: 0,
          sent: function () {
            if (1 & i[0]) throw i[1];
            return i[1];
          },
          trys: [],
          ops: [],
        };
      return (
        (o = { next: a(0), throw: a(1), return: a(2) }),
        "function" == typeof Symbol &&
          (o[Symbol.iterator] = function () {
            return this;
          }),
        o
      );
      function a(a) {
        return function (u) {
          return (function (a) {
            if (r) throw new TypeError("Generator is already executing.");
            for (; o && ((o = 0), a[0] && (s = 0)), s; )
              try {
                if (
                  ((r = 1),
                  n &&
                    (i =
                      2 & a[0]
                        ? n.return
                        : a[0]
                          ? n.throw || ((i = n.return) && i.call(n), 0)
                          : n.next) &&
                    !(i = i.call(n, a[1])).done)
                )
                  return i;
                switch (((n = 0), i && (a = [2 & a[0], i.value]), a[0])) {
                  case 0:
                  case 1:
                    i = a;
                    break;
                  case 4:
                    return (s.label++, { value: a[1], done: !1 });
                  case 5:
                    (s.label++, (n = a[1]), (a = [0]));
                    continue;
                  case 7:
                    ((a = s.ops.pop()), s.trys.pop());
                    continue;
                  default:
                    if (
                      !((i = s.trys),
                      (i = i.length > 0 && i[i.length - 1]) || (6 !== a[0] && 2 !== a[0]))
                    ) {
                      s = 0;
                      continue;
                    }
                    if (3 === a[0] && (!i || (a[1] > i[0] && a[1] < i[3]))) {
                      s.label = a[1];
                      break;
                    }
                    if (6 === a[0] && s.label < i[1]) {
                      ((s.label = i[1]), (i = a));
                      break;
                    }
                    if (i && s.label < i[2]) {
                      ((s.label = i[2]), s.ops.push(a));
                      break;
                    }
                    (i[2] && s.ops.pop(), s.trys.pop());
                    continue;
                }
                a = e.call(t, s);
              } catch (t) {
                ((a = [6, t]), (n = 0));
              } finally {
                r = i = 0;
              }
            if (5 & a[0]) throw a[1];
            return { value: a[0] ? a[1] : void 0, done: !0 };
          })([a, u]);
        };
      }
    }
    function i(t, e, r) {
      if (r || 2 === arguments.length)
        for (var n, i = 0, o = e.length; i < o; i++)
          (!n && i in e) ||
            (n || (n = Array.prototype.slice.call(e, 0, i)), (n[i] = e[i]));
      return t.concat(n || Array.prototype.slice.call(e));
    }
    var o = "4.4.3";
    function s(t, e) {
      return new Promise(function (r) {
        return setTimeout(r, t, e);
      });
    }
    function a(t) {
      return !!t && "function" == typeof t.then;
    }
    function u(t, e) {
      try {
        var r = t();
        a(r)
          ? r.then(
              function (t) {
                return e(!0, t);
              },
              function (t) {
                return e(!1, t);
              }
            )
          : e(!0, r);
      } catch (t) {
        e(!1, t);
      }
    }
    function h(t, e, i) {
      return (
        void 0 === i && (i = 16),
        r(this, void 0, void 0, function () {
          var r, o, s, a;
          return n(this, function (n) {
            switch (n.label) {
              case 0:
                ((r = Array(t.length)), (o = Date.now()), (s = 0), (n.label = 1));
              case 1:
                return s < t.length
                  ? ((r[s] = e(t[s], s)),
                    (a = Date.now()) >= o + i
                      ? ((o = a),
                        [
                          4,
                          new Promise(function (t) {
                            var e = new MessageChannel();
                            ((e.port1.onmessage = function () {
                              return t();
                            }),
                              e.port2.postMessage(null));
                          }),
                        ])
                      : [3, 3])
                  : [3, 4];
              case 2:
                (n.sent(), (n.label = 3));
              case 3:
                return (++s, [3, 1]);
              case 4:
                return [2, r];
            }
          });
        })
      );
    }
    function l(t) {
      return (t.then(void 0, function () {}), t);
    }
    function c(t) {
      return parseInt(t);
    }
    function f(t) {
      return parseFloat(t);
    }
    function d(t, e) {
      return "number" == typeof t && isNaN(t) ? e : t;
    }
    function p(t) {
      return t.reduce(function (t, e) {
        return t + (e ? 1 : 0);
      }, 0);
    }
    function m(t, e) {
      if ((void 0 === e && (e = 1), Math.abs(e) >= 1)) return Math.round(t / e) * e;
      var r = 1 / e;
      return Math.round(t * r) / r;
    }
    function g(t, e) {
      var r = t[0] >>> 16,
        n = 65535 & t[0],
        i = t[1] >>> 16,
        o = 65535 & t[1],
        s = e[0] >>> 16,
        a = 65535 & e[0],
        u = e[1] >>> 16,
        h = 0,
        l = 0,
        c = 0,
        f = 0;
      ((c += (f += o + (65535 & e[1])) >>> 16),
        (f &= 65535),
        (l += (c += i + u) >>> 16),
        (c &= 65535),
        (h += (l += n + a) >>> 16),
        (l &= 65535),
        (h += r + s),
        (h &= 65535),
        (t[0] = (h << 16) | l),
        (t[1] = (c << 16) | f));
    }
    function v(t, e) {
      var r = t[0] >>> 16,
        n = 65535 & t[0],
        i = t[1] >>> 16,
        o = 65535 & t[1],
        s = e[0] >>> 16,
        a = 65535 & e[0],
        u = e[1] >>> 16,
        h = 65535 & e[1],
        l = 0,
        c = 0,
        f = 0,
        d = 0;
      ((f += (d += o * h) >>> 16),
        (d &= 65535),
        (c += (f += i * h) >>> 16),
        (f &= 65535),
        (c += (f += o * u) >>> 16),
        (f &= 65535),
        (l += (c += n * h) >>> 16),
        (c &= 65535),
        (l += (c += i * u) >>> 16),
        (c &= 65535),
        (l += (c += o * a) >>> 16),
        (c &= 65535),
        (l += r * h + n * u + i * a + o * s),
        (l &= 65535),
        (t[0] = (l << 16) | c),
        (t[1] = (f << 16) | d));
    }
    function _(t, e) {
      var r = t[0];
      32 === (e %= 64)
        ? ((t[0] = t[1]), (t[1] = r))
        : e < 32
          ? ((t[0] = (r << e) | (t[1] >>> (32 - e))),
            (t[1] = (t[1] << e) | (r >>> (32 - e))))
          : ((e -= 32),
            (t[0] = (t[1] << e) | (r >>> (32 - e))),
            (t[1] = (r << e) | (t[1] >>> (32 - e))));
    }
    function y(t, e) {
      0 !== (e %= 64) &&
        (e < 32
          ? ((t[0] = t[1] >>> (32 - e)), (t[1] = t[1] << e))
          : ((t[0] = t[1] << (e - 32)), (t[1] = 0)));
    }
    function b(t, e) {
      ((t[0] ^= e[0]), (t[1] ^= e[1]));
    }
    var x = [4283543511, 3981806797],
      T = [3301882366, 444984403];
    function E(t) {
      var e = [0, t[0] >>> 1];
      (b(t, e),
        v(t, x),
        (e[1] = t[0] >>> 1),
        b(t, e),
        v(t, T),
        (e[1] = t[0] >>> 1),
        b(t, e));
    }
    var S = [2277735313, 289559509],
      A = [1291169091, 658871167],
      O = [0, 5],
      R = [0, 1390208809],
      w = [0, 944331445];
    function M(t, e) {
      var r = (function (t) {
        for (var e = new Uint8Array(t.length), r = 0; r < t.length; r++) {
          var n = t.charCodeAt(r);
          if (n > 127) return new TextEncoder().encode(t);
          e[r] = n;
        }
        return e;
      })(t);
      e = e || 0;
      var n,
        i = [0, r.length],
        o = i[1] % 16,
        s = i[1] - o,
        a = [0, e],
        u = [0, e],
        h = [0, 0],
        l = [0, 0];
      for (n = 0; n < s; n += 16)
        ((h[0] = r[n + 4] | (r[n + 5] << 8) | (r[n + 6] << 16) | (r[n + 7] << 24)),
          (h[1] = r[n] | (r[n + 1] << 8) | (r[n + 2] << 16) | (r[n + 3] << 24)),
          (l[0] = r[n + 12] | (r[n + 13] << 8) | (r[n + 14] << 16) | (r[n + 15] << 24)),
          (l[1] = r[n + 8] | (r[n + 9] << 8) | (r[n + 10] << 16) | (r[n + 11] << 24)),
          v(h, S),
          _(h, 31),
          v(h, A),
          b(a, h),
          _(a, 27),
          g(a, u),
          v(a, O),
          g(a, R),
          v(l, A),
          _(l, 33),
          v(l, S),
          b(u, l),
          _(u, 31),
          g(u, a),
          v(u, O),
          g(u, w));
      ((h[0] = 0), (h[1] = 0), (l[0] = 0), (l[1] = 0));
      var c = [0, 0];
      switch (o) {
        case 15:
          ((c[1] = r[n + 14]), y(c, 48), b(l, c));
        case 14:
          ((c[1] = r[n + 13]), y(c, 40), b(l, c));
        case 13:
          ((c[1] = r[n + 12]), y(c, 32), b(l, c));
        case 12:
          ((c[1] = r[n + 11]), y(c, 24), b(l, c));
        case 11:
          ((c[1] = r[n + 10]), y(c, 16), b(l, c));
        case 10:
          ((c[1] = r[n + 9]), y(c, 8), b(l, c));
        case 9:
          ((c[1] = r[n + 8]), b(l, c), v(l, A), _(l, 33), v(l, S), b(u, l));
        case 8:
          ((c[1] = r[n + 7]), y(c, 56), b(h, c));
        case 7:
          ((c[1] = r[n + 6]), y(c, 48), b(h, c));
        case 6:
          ((c[1] = r[n + 5]), y(c, 40), b(h, c));
        case 5:
          ((c[1] = r[n + 4]), y(c, 32), b(h, c));
        case 4:
          ((c[1] = r[n + 3]), y(c, 24), b(h, c));
        case 3:
          ((c[1] = r[n + 2]), y(c, 16), b(h, c));
        case 2:
          ((c[1] = r[n + 1]), y(c, 8), b(h, c));
        case 1:
          ((c[1] = r[n]), b(h, c), v(h, S), _(h, 31), v(h, A), b(a, h));
      }
      return (
        b(a, i),
        b(u, i),
        g(a, u),
        g(u, a),
        E(a),
        E(u),
        g(a, u),
        g(u, a),
        ("00000000" + (a[0] >>> 0).toString(16)).slice(-8) +
          ("00000000" + (a[1] >>> 0).toString(16)).slice(-8) +
          ("00000000" + (u[0] >>> 0).toString(16)).slice(-8) +
          ("00000000" + (u[1] >>> 0).toString(16)).slice(-8)
      );
    }
    function P(t) {
      return "function" != typeof t;
    }
    function I(t, e, i, o) {
      var s = Object.keys(t).filter(function (t) {
          return !(function (t, e) {
            for (var r = 0, n = t.length; r < n; ++r) if (t[r] === e) return !0;
            return !1;
          })(i, t);
        }),
        a = l(
          h(
            s,
            function (r) {
              return (function (t, e) {
                var r = l(
                  new Promise(function (r) {
                    var n = Date.now();
                    u(t.bind(null, e), function () {
                      for (var t = [], e = 0; e < arguments.length; e++)
                        t[e] = arguments[e];
                      var i = Date.now() - n;
                      if (!t[0])
                        return r(function () {
                          return { error: t[1], duration: i };
                        });
                      var o = t[1];
                      if (P(o))
                        return r(function () {
                          return { value: o, duration: i };
                        });
                      r(function () {
                        return new Promise(function (t) {
                          var e = Date.now();
                          u(o, function () {
                            for (var r = [], n = 0; n < arguments.length; n++)
                              r[n] = arguments[n];
                            var o = i + Date.now() - e;
                            if (!r[0]) return t({ error: r[1], duration: o });
                            t({ value: r[1], duration: o });
                          });
                        });
                      });
                    });
                  })
                );
                return function () {
                  return r.then(function (t) {
                    return t();
                  });
                };
              })(t[r], e);
            },
            o
          )
        );
      return function () {
        return r(this, void 0, void 0, function () {
          var t, e, r, i;
          return n(this, function (n) {
            switch (n.label) {
              case 0:
                return [4, a];
              case 1:
                return [
                  4,
                  h(
                    n.sent(),
                    function (t) {
                      return l(t());
                    },
                    o
                  ),
                ];
              case 2:
                return ((t = n.sent()), [4, Promise.all(t)]);
              case 3:
                for (e = n.sent(), r = {}, i = 0; i < s.length; ++i) r[s[i]] = e[i];
                return [2, r];
            }
          });
        });
      };
    }
    function C() {
      var t = window,
        e = navigator;
      return (
        p([
          "MSCSSMatrix" in t,
          "msSetImmediate" in t,
          "msIndexedDB" in t,
          "msMaxTouchPoints" in e,
          "msPointerEnabled" in e,
        ]) >= 4
      );
    }
    function D() {
      var t = window,
        e = navigator;
      return (
        p([
          "msWriteProfilerMark" in t,
          "MSStream" in t,
          "msLaunchUri" in e,
          "msSaveBlob" in e,
        ]) >= 3 && !C()
      );
    }
    function F() {
      var t = window,
        e = navigator;
      return (
        p([
          "webkitPersistentStorage" in e,
          "webkitTemporaryStorage" in e,
          0 === e.vendor.indexOf("Google"),
          "webkitResolveLocalFileSystemURL" in t,
          "BatteryManager" in t,
          "webkitMediaStream" in t,
          "webkitSpeechGrammar" in t,
        ]) >= 5
      );
    }
    function L() {
      var t = window,
        e = navigator;
      return (
        p([
          "ApplePayError" in t,
          "CSSPrimitiveValue" in t,
          "Counter" in t,
          0 === e.vendor.indexOf("Apple"),
          "getStorageUpdates" in e,
          "WebKitMediaKeys" in t,
        ]) >= 4
      );
    }
    function N() {
      var t = window,
        e = t.HTMLElement,
        r = t.Document;
      return (
        p([
          "safari" in t,
          !("ongestureend" in t),
          !("TouchEvent" in t),
          !("orientation" in t),
          e && !("autocapitalize" in e.prototype),
          r && "pointerLockElement" in r.prototype,
        ]) >= 4
      );
    }
    function B() {
      var t,
        e = window;
      return (
        (t = e.print),
        !!/^function\s.*?\{\s*\[native code]\s*}$/.test(String(t)) &&
          p([
            "[object WebPageNamespace]" === String(e.browser),
            "MicrodataExtractor" in e,
          ]) >= 1
      );
    }
    function U() {
      var t,
        e,
        r = window;
      return (
        p([
          "buildID" in navigator,
          "MozAppearance" in
            (null !==
              (e =
                null === (t = document.documentElement) || void 0 === t
                  ? void 0
                  : t.style) && void 0 !== e
              ? e
              : {}),
          "onmozfullscreenchange" in r,
          "mozInnerScreenX" in r,
          "CSSMozDocumentRule" in r,
          "CanvasCaptureMediaStream" in r,
        ]) >= 4
      );
    }
    function G() {
      var t = window,
        e = navigator,
        r = t.CSS,
        n = t.HTMLButtonElement;
      return (
        p([
          !("getStorageUpdates" in e),
          n && "popover" in n.prototype,
          "CSSCounterStyleRule" in t,
          r.supports("font-size-adjust: ex-height 0.5"),
          r.supports("text-transform: full-width"),
        ]) >= 4
      );
    }
    function k() {
      var t = document;
      return (
        t.fullscreenElement ||
        t.msFullscreenElement ||
        t.mozFullScreenElement ||
        t.webkitFullscreenElement ||
        null
      );
    }
    function X() {
      var t = F(),
        e = U(),
        r = window,
        n = navigator,
        i = "connection";
      return t
        ? p([
            !("SharedWorker" in r),
            n[i] && "ontypechange" in n[i],
            !("sinkId" in new window.Audio()),
          ]) >= 2
        : !!e &&
            p([
              "onorientationchange" in r,
              "orientation" in r,
              /android/i.test(navigator.appVersion),
            ]) >= 2;
    }
    function j() {
      var t = window,
        e = t.OfflineAudioContext || t.webkitOfflineAudioContext;
      if (!e) return -2;
      if (
        L() &&
        !N() &&
        !(function () {
          var t = window;
          return (
            p([
              "DOMRectList" in t,
              "RTCPeerConnectionIceEvent" in t,
              "SVGGeometryElement" in t,
              "ontransitioncancel" in t,
            ]) >= 3
          );
        })()
      )
        return -1;
      var r = new e(1, 5e3, 44100),
        n = r.createOscillator();
      ((n.type = "triangle"), (n.frequency.value = 1e4));
      var i = r.createDynamicsCompressor();
      ((i.threshold.value = -50),
        (i.knee.value = 40),
        (i.ratio.value = 12),
        (i.attack.value = 0),
        (i.release.value = 0.25),
        n.connect(i),
        i.connect(r.destination),
        n.start(0));
      var o = (function (t) {
          var e = 3,
            r = 500,
            n = 500,
            i = 5e3,
            o = function () {},
            s = new Promise(function (s, u) {
              var h = !1,
                c = 0,
                f = 0;
              t.oncomplete = function (t) {
                return s(t.renderedBuffer);
              };
              var d = function () {
                  setTimeout(
                    function () {
                      return u(z("timeout"));
                    },
                    Math.min(n, f + i - Date.now())
                  );
                },
                p = function () {
                  try {
                    var n = t.startRendering();
                    switch ((a(n) && l(n), t.state)) {
                      case "running":
                        ((f = Date.now()), h && d());
                        break;
                      case "suspended":
                        (document.hidden || c++,
                          h && c >= e ? u(z("suspended")) : setTimeout(p, r));
                    }
                  } catch (t) {
                    u(t);
                  }
                };
              (p(),
                (o = function () {
                  h || ((h = !0), f > 0 && d());
                }));
            });
          return [s, o];
        })(r),
        s = o[0],
        u = o[1],
        h = l(
          s.then(
            function (t) {
              return (function (t) {
                for (var e = 0, r = 0; r < t.length; ++r) e += Math.abs(t[r]);
                return e;
              })(t.getChannelData(0).subarray(4500));
            },
            function (t) {
              if ("timeout" === t.name || "suspended" === t.name) return -3;
              throw t;
            }
          )
        );
      return function () {
        return (u(), h);
      };
    }
    function z(t) {
      var e = new Error(t);
      return ((e.name = t), e);
    }
    function H(t, e, i) {
      var o, a, u;
      return (
        void 0 === i && (i = 50),
        r(this, void 0, void 0, function () {
          var r, h;
          return n(this, function (n) {
            switch (n.label) {
              case 0:
                ((r = document), (n.label = 1));
              case 1:
                return r.body ? [3, 3] : [4, s(i)];
              case 2:
                return (n.sent(), [3, 1]);
              case 3:
                ((h = r.createElement("iframe")), (n.label = 4));
              case 4:
                return (
                  n.trys.push([4, , 10, 11]),
                  [
                    4,
                    new Promise(function (t, n) {
                      var i = !1,
                        o = function () {
                          ((i = !0), t());
                        };
                      ((h.onload = o),
                        (h.onerror = function (t) {
                          ((i = !0), n(t));
                        }));
                      var s = h.style;
                      (s.setProperty("display", "block", "important"),
                        (s.position = "absolute"),
                        (s.top = "0"),
                        (s.left = "0"),
                        (s.visibility = "hidden"),
                        e && "srcdoc" in h ? (h.srcdoc = e) : (h.src = "about:blank"),
                        r.body.appendChild(h));
                      var a = function () {
                        var t, e;
                        i ||
                          ("complete" ===
                          (null ===
                            (e =
                              null === (t = h.contentWindow) || void 0 === t
                                ? void 0
                                : t.document) || void 0 === e
                            ? void 0
                            : e.readyState)
                            ? o()
                            : setTimeout(a, 10));
                      };
                      a();
                    }),
                  ]
                );
              case 5:
                (n.sent(), (n.label = 6));
              case 6:
                return (
                  null ===
                    (a =
                      null === (o = h.contentWindow) || void 0 === o
                        ? void 0
                        : o.document) || void 0 === a
                    ? void 0
                    : a.body
                )
                  ? [3, 8]
                  : [4, s(i)];
              case 7:
                return (n.sent(), [3, 6]);
              case 8:
                return [4, t(h, h.contentWindow)];
              case 9:
                return [2, n.sent()];
              case 10:
                return (
                  null === (u = h.parentNode) || void 0 === u || u.removeChild(h),
                  [7]
                );
              case 11:
                return [2];
            }
          });
        })
      );
    }
    function Y(t) {
      for (
        var e = (function (t) {
            for (
              var e,
                r,
                n = "Unexpected syntax '".concat(t, "'"),
                i = /^\s*([a-z-]*)(.*)$/i.exec(t),
                o = i[1] || void 0,
                s = {},
                a = /([.:#][\w-]+|\[.+?\])/gi,
                u = function (t, e) {
                  ((s[t] = s[t] || []), s[t].push(e));
                };
              ;

            ) {
              var h = a.exec(i[2]);
              if (!h) break;
              var l = h[0];
              switch (l[0]) {
                case ".":
                  u("class", l.slice(1));
                  break;
                case "#":
                  u("id", l.slice(1));
                  break;
                case "[":
                  var c = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(
                    l
                  );
                  if (!c) throw new Error(n);
                  u(
                    c[1],
                    null !== (r = null !== (e = c[4]) && void 0 !== e ? e : c[5]) &&
                      void 0 !== r
                      ? r
                      : ""
                  );
                  break;
                default:
                  throw new Error(n);
              }
            }
            return [o, s];
          })(t),
          r = e[0],
          n = e[1],
          i = document.createElement(null != r ? r : "div"),
          o = 0,
          s = Object.keys(n);
        o < s.length;
        o++
      ) {
        var a = s[o],
          u = n[a].join(" ");
        "style" === a ? V(i.style, u) : i.setAttribute(a, u);
      }
      return i;
    }
    function V(t, e) {
      for (var r = 0, n = e.split(";"); r < n.length; r++) {
        var i = n[r],
          o = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(i);
        if (o) {
          var s = o[1],
            a = o[2],
            u = o[4];
          t.setProperty(s, a, u || "");
        }
      }
    }
    var W = ["monospace", "sans-serif", "serif"],
      q = [
        "sans-serif-thin",
        "ARNO PRO",
        "Agency FB",
        "Arabic Typesetting",
        "Arial Unicode MS",
        "AvantGarde Bk BT",
        "BankGothic Md BT",
        "Batang",
        "Bitstream Vera Sans Mono",
        "Calibri",
        "Century",
        "Century Gothic",
        "Clarendon",
        "EUROSTILE",
        "Franklin Gothic",
        "Futura Bk BT",
        "Futura Md BT",
        "GOTHAM",
        "Gill Sans",
        "HELV",
        "Haettenschweiler",
        "Helvetica Neue",
        "Humanst521 BT",
        "Leelawadee",
        "Letter Gothic",
        "Levenim MT",
        "Lucida Bright",
        "Lucida Sans",
        "Menlo",
        "MS Mincho",
        "MS Outlook",
        "MS Reference Specialty",
        "MS UI Gothic",
        "MT Extra",
        "MYRIAD PRO",
        "Marlett",
        "Meiryo UI",
        "Microsoft Uighur",
        "Minion Pro",
        "Monotype Corsiva",
        "PMingLiU",
        "Pristina",
        "SCRIPTINA",
        "Segoe UI Light",
        "Serifa",
        "SimHei",
        "Small Fonts",
        "Staccato222 BT",
        "TRAJAN PRO",
        "Univers CE 55 Medium",
        "Vrinda",
        "ZWAdobeF",
      ];
    function Z(t) {
      var e,
        r,
        n,
        i = !1,
        o = (function () {
          var t = document.createElement("canvas");
          return ((t.width = 1), (t.height = 1), [t, t.getContext("2d")]);
        })(),
        s = o[0],
        a = o[1];
      return (
        !(function (t, e) {
          return !(!e || !t.toDataURL);
        })(s, a)
          ? (r = n = "unsupported")
          : ((i = (function (t) {
              return (
                t.rect(0, 0, 10, 10),
                t.rect(2, 2, 6, 6),
                !t.isPointInPath(5, 5, "evenodd")
              );
            })(a)),
            t
              ? (r = n = "skipped")
              : ((e = (function (t, e) {
                  !(function (t, e) {
                    ((t.width = 240),
                      (t.height = 60),
                      (e.textBaseline = "alphabetic"),
                      (e.fillStyle = "#f60"),
                      e.fillRect(100, 1, 62, 20),
                      (e.fillStyle = "#069"),
                      (e.font = '11pt "Times New Roman"'));
                    var r = "Cwm fjordbank gly ".concat(
                      String.fromCharCode(55357, 56835)
                    );
                    (e.fillText(r, 2, 15),
                      (e.fillStyle = "rgba(102, 204, 0, 0.2)"),
                      (e.font = "18pt Arial"),
                      e.fillText(r, 4, 45));
                  })(t, e);
                  var r = K(t),
                    n = K(t);
                  if (r !== n) return ["unstable", "unstable"];
                  !(function (t, e) {
                    ((t.width = 122),
                      (t.height = 110),
                      (e.globalCompositeOperation = "multiply"));
                    for (
                      var r = 0,
                        n = [
                          ["#f2f", 40, 40],
                          ["#2ff", 80, 40],
                          ["#ff2", 60, 80],
                        ];
                      r < n.length;
                      r++
                    ) {
                      var i = n[r],
                        o = i[0],
                        s = i[1],
                        a = i[2];
                      ((e.fillStyle = o),
                        e.beginPath(),
                        e.arc(s, a, 40, 0, 2 * Math.PI, !0),
                        e.closePath(),
                        e.fill());
                    }
                    ((e.fillStyle = "#f9c"),
                      e.arc(60, 60, 60, 0, 2 * Math.PI, !0),
                      e.arc(60, 60, 20, 0, 2 * Math.PI, !0),
                      e.fill("evenodd"));
                  })(t, e);
                  var i = K(t);
                  return [i, r];
                })(s, a)),
                (r = e[0]),
                (n = e[1]))),
        { winding: i, geometry: r, text: n }
      );
    }
    function K(t) {
      return t.toDataURL();
    }
    function J() {
      var t = screen,
        e = function (t) {
          return d(c(t), null);
        },
        r = [e(t.width), e(t.height)];
      return (r.sort().reverse(), r);
    }
    var Q,
      $,
      tt = 2500;
    function et() {
      var t = this;
      return (
        (function () {
          if (void 0 === $) {
            var t = function () {
              var e = rt();
              nt(e) ? ($ = setTimeout(t, tt)) : ((Q = e), ($ = void 0));
            };
            t();
          }
        })(),
        function () {
          return r(t, void 0, void 0, function () {
            var t;
            return n(this, function (e) {
              switch (e.label) {
                case 0:
                  return nt((t = rt()))
                    ? Q
                      ? [2, i([], Q, !0)]
                      : k()
                        ? [
                            4,
                            ((r = document),
                            (
                              r.exitFullscreen ||
                              r.msExitFullscreen ||
                              r.mozCancelFullScreen ||
                              r.webkitExitFullscreen
                            ).call(r)),
                          ]
                        : [3, 2]
                    : [3, 2];
                case 1:
                  (e.sent(), (t = rt()), (e.label = 2));
                case 2:
                  return (nt(t) || (Q = t), [2, t]);
              }
              var r;
            });
          });
        }
      );
    }
    function rt() {
      var t = screen;
      return [
        d(f(t.availTop), null),
        d(f(t.width) - f(t.availWidth) - d(f(t.availLeft), 0), null),
        d(f(t.height) - f(t.availHeight) - d(f(t.availTop), 0), null),
        d(f(t.availLeft), null),
      ];
    }
    function nt(t) {
      for (var e = 0; e < 4; ++e) if (t[e]) return !1;
      return !0;
    }
    function it(t) {
      var e;
      return r(this, void 0, void 0, function () {
        var r, i, o, a, u, h, l;
        return n(this, function (n) {
          switch (n.label) {
            case 0:
              for (
                r = document,
                  i = r.createElement("div"),
                  o = new Array(t.length),
                  a = {},
                  ot(i),
                  l = 0;
                l < t.length;
                ++l
              )
                ("DIALOG" === (u = Y(t[l])).tagName && u.show(),
                  ot((h = r.createElement("div"))),
                  h.appendChild(u),
                  i.appendChild(h),
                  (o[l] = u));
              n.label = 1;
            case 1:
              return r.body ? [3, 3] : [4, s(50)];
            case 2:
              return (n.sent(), [3, 1]);
            case 3:
              r.body.appendChild(i);
              try {
                for (l = 0; l < t.length; ++l) o[l].offsetParent || (a[t[l]] = !0);
              } finally {
                null === (e = i.parentNode) || void 0 === e || e.removeChild(i);
              }
              return [2, a];
          }
        });
      });
    }
    function ot(t) {
      (t.style.setProperty("visibility", "hidden", "important"),
        t.style.setProperty("display", "block", "important"));
    }
    function st(t) {
      return matchMedia("(inverted-colors: ".concat(t, ")")).matches;
    }
    function at(t) {
      return matchMedia("(forced-colors: ".concat(t, ")")).matches;
    }
    function ut(t) {
      return matchMedia("(prefers-contrast: ".concat(t, ")")).matches;
    }
    function ht(t) {
      return matchMedia("(prefers-reduced-motion: ".concat(t, ")")).matches;
    }
    function lt(t) {
      return matchMedia("(prefers-reduced-transparency: ".concat(t, ")")).matches;
    }
    function ct(t) {
      return matchMedia("(dynamic-range: ".concat(t, ")")).matches;
    }
    var ft = Math,
      dt = function () {
        return 0;
      };
    var pt = {
      default: [],
      apple: [{ font: "-apple-system-body" }],
      serif: [{ fontFamily: "serif" }],
      sans: [{ fontFamily: "sans-serif" }],
      mono: [{ fontFamily: "monospace" }],
      min: [{ fontSize: "1px" }],
      system: [{ fontFamily: "system-ui" }],
    };
    var mt = function () {
      for (var t = window; ; ) {
        var e = t.parent;
        if (!e || e === t) return !1;
        try {
          if (e.location.origin !== t.location.origin) return !0;
        } catch (t) {
          if (t instanceof Error && "SecurityError" === t.name) return !0;
          throw t;
        }
        t = e;
      }
    };
    var gt = new Set([
        10752, 2849, 2884, 2885, 2886, 2928, 2929, 2930, 2931, 2932, 2960, 2961, 2962,
        2963, 2964, 2965, 2966, 2967, 2968, 2978, 3024, 3042, 3088, 3089, 3106, 3107,
        32773, 32777, 32777, 32823, 32824, 32936, 32937, 32938, 32939, 32968, 32969,
        32970, 32971, 3317, 33170, 3333, 3379, 3386, 33901, 33902, 34016, 34024, 34076,
        3408, 3410, 3411, 3412, 3413, 3414, 3415, 34467, 34816, 34817, 34818, 34819,
        34877, 34921, 34930, 35660, 35661, 35724, 35738, 35739, 36003, 36004, 36005,
        36347, 36348, 36349, 37440, 37441, 37443, 7936, 7937, 7938,
      ]),
      vt = new Set([
        34047, 35723, 36063, 34852, 34853, 34854, 34229, 36392, 36795, 38449,
      ]),
      _t = ["FRAGMENT_SHADER", "VERTEX_SHADER"],
      yt = [
        "LOW_FLOAT",
        "MEDIUM_FLOAT",
        "HIGH_FLOAT",
        "LOW_INT",
        "MEDIUM_INT",
        "HIGH_INT",
      ],
      bt = "WEBGL_debug_renderer_info";
    function xt(t) {
      if (t.webgl) return t.webgl.context;
      var e,
        r = document.createElement("canvas");
      r.addEventListener("webglCreateContextError", function () {
        return (e = void 0);
      });
      for (var n = 0, i = ["webgl", "experimental-webgl"]; n < i.length; n++) {
        var o = i[n];
        try {
          e = r.getContext(o);
        } catch (t) {}
        if (e) break;
      }
      return ((t.webgl = { context: e }), e);
    }
    function Tt(t, e, r) {
      var n = t.getShaderPrecisionFormat(t[e], t[r]);
      return n ? [n.rangeMin, n.rangeMax, n.precision] : [];
    }
    function Et(t) {
      return Object.keys(t.__proto__).filter(St);
    }
    function St(t) {
      return "string" == typeof t && !t.match(/[^A-Z0-9_x]/);
    }
    function At() {
      return U();
    }
    function Ot(t) {
      return "function" == typeof t.getParameter;
    }
    var Rt = {
      fonts: function () {
        var t = this;
        return H(function (e, i) {
          var o = i.document;
          return r(t, void 0, void 0, function () {
            var t, e, r, i, s, a, u, h, l, c, f;
            return n(this, function (n) {
              for (
                (t = o.body).style.fontSize = "48px",
                  (e = o.createElement("div")).style.setProperty(
                    "visibility",
                    "hidden",
                    "important"
                  ),
                  r = {},
                  i = {},
                  s = function (t) {
                    var r = o.createElement("span"),
                      n = r.style;
                    return (
                      (n.position = "absolute"),
                      (n.top = "0"),
                      (n.left = "0"),
                      (n.fontFamily = t),
                      (r.textContent = "mmMwWLliI0O&1"),
                      e.appendChild(r),
                      r
                    );
                  },
                  a = function (t, e) {
                    return s("'".concat(t, "',").concat(e));
                  },
                  u = function () {
                    for (
                      var t = {},
                        e = function (e) {
                          t[e] = W.map(function (t) {
                            return a(e, t);
                          });
                        },
                        r = 0,
                        n = q;
                      r < n.length;
                      r++
                    ) {
                      e(n[r]);
                    }
                    return t;
                  },
                  h = function (t) {
                    return W.some(function (e, n) {
                      return t[n].offsetWidth !== r[e] || t[n].offsetHeight !== i[e];
                    });
                  },
                  l = (function () {
                    return W.map(s);
                  })(),
                  c = u(),
                  t.appendChild(e),
                  f = 0;
                f < W.length;
                f++
              )
                ((r[W[f]] = l[f].offsetWidth), (i[W[f]] = l[f].offsetHeight));
              return [
                2,
                q.filter(function (t) {
                  return h(c[t]);
                }),
              ];
            });
          });
        });
      },
      domBlockers: function (t) {
        var e = (void 0 === t ? {} : t).debug;
        return r(this, void 0, void 0, function () {
          var t, r, i, o, s;
          return n(this, function (n) {
            switch (n.label) {
              case 0:
                return L() || X()
                  ? ((a = atob),
                    (t = {
                      abpIndo: [
                        "#Iklan-Melayang",
                        "#Kolom-Iklan-728",
                        "#SidebarIklan-wrapper",
                        '[title="ALIENBOLA" i]',
                        a("I0JveC1CYW5uZXItYWRz"),
                      ],
                      abpvn: [
                        ".quangcao",
                        "#mobileCatfish",
                        a("LmNsb3NlLWFkcw=="),
                        '[id^="bn_bottom_fixed_"]',
                        "#pmadv",
                      ],
                      adBlockFinland: [
                        ".mainostila",
                        a("LnNwb25zb3JpdA=="),
                        ".ylamainos",
                        a("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
                        a("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd"),
                      ],
                      adBlockPersian: [
                        "#navbar_notice_50",
                        ".kadr",
                        'TABLE[width="140px"]',
                        "#divAgahi",
                        a("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd"),
                      ],
                      adBlockWarningRemoval: [
                        "#adblock-honeypot",
                        ".adblocker-root",
                        ".wp_adblock_detect",
                        a("LmhlYWRlci1ibG9ja2VkLWFk"),
                        a("I2FkX2Jsb2NrZXI="),
                      ],
                      adGuardAnnoyances: [
                        ".hs-sosyal",
                        "#cookieconsentdiv",
                        'div[class^="app_gdpr"]',
                        ".as-oil",
                        '[data-cypress="soft-push-notification-modal"]',
                      ],
                      adGuardBase: [
                        ".BetterJsPopOverlay",
                        a("I2FkXzMwMFgyNTA="),
                        a("I2Jhbm5lcmZsb2F0MjI="),
                        a("I2NhbXBhaWduLWJhbm5lcg=="),
                        a("I0FkLUNvbnRlbnQ="),
                      ],
                      adGuardChinese: [
                        a("LlppX2FkX2FfSA=="),
                        a("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
                        "#widget-quan",
                        a("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
                        a("YVtocmVmKj0iLjE5NTZobC5jb20vIl0="),
                      ],
                      adGuardFrench: [
                        "#pavePub",
                        a("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
                        ".mobile_adhesion",
                        ".widgetadv",
                        a("LmFkc19iYW4="),
                      ],
                      adGuardGerman: ['aside[data-portal-id="leaderboard"]'],
                      adGuardJapanese: [
                        "#kauli_yad_1",
                        a("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
                        a("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
                        a("LmFkZ29vZ2xl"),
                        a("Ll9faXNib29zdFJldHVybkFk"),
                      ],
                      adGuardMobile: [
                        a("YW1wLWF1dG8tYWRz"),
                        a("LmFtcF9hZA=="),
                        'amp-embed[type="24smi"]',
                        "#mgid_iframe1",
                        a("I2FkX2ludmlld19hcmVh"),
                      ],
                      adGuardRussian: [
                        a("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
                        a("LnJlY2xhbWE="),
                        'div[id^="smi2adblock"]',
                        a("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
                        "#psyduckpockeball",
                      ],
                      adGuardSocial: [
                        a("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),
                        a("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
                        ".etsy-tweet",
                        "#inlineShare",
                        ".popup-social",
                      ],
                      adGuardSpanishPortuguese: [
                        "#barraPublicidade",
                        "#Publicidade",
                        "#publiEspecial",
                        "#queTooltip",
                        ".cnt-publi",
                      ],
                      adGuardTrackingProtection: [
                        "#qoo-counter",
                        a("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
                        a("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),
                        a("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
                        "#top100counter",
                      ],
                      adGuardTurkish: [
                        "#backkapat",
                        a("I3Jla2xhbWk="),
                        a("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
                        a("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
                        a("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ=="),
                      ],
                      bulgarian: [
                        a("dGQjZnJlZW5ldF90YWJsZV9hZHM="),
                        "#ea_intext_div",
                        ".lapni-pop-over",
                        "#xenium_hot_offers",
                      ],
                      easyList: [
                        ".yb-floorad",
                        a("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
                        a("LnRyYWZmaWNqdW5reS1hZA=="),
                        ".textad_headline",
                        a("LnNwb25zb3JlZC10ZXh0LWxpbmtz"),
                      ],
                      easyListChina: [
                        a("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
                        a("LmZyb250cGFnZUFkdk0="),
                        "#taotaole",
                        "#aafoot.top_box",
                        ".cfa_popup",
                      ],
                      easyListCookie: [
                        ".ezmob-footer",
                        ".cc-CookieWarning",
                        "[data-cookie-number]",
                        a("LmF3LWNvb2tpZS1iYW5uZXI="),
                        ".sygnal24-gdpr-modal-wrap",
                      ],
                      easyListCzechSlovak: [
                        "#onlajny-stickers",
                        a("I3Jla2xhbW5pLWJveA=="),
                        a("LnJla2xhbWEtbWVnYWJvYXJk"),
                        ".sklik",
                        a("W2lkXj0ic2tsaWtSZWtsYW1hIl0="),
                      ],
                      easyListDutch: [
                        a("I2FkdmVydGVudGll"),
                        a("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
                        ".adstekst",
                        a("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
                        "#semilo-lrectangle",
                      ],
                      easyListGermany: [
                        "#SSpotIMPopSlider",
                        a("LnNwb25zb3JsaW5rZ3J1ZW4="),
                        a("I3dlcmJ1bmdza3k="),
                        a("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
                        a("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0="),
                      ],
                      easyListItaly: [
                        a("LmJveF9hZHZfYW5udW5jaQ=="),
                        ".sb-box-pubbliredazionale",
                        a("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),
                        a("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
                        a("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ=="),
                      ],
                      easyListLithuania: [
                        a("LnJla2xhbW9zX3RhcnBhcw=="),
                        a("LnJla2xhbW9zX251b3JvZG9z"),
                        a("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
                        a("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
                        a("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd"),
                      ],
                      estonian: [a("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],
                      fanboyAnnoyances: [
                        "#ac-lre-player",
                        ".navigate-to-top",
                        "#subscribe_popup",
                        ".newsletter_holder",
                        "#back-top",
                      ],
                      fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
                      fanboyEnhancedTrackers: [
                        ".open.pushModal",
                        "#issuem-leaky-paywall-articles-zero-remaining-nag",
                        "#sovrn_container",
                        'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',
                        ".BlockNag__Card",
                      ],
                      fanboySocial: [
                        "#FollowUs",
                        "#meteored_share",
                        "#social_follow",
                        ".article-sharer",
                        ".community__social-desc",
                      ],
                      frellwitSwedish: [
                        a("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),
                        a("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
                        "article.category-samarbete",
                        a("ZGl2LmhvbGlkQWRz"),
                        "ul.adsmodern",
                      ],
                      greekAdBlock: [
                        a("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
                        a("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),
                        a(
                          "QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"
                        ),
                        "DIV.agores300",
                        "TABLE.advright",
                      ],
                      hungarian: [
                        "#cemp_doboz",
                        ".optimonk-iframe-container",
                        a("LmFkX19tYWlu"),
                        a("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
                        "#hirdetesek_box",
                      ],
                      iDontCareAboutCookies: [
                        '.alert-info[data-block-track*="CookieNotice"]',
                        ".ModuleTemplateCookieIndicator",
                        ".o--cookies--container",
                        "#cookies-policy-sticky",
                        "#stickyCookieBar",
                      ],
                      icelandicAbp: [
                        a(
                          "QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ=="
                        ),
                      ],
                      latvian: [
                        a(
                          "YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="
                        ),
                        a(
                          "YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ=="
                        ),
                      ],
                      listKr: [
                        a("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
                        a("I2xpdmVyZUFkV3JhcHBlcg=="),
                        a("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
                        a("aW5zLmZhc3R2aWV3LWFk"),
                        ".revenue_unit_item.dable",
                      ],
                      listeAr: [
                        a("LmdlbWluaUxCMUFk"),
                        ".right-and-left-sponsers",
                        a("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
                        a("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
                        a("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd"),
                      ],
                      listeFr: [
                        a("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
                        a("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
                        a("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
                        ".site-pub-interstitiel",
                        'div[id^="crt-"][data-criteo-id]',
                      ],
                      officialPolish: [
                        "#ceneo-placeholder-ceneo-12",
                        a("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
                        a(
                          "YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="
                        ),
                        a("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),
                        a("ZGl2I3NrYXBpZWNfYWQ="),
                      ],
                      ro: [
                        a("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),
                        a(
                          "YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"
                        ),
                        a(
                          "YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="
                        ),
                        a("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
                        'a[href^="/url/"]',
                      ],
                      ruAd: [
                        a("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
                        a("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
                        a("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
                        "#pgeldiz",
                        ".yandex-rtb-block",
                      ],
                      thaiAds: [
                        "a[href*=macau-uta-popup]",
                        a("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
                        a("LmFkczMwMHM="),
                        ".bumq",
                        ".img-kosana",
                      ],
                      webAnnoyancesUltralist: [
                        "#mod-social-share-2",
                        "#social-tools",
                        a("LmN0cGwtZnVsbGJhbm5lcg=="),
                        ".zergnet-recommend",
                        ".yt.btn-link.btn-md.btn",
                      ],
                    }),
                    (r = Object.keys(t)),
                    [
                      4,
                      it(
                        (s = []).concat.apply(
                          s,
                          r.map(function (e) {
                            return t[e];
                          })
                        )
                      ),
                    ])
                  : [2, void 0];
              case 1:
                return (
                  (i = n.sent()),
                  e &&
                    (function (t, e) {
                      for (
                        var r = "DOM blockers debug:\n```", n = 0, i = Object.keys(t);
                        n < i.length;
                        n++
                      ) {
                        var o = i[n];
                        r += "\n".concat(o, ":");
                        for (var s = 0, a = t[o]; s < a.length; s++) {
                          var u = a[s];
                          r += "\n  ".concat(e[u] ? "🚫" : "➡️", " ").concat(u);
                        }
                      }
                      console.log("".concat(r, "\n```"));
                    })(t, i),
                  (o = r.filter(function (e) {
                    var r = t[e];
                    return (
                      p(
                        r.map(function (t) {
                          return i[t];
                        })
                      ) >
                      0.6 * r.length
                    );
                  })).sort(),
                  [2, o]
                );
            }
            var a;
          });
        });
      },
      fontPreferences: function () {
        return (function (t, e) {
          void 0 === e && (e = 4e3);
          return H(function (r, n) {
            var o = n.document,
              s = o.body,
              a = s.style;
            ((a.width = "".concat(e, "px")),
              (a.webkitTextSizeAdjust = a.textSizeAdjust = "none"),
              F()
                ? (s.style.zoom = "".concat(1 / n.devicePixelRatio))
                : L() && (s.style.zoom = "reset"));
            var u = o.createElement("div");
            return (
              (u.textContent = i([], Array((e / 20) | 0), !0)
                .map(function () {
                  return "word";
                })
                .join(" ")),
              s.appendChild(u),
              t(o, s)
            );
          }, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">');
        })(function (t, e) {
          for (var r = {}, n = {}, i = 0, o = Object.keys(pt); i < o.length; i++) {
            var s = o[i],
              a = pt[s],
              u = a[0],
              h = void 0 === u ? {} : u,
              l = a[1],
              c = void 0 === l ? "mmMwWLliI0fiflO&1" : l,
              f = t.createElement("span");
            ((f.textContent = c), (f.style.whiteSpace = "nowrap"));
            for (var d = 0, p = Object.keys(h); d < p.length; d++) {
              var m = p[d],
                g = h[m];
              void 0 !== g && (f.style[m] = g);
            }
            ((r[s] = f), e.append(t.createElement("br"), f));
          }
          for (var v = 0, _ = Object.keys(pt); v < _.length; v++) {
            n[(s = _[v])] = r[s].getBoundingClientRect().width;
          }
          return n;
        });
      },
      audio: function () {
        return L() && G() && B() ? -4 : j();
      },
      screenFrame: function () {
        var t = this;
        if (L() && G() && B())
          return function () {
            return Promise.resolve(void 0);
          };
        var e = et();
        return function () {
          return r(t, void 0, void 0, function () {
            var t, r;
            return n(this, function (n) {
              switch (n.label) {
                case 0:
                  return [4, e()];
                case 1:
                  return (
                    (t = n.sent()),
                    [
                      2,
                      [
                        (r = function (t) {
                          return null === t ? null : m(t, 10);
                        })(t[0]),
                        r(t[1]),
                        r(t[2]),
                        r(t[3]),
                      ],
                    ]
                  );
              }
            });
          });
        };
      },
      canvas: function () {
        return Z(L() && G() && B());
      },
      osCpu: function () {
        return navigator.oscpu;
      },
      languages: function () {
        var t,
          e = navigator,
          r = [],
          n = e.language || e.userLanguage || e.browserLanguage || e.systemLanguage;
        if ((void 0 !== n && r.push([n]), Array.isArray(e.languages)))
          (F() &&
            p([
              !("MediaSettingsRange" in (t = window)),
              "RTCEncodedAudioFrame" in t,
              "" + t.Intl == "[object Intl]",
              "" + t.Reflect == "[object Reflect]",
            ]) >= 3) ||
            r.push(e.languages);
        else if ("string" == typeof e.languages) {
          var i = e.languages;
          i && r.push(i.split(","));
        }
        return r;
      },
      colorDepth: function () {
        return window.screen.colorDepth;
      },
      deviceMemory: function () {
        return d(f(navigator.deviceMemory), void 0);
      },
      screenResolution: function () {
        if (!(L() && G() && B())) return J();
      },
      hardwareConcurrency: function () {
        return d(c(navigator.hardwareConcurrency), void 0);
      },
      timezone: function () {
        var t,
          e = null === (t = window.Intl) || void 0 === t ? void 0 : t.DateTimeFormat;
        if (e) {
          var r = new e().resolvedOptions().timeZone;
          if (r) return r;
        }
        var n,
          i =
            ((n = new Date().getFullYear()),
            -Math.max(
              f(new Date(n, 0, 1).getTimezoneOffset()),
              f(new Date(n, 6, 1).getTimezoneOffset())
            ));
        return "UTC".concat(i >= 0 ? "+" : "").concat(i);
      },
      sessionStorage: function () {
        try {
          return !!window.sessionStorage;
        } catch (t) {
          return !0;
        }
      },
      localStorage: function () {
        try {
          return !!window.localStorage;
        } catch (t) {
          return !0;
        }
      },
      indexedDB: function () {
        if (!C() && !D())
          try {
            return !!window.indexedDB;
          } catch (t) {
            return !0;
          }
      },
      openDatabase: function () {
        return !!window.openDatabase;
      },
      cpuClass: function () {
        return navigator.cpuClass;
      },
      platform: function () {
        var t = navigator.platform;
        return "MacIntel" === t && L() && !N()
          ? (function () {
              if ("iPad" === navigator.platform) return !0;
              var t = screen,
                e = t.width / t.height;
              return (
                p([
                  "MediaSource" in window,
                  !!Element.prototype.webkitRequestFullscreen,
                  e > 0.65 && e < 1.53,
                ]) >= 2
              );
            })()
            ? "iPad"
            : "iPhone"
          : t;
      },
      plugins: function () {
        var t = navigator.plugins;
        if (t) {
          for (var e = [], r = 0; r < t.length; ++r) {
            var n = t[r];
            if (n) {
              for (var i = [], o = 0; o < n.length; ++o) {
                var s = n[o];
                i.push({ type: s.type, suffixes: s.suffixes });
              }
              e.push({ name: n.name, description: n.description, mimeTypes: i });
            }
          }
          return e;
        }
      },
      touchSupport: function () {
        var t,
          e = navigator,
          r = 0;
        void 0 !== e.maxTouchPoints
          ? (r = c(e.maxTouchPoints))
          : void 0 !== e.msMaxTouchPoints && (r = e.msMaxTouchPoints);
        try {
          (document.createEvent("TouchEvent"), (t = !0));
        } catch (e) {
          t = !1;
        }
        return { maxTouchPoints: r, touchEvent: t, touchStart: "ontouchstart" in window };
      },
      vendor: function () {
        return navigator.vendor || "";
      },
      vendorFlavors: function () {
        for (
          var t = [],
            e = 0,
            r = [
              "chrome",
              "safari",
              "__crWeb",
              "__gCrWeb",
              "yandex",
              "__yb",
              "__ybro",
              "__firefox__",
              "__edgeTrackingPreventionStatistics",
              "webkit",
              "oprt",
              "samsungAr",
              "ucweb",
              "UCShellJava",
              "puffinDevice",
            ];
          e < r.length;
          e++
        ) {
          var n = r[e],
            i = window[n];
          i && "object" == typeof i && t.push(n);
        }
        return t.sort();
      },
      cookiesEnabled: function () {
        var t = document;
        try {
          t.cookie = "cookietest=1; SameSite=Strict;";
          var e = -1 !== t.cookie.indexOf("cookietest=");
          return (
            (t.cookie =
              "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT"),
            e
          );
        } catch (t) {
          return !1;
        }
      },
      colorGamut: function () {
        for (var t = 0, e = ["rec2020", "p3", "srgb"]; t < e.length; t++) {
          var r = e[t];
          if (matchMedia("(color-gamut: ".concat(r, ")")).matches) return r;
        }
      },
      invertedColors: function () {
        return !!st("inverted") || (!st("none") && void 0);
      },
      forcedColors: function () {
        return !!at("active") || (!at("none") && void 0);
      },
      monochrome: function () {
        if (matchMedia("(min-monochrome: 0)").matches) {
          for (var t = 0; t <= 100; ++t)
            if (matchMedia("(max-monochrome: ".concat(t, ")")).matches) return t;
          throw new Error("Too high value");
        }
      },
      contrast: function () {
        return ut("no-preference")
          ? 0
          : ut("high") || ut("more")
            ? 1
            : ut("low") || ut("less")
              ? -1
              : ut("forced")
                ? 10
                : void 0;
      },
      reducedMotion: function () {
        return !!ht("reduce") || (!ht("no-preference") && void 0);
      },
      reducedTransparency: function () {
        return !!lt("reduce") || (!lt("no-preference") && void 0);
      },
      hdr: function () {
        return !!ct("high") || (!ct("standard") && void 0);
      },
      math: function () {
        var t,
          e = ft.acos || dt,
          r = ft.acosh || dt,
          n = ft.asin || dt,
          i = ft.asinh || dt,
          o = ft.atanh || dt,
          s = ft.atan || dt,
          a = ft.sin || dt,
          u = ft.sinh || dt,
          h = ft.cos || dt,
          l = ft.cosh || dt,
          c = ft.tan || dt,
          f = ft.tanh || dt,
          d = ft.exp || dt,
          p = ft.expm1 || dt,
          m = ft.log1p || dt;
        return {
          acos: e(0.12312423423423424),
          acosh: r(1e308),
          acoshPf: ((t = 1e154), ft.log(t + ft.sqrt(t * t - 1))),
          asin: n(0.12312423423423424),
          asinh: i(1),
          asinhPf: (function (t) {
            return ft.log(t + ft.sqrt(t * t + 1));
          })(1),
          atanh: o(0.5),
          atanhPf: (function (t) {
            return ft.log((1 + t) / (1 - t)) / 2;
          })(0.5),
          atan: s(0.5),
          sin: a(-1e300),
          sinh: u(1),
          sinhPf: (function (t) {
            return ft.exp(t) - 1 / ft.exp(t) / 2;
          })(1),
          cos: h(10.000000000123),
          cosh: l(1),
          coshPf: (function (t) {
            return (ft.exp(t) + 1 / ft.exp(t)) / 2;
          })(1),
          tan: c(-1e300),
          tanh: f(1),
          tanhPf: (function (t) {
            return (ft.exp(2 * t) - 1) / (ft.exp(2 * t) + 1);
          })(1),
          exp: d(1),
          expm1: p(1),
          expm1Pf: (function (t) {
            return ft.exp(t) - 1;
          })(1),
          log1p: m(10),
          log1pPf: (function (t) {
            return ft.log(1 + t);
          })(10),
          powPI: (function (t) {
            return ft.pow(ft.PI, t);
          })(-100),
        };
      },
      pdfViewerEnabled: function () {
        return navigator.pdfViewerEnabled;
      },
      architecture: function () {
        var t = new Float32Array(1),
          e = new Uint8Array(t.buffer);
        return ((t[0] = 1 / 0), (t[0] = t[0] - t[0]), e[3]);
      },
      applePay: function () {
        var t = window.ApplePaySession;
        if ("function" != typeof (null == t ? void 0 : t.canMakePayments)) return -1;
        if (mt()) return -3;
        try {
          return t.canMakePayments() ? 1 : 0;
        } catch (t) {
          return (function (t) {
            if (
              t instanceof Error &&
              "InvalidAccessError" === t.name &&
              /\bfrom\b.*\binsecure\b/i.test(t.message)
            )
              return -2;
            throw t;
          })(t);
        }
      },
      privateClickMeasurement: function () {
        var t,
          e = document.createElement("a"),
          r =
            null !== (t = e.attributionSourceId) && void 0 !== t
              ? t
              : e.attributionsourceid;
        return void 0 === r ? void 0 : String(r);
      },
      audioBaseLatency: function () {
        var t;
        return X() || L()
          ? window.AudioContext &&
            null !== (t = new AudioContext().baseLatency) &&
            void 0 !== t
            ? t
            : -1
          : -2;
      },
      webGlBasics: function (t) {
        var e,
          r,
          n,
          i,
          o,
          s,
          a = xt(t.cache);
        if (!a) return -1;
        if (!Ot(a)) return -2;
        var u = At() ? null : a.getExtension(bt);
        return {
          version:
            (null === (e = a.getParameter(a.VERSION)) || void 0 === e
              ? void 0
              : e.toString()) || "",
          vendor:
            (null === (r = a.getParameter(a.VENDOR)) || void 0 === r
              ? void 0
              : r.toString()) || "",
          vendorUnmasked: u
            ? null === (n = a.getParameter(u.UNMASKED_VENDOR_WEBGL)) || void 0 === n
              ? void 0
              : n.toString()
            : "",
          renderer:
            (null === (i = a.getParameter(a.RENDERER)) || void 0 === i
              ? void 0
              : i.toString()) || "",
          rendererUnmasked: u
            ? null === (o = a.getParameter(u.UNMASKED_RENDERER_WEBGL)) || void 0 === o
              ? void 0
              : o.toString()
            : "",
          shadingLanguageVersion:
            (null === (s = a.getParameter(a.SHADING_LANGUAGE_VERSION)) || void 0 === s
              ? void 0
              : s.toString()) || "",
        };
      },
      webGlExtensions: function (t) {
        var e = xt(t.cache);
        if (!e) return -1;
        if (!Ot(e)) return -2;
        var r = e.getSupportedExtensions(),
          n = e.getContextAttributes(),
          i = [],
          o = [],
          s = [],
          a = [];
        if (n)
          for (var u = 0, h = Object.keys(n); u < h.length; u++) {
            var l = h[u];
            i.push("".concat(l, "=").concat(n[l]));
          }
        for (var c = 0, f = Et(e); c < f.length; c++) {
          var d = e[(b = f[c])];
          o.push(
            ""
              .concat(b, "=")
              .concat(d)
              .concat(gt.has(d) ? "=".concat(e.getParameter(d)) : "")
          );
        }
        if (r)
          for (var p = 0, m = r; p < m.length; p++) {
            var g = m[p];
            if (!((g === bt && At()) || ("WEBGL_polygon_mode" === g && (F() || L())))) {
              var v = e.getExtension(g);
              if (v)
                for (var _ = 0, y = Et(v); _ < y.length; _++) {
                  var b;
                  d = v[(b = y[_])];
                  s.push(
                    ""
                      .concat(b, "=")
                      .concat(d)
                      .concat(vt.has(d) ? "=".concat(e.getParameter(d)) : "")
                  );
                }
            }
          }
        for (var x = 0, T = _t; x < T.length; x++)
          for (var E = T[x], S = 0, A = yt; S < A.length; S++) {
            var O = A[S],
              R = Tt(e, E, O);
            a.push("".concat(E, ".").concat(O, "=").concat(R.join(",")));
          }
        return (
          s.sort(),
          o.sort(),
          {
            contextAttributes: i,
            parameters: o,
            shaderPrecisions: a,
            extensions: r,
            extensionParameters: s,
          }
        );
      },
    };
    var wt = "$ if upgrade to Pro: https://fpjs.dev/pro";
    function Mt(t) {
      var e = (function (t) {
          if (X()) return 0.4;
          if (L()) return !N() || (G() && B()) ? 0.3 : 0.5;
          var e = "value" in t.platform ? t.platform.value : "";
          if (/^Win/.test(e)) return 0.6;
          if (/^Mac/.test(e)) return 0.5;
          return 0.7;
        })(t),
        r = (function (t) {
          return m(0.99 + 0.01 * t, 1e-4);
        })(e);
      return { score: e, comment: wt.replace(/\$/g, "".concat(r)) };
    }
    function Pt(t) {
      return JSON.stringify(
        t,
        function (t, r) {
          return r instanceof Error
            ? e(
                {
                  name: (n = r).name,
                  message: n.message,
                  stack: null === (i = n.stack) || void 0 === i ? void 0 : i.split("\n"),
                },
                n
              )
            : r;
          var n, i;
        },
        2
      );
    }
    function It(t) {
      return M(
        (function (t) {
          for (var e = "", r = 0, n = Object.keys(t).sort(); r < n.length; r++) {
            var i = n[r],
              o = t[i],
              s = "error" in o ? "error" : JSON.stringify(o.value);
            e += ""
              .concat(e ? "|" : "")
              .concat(i.replace(/([:|\\])/g, "\\$1"), ":")
              .concat(s);
          }
          return e;
        })(t)
      );
    }
    function Ct(t) {
      return (
        void 0 === t && (t = 50),
        (function (t, e) {
          void 0 === e && (e = 1 / 0);
          var r = window.requestIdleCallback;
          return r
            ? new Promise(function (t) {
                return r.call(
                  window,
                  function () {
                    return t();
                  },
                  { timeout: e }
                );
              })
            : s(Math.min(t, e));
        })(t, 2 * t)
      );
    }
    function Dt(t, e) {
      var i = Date.now();
      return {
        get: function (s) {
          return r(this, void 0, void 0, function () {
            var r, a, u;
            return n(this, function (n) {
              switch (n.label) {
                case 0:
                  return ((r = Date.now()), [4, t()]);
                case 1:
                  return (
                    (a = n.sent()),
                    (u = (function (t) {
                      var e,
                        r = Mt(t);
                      return {
                        get visitorId() {
                          return (void 0 === e && (e = It(this.components)), e);
                        },
                        set visitorId(t) {
                          e = t;
                        },
                        confidence: r,
                        components: t,
                        version: o,
                      };
                    })(a)),
                    (e || (null == s ? void 0 : s.debug)) &&
                      console.log(
                        "Copy the text below to get the debug data:\n\n```\nversion: "
                          .concat(u.version, "\nuserAgent: ")
                          .concat(navigator.userAgent, "\ntimeBetweenLoadAndGet: ")
                          .concat(r - i, "\nvisitorId: ")
                          .concat(u.visitorId, "\ncomponents: ")
                          .concat(Pt(a), "\n```")
                      ),
                    [2, u]
                  );
              }
            });
          });
        },
      };
    }
    function Ft(t) {
      var e;
      return (
        void 0 === t && (t = {}),
        r(this, void 0, void 0, function () {
          var r, i, s;
          return n(this, function (n) {
            switch (n.label) {
              case 0:
                return (
                  (null === (e = t.monitoring) || void 0 === e || e) &&
                    (function () {
                      if (!(window.__fpjs_d_m || Math.random() >= 0.001))
                        try {
                          var t = new XMLHttpRequest();
                          (t.open(
                            "get",
                            "https://m1.openfpcdn.io/fingerprintjs/v".concat(
                              o,
                              "/npm-monitoring"
                            ),
                            !0
                          ),
                            t.send());
                        } catch (t) {
                          console.error(t);
                        }
                    })(),
                  (r = t.delayFallback),
                  (i = t.debug),
                  [4, Ct(r)]
                );
              case 1:
                return (
                  n.sent(),
                  (s = (function (t) {
                    return I(Rt, t, []);
                  })({ cache: {}, debug: i })),
                  [2, Dt(s, i)]
                );
            }
          });
        })
      );
    }
    var Lt = { load: Ft, hashComponents: It, componentsToDebugString: Pt },
      Nt = M;
    return (
      (t.componentsToDebugString = Pt),
      (t.default = Lt),
      (t.getFullscreenElement = k),
      (t.getUnstableAudioFingerprint = j),
      (t.getUnstableCanvasFingerprint = Z),
      (t.getUnstableScreenFrame = et),
      (t.getUnstableScreenResolution = J),
      (t.getWebGLContext = xt),
      (t.hashComponents = It),
      (t.isAndroid = X),
      (t.isChromium = F),
      (t.isDesktopWebKit = N),
      (t.isEdgeHTML = D),
      (t.isGecko = U),
      (t.isTrident = C),
      (t.isWebKit = L),
      (t.load = Ft),
      (t.loadSources = I),
      (t.murmurX64Hash128 = Nt),
      (t.prepareForSources = Ct),
      (t.sources = Rt),
      (t.transformSource = function (t, e) {
        var r = function (t) {
          return P(t)
            ? e(t)
            : function () {
                var r = t();
                return a(r) ? r.then(e) : e(r);
              };
        };
        return function (e) {
          var n = t(e);
          return a(n) ? n.then(r) : r(n);
        };
      }),
      (t.withIframe = H),
      Object.defineProperty(t, "__esModule", { value: !0 }),
      t
    );
  })({});
var a = (function () {
    "use strict";
    function t(t) {
      return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
        ? (t.default.BezierEasing ?? t)
        : (t.BezierEasing ?? t);
    }
    var e = 0.1,
      r = "function" == typeof Float32Array;
    function n(t, e) {
      return 1 - 3 * e + 3 * t;
    }
    function i(t, e) {
      return 3 * e - 6 * t;
    }
    function o(t) {
      return 3 * t;
    }
    function s(t, e, r) {
      return ((n(e, r) * t + i(e, r)) * t + o(e)) * t;
    }
    function a(t, e, r) {
      return 3 * n(e, r) * t * t + 2 * i(e, r) * t + o(e);
    }
    function u(t) {
      return t;
    }
    return t(function (t, n, i, o) {
      if (!(0 <= t && t <= 1 && 0 <= i && i <= 1))
        throw new Error("bezier x values must be in [0, 1] range");
      if (t === n && i === o) return u;
      for (var h = r ? new Float32Array(11) : new Array(11), l = 0; l < 11; ++l)
        h[l] = s(l * e, t, i);
      function c(r) {
        for (var n = 0, o = 1; 10 !== o && h[o] <= r; ++o) n += e;
        --o;
        var u = n + ((r - h[o]) / (h[o + 1] - h[o])) * e,
          l = a(u, t, i);
        return l >= 0.001
          ? (function (t, e, r, n) {
              for (var i = 0; i < 4; ++i) {
                var o = a(e, r, n);
                if (0 === o) return e;
                e -= (s(e, r, n) - t) / o;
              }
              return e;
            })(r, u, t, i)
          : 0 === l
            ? u
            : (function (t, e, r, n, i) {
                var o,
                  a,
                  u = 0;
                do {
                  (o = s((a = e + (r - e) / 2), n, i) - t) > 0 ? (r = a) : (e = a);
                } while (Math.abs(o) > 1e-7 && ++u < 10);
                return a;
              })(r, n, n + e, t, i);
      }
      return function (t) {
        return 0 === t ? 0 : 1 === t ? 1 : s(c(t), n, o);
      };
    });
  })(),
  u = (function () {
    "use strict";
    function t(t) {
      return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
        ? (t.default.Identicon ?? t)
        : (t.Identicon ?? t);
    }
    var r,
      n = { exports: {} },
      i = { exports: {} };
    function o() {
      return (
        r ||
          ((r = 1),
          (function (t) {
            !(function () {
              function e(t, e) {
                for (var r = 2; r < arguments.length; r++)
                  for (var n = 0; n < arguments[r].length; n++)
                    t[e++] = arguments[r].charAt(n);
              }
              function r(t) {
                return String.fromCharCode(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  255 & t
                );
              }
              function n(t) {
                return String.fromCharCode(255 & t, (t >> 8) & 255);
              }
              t.exports = function (t, i, o) {
                ((this.width = t),
                  (this.height = i),
                  (this.depth = o),
                  (this.pix_size = i * (t + 1)),
                  (this.data_size =
                    2 +
                    this.pix_size +
                    5 * Math.floor((65534 + this.pix_size) / 65535) +
                    4),
                  (this.ihdr_offs = 0),
                  (this.ihdr_size = 25),
                  (this.plte_offs = this.ihdr_offs + this.ihdr_size),
                  (this.plte_size = 8 + 3 * o + 4),
                  (this.trns_offs = this.plte_offs + this.plte_size),
                  (this.trns_size = 8 + o + 4),
                  (this.idat_offs = this.trns_offs + this.trns_size),
                  (this.idat_size = 8 + this.data_size + 4),
                  (this.iend_offs = this.idat_offs + this.idat_size),
                  (this.iend_size = 12),
                  (this.buffer_size = this.iend_offs + this.iend_size),
                  (this.buffer = new Array()),
                  (this.palette = new Object()),
                  (this.pindex = 0));
                for (var s = new Array(), a = 0; a < this.buffer_size; a++)
                  this.buffer[a] = "\0";
                (e(
                  this.buffer,
                  this.ihdr_offs,
                  r(this.ihdr_size - 12),
                  "IHDR",
                  r(t),
                  r(i),
                  "\b"
                ),
                  e(this.buffer, this.plte_offs, r(this.plte_size - 12), "PLTE"),
                  e(this.buffer, this.trns_offs, r(this.trns_size - 12), "tRNS"),
                  e(this.buffer, this.idat_offs, r(this.idat_size - 12), "IDAT"),
                  e(this.buffer, this.iend_offs, r(this.iend_size - 12), "IEND"));
                var u,
                  h = 30912;
                for (
                  h += 31 - (h % 31),
                    e(
                      this.buffer,
                      this.idat_offs + 8,
                      ((u = h), String.fromCharCode((u >> 8) & 255, 255 & u))
                    ),
                    a = 0;
                  (a << 16) - 1 < this.pix_size;
                  a++
                ) {
                  var l, c;
                  (a + 65535 < this.pix_size
                    ? ((l = 65535), (c = "\0"))
                    : ((l = this.pix_size - (a << 16) - a), (c = "")),
                    e(
                      this.buffer,
                      this.idat_offs + 8 + 2 + (a << 16) + (a << 2),
                      c,
                      n(l),
                      n(~l)
                    ));
                }
                for (a = 0; a < 256; a++) {
                  for (var f = a, d = 0; d < 8; d++)
                    f =
                      1 & f
                        ? -306674912 ^ ((f >> 1) & 2147483647)
                        : (f >> 1) & 2147483647;
                  s[a] = f;
                }
                ((this.index = function (t, e) {
                  var r = e * (this.width + 1) + t + 1;
                  return this.idat_offs + 8 + 2 + 5 * Math.floor(r / 65535 + 1) + r;
                }),
                  (this.color = function (t, e, r, n) {
                    var i = ((((((n = n >= 0 ? n : 255) << 8) | t) << 8) | e) << 8) | r;
                    if (void 0 === this.palette[i]) {
                      if (this.pindex == this.depth) return "\0";
                      var o = this.plte_offs + 8 + 3 * this.pindex;
                      ((this.buffer[o + 0] = String.fromCharCode(t)),
                        (this.buffer[o + 1] = String.fromCharCode(e)),
                        (this.buffer[o + 2] = String.fromCharCode(r)),
                        (this.buffer[this.trns_offs + 8 + this.pindex] =
                          String.fromCharCode(n)),
                        (this.palette[i] = String.fromCharCode(this.pindex++)));
                    }
                    return this.palette[i];
                  }),
                  (this.getBase64 = function () {
                    var t,
                      e,
                      r,
                      n,
                      i,
                      o,
                      s,
                      a = this.getDump(),
                      u =
                        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
                      h = a.length,
                      l = 0,
                      c = "";
                    do {
                      ((n = (t = a.charCodeAt(l)) >> 2),
                        (i = ((3 & t) << 4) | ((e = a.charCodeAt(l + 1)) >> 4)),
                        (r = a.charCodeAt(l + 2)),
                        (o = h < l + 2 ? 64 : ((15 & e) << 2) | (r >> 6)),
                        (s = h < l + 3 ? 64 : 63 & r),
                        (c += u.charAt(n) + u.charAt(i) + u.charAt(o) + u.charAt(s)));
                    } while ((l += 3) < h);
                    return c;
                  }),
                  (this.getDump = function () {
                    for (
                      var t = 65521, n = 1, i = 0, o = 5552, a = 0;
                      a < this.height;
                      a++
                    )
                      for (var u = -1; u < this.width; u++)
                        ((i += n += this.buffer[this.index(u, a)].charCodeAt(0)),
                          0 == (o -= 1) && ((n %= t), (i %= t), (o = 5552)));
                    function h(t, n, i) {
                      for (var o = -1, a = 4; a < i - 4; a += 1)
                        o = s[255 & (o ^ t[n + a].charCodeAt(0))] ^ ((o >> 8) & 16777215);
                      e(t, n + i - 4, r(~o));
                    }
                    return (
                      (n %= t),
                      (i %= t),
                      e(
                        this.buffer,
                        this.idat_offs + this.idat_size - 8,
                        r((i << 16) | n)
                      ),
                      h(this.buffer, this.ihdr_offs, this.ihdr_size),
                      h(this.buffer, this.plte_offs, this.plte_size),
                      h(this.buffer, this.trns_offs, this.trns_size),
                      h(this.buffer, this.idat_offs, this.idat_size),
                      h(this.buffer, this.iend_offs, this.iend_size),
                      "PNG\r\n\n" + this.buffer.join("")
                    );
                  }));
              };
            })();
          })(i)),
        i.exports
      );
    }
    return (
      (function (t) {
        !(function () {
          var r;
          r = o();
          var n = function (t, e) {
            if ("string" != typeof t || t.length < 15)
              throw "A hash of at least 15 characters is required.";
            ((this.defaults = {
              background: [240, 240, 240, 255],
              margin: 0.08,
              size: 64,
              saturation: 0.7,
              brightness: 0.5,
              format: "png",
            }),
              (this.options = "object" == typeof e ? e : this.defaults),
              "number" == typeof arguments[1] && (this.options.size = arguments[1]),
              arguments[2] && (this.options.margin = arguments[2]),
              (this.hash = t),
              (this.background = this.options.background || this.defaults.background),
              (this.size = this.options.size || this.defaults.size),
              (this.format = this.options.format || this.defaults.format),
              (this.margin =
                void 0 !== this.options.margin
                  ? this.options.margin
                  : this.defaults.margin));
            var r = parseInt(this.hash.substr(-7), 16) / 268435455,
              n = this.options.saturation || this.defaults.saturation,
              i = this.options.brightness || this.defaults.brightness;
            this.foreground = this.options.foreground || this.hsl2rgb(r, n, i);
          };
          n.prototype = {
            background: null,
            foreground: null,
            hash: null,
            margin: null,
            size: null,
            format: null,
            image: function () {
              return this.isSvg()
                ? new i(this.size, this.foreground, this.background)
                : new r(this.size, this.size, 256);
            },
            render: function () {
              var t,
                e,
                r = this.image(),
                n = this.size,
                i = Math.floor(n * this.margin),
                o = Math.floor((n - 2 * i) / 5),
                s = Math.floor((n - 5 * o) / 2),
                a = r.color.apply(r, this.background),
                u = r.color.apply(r, this.foreground);
              for (t = 0; t < 15; t++)
                ((e = parseInt(this.hash.charAt(t), 16) % 2 ? a : u),
                  t < 5
                    ? this.rectangle(2 * o + s, t * o + s, o, o, e, r)
                    : t < 10
                      ? (this.rectangle(1 * o + s, (t - 5) * o + s, o, o, e, r),
                        this.rectangle(3 * o + s, (t - 5) * o + s, o, o, e, r))
                      : t < 15 &&
                        (this.rectangle(0 * o + s, (t - 10) * o + s, o, o, e, r),
                        this.rectangle(4 * o + s, (t - 10) * o + s, o, o, e, r)));
              return r;
            },
            rectangle: function (t, e, r, n, i, o) {
              var s, a;
              if (this.isSvg()) o.rectangles.push({ x: t, y: e, w: r, h: n, color: i });
              else
                for (s = t; s < t + r; s++)
                  for (a = e; a < e + n; a++) o.buffer[o.index(s, a)] = i;
            },
            hsl2rgb: function (t, e, r) {
              return [
                255 *
                  (e = [
                    (r += e *= r < 0.5 ? r : 1 - r),
                    r - ((t *= 6) % 1) * e * 2,
                    (r -= e *= 2),
                    r,
                    r + (t % 1) * e,
                    r + e,
                  ])[~~t % 6],
                255 * e[(16 | t) % 6],
                255 * e[(8 | t) % 6],
              ];
            },
            toString: function (t) {
              return t ? this.render().getDump() : this.render().getBase64();
            },
            isSvg: function () {
              return this.format.match(/svg/i);
            },
          };
          var i = function (t, e, r) {
            ((this.size = t),
              (this.foreground = this.color.apply(this, e)),
              (this.background = this.color.apply(this, r)),
              (this.rectangles = []));
          };
          ((i.prototype = {
            size: null,
            foreground: null,
            background: null,
            rectangles: null,
            color: function (t, e, r, n) {
              var i = [t, e, r].map(Math.round);
              return (
                i.push(n >= 0 && n <= 255 ? n / 255 : 1),
                "rgba(" + i.join(",") + ")"
              );
            },
            getDump: function () {
              var t,
                e,
                r,
                n = this.foreground,
                i = this.background,
                o = 0.005 * this.size;
              for (
                e =
                  "<svg xmlns='http://www.w3.org/2000/svg' width='" +
                  this.size +
                  "' height='" +
                  this.size +
                  "' style='background-color:" +
                  i +
                  ";'><g style='fill:" +
                  n +
                  "; stroke:" +
                  n +
                  "; stroke-width:" +
                  o +
                  ";'>",
                  t = 0;
                t < this.rectangles.length;
                t++
              )
                (r = this.rectangles[t]).color != i &&
                  (e +=
                    "<rect  x='" +
                    r.x +
                    "' y='" +
                    r.y +
                    "' width='" +
                    r.w +
                    "' height='" +
                    r.h +
                    "'/>");
              return (e += "</g></svg>");
            },
            getBase64: function () {
              if ("function" == typeof btoa) return btoa(this.getDump());
              if (e) return new e(this.getDump(), "binary").toString("base64");
              throw "Cannot generate base64 output";
            },
          }),
            (t.exports = n));
        })();
      })(n),
      t(n.exports)
    );
  })();
/*LIBRARY_CUTOFF*/ class S {
  constructor(e) {
    this.self = e;
  }
  get S() {
    return this.self.gsm;
  }
  get W() {
    return this.S.setoptions.boardwidth;
  }
  get H() {
    return this.S.setoptions.boardheight;
  }
  get B() {
    return this.S.setoptions.boardbuffer;
  }
  get T() {
    return this.B + this.H;
  }
  get Wh() {
    return this.W / 2;
  }
  get Hh() {
    return this.H / 2;
  }
  get sfx() {
    return this.self.sfx;
  }
  get id() {
    return this.S.setoptions.gameid;
  }
  get socket() {
    return this.self.iom.socket;
  }
  get options() {
    return this.S.setoptions;
  }
  OnClient(e) {
    this.self.c.OnClient(e);
  }
  IsServer(...e) {
    return this.self.c.IsServer(...e);
  }
  emit(...e) {
    return this.self.elm.emit(...e);
  }
}
const k = 11;
const v = 19;
class be extends S {
  static FloorDistance = [0, 50, 150, 300, 450, 650, 850, 1100, 1350, 1650, 1 / 0];
  static GravityBumps = [0, 0.48, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3];
  static GLockDelay = [0, 30, 29, 28, 27, 26, 24, 22, 20, 18, 16];
  static GRLockDelay = [0, 24, 22, 20, 18, 16, 15, 14, 13, 12, 11];
  static SpeedrunReq = [7, 8, 8, 9, 9, 10, 0, 0, 0, 0, 0];
  static Mods = [
    "invisible",
    "messy",
    "volatile",
    "nohold",
    "doublehole",
    "allspin",
    "gravity",
    "expert",
    "duo",
  ];
  static TargetingGraceRevEx = [0, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1];
  static RevNoHoldHoleSideChangeChance = [
    0.1, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55,
  ];
  static ReviveLevelIncrease = [1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3];
  static CancelingFatigueBumpCap = [4, 4, 5, 6, 7, 8, 9, 10, 1 / 0, 1 / 0, 1 / 0];
}
class M extends S {
  static BagList = [
    "total mayhem",
    "classic",
    "pairs",
    "14-bag",
    "7+1-bag",
    "7+2-bag",
    "7+x-bag",
    "7-bag+oo",
    "7+1-lone-bag",
    "14+1-lone-bag",
    "7+2-lone-bag",
    "14+2-lone-bag",
    "zenith",
    "7-bag",
  ];
}
class H extends S {
  static DisplayCounters = {
    timer: "time",
    stopwatch: "time",
    level: "level",
    lines: "lines",
    allclears: "all clears",
    hold: "hold",
    pieces: "pieces",
    pieces_duo: "pieces",
    finesse_l: "finesse",
    finesse: "finesse",
    keys: "inputs",
    score: "score",
    spp: "score",
    garbage: "garbage",
    attack: "attack",
    attack_duo: "attack",
    vs: "VS score",
    kills: "KO's",
    kills_duo: "KO's",
    placement: "placement",
  };
  static DisplayCountersList = Object.keys(this.DisplayCounters);
}
function x(e) {
  const t = Object.prototype.toString.call(e);
  return x.cached[t]
    ? x.cached[t]
    : (x.cached[t] = t.substring(8, t.length - 1).toLowerCase());
}
x.cached = {};
const L = {
  minotypes: ["z", "l", "o", "s", "i", "j", "t"],
  minocolors: ["z", "l", "o", "s", "i", "j", "t", "g", "d", "gb", "gbd"],
  tetrominoes: {
    i1: {
      matrix: {
        w: 1,
        h: 1,
        dx: 0,
        dy: 1,
        data: [[[0, 0, 255]], [[0, 0, 255]], [[0, 0, 255]], [[0, 0, 255]]],
      },
      preview: { w: 1, h: 1, data: [[0, 0, 255]] },
      disallow_kick: !0,
    },
    i2: {
      matrix: {
        w: 2,
        h: 2,
        dx: 0,
        dy: 1,
        data: [
          [
            [0, 0, 199],
            [1, 0, 124],
          ],
          [
            [1, 0, 241],
            [1, 1, 31],
          ],
          [
            [1, 1, 124],
            [0, 1, 199],
          ],
          [
            [0, 1, 31],
            [0, 0, 241],
          ],
        ],
      },
      preview: {
        w: 2,
        h: 1,
        data: [
          [0, 0, 199],
          [1, 0, 124],
        ],
      },
      kickset_special: "i2",
    },
    i3: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [0, 1, 199],
            [1, 1, 68],
            [2, 1, 124],
          ],
          [
            [1, 0, 241],
            [1, 1, 17],
            [1, 2, 31],
          ],
          [
            [2, 1, 124],
            [1, 1, 68],
            [0, 1, 199],
          ],
          [
            [1, 2, 31],
            [1, 1, 17],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 1,
        data: [
          [0, 0, 199],
          [1, 0, 68],
          [2, 0, 124],
        ],
      },
      kickset_special: "i3",
    },
    l3: {
      matrix: {
        w: 2,
        h: 2,
        dx: 0,
        dy: 1,
        data: [
          [
            [0, 0, 241],
            [0, 1, 39],
            [1, 1, 124],
          ],
          [
            [1, 0, 124],
            [0, 0, 201],
            [0, 1, 31],
          ],
          [
            [1, 1, 31],
            [1, 0, 114],
            [0, 0, 199],
          ],
          [
            [0, 1, 199],
            [1, 1, 156],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 2,
        h: 2,
        data: [
          [0, 0, 241],
          [0, 1, 39],
          [1, 1, 124],
        ],
      },
      kickset_special: "l3",
    },
    i5: {
      matrix: {
        w: 5,
        h: 5,
        dx: 2,
        dy: 2,
        data: [
          [
            [0, 2, 199],
            [1, 2, 68],
            [2, 2, 68],
            [3, 2, 68],
            [4, 2, 124],
          ],
          [
            [2, 0, 241],
            [2, 1, 17],
            [2, 2, 17],
            [2, 3, 17],
            [2, 4, 31],
          ],
          [
            [4, 2, 124],
            [3, 2, 68],
            [2, 2, 68],
            [1, 2, 68],
            [0, 2, 199],
          ],
          [
            [2, 4, 31],
            [2, 3, 17],
            [2, 2, 17],
            [2, 1, 17],
            [2, 0, 241],
          ],
        ],
      },
      preview: {
        w: 5,
        h: 1,
        data: [
          [0, 0, 199],
          [1, 0, 68],
          [2, 0, 68],
          [3, 0, 68],
          [4, 0, 124],
        ],
      },
      kickset_special: "i5",
    },
    z: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [0, 0, 199],
            [1, 0, 114],
            [1, 1, 39],
            [2, 1, 124],
          ],
          [
            [2, 0, 241],
            [2, 1, 156],
            [1, 1, 201],
            [1, 2, 31],
          ],
          [
            [2, 2, 124],
            [1, 2, 39],
            [1, 1, 114],
            [0, 1, 199],
          ],
          [
            [0, 2, 31],
            [0, 1, 201],
            [1, 1, 156],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 2,
        data: [
          [0, 0, 199],
          [1, 0, 114],
          [1, 1, 39],
          [2, 1, 124],
        ],
      },
    },
    l: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [2, 0, 241],
            [0, 1, 199],
            [1, 1, 68],
            [2, 1, 156],
          ],
          [
            [2, 2, 124],
            [1, 0, 241],
            [1, 1, 17],
            [1, 2, 39],
          ],
          [
            [0, 2, 31],
            [2, 1, 124],
            [1, 1, 68],
            [0, 1, 201],
          ],
          [
            [0, 0, 199],
            [1, 2, 31],
            [1, 1, 17],
            [1, 0, 114],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 2,
        data: [
          [2, 0, 241],
          [0, 1, 199],
          [1, 1, 68],
          [2, 1, 156],
        ],
      },
    },
    o: {
      matrix: {
        w: 2,
        h: 2,
        dx: 0,
        dy: 1,
        data: [
          [
            [0, 0, 193],
            [1, 0, 112],
            [0, 1, 7],
            [1, 1, 28],
          ],
          [
            [1, 0, 112],
            [1, 1, 28],
            [0, 0, 193],
            [0, 1, 7],
          ],
          [
            [1, 1, 28],
            [0, 1, 7],
            [1, 0, 112],
            [0, 0, 193],
          ],
          [
            [0, 1, 7],
            [0, 0, 193],
            [1, 1, 28],
            [1, 0, 112],
          ],
        ],
      },
      preview: {
        w: 2,
        h: 2,
        data: [
          [0, 0, 193],
          [1, 0, 112],
          [0, 1, 7],
          [1, 1, 28],
        ],
      },
      disallow_kick: !0,
    },
    s: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [1, 0, 201],
            [2, 0, 124],
            [0, 1, 199],
            [1, 1, 156],
          ],
          [
            [2, 1, 114],
            [2, 2, 31],
            [1, 0, 241],
            [1, 1, 39],
          ],
          [
            [1, 2, 156],
            [0, 2, 199],
            [2, 1, 124],
            [1, 1, 201],
          ],
          [
            [0, 1, 39],
            [0, 0, 241],
            [1, 2, 31],
            [1, 1, 114],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 2,
        data: [
          [1, 0, 201],
          [2, 0, 124],
          [0, 1, 199],
          [1, 1, 156],
        ],
      },
    },
    i: {
      matrix: {
        w: 4,
        h: 4,
        dx: 1,
        dy: 1,
        data: [
          [
            [0, 1, 199],
            [1, 1, 68],
            [2, 1, 68],
            [3, 1, 124],
          ],
          [
            [2, 0, 241],
            [2, 1, 17],
            [2, 2, 17],
            [2, 3, 31],
          ],
          [
            [3, 2, 124],
            [2, 2, 68],
            [1, 2, 68],
            [0, 2, 199],
          ],
          [
            [1, 3, 31],
            [1, 2, 17],
            [1, 1, 17],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 4,
        h: 1,
        data: [
          [0, 0, 199],
          [1, 0, 68],
          [2, 0, 68],
          [3, 0, 124],
        ],
      },
      kickset_special: "i",
    },
    j: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [0, 0, 241],
            [0, 1, 39],
            [1, 1, 68],
            [2, 1, 124],
          ],
          [
            [2, 0, 124],
            [1, 0, 201],
            [1, 1, 17],
            [1, 2, 31],
          ],
          [
            [2, 2, 31],
            [2, 1, 114],
            [1, 1, 68],
            [0, 1, 199],
          ],
          [
            [0, 2, 199],
            [1, 2, 156],
            [1, 1, 17],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 2,
        data: [
          [0, 0, 241],
          [0, 1, 39],
          [1, 1, 68],
          [2, 1, 124],
        ],
      },
    },
    t: {
      matrix: {
        w: 3,
        h: 3,
        dx: 1,
        dy: 1,
        data: [
          [
            [1, 0, 241],
            [0, 1, 199],
            [1, 1, 164],
            [2, 1, 124],
          ],
          [
            [2, 1, 124],
            [1, 0, 241],
            [1, 1, 41],
            [1, 2, 31],
          ],
          [
            [1, 2, 31],
            [2, 1, 124],
            [1, 1, 74],
            [0, 1, 199],
          ],
          [
            [0, 1, 199],
            [1, 2, 31],
            [1, 1, 146],
            [1, 0, 241],
          ],
        ],
      },
      preview: {
        w: 3,
        h: 2,
        data: [
          [1, 0, 241],
          [0, 1, 199],
          [1, 1, 164],
          [2, 1, 124],
        ],
      },
    },
    oo: {
      matrix: {
        w: 4,
        h: 4,
        dx: 1,
        dy: 1,
        data: [
          [
            [0, 1, 193],
            [1, 1, 64],
            [2, 1, 64],
            [3, 1, 112],
            [0, 2, 7],
            [1, 2, 4],
            [2, 2, 4],
            [3, 2, 28],
          ],
          [
            [2, 0, 112],
            [2, 1, 16],
            [2, 2, 16],
            [2, 3, 28],
            [1, 0, 193],
            [1, 1, 1],
            [1, 2, 1],
            [1, 3, 7],
          ],
          [
            [3, 2, 28],
            [2, 2, 68],
            [1, 2, 68],
            [0, 2, 7],
            [3, 1, 112],
            [2, 1, 64],
            [1, 1, 64],
            [0, 1, 193],
          ],
          [
            [1, 3, 7],
            [1, 2, 1],
            [1, 1, 1],
            [1, 0, 193],
            [2, 3, 28],
            [2, 2, 16],
            [2, 1, 16],
            [2, 0, 112],
          ],
        ],
      },
      preview: {
        w: 4,
        h: 2,
        data: [
          [0, 0, 193],
          [1, 0, 64],
          [2, 0, 64],
          [3, 0, 112],
          [0, 1, 7],
          [1, 1, 4],
          [2, 1, 4],
          [3, 1, 28],
        ],
      },
      kickset_special: "oo",
      weight: 1,
    },
  },
  tetrominoes_color: {
    i1: "i",
    i2: "i",
    i3: "i",
    l3: "j",
    i5: "i",
    z: "z",
    l: "l",
    o: "o",
    s: "s",
    i: "i",
    j: "j",
    t: "t",
    oo: "o",
    g: "g",
    d: "d",
    gb: "gb",
    gbd: "gbd",
  },
  spinbonuses_rules: {
    none: {},
    stupid: {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    all: {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    "all+": {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    "all-mini": {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    "all-mini+": {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    "mini-only": {
      types: ["i1", "i2", "i3", "l3", "i5", "z", "l", "o", "s", "i", "j", "t", "oo"],
      types_mini: ["t"],
    },
    handheld: { types: ["t", "s", "z", "l", "j"], types_mini: ["t"] },
    "T-spins": { types: ["t"], types_mini: ["t"] },
    "T-spins+": { types: ["t"], types_mini: ["t"] },
  },
  kicksets: {
    SRS: {
      kicks: {
        "01": [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        10: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        12: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        21: [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        23: [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        32: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        30: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        "03": [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        "02": [
          [0, -1],
          [1, -1],
          [-1, -1],
          [1, 0],
          [-1, 0],
        ],
        13: [
          [1, 0],
          [1, -2],
          [1, -1],
          [0, -2],
          [0, -1],
        ],
        20: [
          [0, 1],
          [-1, 1],
          [1, 1],
          [-1, 0],
          [1, 0],
        ],
        31: [
          [-1, 0],
          [-1, -2],
          [-1, -1],
          [0, -2],
          [0, -1],
        ],
      },
      i_kicks: {
        "01": [
          [-2, 0],
          [1, 0],
          [-2, 1],
          [1, -2],
        ],
        10: [
          [2, 0],
          [-1, 0],
          [2, -1],
          [-1, 2],
        ],
        12: [
          [-1, 0],
          [2, 0],
          [-1, -2],
          [2, 1],
        ],
        21: [
          [1, 0],
          [-2, 0],
          [1, 2],
          [-2, -1],
        ],
        23: [
          [2, 0],
          [-1, 0],
          [2, -1],
          [-1, 2],
        ],
        32: [
          [-2, 0],
          [1, 0],
          [-2, 1],
          [1, -2],
        ],
        30: [
          [1, 0],
          [-2, 0],
          [1, 2],
          [-2, -1],
        ],
        "03": [
          [-1, 0],
          [2, 0],
          [-1, -2],
          [2, 1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i2_kicks: {
        "01": [
          [0, -1],
          [-1, 0],
          [-1, -1],
        ],
        10: [
          [0, 1],
          [1, 0],
          [1, 1],
        ],
        12: [
          [1, 0],
          [0, -1],
          [1, 0],
        ],
        21: [
          [-1, 0],
          [0, 1],
          [-1, 0],
        ],
        23: [
          [0, 1],
          [1, 0],
          [1, -1],
        ],
        32: [
          [0, -1],
          [-1, 0],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, 1],
          [-1, 2],
        ],
        "03": [
          [1, 0],
          [0, -1],
          [1, -2],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i3_kicks: {
        "01": [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ],
        10: [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ],
        12: [
          [1, 0],
          [-1, 0],
          [0, -2],
          [0, 2],
        ],
        21: [
          [-1, 0],
          [1, 0],
          [0, 2],
          [0, -2],
        ],
        23: [
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, -1],
        ],
        32: [
          [1, 0],
          [-1, 0],
          [0, -1],
          [0, 1],
        ],
        30: [
          [-1, 0],
          [1, 0],
          [0, 0],
          [0, 0],
        ],
        "03": [
          [1, 0],
          [-1, 0],
          [0, 0],
          [0, 0],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      l3_kicks: {
        "01": [
          [-1, 0],
          [1, 0],
        ],
        10: [
          [1, 0],
          [-1, 0],
        ],
        12: [
          [0, -1],
          [0, 1],
        ],
        21: [
          [0, 1],
          [0, -1],
        ],
        23: [
          [1, 0],
          [-1, 0],
        ],
        32: [
          [-1, 0],
          [1, 0],
        ],
        30: [
          [0, 1],
          [0, -1],
        ],
        "03": [
          [0, -1],
          [0, 1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i5_kicks: {
        "01": [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        10: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        12: [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        21: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        23: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        32: [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        30: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        "03": [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      oo_kicks: {
        "01": [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        10: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        12: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        21: [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        23: [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        32: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        "03": [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        "02": [[0, -1]],
        13: [[1, 0]],
        20: [[0, 1]],
        31: [[-1, 0]],
      },
      additional_offsets: {},
      spawn_rotation: {},
      color_overrides: {},
      preview_overrides: {},
    },
    "SRS+": {
      kicks: {
        "01": [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        10: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        12: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        21: [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        23: [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        32: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        30: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        "03": [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        "02": [
          [0, -1],
          [1, -1],
          [-1, -1],
          [1, 0],
          [-1, 0],
        ],
        13: [
          [1, 0],
          [1, -2],
          [1, -1],
          [0, -2],
          [0, -1],
        ],
        20: [
          [0, 1],
          [-1, 1],
          [1, 1],
          [-1, 0],
          [1, 0],
        ],
        31: [
          [-1, 0],
          [-1, -2],
          [-1, -1],
          [0, -2],
          [0, -1],
        ],
      },
      i_kicks: {
        "01": [
          [1, 0],
          [-2, 0],
          [-2, 1],
          [1, -2],
        ],
        10: [
          [-1, 0],
          [2, 0],
          [-1, 2],
          [2, -1],
        ],
        12: [
          [-1, 0],
          [2, 0],
          [-1, -2],
          [2, 1],
        ],
        21: [
          [-2, 0],
          [1, 0],
          [-2, -1],
          [1, 2],
        ],
        23: [
          [2, 0],
          [-1, 0],
          [2, -1],
          [-1, 2],
        ],
        32: [
          [1, 0],
          [-2, 0],
          [1, -2],
          [-2, 1],
        ],
        30: [
          [1, 0],
          [-2, 0],
          [1, 2],
          [-2, -1],
        ],
        "03": [
          [-1, 0],
          [2, 0],
          [2, 1],
          [-1, -2],
        ],
        "02": [[0, -1]],
        13: [[1, 0]],
        20: [[0, 1]],
        31: [[-1, 0]],
      },
      i2_kicks: {
        "01": [
          [0, -1],
          [-1, 0],
          [-1, -1],
        ],
        10: [
          [0, 1],
          [1, 0],
          [1, 1],
        ],
        12: [
          [1, 0],
          [0, -1],
          [1, 0],
        ],
        21: [
          [-1, 0],
          [0, 1],
          [-1, 0],
        ],
        23: [
          [0, 1],
          [1, 0],
          [1, -1],
        ],
        32: [
          [0, -1],
          [-1, 0],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, 1],
          [-1, 2],
        ],
        "03": [
          [1, 0],
          [0, -1],
          [1, -2],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i3_kicks: {
        "01": [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ],
        10: [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ],
        12: [
          [1, 0],
          [-1, 0],
          [0, -2],
          [0, 2],
        ],
        21: [
          [-1, 0],
          [1, 0],
          [0, 2],
          [0, -2],
        ],
        23: [
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, -1],
        ],
        32: [
          [1, 0],
          [-1, 0],
          [0, -1],
          [0, 1],
        ],
        30: [
          [-1, 0],
          [1, 0],
          [0, 0],
          [0, 0],
        ],
        "03": [
          [1, 0],
          [-1, 0],
          [0, 0],
          [0, 0],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      l3_kicks: {
        "01": [
          [-1, 0],
          [1, 0],
        ],
        10: [
          [1, 0],
          [-1, 0],
        ],
        12: [
          [0, -1],
          [0, 1],
        ],
        21: [
          [0, 1],
          [0, -1],
        ],
        23: [
          [1, 0],
          [-1, 0],
        ],
        32: [
          [-1, 0],
          [1, 0],
        ],
        30: [
          [0, 1],
          [0, -1],
        ],
        "03": [
          [0, -1],
          [0, 1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i5_kicks: {
        "01": [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        10: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        12: [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        21: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        23: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        32: [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        30: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        "03": [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      oo_kicks: {
        "01": [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        10: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        12: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        21: [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        23: [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        32: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        "03": [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        "02": [[0, -1]],
        13: [[1, 0]],
        20: [[0, 1]],
        31: [[-1, 0]],
      },
      additional_offsets: {},
      spawn_rotation: {},
      color_overrides: {},
      preview_overrides: {},
    },
    "SRS-X": {
      kicks: {
        "01": [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        10: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        12: [
          [1, 0],
          [1, 1],
          [0, -2],
          [1, -2],
        ],
        21: [
          [-1, 0],
          [-1, -1],
          [0, 2],
          [-1, 2],
        ],
        23: [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        32: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        30: [
          [-1, 0],
          [-1, 1],
          [0, -2],
          [-1, -2],
        ],
        "03": [
          [1, 0],
          [1, -1],
          [0, 2],
          [1, 2],
        ],
        "02": [
          [1, 0],
          [2, 0],
          [1, 1],
          [2, 1],
          [-1, 0],
          [-2, 0],
          [-1, 1],
          [-2, 1],
          [0, -1],
          [3, 0],
          [-3, 0],
        ],
        13: [
          [0, 1],
          [0, 2],
          [-1, 1],
          [-1, 2],
          [0, -1],
          [0, -2],
          [-1, -1],
          [-1, -2],
          [1, 0],
          [0, 3],
          [0, -3],
        ],
        20: [
          [-1, 0],
          [-2, 0],
          [-1, -1],
          [-2, -1],
          [1, 0],
          [2, 0],
          [1, -1],
          [2, -1],
          [0, 1],
          [-3, 0],
          [3, 0],
        ],
        31: [
          [0, 1],
          [0, 2],
          [1, 1],
          [1, 2],
          [0, -1],
          [0, -2],
          [1, -1],
          [1, -2],
          [-1, 0],
          [0, 3],
          [0, -3],
        ],
      },
      i_kicks: {
        "01": [
          [-2, 0],
          [1, 0],
          [-2, 1],
          [1, -2],
        ],
        10: [
          [2, 0],
          [-1, 0],
          [2, -1],
          [-1, 2],
        ],
        12: [
          [-1, 0],
          [2, 0],
          [-1, -2],
          [2, 1],
        ],
        21: [
          [1, 0],
          [-2, 0],
          [1, 2],
          [-2, -1],
        ],
        23: [
          [2, 0],
          [-1, 0],
          [2, -1],
          [-1, 2],
        ],
        32: [
          [-2, 0],
          [1, 0],
          [-2, 1],
          [1, -2],
        ],
        30: [
          [1, 0],
          [-2, 0],
          [1, 2],
          [-2, -1],
        ],
        "03": [
          [-1, 0],
          [2, 0],
          [-1, -2],
          [2, 1],
        ],
        "02": [
          [-1, 0],
          [-2, 0],
          [1, 0],
          [2, 0],
          [0, 1],
        ],
        13: [
          [0, 1],
          [0, 2],
          [0, -1],
          [0, -2],
          [-1, 0],
        ],
        20: [
          [1, 0],
          [2, 0],
          [-1, 0],
          [-2, 0],
          [0, -1],
        ],
        31: [
          [0, 1],
          [0, 2],
          [0, -1],
          [0, -2],
          [1, 0],
        ],
      },
      i2_kicks: {
        "01": [
          [0, -1],
          [-1, 0],
          [-1, -1],
        ],
        10: [
          [0, 1],
          [1, 0],
          [1, 1],
        ],
        12: [
          [1, 0],
          [0, -1],
          [1, 0],
        ],
        21: [
          [-1, 0],
          [0, 1],
          [-1, 0],
        ],
        23: [
          [0, 1],
          [1, 0],
          [1, -1],
        ],
        32: [
          [0, -1],
          [-1, 0],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, 1],
          [-1, 2],
        ],
        "03": [
          [1, 0],
          [0, -1],
          [1, -2],
        ],
        "02": [
          [-1, 0],
          [-2, 0],
          [1, 0],
          [2, 0],
          [0, 1],
        ],
        13: [
          [0, 1],
          [0, 2],
          [0, -1],
          [0, -2],
          [-1, 0],
        ],
        20: [
          [1, 0],
          [2, 0],
          [-1, 0],
          [-2, 0],
          [0, -1],
        ],
        31: [
          [0, 1],
          [0, 2],
          [0, -1],
          [0, -2],
          [1, 0],
        ],
      },
      i3_kicks: {
        "01": [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ],
        10: [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ],
        12: [
          [1, 0],
          [-1, 0],
          [0, -2],
          [0, 2],
        ],
        21: [
          [-1, 0],
          [1, 0],
          [0, 2],
          [0, -2],
        ],
        23: [
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, -1],
        ],
        32: [
          [1, 0],
          [-1, 0],
          [0, -1],
          [0, 1],
        ],
        30: [
          [-1, 0],
          [1, 0],
          [0, 0],
          [0, 0],
        ],
        "03": [
          [1, 0],
          [-1, 0],
          [0, 0],
          [0, 0],
        ],
        "02": [
          [1, 0],
          [2, 0],
          [1, 1],
          [2, 1],
          [-1, 0],
          [-2, 0],
          [-1, 1],
          [-2, 1],
          [0, -1],
          [3, 0],
          [-3, 0],
        ],
        13: [
          [0, 1],
          [0, 2],
          [-1, 1],
          [-1, 2],
          [0, -1],
          [0, -2],
          [-1, -1],
          [-1, -2],
          [1, 0],
          [0, 3],
          [0, -3],
        ],
        20: [
          [-1, 0],
          [-2, 0],
          [-1, -1],
          [-2, -1],
          [1, 0],
          [2, 0],
          [1, -1],
          [2, -1],
          [0, 1],
          [-3, 0],
          [3, 0],
        ],
        31: [
          [0, 1],
          [0, 2],
          [1, 1],
          [1, 2],
          [0, -1],
          [0, -2],
          [1, -1],
          [1, -2],
          [-1, 0],
          [0, 3],
          [0, -3],
        ],
      },
      l3_kicks: {
        "01": [
          [-1, 0],
          [1, 0],
        ],
        10: [
          [1, 0],
          [-1, 0],
        ],
        12: [
          [0, -1],
          [0, 1],
        ],
        21: [
          [0, 1],
          [0, -1],
        ],
        23: [
          [1, 0],
          [-1, 0],
        ],
        32: [
          [-1, 0],
          [1, 0],
        ],
        30: [
          [0, 1],
          [0, -1],
        ],
        "03": [
          [0, -1],
          [0, 1],
        ],
        "02": [
          [1, 0],
          [2, 0],
          [1, 1],
          [2, 1],
          [-1, 0],
          [-2, 0],
          [-1, 1],
          [-2, 1],
          [0, -1],
          [3, 0],
          [-3, 0],
        ],
        13: [
          [0, 1],
          [0, 2],
          [-1, 1],
          [-1, 2],
          [0, -1],
          [0, -2],
          [-1, -1],
          [-1, -2],
          [1, 0],
          [0, 3],
          [0, -3],
        ],
        20: [
          [-1, 0],
          [-2, 0],
          [-1, -1],
          [-2, -1],
          [1, 0],
          [2, 0],
          [1, -1],
          [2, -1],
          [0, 1],
          [-3, 0],
          [3, 0],
        ],
        31: [
          [0, 1],
          [0, 2],
          [1, 1],
          [1, 2],
          [0, -1],
          [0, -2],
          [1, -1],
          [1, -2],
          [-1, 0],
          [0, 3],
          [0, -3],
        ],
      },
      i5_kicks: {
        "01": [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        10: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        12: [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        21: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        23: [
          [2, 0],
          [-2, 0],
          [2, -1],
          [-2, 2],
        ],
        32: [
          [-2, 0],
          [2, 0],
          [-2, 1],
          [2, -2],
        ],
        30: [
          [2, 0],
          [-2, 0],
          [2, 2],
          [-2, -1],
        ],
        "03": [
          [-2, 0],
          [2, 0],
          [-2, -2],
          [2, 1],
        ],
        "02": [
          [1, 0],
          [2, 0],
          [1, 1],
          [2, 1],
          [-1, 0],
          [-2, 0],
          [-1, 1],
          [-2, 1],
          [0, -1],
          [3, 0],
          [-3, 0],
        ],
        13: [
          [0, 1],
          [0, 2],
          [-1, 1],
          [-1, 2],
          [0, -1],
          [0, -2],
          [-1, -1],
          [-1, -2],
          [1, 0],
          [0, 3],
          [0, -3],
        ],
        20: [
          [-1, 0],
          [-2, 0],
          [-1, -1],
          [-2, -1],
          [1, 0],
          [2, 0],
          [1, -1],
          [2, -1],
          [0, 1],
          [-3, 0],
          [3, 0],
        ],
        31: [
          [0, 1],
          [0, 2],
          [1, 1],
          [1, 2],
          [0, -1],
          [0, -2],
          [1, -1],
          [1, -2],
          [-1, 0],
          [0, 3],
          [0, -3],
        ],
      },
      oo_kicks: {
        "01": [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        10: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        12: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        21: [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        23: [
          [0, -1],
          [-1, -1],
          [0, 1],
          [-1, 1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        32: [
          [1, 0],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        30: [
          [-1, 0],
          [0, -1],
          [-1, 1],
          [-1, -1],
          [1, 0],
          [1, -1],
          [1, 1],
        ],
        "03": [
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
          [-1, 0],
          [-1, -1],
          [-1, 1],
        ],
        "02": [[0, -1]],
        13: [[1, 0]],
        20: [[0, 1]],
        31: [[-1, 0]],
      },
      additional_offsets: {},
      spawn_rotation: {},
      color_overrides: {},
      preview_overrides: {},
    },
    "TETRA-X": {
      kicks: {
        "01": [
          [0, 1],
          [-1, 0],
          [1, 0],
          [-1, 1],
          [1, 1],
          [0, -1],
          [-1, -1],
          [1, -1],
        ],
        10: [
          [0, 1],
          [1, 0],
          [-1, 0],
          [1, 1],
          [-1, 1],
          [0, -1],
          [1, -1],
          [-1, -1],
        ],
        12: [
          [0, 1],
          [-1, 0],
          [1, 0],
          [-1, 1],
          [1, 1],
          [0, -1],
          [-1, -1],
          [1, -1],
        ],
        21: [
          [0, 1],
          [1, 0],
          [-1, 0],
          [1, 1],
          [-1, 1],
          [0, -1],
          [1, -1],
          [-1, -1],
        ],
        23: [
          [0, 1],
          [-1, 0],
          [1, 0],
          [-1, 1],
          [1, 1],
          [0, -1],
          [-1, -1],
          [1, -1],
        ],
        32: [
          [0, 1],
          [1, 0],
          [-1, 0],
          [1, 1],
          [-1, 1],
          [0, -1],
          [1, -1],
          [-1, -1],
        ],
        30: [
          [0, 1],
          [-1, 0],
          [1, 0],
          [-1, 1],
          [1, 1],
          [0, -1],
          [-1, -1],
          [1, -1],
        ],
        "03": [
          [0, 1],
          [1, 0],
          [-1, 0],
          [1, 1],
          [-1, 1],
          [0, -1],
          [1, -1],
          [-1, -1],
        ],
        "02": [
          [0, 1],
          [0, -1],
          [-1, 0],
          [1, 0],
        ],
        13: [
          [0, 1],
          [0, -1],
          [-1, 0],
          [1, 0],
        ],
        20: [
          [0, 1],
          [0, -1],
          [-1, 0],
          [1, 0],
        ],
        31: [
          [0, 1],
          [0, -1],
          [-1, 0],
          [1, 0],
        ],
      },
      i_kicks: {
        "01": [
          [0, -1],
          [0, -2],
          [0, 1],
          [1, -1],
          [-1, -1],
          [1, -2],
          [-1, -2],
        ],
        10: [
          [0, -1],
          [0, -2],
          [0, 1],
          [-1, 0],
          [1, 0],
          [2, 0],
        ],
        12: [
          [0, -1],
          [0, -2],
          [0, 1],
          [-1, 0],
          [1, 0],
          [2, 0],
        ],
        21: [
          [0, 1],
          [0, 2],
          [0, -1],
          [-1, 1],
          [1, 1],
          [-1, 2],
          [1, 2],
        ],
        23: [
          [0, 1],
          [0, 2],
          [0, -1],
          [1, 1],
          [-1, 1],
          [1, 2],
          [-1, 2],
        ],
        32: [
          [0, -1],
          [0, -2],
          [0, 1],
          [1, 0],
          [-1, 0],
          [-2, 0],
        ],
        30: [
          [0, -1],
          [0, -2],
          [0, 1],
          [1, 0],
          [-1, 0],
          [-2, 0],
        ],
        "03": [
          [0, -1],
          [0, -2],
          [0, 1],
          [-1, -1],
          [1, -1],
          [-1, -2],
          [1, -2],
        ],
        "02": [
          [0, -1],
          [0, 1],
        ],
        13: [
          [0, -1],
          [0, 1],
        ],
        20: [
          [0, -1],
          [0, 1],
        ],
        31: [
          [0, -1],
          [0, 1],
        ],
      },
      additional_offsets: {},
      spawn_rotation: {},
      color_overrides: {
        i1: "l",
        i2: "l",
        i3: "l",
        l3: "o",
        i5: "l",
        l: "o",
        o: "s",
        s: "i",
        i: "l",
        oo: "s",
      },
      preview_overrides: {},
    },
    NRS: {
      kicks: {
        "01": [],
        10: [],
        12: [],
        21: [],
        23: [],
        32: [],
        30: [],
        "03": [],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      additional_offsets: {
        z: [
          [1, 1],
          [1, 0],
          [1, 0],
          [2, 0],
        ],
        l: [
          [1, 0],
          [1, 0],
          [1, 0],
          [1, 0],
        ],
        o: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        s: [
          [1, 1],
          [1, 0],
          [1, 0],
          [2, 0],
        ],
        i: [
          [0, 1],
          [0, 0],
          [0, 0],
          [1, 0],
        ],
        j: [
          [1, 0],
          [1, 0],
          [1, 0],
          [1, 0],
        ],
        t: [
          [1, 0],
          [1, 0],
          [1, 0],
          [1, 0],
        ],
      },
      spawn_rotation: { z: 0, l: 2, o: 0, s: 0, i: 0, j: 2, t: 2 },
      color_overrides: {},
      preview_overrides: {
        l: [
          [0, 0, 201],
          [1, 0, 68],
          [2, 0, 124],
          [0, 1, 31],
        ],
        j: [
          [0, 0, 199],
          [1, 0, 68],
          [2, 0, 114],
          [2, 1, 31],
        ],
        t: [
          [0, 0, 199],
          [1, 0, 74],
          [2, 0, 124],
          [1, 1, 31],
        ],
      },
    },
    ARS: {
      kicks: {
        "01": [
          [1, 0],
          [-1, 0],
        ],
        10: [
          [1, 0],
          [-1, 0],
        ],
        12: [
          [1, 0],
          [-1, 0],
        ],
        21: [
          [1, 0],
          [-1, 0],
        ],
        23: [
          [1, 0],
          [-1, 0],
        ],
        32: [
          [1, 0],
          [-1, 0],
        ],
        30: [
          [1, 0],
          [-1, 0],
        ],
        "03": [
          [1, 0],
          [-1, 0],
        ],
        "02": [
          [1, 0],
          [-1, 0],
        ],
        13: [
          [1, 0],
          [-1, 0],
        ],
        20: [
          [1, 0],
          [-1, 0],
        ],
        31: [
          [1, 0],
          [-1, 0],
        ],
      },
      i_kicks: {
        "01": [],
        10: [],
        12: [],
        21: [],
        23: [],
        32: [],
        30: [],
        "03": [],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      additional_offsets: {
        i1: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        z: [
          [0, 1],
          [0, 0],
          [0, 0],
          [1, 0],
        ],
        l: [
          [0, 1],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        o: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        s: [
          [0, 1],
          [-1, 0],
          [0, 0],
          [0, 0],
        ],
        i: [
          [0, 0],
          [0, 0],
          [0, -1],
          [1, 0],
        ],
        j: [
          [0, 1],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        t: [
          [0, 1],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
      },
      spawn_rotation: { z: 0, l: 2, o: 0, s: 0, i: 0, j: 2, t: 2 },
      color_overrides: {
        i1: "z",
        i2: "z",
        i3: "z",
        i5: "z",
        z: "s",
        s: "t",
        i: "z",
        t: "i",
      },
      preview_overrides: {
        l: [
          [0, 0, 201],
          [1, 0, 68],
          [2, 0, 124],
          [0, 1, 31],
        ],
        j: [
          [0, 0, 199],
          [1, 0, 68],
          [2, 0, 114],
          [2, 1, 31],
        ],
        t: [
          [0, 0, 199],
          [1, 0, 74],
          [2, 0, 124],
          [1, 1, 31],
        ],
      },
      center_column: {
        pieces: ["l", "j", "t"],
        rules: [
          [-1, -1],
          [0, -1],
          [1, -1],
          [-1, 0],
          [0, 0],
          [1, 0],
          [-1, 1],
          [0, 1],
          [1, 1],
        ],
      },
    },
    ASC: {
      kicks: {
        "01": [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        10: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        12: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        21: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        23: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        32: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        30: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        "03": [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      i_kicks: {
        "01": [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        10: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        12: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        21: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        23: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        32: [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        30: [
          [-1, 0],
          [0, 1],
          [-1, 1],
          [0, 2],
          [-1, 2],
          [-2, 0],
          [-2, 1],
          [-2, 2],
          [1, 0],
          [1, 1],
          [0, -1],
          [-1, -1],
          [-2, -1],
          [1, 2],
          [2, 0],
          [0, -2],
          [-1, -2],
          [-2, -2],
          [2, 1],
          [2, 2],
          [1, -1],
        ],
        "03": [
          [1, 0],
          [0, 1],
          [1, 1],
          [0, 2],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
          [-1, 0],
          [-1, 1],
          [0, -1],
          [1, -1],
          [2, -1],
          [-1, 2],
          [-2, 0],
          [0, -2],
          [1, -2],
          [2, -2],
          [-2, 1],
          [-2, 2],
          [-1, -1],
        ],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      allow_o_kick: !0,
      additional_offsets: {
        i1: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        z: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        l: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        o: [
          [0, 0],
          [0, 1],
          [-1, 1],
          [-1, 0],
        ],
        s: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        i: [
          [0, 0],
          [0, -1],
          [1, -1],
          [1, 0],
        ],
        j: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
        t: [
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ],
      },
      color_overrides: {},
      spawn_rotation: {},
      preview_overrides: {},
    },
    none: {
      kicks: {
        "01": [],
        10: [],
        12: [],
        21: [],
        23: [],
        32: [],
        30: [],
        "03": [],
        "02": [],
        13: [],
        20: [],
        31: [],
      },
      additional_offsets: {},
      color_overrides: {},
      spawn_rotation: {},
      preview_overrides: {},
    },
  },
  cornerTable: {
    z: [
      [
        [-2, -1],
        [1, -1],
        [2, 0],
        [-1, 0],
      ],
      [
        [0, -1],
        [1, -2],
        [0, 2],
        [1, 1],
      ],
      [
        [-2, 0],
        [1, 0],
        [2, 1],
        [-1, 1],
      ],
      [
        [-1, -1],
        [0, -2],
        [0, 1],
        [-1, 2],
      ],
    ],
    l: [
      [
        [-1, -1],
        [0, -1],
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, -1],
        [1, -1],
        [1, 0],
        [-1, 1],
      ],
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [0, 1],
      ],
      [
        [-1, 0],
        [1, -1],
        [1, 1],
        [-1, 1],
      ],
    ],
    s: [
      [
        [-1, -1],
        [2, -1],
        [1, 0],
        [-2, 0],
      ],
      [
        [0, -2],
        [1, -1],
        [1, 2],
        [0, 1],
      ],
      [
        [-1, 0],
        [2, 0],
        [1, 1],
        [-2, 1],
      ],
      [
        [-1, -2],
        [0, -1],
        [-1, 1],
        [0, 2],
      ],
    ],
    j: [
      [
        [0, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, -1],
        [1, 0],
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, -1],
        [1, -1],
        [0, 1],
        [-1, 1],
      ],
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 0],
      ],
    ],
    t: [
      [
        [-1, -1, 3, 0],
        [1, -1, 0, 1],
        [1, 1, 1, 2],
        [-1, 1, 2, 3],
      ],
      [
        [-1, -1, 3, 0],
        [1, -1, 0, 1],
        [1, 1, 1, 2],
        [-1, 1, 2, 3],
      ],
      [
        [-1, -1, 3, 0],
        [1, -1, 0, 1],
        [1, 1, 1, 2],
        [-1, 1, 2, 3],
      ],
      [
        [-1, -1, 3, 0],
        [1, -1, 0, 1],
        [1, 1, 1, 2],
        [-1, 1, 2, 3],
      ],
    ],
  },
  scoring: {
    SINGLE: 100,
    DOUBLE: 300,
    TRIPLE: 500,
    QUAD: 800,
    PENTA: 1200,
    TSPIN_MINI: 100,
    TSPIN: 400,
    TSPIN_MINI_SINGLE: 200,
    TSPIN_SINGLE: 800,
    TSPIN_MINI_DOUBLE: 400,
    TSPIN_DOUBLE: 1200,
    TSPIN_MINI_TRIPLE: 800,
    TSPIN_TRIPLE: 1600,
    TSPIN_MINI_QUAD: 1600,
    TSPIN_QUAD: 2600,
    TSPIN_PENTA: 3200,
    BACKTOBACK_MULTIPLIER: 1.5,
    COMBO: 50,
    ALL_CLEAR: 3500,
    SOFTDROP: 1,
    HARDDROP: 2,
  },
  garbage: {
    SINGLE: 0,
    DOUBLE: 1,
    TRIPLE: 2,
    QUAD: 4,
    PENTA: 5,
    TSPIN_MINI: 0,
    TSPIN: 0,
    TSPIN_MINI_SINGLE: 0,
    TSPIN_SINGLE: 2,
    TSPIN_MINI_DOUBLE: 1,
    TSPIN_DOUBLE: 4,
    TSPIN_MINI_TRIPLE: 2,
    TSPIN_TRIPLE: 6,
    TSPIN_MINI_QUAD: 4,
    TSPIN_QUAD: 10,
    TSPIN_PENTA: 12,
    BACKTOBACK_BONUS: 1,
    BACKTOBACK_BONUS_LOG: 0.8,
    COMBO_MINIFIER: 1,
    COMBO_MINIFIER_LOG: 1.25,
    COMBO_BONUS: 0.25,
    ALL_CLEAR: 10,
    combotable: {
      none: [0],
      "classic guideline": [0, 1, 1, 2, 2, 3, 3, 4, 4, 4, 5],
      "modern guideline": [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4],
    },
  },
  finesse: {
    z: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 2, 2, 2, 1, 1, 2, 3, 2, 2, 9],
      2: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      3: [9, 9, 2, 2, 2, 1, 1, 2, 3, 2, 2],
    },
    l: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 2, 2, 3, 2, 1, 2, 3, 3, 2, 9],
      2: [9, 9, 3, 4, 3, 2, 3, 4, 4, 3, 9],
      3: [9, 9, 2, 3, 2, 1, 2, 3, 3, 2, 2],
    },
    o: {
      0: [9, 1, 2, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 1, 2, 2, 1, 0, 1, 2, 2, 1, 9],
      2: [9, 1, 2, 2, 1, 0, 1, 2, 2, 1, 9],
      3: [9, 1, 2, 2, 1, 0, 1, 2, 2, 1, 9],
    },
    s: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 2, 2, 2, 1, 1, 2, 3, 2, 2, 9],
      2: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      3: [9, 9, 2, 2, 2, 1, 1, 2, 3, 2, 2],
    },
    i: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 1, 9, 9],
      1: [2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 9],
      2: [9, 9, 1, 2, 1, 0, 1, 2, 1, 9, 9],
      3: [9, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2],
    },
    j: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 2, 2, 3, 2, 1, 2, 3, 3, 2, 9],
      2: [9, 9, 3, 4, 3, 2, 3, 4, 4, 3, 9],
      3: [9, 9, 2, 3, 2, 1, 2, 3, 3, 2, 2],
    },
    t: {
      0: [9, 9, 1, 2, 1, 0, 1, 2, 2, 1, 9],
      1: [9, 2, 2, 3, 2, 1, 2, 3, 3, 2, 9],
      2: [9, 9, 3, 4, 3, 2, 3, 4, 4, 3, 9],
      3: [9, 9, 2, 3, 2, 1, 2, 3, 3, 2, 2],
    },
  },
  zenithRevivePrompts: [
    ["F", "combo", 3, "Perform a 3-Combo", 2, []],
    ["F", "double", 2, "Clear 2 Doubles", 2, []],
    ["F", "quad", 1, "Clear a Quad", 1, []],
    ["F", "lines", 6, "Clear 6 Lines", 1, []],
    ["F", "osingle", 1, "Clear a Single\nusing an O-Piece", 3, []],
    ["F", "odouble", 1, "Clear a Double\nusing an O-Piece", 3, []],
    ["F", "szdouble", 1, "Clear a Double\nusing an S or Z-Piece", 3, []],
    ["F", "ljtriple", 1, "Clear a Triple\nusing an L or J-Piece", 3, []],
    ["F", "iholdlines", 3, "Clear 3 lines\nwhile holding an I-Piece", 3, ["nohold"]],
    ["F", "hold", 8, "Use Hold 8 times", 2, ["nohold"]],
    ["F", "rotate", 20, "Rotate 20 times", 2, []],
    ["F", "singleconsecutive", 2, "Clear 2 Singles in a row", 3, []],
    ["E", "spin", 1, "Perform any Spin", 2, []],
    ["E", "tspinsingle", 1, "Clear a T-Spin Single", 2, []],
    ["E", "tspindouble", 1, "Clear a T-Spin Double", 2, []],
    ["E", "szspin", 1, "Clear an S/Z-Spin", 1, []],
    ["E", "ljspin", 1, "Clear an L/J-Spin", 1, []],
    ["E", "combo", 5, "Perform a 5-Combo", 2, []],
    ["E", "iflat", 2, "Clear 2 Lines using\nhorizontal I-Pieces", 3, []],
    ["E", "pieces", 20, "Place 20 pieces", 2, []],
    ["E", "attack", 6, "Send 6 Attack", 1, []],
    ["E", "placeoconsecutive", 2, "Place 2 O-Pieces\nin a row", 3, ["nohold"]],
    [
      "E",
      "norotateclockwise",
      12,
      "Place 12 pieces while only\nrotating counterclockwise",
      4,
      [],
    ],
    ["E", "singlenocombo", 6, "Clear 6 Singles without\nstarting a combo", 3, []],
    ["D", "double", 4, "Clear 4 Doubles", 2, []],
    ["D", "spam", 3, "Place 3 pieces in a row\nwithout moving or rotating", 4, []],
    ["D", "noclear", 14, "Place 14 pieces in a row\nwithout clearing any lines", 4, []],
    ["D", "szdouble", 2, "Clear 2 Doubles\nusing S or Z-Pieces", 3, []],
    ["D", "ljtriple", 2, "Clear 2 Triples\nusing L or J-Pieces", 3, []],
    ["D", "ispinclear", 1, "Clear an I-Spin", 1, []],
    ["D", "upperhalfquad", 1, "Clear a Quad in the\nupper half of the board", 4, []],
    ["D", "rotate", 80, "Rotate 80 times", 2, []],
    ["D", "quadcombo", 1, "Clear a Quad\nwhile on a 2+-Combo", 4, []],
    ["D", "szsingle", 2, "Clear 2 Singles in a row\nusing S or Z-Pieces", 4, []],
    ["D", "combonohold", 3, "Perform a 3-Combo\nwithout using Hold", 3, []],
    ["D", "noclearspin", 3, "Perform 3 Spins\nthat don't clear any lines", 4, []],
    ["D", "szljspin", 2, "Perform 2\nS/Z/L/J-Spins", 3, []],
    ["C", "tspintriple", 1, "Clear a T-Spin Triple", 2, []],
    ["C", "nohold", 25, "Place 25 pieces in a row\nwithout using Hold", 4, ["nohold"]],
    ["C", "triple", 3, "Clear 3 Triples", 2, []],
    ["C", "b2b", 4, "Reach B2B x4", 1, []],
    ["C", "quadbuckets", 2, "Clear a Quad in\n2 different columns", 3, []],
    ["C", "holdconsecutive", 12, "Use Hold on\n12 pieces in a row", 3, ["nohold"]],
    ["C", "softdrop", 10, "Place 10 pieces without\nreleasing Soft Drop", 4, []],
    [
      "C",
      "top3rows",
      3,
      "Have part of your stack in\nthe top 3 rows for 3 seconds",
      4,
      [],
    ],
    ["C", "linesnoti", 10, "Clear 10 Lines without\nclearing with T or I-pieces", 4, []],
    ["C", "szspintriple", 1, "Clear an S/Z-Spin Triple", 2, []],
    [
      "C",
      "odoubleconsecutive",
      2,
      "Clear 2 Doubles consecutively\nusing two O-Pieces",
      4,
      ["nohold"],
    ],
    ["C", "tspinminiclear", 4, "Clear 4 T-Spin Minis", 2, []],
    ["C", "attack", 14, "Send 14 Attack", 1, []],
    ["C", "doublespiece", 3, "Clear 3 Doubles\nwith the same type of piece", 4, []],
    ["C", "ljgarbage", 1, "Clear Garbage\nusing a L/J-Spin", 3, []],
    ["C", "szgarbage", 1, "Clear Garbage\nusing a S/Z-Spin", 3, []],
    ["C", "columnopiece", 3, "Place 3 O-Pieces\nin column 1", 3, []],
    ["C", "spinclear", 2, "Clear 2 Spins\nin one combo", 3, []],
    [
      "C",
      "iclearspam",
      1,
      "Clear a Single with an I-Piece\nwithout moving or rotating",
      4,
      [],
    ],
    ["C", "holddas", 6, "Place 6 Pieces\nwithout releasing DAS", 3, []],
    ["B", "oclear", 6, "Clear 6 Lines\nusing O-Pieces", 3, []],
    ["B", "spinbuckets", 3, "Clear Spin-Clears\nwith 3 different pieces", 3, []],
    ["B", "quad", 4, "Clear 4 Quads", 1, []],
    ["B", "spam", 5, "Place 5 pieces in a row\nwithout moving or rotating", 4, []],
    ["B", "ljspintriple", 1, "Clear an L/J-Spin Triple", 2, []],
    ["B", "quadconsecutive", 2, "Clear 2 Quads in a row", 2, []],
    [
      "B",
      "singlesonly",
      8,
      "Clear 8 Singles without doing\nother clears or using Hold",
      4,
      [],
    ],
    ["B", "nogarbage", 4, "Have no Garbage Lines on\nyour board for 4 seconds", 4, []],
    ["B", "rotate", 300, "Rotate 300 times", 2, []],
    ["B", "nocancel", 8, "Don't cancel any\ngarbage for 8 seconds", 3, []],
    ["B", "tspindoubleup", 1, "Clear a T-Spin Double\nwith the Piece pointing up", 4, []],
    [
      "B",
      "oclearspam",
      1,
      "Clear a Double with an O-Piece\nwithout moving or rotating",
      4,
      [],
    ],
    ["B", "tnorotate", 3, "Place 3 T-Pieces\nwithout rotating any", 3, []],
    ["B", "tspincombo", 1, "Clear a T-Spin Double\nwhile on a 2+-Combo", 3, []],
    ["A", "combo", 7, "Perform a 7-Combo", 2, []],
    ["A", "ispindouble", 1, "Clear an I-Spin Double", 2, []],
    ["A", "szspinconsecutive", 2, "Clear two S/Z-Spin\nDoubles consecutively", 3, []],
    ["A", "ljspinconsecutive", 2, "Clear two L/J-Spin\nDoubles consecutively", 3, []],
    ["A", "colorclear", 1, "Perform a Color Clear", 2, []],
    ["A", "lines", 40, "Clear 40 Lines", 1, []],
    ["A", "combospin", 4, "Clear 4 Spins\nin one Combo", 3, []],
    [
      "A",
      "tspindtcolumn",
      1,
      "Clear a T-Spin Double/Triple\ncentered in column 1 or 10",
      3,
      [],
    ],
  ],
  zenithReviveDecks: [
    { F: 0, E: 0, D: 0, C: 0, B: 0, A: 0 },
    { F: 1, E: 0, D: 0, C: 0, B: 0, A: 0 },
    { F: 2, E: 0, D: 0, C: 0, B: 0, A: 0 },
    { F: 3, E: 0, D: 0, C: 0, B: 0, A: 0 },
    { F: 2, E: 1, D: 0, C: 0, B: 0, A: 0 },
    { F: 1, E: 2, D: 0, C: 0, B: 0, A: 0 },
    { F: 0, E: 3, D: 0, C: 0, B: 0, A: 0 },
    { F: 0, E: 2, D: 1, C: 0, B: 0, A: 0 },
    { F: 0, E: 1, D: 2, C: 0, B: 0, A: 0 },
    { F: 0, E: 0, D: 3, C: 0, B: 0, A: 0 },
    { F: 0, E: 0, D: 2, C: 1, B: 0, A: 0 },
    { F: 0, E: 0, D: 1, C: 2, B: 0, A: 0 },
    { F: 0, E: 0, D: 0, C: 3, B: 0, A: 0 },
    { F: 0, E: 0, D: 0, C: 2, B: 1, A: 0 },
    { F: 0, E: 0, D: 0, C: 1, B: 2, A: 0 },
    { F: 0, E: 0, D: 0, C: 0, B: 3, A: 0 },
    { F: 0, E: 0, D: 0, C: 0, B: 2, A: 1 },
    { F: 0, E: 0, D: 0, C: 0, B: 1, A: 2, order: ["A", "B", "A"] },
  ],
  zenithFatigue: [
    [28080, [["dim", 0.7]]],
    [28200, [["dim", 0.9]]],
    [28320, [["dim", 0.5]]],
    [28440, [["dim", 0.8]]],
    [28560, [["dim", 0.3]]],
    [28680, [["dim", 0.1]]],
    [
      28800,
      [
        ["color", 16518572],
        ["unclearable"],
        ["shake", 5],
        [
          "waterfall",
          {
            msg: 'FATIGUE SETS IN…<br><span style="font-size: 0.8em;">+2 PERMANENT LINES</span>',
            fgcolor: "#FFFFFF",
            bgcolor: "#801346",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [28830, [["unclearable"], ["shake", 5]]],
    [28860, [["dim", 1]]],
    [31680, [["dim", 0.7]]],
    [31800, [["dim", 0.9]]],
    [31920, [["dim", 0.5]]],
    [32040, [["dim", 0.8]]],
    [32160, [["dim", 0.3]]],
    [32280, [["dim", 0.1]]],
    [
      32400,
      [
        ["color", 16518572],
        ["receivemultiplier", 0.25],
        [
          "waterfall",
          {
            msg: 'YOUR BODY GROWS WEAK…<br><span style="font-size: 0.8em;">receive 25% more garbage</span>',
            fgcolor: "#FFFFFF",
            bgcolor: "#801346",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [32460, [["dim", 1]]],
    [35280, [["dim", 0.7]]],
    [35400, [["dim", 0.9]]],
    [35520, [["dim", 0.5]]],
    [35640, [["dim", 0.8]]],
    [35760, [["dim", 0.3]]],
    [35880, [["dim", 0.1]]],
    [
      36e3,
      [
        ["color", 16518572],
        ["unclearable"],
        ["shake", 5],
        [
          "waterfall",
          {
            msg: 'ALL SENSES BLUR TOGETHER…<br><span style="font-size: 0.8em;">+3 PERMANENT LINES</span>',
            fgcolor: "#FFFFFF",
            bgcolor: "#801346",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [36030, [["unclearable"], ["shake", 5]]],
    [36060, [["unclearable"], ["shake", 5]]],
    [36120, [["dim", 1]]],
    [38880, [["dim", 0.7]]],
    [39e3, [["dim", 0.9]]],
    [39120, [["dim", 0.5]]],
    [39240, [["dim", 0.8]]],
    [39360, [["dim", 0.3]]],
    [39480, [["dim", 0.1]]],
    [
      39600,
      [
        ["color", 16518572],
        ["receivemultiplier", 0.25],
        [
          "waterfall",
          {
            msg: 'YOUR CONSCIOUSNESS FADES…<br><span style="font-size: 0.8em;">receive 25% more garbage</span>',
            fgcolor: "#FFFFFF",
            bgcolor: "#801346",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [39660, [["dim", 1]]],
    [42480, [["dim", [0.7, 0.65, 0.65]]]],
    [42600, [["dim", 0.9]]],
    [42720, [["dim", [0.5, 0.45, 0.45]]]],
    [42840, [["dim", 0.8]]],
    [42960, [["dim", [0.3, 0.25, 0.25]]]],
    [43080, [["dim", [0.1, 0.05, 0.05]]]],
    [
      43200,
      [
        ["color", 16711705],
        ["unclearable"],
        ["shake", 5],
        [
          "waterfall",
          {
            msg: 'THIS IS THE END.<br><span style="font-size: 0.8em;">+5 PERMANENT LINES</span>',
            fgcolor: "#FFFFFF",
            bgcolor: "#870815",
            timeout: 1e4,
          },
        ],
      ],
    ],
    [43230, [["unclearable"], ["shake", 5]]],
    [43260, [["unclearable"], ["shake", 5]]],
    [43310, [["unclearable"], ["shake", 5]]],
    [43360, [["unclearable"], ["shake", 5]]],
    [43500, [["dim", 1]]],
  ],
  zenithFatigueRevEx: [
    [20880, [["dim", [0.7, 0.6, 0.6]]]],
    [21e3, [["dim", 0.9]]],
    [21120, [["dim", [0.5, 0.4, 0.4]]]],
    [21240, [["dim", 0.8]]],
    [21360, [["dim", [0.3, 0.2, 0.2]]]],
    [21480, [["dim", [0.2, 0, 0]]]],
    [
      21600,
      [
        ["color", 16518753],
        ["gracestillmessy"],
        [
          "waterfall",
          {
            msg: 'YOUR POWER SLIPS…<br><span style="font-size: 0.8em;">garbage received becomes messier</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [21660, [["dim", 1]]],
    [24480, [["dim", [0.7, 0.6, 0.6]]]],
    [24600, [["dim", 0.9]]],
    [24720, [["dim", [0.5, 0.4, 0.4]]]],
    [24840, [["dim", 0.8]]],
    [24960, [["dim", [0.3, 0.2, 0.2]]]],
    [25080, [["dim", [0.2, 0, 0]]]],
    [
      25200,
      [
        ["color", 16518753],
        ["receivemultiplier", 0.25],
        [
          "waterfall",
          {
            msg: 'WHISPERS OF DISCONTENT SPREAD…<br><span style="font-size: 0.8em;">receive 25% more garbage</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [25260, [["dim", 1]]],
    [28080, [["dim", [0.7, 0.6, 0.6]]]],
    [28200, [["dim", 0.9]]],
    [28320, [["dim", [0.5, 0.4, 0.4]]]],
    [28440, [["dim", 0.8]]],
    [28560, [["dim", [0.3, 0.2, 0.2]]]],
    [28680, [["dim", [0.2, 0, 0]]]],
    [
      28800,
      [
        ["color", 16518753],
        ["unclearable"],
        ["shake", 5],
        [
          "waterfall",
          {
            msg: 'PROTESTERS LINE THE STREETS…<br><span style="font-size: 0.8em;">+3 PERMANENT LINES</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [28830, [["unclearable"], ["shake", 5]]],
    [28860, [["unclearable"], ["shake", 5]]],
    [28920, [["dim", 1]]],
    [31680, [["dim", [0.7, 0.6, 0.6]]]],
    [31800, [["dim", 0.9]]],
    [31920, [["dim", [0.5, 0.4, 0.4]]]],
    [32040, [["dim", 0.8]]],
    [32160, [["dim", [0.3, 0.2, 0.2]]]],
    [32280, [["dim", [0.2, 0, 0]]]],
    [
      32400,
      [
        ["color", 16518753],
        ["receivemultiplier", 0.25],
        [
          "waterfall",
          {
            msg: 'YOUR CLOSEST ALLIES DEFECT…<br><span style="font-size: 0.8em;">receive 25% more garbage</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [32460, [["dim", 1]]],
    [35280, [["dim", [0.7, 0.6, 0.6]]]],
    [35400, [["dim", 0.9]]],
    [35520, [["dim", [0.5, 0.4, 0.4]]]],
    [35640, [["dim", 0.8]]],
    [35760, [["dim", [0.3, 0.2, 0.2]]]],
    [35880, [["dim", [0.2, 0, 0]]]],
    [
      36e3,
      [
        ["color", 16518753],
        ["unclearable"],
        ["shake", 5],
        [
          "waterfall",
          {
            msg: 'PARANOIA CLOUDS YOUR JUDGEMENT…<br><span style="font-size: 0.8em;">+5 PERMANENT LINES</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [36030, [["unclearable"], ["shake", 5]]],
    [36060, [["unclearable"], ["shake", 5]]],
    [36110, [["unclearable"], ["shake", 5]]],
    [36160, [["unclearable"], ["shake", 5]]],
    [36300, [["dim", 1]]],
    [38880, [["dim", [0.7, 0.6, 0.6]]]],
    [39e3, [["dim", 0.9]]],
    [39120, [["dim", [0.5, 0.4, 0.4]]]],
    [39240, [["dim", 0.8]]],
    [39360, [["dim", [0.3, 0.2, 0.2]]]],
    [39480, [["dim", [0.2, 0, 0]]]],
    [
      39600,
      [
        ["color", 16518753],
        ["maxmessy"],
        [
          "waterfall",
          {
            msg: 'THE REVOLUTION HAS BEGUN…<br><span style="font-size: 0.8em;">garbage received becomes much messier</span>',
            fgcolor: "#ff006f",
            bgcolor: "#420a25",
            timeout: 5e3,
          },
        ],
      ],
    ],
    [39660, [["dim", 1]]],
    [42e3, [["dim", [0.7, 0.6, 0.6]]]],
    [42120, [["dim", 0.9]]],
    [42240, [["dim", [0.7, 0.4, 0.4]]]],
    [42360, [["dim", 0.9]]],
    [42480, [["dim", [0.5, 0.4, 0.4]]]],
    [42600, [["dim", 0.8]]],
    [42720, [["dim", [0.5, 0.2, 0.2]]]],
    [42840, [["dim", 0.8]]],
    [42960, [["dim", [0.3, 0.1, 0.1]]]],
    [43080, [["dim", [0.2, 0, 0]]]],
    [43140, [["dim", [0, 0, 0]]]],
    [
      43200,
      [
        ["color", 16711680],
        ["unclearable"],
        ["shake", 10],
        [
          "waterfall",
          {
            msg: 'THE END OF AN ERA.<br><span style="font-size: 0.8em;">+12 PERMANENT LINES</span>',
            fgcolor: "#ff2600",
            bgcolor: "#000000",
            timeout: 15e3,
          },
        ],
      ],
    ],
    [43230, [["unclearable"], ["shake", 10]]],
    [43260, [["unclearable"], ["shake", 10]]],
    [43310, [["unclearable"], ["shake", 10]]],
    [43360, [["unclearable"], ["shake", 10]]],
    [43420, [["unclearable"], ["shake", 10]]],
    [43480, [["unclearable"], ["shake", 10]]],
    [43550, [["unclearable"], ["shake", 10]]],
    [43620, [["unclearable"], ["shake", 10]]],
    [43700, [["unclearable"], ["shake", 10]]],
    [43780, [["unclearable"], ["shake", 10]]],
    [43850, [["unclearable"], ["shake", 10]]],
    [43920, [["dim", 1]]],
  ],
  majorShoutStyles: {
    globalbest: () => {
      kl.play("confetti", { gui: !0, count: 30 });
    },
    personalbest: () => {
      kl.play("confetti", { gui: !0, count: 15, hue: [30, 60] });
    },
    lg_victory: () => {
      setTimeout(() => {
        kl.play("confetti", { gui: !1, count: 15, hue: [30, 60] });
      }, 1250);
    },
  },
  globalShoutStyles: {},
  gameModes: {
    "40l": {
      version: v,
      gameid: "X-PASSTHRU",
      seed_random: !1,
      anchorseed: !0,
      seed: "X-PASSTHRU",
      allow180: !0,
      g: 0.02,
      objective_type: "lines",
      objective_count: 40,
      handling: "X-PASSTHRU",
      countdown: "X-PASSTHRU",
      countdown_interval: "X-PASSTHRU",
      precountdown: "X-PASSTHRU",
      prestart: "X-PASSTHRU",
      mission: "X-PASSTHRU",
      zoominto: "X-PASSTHRU",
      bgmnoreset: "X-PASSTHRU",
      slot_counter1: "X-PASSTHRU",
      slot_counter2: "X-PASSTHRU",
      slot_counter3: "X-PASSTHRU",
      slot_counter4: "X-PASSTHRU",
      slot_counter5: "X-PASSTHRU",
      slot_bar2: "progress",
      can_retry: !0,
      nolockout: !0,
      pro: "X-PASSTHRU",
      pro_alert: "X-PASSTHRU",
      pro_retry: "X-PASSTHRU",
      stride: "X-PASSTHRU",
      no_szo: "X-PASSTHRU",
      fromretry: "X-PASSTHRU",
    },
    blitz: {
      version: v,
      gameid: "X-PASSTHRU",
      seed_random: !1,
      anchorseed: !0,
      seed: "X-PASSTHRU",
      allow180: !0,
      objective_type: "timed",
      objective_time: 12e4,
      levels: !0,
      levelspeed: 0.42,
      levelgbase: 0.65,
      gravitymay20g: !1,
      handling: "X-PASSTHRU",
      countdown: "X-PASSTHRU",
      countdown_interval: "X-PASSTHRU",
      precountdown: "X-PASSTHRU",
      prestart: "X-PASSTHRU",
      mission: "X-PASSTHRU",
      zoominto: "X-PASSTHRU",
      bgmnoreset: "X-PASSTHRU",
      slot_counter1: "X-PASSTHRU",
      slot_counter2: "X-PASSTHRU",
      slot_counter3: "X-PASSTHRU",
      slot_counter4: "X-PASSTHRU",
      slot_counter5: "X-PASSTHRU",
      slot_bar2: "progress",
      can_retry: !0,
      nolockout: !0,
      pro: "X-PASSTHRU",
      pro_alert: "X-PASSTHRU",
      pro_retry: "X-PASSTHRU",
      stride: "X-PASSTHRU",
      no_szo: "X-PASSTHRU",
      fromretry: "X-PASSTHRU",
    },
  },
  Strings: {
    cleartypes: [
      "VOID",
      "SINGLE",
      "DOUBLE",
      "TRIPLE",
      "QUAD",
      "PENTA",
      "HEXA",
      "HEPTA",
      "OCTA",
      "ENNEA",
      "DECA",
      "HENDECA",
      "DODECA",
      "TRIADECA",
      "TESSARADECA",
      "PENTEDECA",
      "HEXADECA",
      "HEPTADECA",
      "OCTADECA",
      "ENNEADECA",
      "EICOSA",
      "KAGARIS",
    ],
    tspins: { mini: "\fc3MINI\f5 %%PIECE%%-spin", normal: "%%PIECE%%-spin" },
    extra: {
      btb: "back-to-back",
      btb_short: "BACK-TO-BACK",
      clear: "ALL\nCLEAR",
      colorclear: "COLOR\nCLEAR",
      zenlevel: "LEVEL\nCOMPLETE",
    },
    longTypeNames: {
      "40l": "40 LINES",
      blitz: "BLITZ",
      "5mblast": "5,000,000 BLAST",
      zen: "ZEN",
      custom: "CUSTOM GAME",
      league: "TETRA LEAGUE",
      zenith: "QUICK PLAY",
      zenithex: "EXPERT QUICK PLAY",
    },
    gameMissions: {
      "40l": "CLEAR 40 LINES!",
      blitz: "TWO-MINUTE BLITZ",
      "5mblast": "5,000,000 BLAST!",
      zen: "ZEN",
      "40 LINES": "CLEAR 40 LINES!",
      BLITZ: "TWO-MINUTE BLITZ",
      "5,000,000 BLAST": "5,000,000 BLAST!",
      ZEN: "ZEN",
    },
    zenithMods: {
      invisible: "Invisible",
      messy: "Messier Garbage",
      volatile: "Volatile Garbage",
      nohold: "No Hold",
      doublehole: "Double Hole Garbage",
      allspin: "All-Spin",
      gravity: "Gravity",
      expert: "Expert Mode",
      duo: "Duo",
      snowman: "Snowball Board",
      invisible_reversed: "The Exile",
      messy_reversed: "Loaded Dice",
      volatile_reversed: "Last Stand",
      nohold_reversed: "Asceticism",
      doublehole_reversed: "Damnation",
      allspin_reversed: "The Warlock",
      gravity_reversed: "Freefall",
      expert_reversed: "The Tyrant",
    },
    zenithModsShort: {
      invisible: "IN",
      messy: "MS",
      volatile: "VL",
      nohold: "NH",
      doublehole: "DH",
      allspin: "AS",
      gravity: "GV",
      expert: "EX",
      duo: "2P",
      snowman: "SNOWBALL",
      invisible_reversed: "IN-R",
      messy_reversed: "MS-R",
      volatile_reversed: "VL-R",
      nohold_reversed: "NH-R",
      doublehole_reversed: "DH-R",
      allspin_reversed: "AS-R",
      gravity_reversed: "GV-R",
      expert_reversed: "EX-R",
    },
  },
  allowedReverseCards: [
    "expert",
    "nohold",
    "messy",
    "gravity",
    "volatile",
    "doublehole",
    "invisible",
    "allspin",
  ],
};
class oe {}
oe.SpinRules = [
  "none",
  "T-spins",
  "T-spins+",
  "all",
  "all+",
  "all-mini",
  "all-mini+",
  "mini-only",
  "handheld",
  "stupid",
];
class $ extends S {
  static init() {
    ((this.ROTATION_LEFT = 1),
      (this.ROTATION_RIGHT = 2),
      (this.ROTATION_180 = 4),
      (this.ROTATION_SPIN = 8),
      (this.ROTATION_MINI = 16),
      (this.ROTATION_SPIN_ALL = 32),
      (this.ROTATION_ALL =
        this.ROTATION_LEFT |
        this.ROTATION_RIGHT |
        this.ROTATION_180 |
        this.ROTATION_SPIN |
        this.ROTATION_MINI |
        this.ROTATION_SPIN_ALL),
      (this.STATE_WALL = 64),
      (this.STATE_SLEEP = 128),
      (this.STATE_FLOOR = 256),
      (this.STATE_NODRAW = 512),
      (this.STATE_ALL =
        this.STATE_WALL | this.STATE_SLEEP | this.STATE_FLOOR | this.STATE_NODRAW),
      (this.ACTION_IHS = 1024),
      (this.ACTION_FORCELOCK = 2048),
      (this.ACTION_SOFTDROP = 4096),
      (this.ACTION_MOVE = 8192),
      (this.ACTION_ROTATE = 16384),
      (this.FLAGS_COUNT = 15));
  }
}
$.init();
class Ce extends S {
  static OptionsList = {
    version: { default: k, static: !0 },
    gameid: { default: 0, min: 0, max: 8192, strict: !0 },
    seed: { default: 0 },
    seed_random: { default: !1 },
    score: { default: 0 },
    are: { default: 0 },
    lineclear_are: { default: 0 },
    g: { default: 0.02 },
    gincrease: { default: 0 },
    gmargin: { default: 0 },
    gravitymay20g: { default: !0 },
    shielded: { default: 0 },
    hasgarbage: { default: !1 },
    usebombs: { default: !1 },
    garbagespeed: { default: 20, integer: !0, min: 1 },
    garbagefavor: { default: 0 },
    garbagemultiplier: { default: 1 },
    receivemultiplier: { default: 1 },
    cancelmultiplier: { default: 1 },
    garbagemargin: { default: 0 },
    garbageincrease: { default: 0 },
    garbageholesize: { default: 1 },
    garbagephase: { default: 0 },
    garbagequeue: { default: !1 },
    garbageentry: { default: "instant", allowed: ["instant", "continuous", "delayed"] },
    garbageare: { default: 5, integer: !0, min: 1 },
    garbagearebump: { default: 12, integer: !0, min: 0 },
    garbagecap: { default: 8 },
    garbagecapincrease: { default: 0 },
    garbagecapmargin: { default: 0 },
    garbagecapmax: { default: 40 },
    garbageabsolutecap: { default: 0 },
    garbageattackcap: { default: 0 },
    garbagetargetbonus: { default: "none", allowed: ["none", "defensive", "offensive"] },
    garbageblocking: {
      default: "combo blocking",
      allowed: ["none", "combo blocking", "limited blocking"],
    },
    passthrough: { default: "zero", allowed: ["zero", "limited", "consistent", "full"] },
    openerphase: { default: 0 },
    roundmode: { default: "down", allowed: ["down", "rng"] },
    garbagespecialbonus: { default: !1 },
    spinbonuses: { default: "T-spins", allowed: oe.SpinRules },
    combotable: {
      default: "multiplier",
      allowed: ["none", "multiplier", "classic guideline", "modern guideline"],
    },
    kickset: {
      default: "SRS+",
      possibles: ["none", "SRS", "SRS+", "TETRA-X", "NRS", "ARS", "ASC"],
    },
    bagtype: { default: "7-bag", allowed: M.BagList },
    messiness_change: { default: 1 },
    messiness_inner: { default: 0 },
    messiness_nosame: { default: !1 },
    messiness_center: { default: !1 },
    messiness_timeout: { default: 0 },
    b2bchaining: { default: !1 },
    b2bcharging: { default: !1 },
    b2bextras: { default: !1 },
    b2bcharge_at: { default: 4, integer: !0, min: 0, max: 10 },
    b2bcharge_base: { default: 0, integer: !0, min: 0, max: 10 },
    allclears: { default: !0 },
    allclear_garbage: { default: 10, integer: !0, min: 0 },
    allclear_b2b: { default: 0, integer: !0, min: 0 },
    allclear_b2b_sends: { default: !1 },
    allclear_b2b_dupes: { default: !0 },
    allclear_charges: { default: !1 },
    allow_harddrop: { default: !0 },
    allow180: { default: !1 },
    infinite_hold: { default: !1 },
    infinite_movement: { default: !1 },
    nextcount: { default: 5, integer: !0, min: 1, max: 6 },
    clutch: { default: !0 },
    no_szo: { default: !1 },
    nolockout: { default: !1 },
    manual_allowed: { default: !0 },
    new_payback: { default: !1 },
    can_undo: { default: !1 },
    boardwidth: { default: 10, min: 4, max: 100 },
    boardheight: { default: 20, min: 1, max: 100 },
    boardbuffer: { default: 20, min: 0, max: 100 },
    stock: { default: 0, min: 0, max: 10 },
    infinite_stock: { default: !1 },
    locktime: { default: 30 },
    lockresets: { default: 15, min: 0, max: 30 },
    prestart: { default: 0 },
    precountdown: { default: 0 },
    countdown: { default: !1 },
    countdown_count: { default: 3 },
    countdown_interval: { default: 1e3 },
    inverted: { default: !1 },
    mission: { default: "" },
    mission_type: {
      default: "mission",
      allowed: ["mission", "mission_free", "mission_versus", "mission_league"],
    },
    no_mission_sound: { default: !1 },
    objective_type: { default: "none", allowed: ["none", "lines", "timed"] },
    objective_count: { default: 0 },
    objective_time: { default: 0 },
    objective_result: { default: "", allowed: ["", "score", "time", "lines"] },
    zoominto: {
      default: "none",
      allowed: ["none", "slow", "fast", "cinematic", "fade", "zenithduoleft"],
    },
    noextrawidth: { default: !1 },
    stride: { default: !1 },
    pro: { default: !1 },
    pro_alert: { default: !1 },
    pro_retry: { default: !1 },
    can_retry: { default: !1 },
    slot_counter1: { default: "", allowed: ["", ...H.DisplayCountersList] },
    slot_counter2: { default: "", allowed: ["", ...H.DisplayCountersList] },
    slot_counter3: { default: "", allowed: ["", ...H.DisplayCountersList] },
    slot_counter4: { default: "", allowed: ["", ...H.DisplayCountersList] },
    slot_counter5: { default: "", allowed: ["", ...H.DisplayCountersList] },
    slot_bar1: { default: "", allowed: ["", "impending", "progress"] },
    slot_bar2: { default: "", allowed: ["", "impending", "progress"] },
    absolute_lines: { default: !1 },
    display_zen: { default: !1 },
    display_username: { default: !1 },
    display_fire: { default: !1 },
    display_replay: { default: !1 },
    display_next: { default: !0 },
    display_hold: { default: !0 },
    display_shadow: { default: !0 },
    levels: { default: !1 },
    masterlevels: { default: !1 },
    startinglevel: { default: 1 },
    levelspeed: { default: 1 },
    levelstatic: { default: !1 },
    levelstaticspeed: { default: 10 },
    levelgbase: { default: 0.8 },
    levelgspeed: { default: 0.007 },
    minoskin: {
      default: {
        z: "tetrio",
        l: "tetrio",
        o: "tetrio",
        s: "tetrio",
        i: "tetrio",
        j: "tetrio",
        t: "tetrio",
        other: "tetrio",
        ghost: "tetrio",
      },
    },
    boardskin: { default: "generic", possibles: ["generic", "tetrio"] },
    map: { default: "" },
    handling: { default: {} },
    room_handling: { default: !1 },
    room_handling_arr: { default: 2 },
    room_handling_das: { default: 10 },
    room_handling_sdf: { default: 6 },
    noreplay: { default: !1 },
    nosound: { default: !1 },
    bgmnoreset: { default: !1 },
    neverstopbgm: { default: !1 },
    song: {
      default: "RANDOMcalm",
      possibles: ["none", "RANDOM", "RANDOMcalm", "RANDOMbattle"],
    },
    survivalmode: { default: "none", allowed: ["none", "layer", "timer"] },
    survival_messiness: { default: 0 },
    survival_layer_amt: { default: 10 },
    survival_layer_non: { default: !1 },
    survival_layer_min: { default: 0 },
    survival_timer_itv: { default: 1 },
    survival_cap: { default: 0 },
    invisible: { default: !1 },
    master_invisible: { default: !1 },
    void_holes: { default: 0, integer: !0, min: 0, max: 15 },
    void_holes_hungryness: { default: 12, integer: !0, min: 1 },
    tutorial: { default: !1 },
    usezenconfig: { default: !1 },
    zenlevels: { default: !1 },
    zenlevel: { default: 1 },
    zenprogress: { default: 0 },
    nosiren: { default: !1 },
    anchorseed: { default: !1 },
    forfeit_time: { default: 60 },
    username: { default: "" },
    latencymode: {
      default: "medium",
      allowed: ["zero", "low", "medium", "high", "xhigh"],
    },
    fulloffset: { default: 300 },
    fullinterval: { default: 300 },
    fromretry: { default: !1 },
    retryisclear: { default: !1 },
    topoutisclear: { default: !1 },
    zenith: { default: !1 },
    zenith_expert: { default: !1 },
    zenith_doublehole: { default: !1 },
    zenith_volatile: { default: !1 },
    zenith_gravity: { default: !1 },
    zenith_messy: { default: !1 },
    zenith_allspin: { default: !1 },
    zenith_duo: { default: !1 },
    zenith_mods: { default: [], allowed: be.Mods },
    zenith_ally: { default: [] },
    zenith_allyexpert: { default: !1 },
    TEMP_zenith_rng: { default: !1 },
    TEMP_zenith_grace: { default: "" },
  };
  static DeprecatedOptions = [
    "garbagequadbonus",
    "garbagespinbonus",
    "garbageaspinbonus",
  ];
  static localGameID = 0;
  static init() {
    this.OptionsTemplate = {};
    for (const [e, t] of Object.entries(this.OptionsList)) {
      this.OptionsTemplate[e] = t.default;
      const n = x(t.default);
      switch (n) {
        case "boolean":
        case "number":
        case "array":
        case "object":
          t.type = n;
          break;
        case "string":
          t.type = t.allowed || t.possibles ? "table" : "string";
          break;
        default:
          throw new TypeError(
            `Error while templating ${e}: typeof ${n} is not supported as default values`
          );
      }
    }
  }
  static *ValidateOptions(e) {
    const { OptionsList: n } = this;
    let s = 0;
    for (let [i, o] of Object.entries(e)) {
      if (!(i in n)) {
        if (Ce.DeprecatedOptions.includes(i)) continue;
        const e = `Unknown game option received | key: ${i} -> value: ${o} | Please report this message to the developers!`;
        if ((s++, "production" === _.mode)) {
          console.warn(e);
          continue;
        }
        throw new ReferenceError(e);
      }
      if (typeof o != typeof n[i].default)
        throw new TypeError(
          `Options "${i}" type mismatch | actual: ${typeof o} -> expected: ${typeof n[i].default} | Please report this message to the developers!`
        );
      const { integer: e, min: a, max: r, strict: l } = n[i];
      if (l && (o < a || o > r))
        throw new RangeError(
          `Options "${i}" out of range | actual: ${o} -> expected: ${a} .. ${r} | Please report this message to the developers!`
        );
      ((a || r) && (o = Math.min(r ?? 1 / 0, Math.max(a ?? -1 / 0, o))),
        e && (o = Math.floor(o)),
        (n[i].static || (n[i].default !== o && !t.strictShallowEqual(n[i].default, o))) &&
          (yield [i, o]));
    }
    s > 0 &&
      on({
        msg: `this replay contains one or more unknown options ${s}`,
        color: "#FFD800",
        icon: "warning",
        timeout: 7500,
      });
  }
  constructor(e) {
    (super(e), (this.S.setoptions = en(Ce.OptionsTemplate)), (this.gameOptions = {}));
  }
  *GetSlotCounters() {
    for (let e = 1; e <= 5; e++) {
      const t = this.options[`slot_counter${e}`];
      t && (yield [e, t]);
    }
  }
  SetOptions(e) {
    if (e.TEMP_zenith_rng) {
      const t = Math.pow(Math.random(), 4.5);
      if (
        ((this.S.TEMP_zenith_apm = 105 * t + 15),
        (this.S.TEMP_zenith_apm_cycle = 0),
        (this.S.TEMP_zenith_instakill_at = Math.floor(15 + 11 * Math.random())),
        (e.g = 0.0025 * Math.random() + 0.0025),
        (e.gincrease = 0),
        (e.openerphase = 0),
        (e.zenith_mods = []),
        t >= 0.5)
      ) {
        const n = (t - 0.5) / 0.7 + 0.1;
        Math.random() < n &&
          (e.zenith_mods.push("expert"),
          (e.zenith_expert = !0),
          (e.garbageentry = "instant"));
      }
    }
    e.TEMP_zenith_grace &&
      (this.self.zthm._targetingGrace = JSON.parse(e.TEMP_zenith_grace));
    const t = "das" in (e.handling ?? {}) ? e.handling : void 0 !== dt ? dt.handling : {};
    ((this.S.handling = {
      arr: Math.floor(10 * Math.max(0, Math.min(t.arr, 5))) / 10,
      das: Math.floor(10 * Math.max(1, Math.min(t.das, 20))) / 10,
      dcd: Math.floor(10 * Math.max(0, Math.min(t.dcd || 0, 20))) / 10,
      sdf: Math.floor(Math.max(5, Math.min(t.sdf, 41))),
      safelock: e.version >= 12 && !1 !== t.safelock,
      cancel: !!t.cancel,
      may20g: !(e.version >= 18) || !1 !== t.may20g,
      irs: ["off", "hold", "tap"].includes(t.irs) ? t.irs : "tap",
      ihs: ["off", "hold", "tap"].includes(t.ihs) ? t.ihs : "tap",
    }),
      (e.handling = this.S.handling),
      e.seed_random && (e.seed = Math.floor(2147483646 * Math.random() + 1)),
      void 0 === e.gameid && (e.gameid = ++Ce.localGameID % 8192),
      null === e.objective_count && (e.objective_count = 0),
      !1 === e.shielded && (e.shielded = 0));
    for (const [t, n] of Ce.ValidateOptions(e))
      ((this.gameOptions[t] = n), (this.S.setoptions[t] = n));
    (this.options.usebombs && (this.options.minoskin.other = "_bomb"),
      this.options.inverted && (this.self.hm.H.holderstate.br = 180),
      this.options.zenith &&
        ((this.options.boardskin = this.options.zenith_expert
          ? "zenith_expert"
          : "zenith"),
        this.options.zenith_mods[0] &&
          this.options.zenith_mods[0].includes("_reversed") &&
          (this.options.boardskin = "zenith_reversed"),
        this.options.zenith_duo &&
          this.self.iom.IsLocal() &&
          ((this.options.prestart = 0), (this.options.zoominto = "zenithduoleft"))),
      this.OnClient(() => {
        (this.options.version < k &&
          on({
            msg: "this replay is outdated and may not play properly",
            color: "#FFD800",
            icon: "warning",
            timeout: 7500,
          }),
          w.set(this.options.gameid + this.self.esm.gameIDContext, this.self.parent),
          this.options.usezenconfig && Lt("zen_panel").classList.remove("hidden"));
        for (const [e, t] of Object.entries(this.options.minoskin))
          "ghost" !== e ? wc.load(t) : Sc.load(t);
      }),
      (this.S.g = this.options.g),
      (this.S.stock = this.options.stock),
      (this.S.stats.score = this.options.score),
      (this.S.rng = new A(this.options.seed)),
      (this.S.rngex = new A(this.options.seed)),
      this.options.zenlevels &&
        ((this.S.stats.zenlevel = this.options.zenlevel),
        (this.S.stats.zenprogress = this.options.zenprogress)),
      this.self.bm.Resize(),
      this.self.bm.SetupBoard(),
      this.options.map && this.self.bm.LoadMap(this.options.map),
      this.options.room_handling &&
        ((this.S.handling.arr =
          Math.floor(10 * Math.max(0, Math.min(this.options.room_handling_arr, 5))) / 10),
        (this.S.handling.das =
          Math.floor(10 * Math.max(1, Math.min(this.options.room_handling_das, 20))) /
          10),
        (this.S.handling.sdf = Math.floor(
          Math.max(5, Math.min(this.options.room_handling_sdf, 41))
        ))),
      this.options.levels
        ? this.self.lcm.LevelLines(0, !0, this.options.startinglevel)
        : (this.S.stats.level = this.options.startinglevel),
      this.self.bam.PopulateBag());
    const n = this.S.bag;
    if (this.options.no_szo && n.length) {
      const e = new Set(["s", "z", "o"]);
      for (let t = 0; t < n.length && e.has(n[0]); t++) n.push(n.shift());
    }
    if (this.options.void_holes) {
      const e = Math.floor(this.S.rngex.nextFloat() * this.options.void_holes) + 1,
        t = new Set();
      for (let n = 0; n < e; n++) {
        const e = Math.floor(this.S.rngex.nextFloat() * this.W),
          n =
            this.B +
            Math.floor(this.H / 2) +
            Math.floor(this.S.rngex.nextFloat() * (this.H - Math.floor(this.H / 2))),
          s = `${e}:${n}`;
        t.has(s) ||
          (t.add(s),
          this.self.am.CreateActor("voidhole", e, n, !0, {
            nom: 0,
            amt: this.options.void_holes_hungryness,
          }));
      }
    }
    if (
      (this.self.svm.UpdateCheeseLayer(),
      this.options.latencymode &&
        this.self.iom.replay?.SetLatencyMode(this.options.latencymode),
      this.options.can_undo && this.self.um.Enable(),
      "allspin_reversed" === this.options.zenith_mods[0])
    ) {
      const e = this.S.rngex.shuffleArray(Array.from({ length: this.W }, (e, t) => t));
      for (let t = 0; t < 10; t++)
        this.self.atm.AddGarbageToQueue(1, "spawn", e.pop(), !1, 0);
    } else if ("invisible_reversed" === this.options.zenith_mods[0]) {
      const e = this.S.rngex.shuffleArray(Array.from({ length: this.W }, (e, t) => t));
      for (let t = 0; t < 3; t++)
        this.self.atm.AddGarbageToQueue(1, "spawn", e.pop(), !1, 0);
    } else if ("volatile_reversed" === this.options.zenith_mods[0]) {
      for (let e = 0; e < 2; e++)
        if (0 === e)
          this.S.zenith.garbageahead.push(
            2 + Math.floor(this.S.rngex.nextFloat() * (this.self.bm.ColumnWidth() - 4))
          );
        else {
          let t =
            2 + Math.floor(this.S.rngex.nextFloat() * (this.self.bm.ColumnWidth() - 5));
          (t >= this.S.zenith.garbageahead[e - 1] && t++,
            this.S.zenith.garbageahead.push(t));
        }
      this.S.lastcolumn = this.S.zenith.garbageahead[0];
    } else
      "nohold_reversed" === this.options.zenith_mods[0] &&
        (this.S.zenith.garbageside = Math.floor(2 * this.S.rngex.nextFloat()));
  }
  SetConstants(e = {}) {
    (this.self.cm.SetConstantsOverrides(e), this.self.cm.Reload());
  }
  async StartGame() {
    const e = this.options;
    if (this.IsServer())
      return (
        this.options.noreplay ||
          (this.self.iom.replay.PushEvent("start", {}),
          this.self.iom.replay.PushEvent("full", this.self.siom.Snapshot())),
        (this.S.started = !0),
        (this.S.pause = !1),
        (this.S.time.zero = !1),
        this.self.elm.emit("start"),
        this.self.fm.Next(),
        void this.self.tm.Update()
      );
    (this.self.lm.H.ticksgame || o.Ticker.shared.add(this.self.lm.GameLoop),
      this.self.lm.H.ticksdraw || o.Ticker.shared.add(this.self.lm.DrawLoop),
      (this.self.lm.H.ticksdraw = !0),
      (this.self.lm.H.ticksgame = !0),
      this.self.dsm.DisplayCounts(),
      e.usezenconfig && this.self.znm.UpdateFromZenConfig(),
      this.self.iom.IsLocal() &&
        !e.display_replay &&
        document.body.classList.add("ingame_phys"),
      this.self.iom.replay.PushEvent("start", {}),
      this.self.iom.replay.PushEvent("full", this.self.siom.Snapshot()),
      (this.S.countdown_started = !0),
      await this._StartCountdown(),
      this.S.playing &&
        ((this.S.hyperRetryAllowed = !1),
        (this.S.hyperForfeitAllowed = !1),
        e.countdown &&
          (this.self.hm.H.board
            .fx(e.stride ? "countdown_stride" : "countdown")
            .create(window.TWC_ANY_ENABLED ? "FIGHT!" : "GO!"),
          this.self.sfx.Play("go")),
        this.self.esm.Start(),
        this.self.iom.IsLocal() &&
          !this.self.c.IsServer() &&
          e.anchorseed &&
          ei.anchorSeed(e.seed),
        this.self.elm.emit("start", this.S.started),
        this.self.mm.Start(),
        this.self.dsm.StartStopwatch(),
        (this.S.started = !0),
        (this.S.pause = !1),
        this.self.fm.Next()));
  }
  async _StartCountdown() {
    const e = this.options,
      t = e.prestart;
    if (
      (await Xt(t),
      this.S.playing &&
        (!e.stride &&
          e.mission &&
          (this.self.ssm.GlobalShout(e.mission_type, e.mission, !0),
          e.no_mission_sound || this.sfx.Play(e.mission_type)),
        (this.self.hm.H.holder.visible = !0),
        this.PlayZoomInto(),
        e.countdown))
    ) {
      const t = e.stride ? (e.mission ? 500 : 0) : e.precountdown;
      if ((await Xt(t), !this.S.playing)) return;
      if (e.stride) {
        if (
          (this.self.hm.H.board.fx("countdown_stride").create("ready"),
          this.sfx.Play("countdown5"),
          await Xt(500),
          !this.S.playing)
        )
          return;
        (this.self.hm.H.board.fx("countdown_stride").create("set"),
          this.sfx.Play("countdown4"),
          await Xt(500));
      } else
        for (let t = e.countdown_count; t > 0; t--)
          (this.self.hm.H.board.fx("countdown").create(t),
            this.sfx.Play(`countdown${Math.min(t, 5)}`),
            await Xt(e.countdown_interval));
    }
  }
  PlayZoomInto(e = this.options.zoominto) {
    switch (e) {
      case "slow":
        mc.animate(
          this.self.hm.H.holder,
          {
            0: { "pivot.y": Fs(fc.x * this.H + 1600) },
            1: { "pivot.y": Fs(fc.x * this.Hh) },
          },
          0.5,
          a(0.06, 0.18, 0.42, 1.16)
        );
        break;
      case "fast":
        mc.animate(
          this.self.hm.H.holder,
          { 0: { "scale.x": 0 }, 1: { "scale.x": "inherit" } },
          this.options.stride ? 0.05 : 0.25,
          a(0.06, 0.18, 0.45, 0.98)
        );
        break;
      case "cinematic":
        mc.animate(
          this.self.hm.H.holder,
          {
            0: {
              alpha: 0.5,
              "scale.x": 0,
              "scale.y": 0,
              "pivot.x": Fs(
                fc.x * this.Wh +
                  (0 === this.self.hm.H.holderstate.ox
                    ? 0
                    : this.self.hm.H.holderstate.ox > 0
                      ? 300
                      : -300)
              ),
            },
            1: {
              alpha: 1,
              "scale.x": "inherit",
              "scale.y": "inherit",
              "pivot.x": Fs(fc.x * this.Wh),
            },
          },
          6,
          a(0.47, 0.66, 0.54, 0.98)
        );
        break;
      case "fade":
        mc.animate(
          this.self.hm.H.holder,
          { 0: { alpha: 0 }, 1: { alpha: 1 } },
          0.5,
          a(0, 0, 1, 1)
        );
        break;
      case "zenithduoleft":
        mc.animate(
          this.self.hm.H.holder,
          {
            0: { "pivot.x": Fs(fc.x * this.Wh + 1600) },
            1: { "pivot.x": Fs(fc.x * this.Wh) },
          },
          1,
          a(0.17, 0.54, 0.58, 1)
        );
        break;
      case "zenithduoright":
        mc.animate(
          this.self.hm.H.holder,
          {
            0: { "pivot.x": Fs(fc.x * this.Wh - 1600) },
            1: { "pivot.x": Fs(fc.x * this.Wh) },
          },
          1,
          a(0.17, 0.54, 0.58, 1)
        );
    }
  }
  SpectateGame() {
    ((this.self.iom.synced = !1),
      this.IsServer() ||
        (this.self.iom.IsHeadless() ||
          (this.self.lm.H.ticksgame || o.Ticker.shared.add(this.self.lm.GameLoop),
          this.self.lm.H.ticksdraw || o.Ticker.shared.add(this.self.lm.DrawLoop),
          (this.self.lm.H.ticksdraw = !0),
          (this.self.lm.H.ticksgame = !0),
          this.self.dsm.DisplayCounts(),
          (this.self.hm.H.holder.visible = !0),
          mc.animate(
            this.self.hm.H.holder,
            {
              0: { "pivot.y": Fs(fc.x * this.H + 1600) },
              1: { "pivot.y": Fs(fc.x * this.Hh) },
            },
            0.5,
            a(0.06, 0.18, 0.42, 1.16)
          )),
        this.self.hm.IsTinyMode() || this.self.iom.SetScoped(!0)));
  }
}
