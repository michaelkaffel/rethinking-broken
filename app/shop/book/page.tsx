import type { Metadata } from 'next';
import BookContent from '@/components/BookContent';

export const metadata: Metadata = {
    title: 'Book',
    description:     'Rethinking Broken in paperback ($19.99) or hardcover ($28.99) by Owl. Ships anywhere in the US.',
    alternates: {
        canonical: '/shop/book',
    },
    openGraph: {
        title: 'Book — Rethinking Broken',
        description: 'Paperback $19.99 · Hardcover $28.99. Ships US-wide.',
        url: '/shop/book',
    },
}

const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Product",
            "@id": "https://rethinkingbroken.com/shop/book#paperback",
            "name": "Rethinking Broken — Paperback",
            "image": "https://rethinkingbroken.com/book-cover.png",
            "description": "Rethinking Broken by Owl — paperback edition. A raw, unflinching exploration of childhood trauma and resilience.",
            "brand": { "@type": "Brand", "name": "Owl Medicine" },
            "additionalProperty": {
                "@type": "PropertyValue",
                "propertyID": "ISBN-13",
                "value": "979-8988485612"
            },
            "offers": {
                "@type": "Offer",
                "url": "https://rethinkingbroken.com/shop/book",
                "priceCurrency": "USD",
                "price": "19.99",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                "shippingDetails": {
                    "@type": "OfferShippingDetails",
                    "shippingRate": {
                        "@type": "MonetaryAmount",
                        "value": "4.99",
                        "currency": "USD"
                    },
                    "shippingDestination": {
                        "@type": "DefinedRegion",
                        "addressCountry": "US"
                    },
                    "deliveryTime": {
                        "@type": "ShippingDeliveryTime",
                        "handlingTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 0,
                            "maxValue": 1,
                            "unitCode": "d"
                        },
                        "transitTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 3,
                            "maxValue": 5,
                            "unitCode": "d"
                        }
                    }
                }
            }
        },
        {
            "@type": "Product",
            "@id": "https://rethinkingbroken.com/shop/book#hardcover",
            "name": "Rethinking Broken — Hardcover",
            "image": "https://rethinkingbroken.com/book-cover.png",
            "description": "Rethinking Broken by Owl — hardcover edition. A raw, unflinching exploration of childhood trauma and resilience.",
            "brand": { "@type": "Brand", "name": "Owl Medicine" },
            "additionalProperty": {
                "@type": "PropertyValue",
                "propertyID": "ISBN-13",
                "value": "979-8988485636"
            },
            "offers": {
                "@type": "Offer",
                "url": "https://rethinkingbroken.com/shop/book",
                "priceCurrency": "USD",
                "price": "28.99",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                "shippingDetails": {
                    "@type": "OfferShippingDetails",
                    "shippingRate": {
                        "@type": "MonetaryAmount",
                        "value": "4.99",
                        "currency": "USD"
                    },
                    "shippingDestination": {
                        "@type": "DefinedRegion",
                        "addressCountry": "US"
                    },
                    "deliveryTime": {
                        "@type": "ShippingDeliveryTime",
                        "handlingTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 0,
                            "maxValue": 1,
                            "unitCode": "d"
                        },
                        "transitTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 3,
                            "maxValue": 5,
                            "unitCode": "d"
                        }
                    }
                }
            }
        }
    ]
};

const BookPage = () => (
    <>
        <script 
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
        <BookContent />
    </>
)

export default BookPage;