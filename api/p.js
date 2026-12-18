// Proxy anti-pub : récupère la page du lecteur, y injecte un faux window.open, puis la renvoie.
const INJECT = `<script>(function(){
var f={closed:false,focus(){},blur(){},close(){this.closed=true},postMessage(){},location:{href:"",assign(){},replace(){}},document:{write(){},close(){}}};
try{Object.defineProperty(window,"open",{value:function(){return f},writable:false,configurable:false})}catch(e){window.open=function(){return f}}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[target=_blank],a[target=_top]");if(a)e.preventDefault()},true);
})();</script>`;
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
    const tag = `<base href="${r.url}">` + INJECT;
    html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + tag) : tag + html;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(html);
  } catch (e) { res.status(502).send("lecteur injoignable"); }
};
