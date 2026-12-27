// Tanıtım sitesinin kapısı (Vercel Routing Middleware). Tanımayan biri siteyi göremez: ozelmelih.com'daki tanıdık girişine gider,
// şifreyi yazınca imzalı belgeyle buraya döner. Kaynak: melih-site deposu, scripts/tanitim-kapisi/. Burada gizli bilgi yoktur.
const GIRIS = 'https://ozelmelih.com/api/gec';
// Belgeyi doğrulayan açık anahtar (ozelmelih.com/api/gec?anahtar=1)
const ANAHTAR = { kty: 'EC', crv: 'P-256', x: 'WU28snISTTNvmB2DZI-WEQSEmcVGv_cSKU68TsVNe-M', y: '3UQ-wKnGgsq4rr7ydOTZjIW893Q__EPhGbVlZ6IEAc0' };
// Şifresiz açık kalanlar: yasal sayfalar, uygulamanın kendisi, indirme ve bunların kullandığı dosyalar
const ACIK: RegExp[] = [/^\/(robots\.txt|favicon\.\w+)$/];

const metin = (s: string) => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
const bayt = (s: string) => Uint8Array.from(metin(s), (c) => c.charCodeAt(0));

async function gecerli(belge: string | null | undefined, site: string) {
  const m = /^([\w-]{10,400})\.([\w-]{80,100})$/.exec(belge ?? '');
  if (!m) return 0;
  try {
    const alg = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
    const k = await crypto.subtle.importKey('jwk', ANAHTAR, alg, false, ['verify']);
    if (!(await crypto.subtle.verify(alg, k, bayt(m[2]!), new TextEncoder().encode(m[1])))) return 0;
    const b = JSON.parse(metin(m[1]!)) as { s: string; e: number };
    const kalan = b.e - Math.floor(Date.now() / 1000);
    return b.s === site && kalan > 0 ? kalan : 0;
  } catch {
    return 0;
  }
}

export default async function middleware(istek: Request): Promise<Response> {
  const url = new URL(istek.url);
  const yol = url.pathname;
  const kapali = { 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex' };
  const git = (location: string, ek = {}) => new Response(null, { status: 302, headers: { ...kapali, location, ...ek } });

  if (yol === '/__giris' || yol === '/__giris/') {
    const t = url.searchParams.get('t');
    const sure = await gecerli(t, url.host);
    const d = url.searchParams.get('d') ?? '/';
    const h = new URL(/^\/(?![/\\])/.test(d) ? d : '/', url);
    const hedef = h.host === url.host ? h.href : `${url.origin}/`;
    return sure ? git(hedef, { 'set-cookie': `mo_gecis=${t}; Path=/; Max-Age=${sure}; HttpOnly; Secure; SameSite=Lax` }) : git('https://ozelmelih.com/projeler/');
  }
  // %, \ ve // içeren yazılışlar açık listeye giremez; aynı dosyaya başka yoldan ulaşılamaz.
  if (!/%|\\|\/\/|\/\.\.?(\/|$)/.test(yol) && ACIK.some((r) => r.test(yol))) return new Response(null, { headers: { 'x-middleware-next': '1' } });
  const cerez = /(?:^|;\s*)mo_gecis=([\w.-]+)/.exec(istek.headers.get('cookie') ?? '')?.[1];
  if (await gecerli(cerez, url.host)) return new Response(null, { headers: { 'x-middleware-next': '1', 'x-robots-tag': 'noindex' } });
  // Sayfa dışındaki dosyalar yönlendirilmez, kapalı kalır.
  if (/\.(?!html?$)\w+$/i.test(yol)) return new Response('Giriş gerekli', { status: 401, headers: kapali });
  return git(`${GIRIS}?${new URLSearchParams({ s: url.host, d: yol + url.search })}`);
}
