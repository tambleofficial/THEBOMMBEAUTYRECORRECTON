// ===== 검색 노출(SEO) 처리 — 탬블 2026-11 =====
// 1) www 주소는 대표 주소로 301  2) 네이버·구글 소유확인 파일은 .html 그대로 200
// 3) 검색로봇에게는 방문자 화면을 미리 그려 둔 seo/*.html 을 보냄(내용 동일)  4) 페이지별 canonical·제목·설명 정리
const SEO_APEX = 'thebommrecorrection.co.kr';
const SEO_BOT = /Yeti|NaverBot|Googlebot|Google-InspectionTool|AdsBot-Google|Storebot-Google|bingbot|BingPreview|msnbot|Daumoa|Daum|kakaotalk-scrap|Applebot|DuckDuckBot|YandexBot|Baiduspider|Slurp|facebookexternalhit|Twitterbot|LinkedInBot|Pinterest/i;
const SEO_PAGES = {"":{"file":"home","path":"/"},"recorrection":{"file":"recorrection","path":"/recorrection"},"portfolio":{"file":"portfolio","path":"/portfolio"},"caselab":{"file":"caselab","path":"/caselab"},"director":{"file":"director","path":"/director"},"consult":{"file":"consult","path":"/consult"}};
// 페이지별 제목·설명 (비어 있으면 원래 값 유지)
const SEO_META = {
 "": {
  "title": "수원 눈썹문신 잔흔 수정·복원 | 더봄뷰티 리커렉션",
  "desc": "붉게 남은 색, 회색빛 잔흔, 두껍게 남은 형태. 수원 더봄뷰티 리커렉션은 현재 상태를 먼저 확인하고 방향을 상담합니다."
 },
 "recorrection": {
  "title": "반영구 눈썹문신 잔흔 상태별 수정 안내 | 리커렉션",
  "desc": "색 잔흔, 두꺼운 형태, 비대칭, 여러 번 진행한 이력까지 기존 반영구 상태별로 확인할 점과 수정 방향을 안내합니다."
 },
 "portfolio": {
  "title": "눈썹문신 수정 전후 포트폴리오 | 더봄뷰티 리커렉션",
  "desc": "더봄뷰티 리커렉션의 눈썹·입술·아이라인 반영구 수정 전후 사례. 같은 기준으로 촬영한 사진으로 보여드립니다."
 },
 "caselab": {
  "title": "반영구 잔흔 수정 실제 사례 분석 | 더봄뷰티 리커렉션",
  "desc": "남아 있던 잔흔과 형태, 피부 상태를 어떻게 확인했는지 단계별로 정리한 더봄뷰티 리커렉션 CASE LAB입니다."
 },
 "director": {
  "title": "장형겸 대표원장 | 수원 반영구 수정·복원 리커렉션",
  "desc": "더봄뷰티 리커렉션 장형겸 대표원장. 지금 가능한 범위를 정확하게 설명하는 상담 기준과 경력을 확인하세요."
 },
 "consult": {
  "title": "수원 반영구 잔흔 상담 신청 | 더봄뷰티 리커렉션",
  "desc": "예전 반영구가 고민이라면 현재 상태 사진으로 먼저 상담하세요. 수원 팔달로 69, 월–금 10–19시, 토 10–18시."
 }
};
const SEO_SCHEMA = "{\"@context\":\"https://schema.org\",\"@type\":\"BeautySalon\",\"name\":\"더봄뷰티 리커렉션 THE BOMM BEAUTY RE:CORRECTION\",\"url\":\"https://thebommrecorrection.co.kr/\",\"telephone\":\"+82-10-4131-2490\",\"image\":\"https://thebommrecorrection.co.kr/assets/logo-dark.png\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"팔달로 69, 1동 403호 (고등동, 수원라임스퀘어)\",\"addressLocality\":\"수원시 팔달구\",\"addressRegion\":\"경기도\",\"postalCode\":\"16452\",\"addressCountry\":\"KR\"},\"openingHoursSpecification\":[{\"@type\":\"OpeningHoursSpecification\",\"dayOfWeek\":[\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\"],\"opens\":\"10:00\",\"closes\":\"19:00\"},{\"@type\":\"OpeningHoursSpecification\",\"dayOfWeek\":\"Saturday\",\"opens\":\"10:00\",\"closes\":\"18:00\"}],\"sameAs\":[\"https://www.instagram.com/thebomm_beauty\",\"https://thebommbeauty.co.kr/\"]}";
const seoEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function seoKey(p) { return p.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/^index$/, ''); }
function seoSetMeta(html, attr, name, content) {
  const re = new RegExp('<meta[^>]+' + attr + '="' + name + '"[^>]*>', 'i');
  const tag = '<meta ' + attr + '="' + name + '" content="' + seoEsc(content) + '">';
  return re.test(html) ? html.replace(re, tag) : html.replace(/<\/head>/i, tag + '\n</head>');
}
function seoFix(html, key) {
  const pg = SEO_PAGES[key];
  if (!pg) return html;
  const canon = 'https://' + SEO_APEX + pg.path;
  html = /<link[^>]+rel="canonical"[^>]*>/i.test(html)
    ? html.replace(/<link[^>]+rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + canon + '">')
    : html.replace(/<\/head>/i, '<link rel="canonical" href="' + canon + '">\n</head>');
  html = seoSetMeta(html, 'property', 'og:url', canon);
  const m = SEO_META[key];
  if (m && m.title) {
    html = /<title>[\s\S]*?<\/title>/i.test(html) ? html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + seoEsc(m.title) + '</title>') : html.replace(/<\/head>/i, '<title>' + seoEsc(m.title) + '</title>\n</head>');
    html = seoSetMeta(html, 'property', 'og:title', m.title);
  }
  if (m && m.desc) {
    html = seoSetMeta(html, 'name', 'description', m.desc);
    html = seoSetMeta(html, 'property', 'og:description', m.desc);
  }
  if (!/application\/ld\+json/i.test(html)) html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + SEO_SCHEMA + '</script>\n</head>');
  return html;
}


