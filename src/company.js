// Confirmed portfolio facts, approved for publication by the owner on 1 December 2026.
export const company = {
  name: "ThermaStencil",
  domain: "thermastencil.com",
  email: "hello@thermastencil.com",
  country: "Czechia",
  address: "Patočkova 2386/85\n169 00  Praha\nCZECHIA",
  annualPrice: 60000,
  currency: "CZK",
  locale: "cs-CZ",
  funding: {
    investor: "RedQueen Fund",
    investorUrl: "https://redqueenfund.com",
    amount: 775000,
    currency: "USD",
    date: "2026-07-09",
    dateLabel: "9. 7. 2026",
    articlePath: "/news/redqueen-fund-investment",
  },
};
export const priceLabel =
  new Intl.NumberFormat(company.locale, {
    maximumFractionDigits: 0,
  }).format(company.annualPrice) + " CZK";
