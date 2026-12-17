// Break-even ROAS calculator. Plain arithmetic in the browser; nothing is sent anywhere.
//
//   contribution profit = price - product cost - shipping - fees - other costs
//   break-even ROAS     = price / contribution profit
//   max ad cost / order = contribution profit
(function (root) {
  'use strict';

  function calculate(v) {
    const fee = (v.price * v.fee) / 100;
    const profit = v.price - v.cost - v.shipping - fee - v.other;
    const ok = profit > 0;
    return {
      ok,
      profit,
      margin: profit / v.price,
      breakeven: ok ? v.price / profit : NaN,
      maxCpa: ok ? profit : NaN,
    };
  }

  // Node / tests
  if (typeof module !== 'undefined' && module.exports) module.exports = { calculate };
  if (typeof document === 'undefined') return;

  const T = {
    en: {
      title: 'Break-even ROAS calculator',
      lead: 'Enter what one order leaves you with. See the lowest ROAS at which ads do not lose money, and the most you can spend to win one order.',
      form: 'Enter your numbers', results: 'Result', currency: 'Currency',
      fields: { price: 'Selling price (excl. VAT)', cost: 'Product cost', shipping: 'Shipping and packaging', fee: 'Payment and platform fees (%)', other: 'Other costs per order' },
      out: { profit: 'Contribution profit per order', margin: 'Contribution margin', breakeven: 'Break-even ROAS', maxCpa: 'Maximum ad cost per order' },
      ok: 'Any campaign above this ROAS leaves contribution profit on each order.',
      warn: 'With these numbers no profit is left per order: ads lose money at any ROAS. Review the price or the costs first.',
      invalid: 'Enter a value above zero in the required fields.',
      note: 'A simple scenario calculation, not a forecast or a guarantee.',
      read: 'How is it calculated?',
      explain: [
        ['What is break-even ROAS?', 'The ROAS at which ad spend exactly equals the contribution profit of the order. Below it ads lose money; above it they leave profit.'],
        ['Formula', 'Break-even ROAS = selling price ÷ contribution profit per order. Contribution profit = price − product cost − shipping − fees − other costs.'],
        ['Example', 'If a product sold for 100 leaves 44 after costs, break-even ROAS is 2.27. You can spend up to 44 on ads to win one order.'],
      ],
      more: 'Learn more',
    },
    de: {
      title: 'Break-even-ROAS-Rechner',
      lead: 'Geben Sie ein, was von einer Bestellung übrig bleibt. Sie sehen den niedrigsten ROAS, bei dem Werbung kein Geld verliert, und die höchsten Werbekosten je Bestellung.',
      form: 'Ihre Zahlen', results: 'Ergebnis', currency: 'Währung',
      fields: { price: 'Verkaufspreis (netto)', cost: 'Warenkosten', shipping: 'Versand und Verpackung', fee: 'Zahlungs- und Plattformgebühren (%)', other: 'Weitere Kosten je Bestellung' },
      out: { profit: 'Deckungsbeitrag je Bestellung', margin: 'Deckungsbeitragsmarge', breakeven: 'Break-even-ROAS', maxCpa: 'Maximale Werbekosten je Bestellung' },
      ok: 'Jede Kampagne über diesem ROAS lässt je Bestellung einen Deckungsbeitrag übrig.',
      warn: 'Mit diesen Zahlen bleibt je Bestellung kein Gewinn: Werbung verliert bei jedem ROAS Geld. Prüfen Sie zuerst Preis oder Kosten.',
      invalid: 'Geben Sie in den Pflichtfeldern einen Wert über null ein.',
      note: 'Eine einfache Szenarioberechnung, keine Prognose und keine Garantie.',
      read: 'Wie wird gerechnet?',
      explain: [
        ['Was ist der Break-even-ROAS?', 'Der ROAS, bei dem die Werbeausgaben genau dem Deckungsbeitrag der Bestellung entsprechen. Darunter verliert Werbung Geld, darüber bleibt Gewinn.'],
        ['Formel', 'Break-even-ROAS = Verkaufspreis ÷ Deckungsbeitrag je Bestellung. Deckungsbeitrag = Preis − Warenkosten − Versand − Gebühren − weitere Kosten.'],
        ['Beispiel', 'Bleiben von 100 € Verkaufspreis 44 € übrig, liegt der Break-even-ROAS bei 2,27. Eine Bestellung darf bis zu 44 € Werbung kosten.'],
      ],
      more: 'Mehr erfahren',
    },
    tr: {
      title: 'Başabaş ROAS hesaplayıcı',
      lead: 'Bir siparişten elinize ne kaldığını girin; reklamın zarar etmediği en düşük ROAS’ı ve bir sipariş için harcayabileceğiniz en yüksek tutarı görün.',
      form: 'Rakamlarınızı girin', results: 'Sonuç', currency: 'Para birimi',
      fields: { price: 'Satış fiyatı (KDV hariç)', cost: 'Ürün maliyeti', shipping: 'Kargo ve paketleme', fee: 'Ödeme ve platform komisyonu (%)', other: 'Sipariş başına diğer giderler' },
      out: { profit: 'Sipariş başına katkı kârı', margin: 'Katkı marjı', breakeven: 'Başabaş ROAS', maxCpa: 'En yüksek sipariş başı reklam maliyeti' },
      ok: 'Bu ROAS’ın üzerindeki her kampanya, sipariş başına katkı kârı bırakır.',
      warn: 'Bu rakamlarla sipariş başına kâr kalmıyor: reklam hangi ROAS ile çalışırsa çalışsın zarar eder. Önce fiyatı ya da maliyetleri gözden geçirin.',
      invalid: 'Zorunlu alanlara sıfırdan büyük bir değer girin.',
      note: 'Basit bir senaryo hesabıdır; tahmin ya da garanti değildir.',
      read: 'Nasıl hesaplanır?',
      explain: [
        ['Başabaş ROAS nedir?', 'Reklam harcamasının, siparişin bıraktığı katkı kârına tam eşit olduğu ROAS değeridir. Bu değerin altında reklam zarar ettirir, üzerinde kâr bırakır.'],
        ['Formül', 'Başabaş ROAS = satış fiyatı ÷ sipariş başına katkı kârı. Katkı kârı = satış fiyatı − ürün maliyeti − kargo − komisyon − diğer giderler.'],
        ['Örnek', '1.000 TL’ye satılan bir üründe 440 TL kalıyorsa başabaş ROAS 2,27’dir. Bir sipariş için en fazla 440 TL reklam harcayabilirsiniz.'],
      ],
      more: 'Daha fazlası',
    },
  };
  const LOCALE = { en: 'en-US', de: 'de-DE', tr: 'tr-TR' };
  const DEFAULT_CURRENCY = { en: 'USD', de: 'EUR', tr: 'TRY' };
  const DEFAULTS = { price: 100, cost: 45, shipping: 6, fee: 3, other: 2 };
  const ZERO_OK = new Set(['cost', 'shipping', 'fee', 'other']);

  const params = new URLSearchParams(location.search);
  const lang = T[params.get('lang')] ? params.get('lang') : (T[(navigator.language || 'en').slice(0, 2)] ? (navigator.language || 'en').slice(0, 2) : 'en');
  const t = T[lang];
  document.documentElement.lang = lang;
  document.title = t.title;

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  $('#title').textContent = t.title;
  $('#lead').textContent = t.lead;
  $('#form-title').textContent = t.form;
  $('#results-title').textContent = t.results;
  $('#note').textContent = t.note;
  $('#read-title').textContent = t.read;
  $('#explain').innerHTML = t.explain.map(([h, p]) => `<article><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('');
  const FOOT = {
    de: ['Open Source (MIT) von <a href="https://roasdigitall.com/de">Roas Digitall</a>, einer Performance-Marketing-Agentur. Lesen Sie den Leitfaden zum <a href="https://roasdigitall.com/de/was-ist-roas-in-der-welt-des-digitalen-marketings-wie-wird-er-berechnet-und-wie-kann-man-ihn-erhoehen/">ROAS im digitalen Marketing</a> oder die <a href="https://roasdigitall.com/de/tools/break-even-roas-rechner">vollständige Rechnerseite</a> und weitere <a href="https://roasdigitall.com/de/tools">E-Commerce-Rechner</a>.', 'Quellcode'],
    tr: ['<a href="https://roasdigitall.com">Roas Digitall</a> tarafından açık kaynak (MIT) olarak paylaşılan bir performans pazarlama aracıdır. <a href="https://roasdigitall.com/dijital-pazarlama-dunyasinda-roas-nedir-nasil-hesaplanir-nasil-artirilir/">Dijital pazarlamada ROAS</a> rehberini, <a href="https://roasdigitall.com/araclar/basabas-roas-hesaplayici">tam hesaplayıcı sayfasını</a> ve diğer <a href="https://roasdigitall.com/araclar">e-ticaret hesaplayıcılarını</a> inceleyin.', 'Kaynak kod'],
  };
  if (FOOT[lang]) $('footer p').innerHTML = FOOT[lang][0] + ' ' + FOOT[lang][1] + ': <a href="https://github.com/roasdigitall/break-even-roas-calculator">GitHub</a>.';
  document.querySelectorAll('[data-lang]').forEach((a) => { a.setAttribute('aria-current', a.dataset.lang === lang ? 'true' : 'false'); });

  const form = $('#calc');
  const currencies = ['USD', 'EUR', 'TRY'].map((c) => `<option value="${c}"${c === DEFAULT_CURRENCY[lang] ? ' selected' : ''}>${c}</option>`).join('');
  form.insertAdjacentHTML('beforeend',
    `<label>${esc(t.currency)}<select name="currency">${currencies}</select></label>` +
    Object.keys(DEFAULTS).map((k) =>
      `<label>${esc(t.fields[k])}<input name="${k}" type="number" inputmode="decimal" min="0" step="${k === 'fee' ? '0.1' : '1'}" value="${DEFAULTS[k]}" required></label>`).join(''));
  $('#outputs').innerHTML = Object.keys(t.out).map((k) => `<div class="card"><dt>${esc(t.out[k])}</dt><dd data-out="${k}">–</dd></div>`).join('');

  const verdict = $('#verdict');
  const num = (n) => parseFloat(String(form.elements[n].value).replace(',', '.'));

  function render() {
    const values = {};
    for (const k of Object.keys(DEFAULTS)) {
      const n = num(k);
      if (!Number.isFinite(n) || (ZERO_OK.has(k) ? n < 0 : n <= 0)) {
        document.querySelectorAll('[data-out]').forEach((el) => { el.textContent = '–'; });
        verdict.textContent = t.invalid; verdict.dataset.state = 'invalid';
        return;
      }
      values[k] = n;
    }
    const cur = form.elements.currency.value;
    const money2 = new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: cur, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ratio = new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const pct = new Intl.NumberFormat(LOCALE[lang], { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const r = calculate(values);
    const show = (k, text) => { $(`[data-out="${k}"]`).textContent = text; };
    show('profit', money2.format(r.profit));
    show('margin', pct.format(r.margin));
    show('breakeven', Number.isFinite(r.breakeven) ? ratio.format(r.breakeven) : '–');
    show('maxCpa', Number.isFinite(r.maxCpa) ? money2.format(r.maxCpa) : '–');
    verdict.textContent = r.ok ? t.ok : t.warn;
    verdict.dataset.state = r.ok ? 'ok' : 'warn';
  }
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', (e) => { e.preventDefault(); render(); });
  render();
})(typeof window !== 'undefined' ? window : globalThis);