// [모든 방문자 동일 HTML] 미리 그린 본문(seo/*.html)을 방문자 HTML에도 넣고(id="sj-ssr"),
// 화면을 그리는 스크립트가 실제 화면을 다 그리면 미리 그린 본문을 뺍니다. 로봇과 사람이 같은 HTML 을 받습니다.
const SSR_ROOT = 'dc-root';
// 미리 그린 본문은 PC 폭으로 그려져 있어서, 모바일에서 화면이 바뀌기 전 잠깐 동안 PC 전용 요소만 가립니다.
const SSR_MCSS = '#sj-ssr header nav';
const SSR_SWAP = '<script>(function(){document.documentElement.classList.add("sj-ssr-js");var T=0,mo;function n(e){return e?(e.textContent||"").replace(/\\s+/g,"").length:0}function done(){var s=document.getElementById("sj-ssr");if(s){s.remove();try{performance.mark("sj-ssr-done")}catch(e){}}document.documentElement.classList.remove("sj-ssr-on","sj-ssr-js");if(mo)mo.disconnect()}function go(){var s=document.getElementById("sj-ssr");if(!s)return done();if(!T)T=n(s);var r=document.getElementById(SSR_ROOT_ID);if(r&&n(r)>=T*0.6)done()}document.addEventListener("DOMContentLoaded",function(){mo=new MutationObserver(go);mo.observe(document.body,{childList:true,subtree:true});go();setTimeout(function(){var r=document.getElementById(SSR_ROOT_ID);if(r&&n(r)>200)done()},6000)})})();</script>';
async function addSsr(ctx, url, key, html) {
  try {
    const r = await ctx.env.ASSETS.fetch(new URL('/seo/' + key, url));
    if (!r.ok) return html;
    const seo = await r.text();
    const head = seo.slice(0, seo.indexOf('<body'));
    const css = (head.match(/<style[\s\S]*?<\/style>|<link[^>]+rel="stylesheet"[^>]*>/gi) || []).join('');
    const bs = seo.indexOf('>', seo.indexOf('<body')) + 1;
    let body = seo.slice(bs, seo.lastIndexOf('</body>'));
    const nav = (body.match(/<nav class="sj-seo-nav"[\s\S]*?<\/nav>/) || [''])[0];
    if (nav) body = body.replace(nav, '') + nav.replace('<nav class="sj-seo-nav"', '<nav class="sj-seo-nav" style="max-width:1200px;margin:40px auto;padding:0 20px;font-size:13px;line-height:2"');
    try { if (typeof loadCms === 'function' && typeof inject === 'function') { const d = await loadCms(ctx, url); body = inject(body, { text: d.text }); } } catch (e) {}
    body = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<\/?x-dc[^>]*>/gi, '')
      .replace(new RegExp(' id="' + SSR_ROOT + '"'), ' data-ssr-root="1"');
    const swap = SSR_SWAP.replace(/SSR_ROOT_ID/g, JSON.stringify(SSR_ROOT));
    html = html.replace(/<\/head>/i, () => css + '<style>html.sj-ssr-on x-dc{display:none}html.sj-ssr-js #sj-ssr{position:absolute;top:0;left:0;right:0;z-index:1}' + (SSR_MCSS ? '@media (max-width:759.98px){' + SSR_MCSS + '{display:none!important}}' : '') + '</style>' + swap + '</head>');
    html = html.replace(/<html([^>]*)>/i, (m, a) => '<html' + a + ' class="sj-ssr-on">');
    const at = html.search(/<x-dc[\s>]/i);
    if (at < 0) return html;
    return html.slice(0, at) + '<div id="sj-ssr">' + body + '</div>' + html.slice(at);
  } catch (e) { return html; }
}

