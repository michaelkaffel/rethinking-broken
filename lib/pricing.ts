// Display prices. Stripe is the source of truth for what is actually charged:
// when setting a sale price here, also create the matching Stripe Price and
// point STRIPE_PRICE_AUDIOBOOK at it in Netlify (and switch it back when the sale ends).

export type Price = {
    regular: number;
    sale: number | null; // null = no sale; badge and strikethrough are hidden
};

export const audiobookPrice: Price = {
    regular: 21.99,
    sale: 9.99, // approved Dec 2026; set back to null when the sale ends
};

export const isOnSale = (p: Price) => p.sale !== null && p.sale < p.regular;

export const currentPrice = (p: Price) => (isOnSale(p) ? p.sale! : p.regular);

export const formatUsd = (n: number) => `$${n.toFixed(2)}`;
