// Proxy anti-pub : récupère la page du lecteur, y injecte un faux window.open, puis la renvoie.
const inject = u => `<script>(function(){
var f={closed:false,focus(){},blur(){},close(){this.closed=true},postMessage(){},location:{href:"",assign(){},replace(){}},document:{write(){},close(){}}};
try{parent.postMessage({lumioP:2},"*")}catch(e){}
function pop(u){try{var a=document.createElement("a");a.href=u;if(/^https?:/i.test(a.href))parent.postMessage({lumioPop:a.href},"*")}catch(e){}}
function no(u){pop(u);return f}
try{Object.defineProperty(window,"open",{value:no,writable:false,configurable:false})}catch(e){window.open=no}
function fx(w){try{if(w&&!w.__lm){Object.defineProperty(w,"open",{value:no,configurable:false});w.__lm=1}}catch(e){}return w}
try{var cw=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,"contentWindow"),cd=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,"contentDocument");
Object.defineProperty(HTMLIFrameElement.prototype,"contentWindow",{get:function(){return fx(cw.get.call(this))}});
Object.defineProperty(HTMLIFrameElement.prototype,"contentDocument",{get:function(){var d=cd.get.call(this);if(d)fx(d.defaultView);return d}})}catch(e){}
try{Object.defineProperty(window,"frameElement",{get:function(){return null}})}catch(e){}
try{history.replaceState(null,"",${JSON.stringify(u.pathname + u.search)})}catch(e){}
function ext(t){return t&&t!=="_self"}
try{var c=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(ext(this.target)){pop(this.href);return}return c.apply(this,arguments)};
var S=HTMLFormElement.prototype.submit;HTMLFormElement.prototype.submit=function(){if(ext(this.target))return;return S.apply(this,arguments)};
var D=EventTarget.prototype.dispatchEvent;EventTarget.prototype.dispatchEvent=function(e){if(e&&e.type==="click"&&this.tagName==="A"&&ext(this.target)){pop(this.href);return false};return D.apply(this,arguments)}}catch(e){}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[target],area[target]");if(a&&ext(a.target)){e.preventDefault();e.stopImmediatePropagation();pop(a.href)}},true);
document.addEventListener("submit",function(e){if(ext(e.target.target))e.preventDefault()},true);
})();</script>`;
// vidmoly : les pubs viennent de cadres cachés dans le lecteur (leur window.open n'est pas touché) : on interdit tout cadre
const noFrames = h => /vidmoly/i.test(h) ? `<meta http-equiv="Content-Security-Policy" content="frame-src 'none'">` : "";
const bad = h => /^(localhost|.*\.local|.*\.internal)$/i.test(h) || /^(\d+\.){3}\d+$/.test(h) || h.includes(":") ;
module.exports = async (req, res) => {
  let u;
  try { u = new URL(req.query.u); } catch (e) { res.status(400).send("url invalide"); return; }
  if (!/^https?:$/.test(u.protocol) || bad(u.hostname)) { res.status(400).send("url refusée"); return; }
  try {
    const r = await fetch(u.href, { redirect: "follow", headers: {
      "User-Agent": req.headers["user-agent"] || "Mozilla/5.0",
      "Accept": "text/html,*/*", "Accept-Language": "fr-FR,fr;q=0.9", "Referer": u.origin + "/" } });
    const ct = r.headers.get("content-type") || "";
    if (!/text\/html/i.test(ct)) { res.redirect(302, u.href); return; }
    let html = await r.text();
    const tag = noFrames(u.hostname) + `<base href="${r.url}">` + inject(u);
    html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + tag) : tag + html;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(html);
  } catch (e) { res.status(502).send("lecteur injoignable"); }
};
