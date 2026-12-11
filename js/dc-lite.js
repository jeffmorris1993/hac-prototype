/* dc-lite: a small runtime that renders the prototype's page templates with Preact.
   Built by Sirrom Studios for the HAC RFP prototype. */
(function () {
  var P = window.preact, h = P.h, Fragment = P.Fragment;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function look(path, ctx) {
    path = path.trim();
    if (path === "true") return true; if (path === "false") return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    var cur = ctx, parts = path.split(".");
    for (var i = 0; i < parts.length; i++) { if (cur == null) return undefined; cur = cur[parts[i]]; }
    return cur;
  }
  function interp(s, ctx) { return s.replace(HOLE, function (m, p) { var v = look(p, ctx); return v == null ? "" : String(v); }); }
  function attrVal(v, ctx) { var m = v.match(WHOLE); if (m) return look(m[1], ctx); return v.indexOf("{{") >= 0 ? interp(v, ctx) : v; }
  function kids(list, ctx) { var out = []; for (var i = 0; i < list.length; i++) { var r = build(list[i], ctx); if (Array.isArray(r)) out.push.apply(out, r); else if (r != null) out.push(r); } return out; }
  function build(node, ctx) {
    if (typeof node === "string") return node.indexOf("{{") >= 0 ? interp(node, ctx) : node;
    var t = node.t;
    if (t === "sc-if") return attrVal(node.a.value || "", ctx) ? kids(node.c, ctx) : null;
    if (t === "sc-for") {
      var list = attrVal(node.a.list || "", ctx) || [], as = node.a.as || "item";
      return list.map(function (it, i) { var c = Object.create(ctx); c[as] = it; c.$index = i; return h(Fragment, { key: i }, kids(node.c, c)); });
    }
    if (t === "helmet" || t === "dc-import") return null;
    var props = {}, tl = t.toLowerCase(), type = (node.a.type || "").toLowerCase();
    for (var k in node.a) {
      if (k.indexOf("hint-") === 0) continue;
      var v = attrVal(node.a[k], ctx), name = k;
      if (/^on[A-Za-z]/.test(k)) {
        var ev = k.slice(2).toLowerCase();
        if (ev === "change" && (tl === "textarea" || (tl === "input" && !/^(checkbox|radio|file)$/.test(type)))) ev = "input";
        name = "on" + ev; if (typeof v !== "function") continue;
      } else if (k === "className") name = "class";
      else if (k === "htmlFor") name = "for";
      else if (k.toLowerCase() === "tabindex") name = "tabIndex";
      if (v === undefined || v === null) continue;
      props[name] = v;
    }
    if (tl === "img") imgProps(props);
    return h.apply(null, [t, props].concat(kids(node.c, ctx)));
  }
  // Responsive, sharp images: srcset from the build manifest, lazy below the fold, fade in once decoded.
  function imgProps(p) {
    var m = (window.DC_IMG || {})[p.src];
    var eager = p.fetchpriority === "high" || p.loading === "eager";
    if (m) {
      p.srcset = m.srcset;
      if (!p.sizes) p.sizes = /hero__img/.test(p.class || "") ? "100vw" : /logo/.test(p.src || "") ? "160px" : /lib-cover__img/.test(p.class || "") ? "(max-width: 760px) 100vw, 420px" : "(max-width: 760px) 100vw, 50vw";
    }
    p.decoding = eager ? "sync" : "async";
    if (!p.loading && !eager) p.loading = "lazy";
    if (eager || /logo/.test(p.src || "")) return;
    p["class"] = ((p["class"] || "") + " dc-img").trim();
    var userRef = p.ref;
    p.ref = function (el) {
      if (el) {
        var done = function () { el.classList.add("is-in"); };
        if (el.complete && el.naturalWidth) done(); else { el.addEventListener("load", done, { once: true }); el.addEventListener("error", done, { once: true }); }
      }
      if (typeof userRef === "function") userRef(el);
    };
  }
  window.dcMount = function (tree, Logic, el) {
    var C = Logic;
    C.prototype.render = function () { return h(Fragment, null, kids(tree, this.renderVals() || {})); };
    P.render(h(C, {}), el);
  };
  window.DCLogic = P.Component;
})();