export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  const p = url.pathname;
  // 임시 주소(thebommbeautyrecorrecton.pages.dev)로 들어오면 대표 도메인으로 영구 이동 (검색 중복 방지)
  if (url.hostname === 'thebommbeautyrecorrecton.pages.dev') return Response.redirect('https://thebommrecorrection.co.kr' + p + url.search, 301);
  if (url.hostname === 'www.' + SEO_APEX) return Response.redirect('https://' + SEO_APEX + p + url.search, 301);
  if (/^\/(naver|google)[0-9a-f]+\.html$/.test(p)) {
    const r = await ctx.env.ASSETS.fetch(new URL(p.replace(/\.html$/, ''), url));
    if (r.ok) return new Response(await r.text(), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
  }
  if (p === '/seo' || p.startsWith('/seo/')) return new Response('Not found', { status: 404 });
  const key = seoKey(p);
  const pg = SEO_PAGES[key];
  const isRead = ctx.request.method === 'GET' || ctx.request.method === 'HEAD';
  const res = await siteOnRequest(ctx);
  if (!pg) return res;
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html') || res.status !== 200) return res;
  let page = await res.text();
  page = await addSsr(ctx, url, pg.file, page);
  const html = seoFix(page, key);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('x-sj-render', 'ssr');
  return new Response(html, { status: 200, headers });
}
// ===== 아래는 원래 미들웨어 (편집 모드 내용 반영) =====
// 콘텐츠(content/*.json)를 페이지에 넣어주는 클라우드플레어 미들웨어.
// 1) window.__CMS 로 데이터를 넣고  2) 화면 틀의 {{ CT.* }} / {{ CS.* }} 자리표시를 서버에서 실제 값으로 채워서 보냅니다.
//    (사진을 처음부터 바로 받기 시작해서 등장 효과가 원본처럼 자연스럽고, 검색엔진도 실제 문구를 읽어요)
const PAGE_FILES = { '': ['main', 'portfolio', 'reviews'], index: ['main', 'portfolio', 'reviews'] };
const CT_FILE = { '': 'main', index: 'main' };
// 세부 페이지 주소(/portfolio 등)도 같은 화면을 쓰고, 제목·설명·대표주소만 페이지별로 바꿉니다.
const SUB_META = {"recorrection":["RE:CORRECTION 리커렉션 · 상태별 안내 | 더봄뷰티 리커렉션","새로 그리기 전에, 남아 있는 것부터 봅니다. 리커렉션의 기준과 함께 상태·부위별로 상담에서 확인하는 포인트를 안내합니다."],"portfolio":["PORTFOLIO 포트폴리오 | 더봄뷰티 리커렉션","같은 고객의 실제 전후 사진만 보여드립니다. 기존 상태에 따라 결과에는 차이가 있을 수 있습니다."],"caselab":["CASE LAB 실제 사례 | 더봄뷰티 리커렉션","결과 사진보다 먼저, 현재 상태를 봅니다. 각 사례에서 무엇을 먼저 확인했고 어떤 방향을 상담했는지 기록합니다."],"director":["DIRECTOR 대표원장 | 더봄뷰티 리커렉션","무엇을 더할지보다 지금 무엇이 남아 있는지를 먼저 확인합니다. 장형겸 대표원장의 상담 기준."],"consult":["CONSULT 상담 안내 | 더봄뷰티 리커렉션","예전 작업 때문에 고민이라면, 메뉴보다 현재 상태부터 알려주세요."]};
for (const k of Object.keys(SUB_META)) { PAGE_FILES[k] = PAGE_FILES['']; CT_FILE[k] = 'main'; }
function subMeta(html, key) {
  const m = SUB_META[key]; if (!m) return html;
  const u = 'https://thebommrecorrection.co.kr/' + key;
  return html.replace(/<title>[^<]*<\/title>/, '<title>' + esc(m[0]) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(")/, '$1' + esc(m[1]) + '$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1' + esc(m[1]) + '$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1' + esc(m[0]) + '$2')
    .replace(/(<link rel="canonical" href=")[^"]*(")/, '$1' + u + '$2')
    .replace(/(<meta property="og:url" content=")[^"]*(")/, '$1' + u + '$2');
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function fill(html, key, data) {
  const cut = html.indexOf('<script type="text/x-dc"');
  if (cut < 0) return html;
  const site = data.site || {};
  const CS = Object.assign({}, site, { tel: 'tel:' + String(site.phone || '').replace(/[^0-9]/g, '') });
  const CT = ((data[CT_FILE[key]] || {}).t) || {};
  const tpl = html.slice(0, cut).replace(/\{\{ (CT|CS)\.([A-Za-z0-9_]+) \}\}/g, (m, root, field) => {
    const v = root === 'CT' ? CT[field] : CS[field];
    return (typeof v === 'string' || typeof v === 'number') ? esc(v) : m;
  });
  return tpl + html.slice(cut);
}

async function siteOnRequest(ctx) {
  const url = new URL(ctx.request.url);
  const subKey = url.pathname.replace(/^\/+|\/+$/g, '');
  // 세부 페이지(/portfolio 등)는 같은 화면(index.html)을 받아서 제목·설명만 바꿔 보냅니다.
  const res = SUB_META[subKey] ? await ctx.env.ASSETS.fetch(new URL('/', url)) : await ctx.next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html') || url.pathname.startsWith('/edit') || url.pathname.startsWith('/api/')) return res;
  const key = url.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
  if (!PAGE_FILES[key]) return res;
  const data = {};
  await Promise.all(['site', ...PAGE_FILES[key]].map(async (name) => {
    try {
      const r = await ctx.env.ASSETS.fetch(new URL('/content/' + name + '.json', url));
      if (r.ok) data[name] = await r.json();
    } catch (e) { /* 파일이 없으면 건너뜀 */ }
  }));
  let html = subMeta(fill(await res.text(), key, data), key);
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  html = html.replace(/<head>/i, (m) => m + '<script>window.__CMS=' + json + ';</script>');
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  return new Response(html, { status: res.status, headers });
}
