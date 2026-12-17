# Break-even ROAS calculator

A small, dependency-free calculator that answers one question: **at what ROAS do my ads stop losing money?**

Enter the selling price and what one order costs you (product, shipping, payment and platform fees, other costs). It returns the contribution profit per order, the contribution margin, the break-even ROAS and the maximum you can spend on ads to win one order.

Works in English, German and Turkish (`?lang=en`, `?lang=de`, `?lang=tr`). Everything runs in your browser; nothing is sent anywhere.

**Live version:** https://roasdigitall.github.io/break-even-roas-calculator/

## The formula

```
contribution profit = price - product cost - shipping - (price x fee %) - other costs
break-even ROAS     = price / contribution profit
max ad cost / order = contribution profit
```

Example: a product sold for 100 that leaves 44 after costs has a break-even ROAS of 100 / 44 = **2.27**. A campaign running above 2.27 earns contribution profit on each order; below it, the ads lose money. If the contribution profit is zero or negative, no ROAS can break even and the price or costs need review first.

ROAS here is revenue divided by ad spend, measured on the same orders. It says nothing about customer lifetime value, returns or attribution differences between platforms.

## Use it

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

To use the maths in your own code:

```js
const { calculate } = require('./calc.js');
calculate({ price: 1000, cost: 450, shipping: 60, fee: 3, other: 20 });
// { ok: true, profit: 440, margin: 0.44, breakeven: 2.2727..., maxCpa: 440 }
```

## Test

```bash
node test.js
```

## Learn more

- [What is ROAS in digital marketing, how is it calculated and how can it be improved?](https://roasdigitall.com/en/what-is-roas-in-the-world-of-digital-marketing-how-is-it-calculated-and-how-can-it-be-improved/)
- [Break-even ROAS calculator with a worked explanation](https://roasdigitall.com/en/tools/break-even-roas-calculator)
- [More e-commerce and advertising calculators](https://roasdigitall.com/en/tools) (customer acquisition cost, ad budget, platform cost)

Made by [Roas Digitall](https://roasdigitall.com/en), a performance marketing agency.

## License

[MIT](LICENSE)
