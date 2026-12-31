import fs from 'node:fs';
import crypto from 'node:crypto';
const b64 = [
'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwBAMAAAClLOS0AAAAMFBMVEXZxKXGrY25',
'nn64iVWShneYcUmKXzdwW0dlSC5ZPCJDMSEbFRACAQEBAAAAAAEAAACCXQc7AAAD',
'JUlEQVR42l2Sv28jRRTHv++tueIu2LPr0ATijJ00SOd4vc7RIe5CBEKcAAkhUYJE',
'R0kQBULwDwA9VQokJAR3DaIL5A6BhLDjcXJX3cVeJ4KGJPs2oYtnhiK2SXjdm888',
'fT/zA35So7P1MGpP2wKmZVYCUKrHHU+W7e7KqPMgOZrum4x2/TdrYfid7477CRiN',
'1kEAfTz6H+h+Ha2tLakQn45HyJ8n+FcCi/hOUP/xnwAAMLFqtwDs6f3CddO6ZNUi',
'2I4MnCzqS7rBw4Y12M5P7J/DS7rt0fqsWiJVqM2NLlv9QLpAmgDqXgTdj24uqdlV',
'zaTw6s/ee+/HGWesZ2MMlSb8asyF8CcYGt1bmafqWvyflb3eafVTBAlxFnQ+v6Db',
'BVij/CIkBPXrUxAst8wbwPwmxw0tFw5o74d1ADCV7aEql6bhbrCtYRC0UOO0F8+Z',
'dDKhQ0EA2yn2o9VMRcaNwc6m94ENWiunb1b6zXvUXphc+7HwkzduSVbkt882Xh/O',
'78bnQJULbrvcvlu5ucHvLZ8m/Um4FXKCrtt2g717i8fVQn0MNLIyz7gsxIJ/pPeP',
'sHue4Qypx9SLQnCNju9befoxYjDADeM2ns9Ewygq/nT7bhooIPgMnYf0oPDXtdtX',
'r5hrsy8MZn57thfPgeG8lA4alKAawyeLkIpUA4DBzegQlBx+b03W//tLVsmdrWWA',
'gUHmFELM7ZjS/uZrwsDIAAzooYgSfaVUq1VWjAKKlKVg2K7fUSJBqFQ0/lJOaTAg',
'JcD7oc6rpI+i1LG3pykKoFBgybth9oi2dKqQa4iAwQtA7smi/NbSB9wPsQe0i2Bg',
'EEKlIGufWnnGhQnrHM0TMOzAA9ovpu79mXfcacUqwRd1MBDmSvoQMVf/UCinzuR4',
'twfGrvdaiWQLSLNsYHHiQt1jMOrIlQe4ap97uXQaZw6cyvnTVg+BklIvydaHPeWP',
'UdT9OhgHVIwoIsB/9fsnAgCcVn4BA0QaEPHfHpPbipHmeS0ogjEvnDPE560k1asn',
'gnC+6RsowCs6qtrU40ZQRrMPIDkAgdGDIISGo2StBe0QNEUZ/AvdLrXMALMUpgAA',
'AABJRU5ErkJggg=='
].join('');
const png = Buffer.from(b64, 'base64');
const hash = crypto.createHash('sha256').update(png).digest('hex');
if (hash !== 'fe81cc9b645cf2ae7d95cd439868683a62f9c86525bda1e9189a57c216d8c692') throw new Error('icon check failed ' + png.length + ' ' + hash);
const links = '<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/favicon.png">';
const html = fs.readFileSync('page.html', 'utf8');
const out = html.replace(/<link rel="icon"[^>]*>/, links);
if (out === html) throw new Error('icon link not found');
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/index.html', out);
fs.writeFileSync('public/favicon.png', png);
