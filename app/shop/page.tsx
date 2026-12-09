import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SaleBadge from '@/components/SaleBadge';
import PriceTag from '@/components/PriceTag';
import { type Price, audiobookPrice, isOnSale } from '@/lib/pricing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Shop',
    description: 'Buy Rethinking Broken by Owl — paperback, hardcover, eBook PDF, or audiobook ZIP download.',
    alternates: {
        canonical: '/shop',
    },
    openGraph: {
        title: 'Shop — Rethinking Broken',
        description: 'Buy Rethinking Broken by Owl. Choose your format.',
        url: '/shop'
    }

}

type Product = {
    id: string;
    title: string;
    subtitle: string;
    price: string;
    pricing?: Price; // structured price — enables sale badge + strikethrough
    image: string;
    alt: string;
};

const products: Product[] = [
    {
        id: "book",
        title: "Rethinking Broken",
        subtitle: "Paperback / Hardcover",
        price: "from $19.99",
        image: "/book-cover.png",
        alt: "Rethinking Broken book cover",
    },
    {
        id: "ebook",
        title: "Rethinking Broken",
        subtitle: "eBook — PDF",
        price: "$14.99",
        image: "/ebook-cover.png",
        alt: "Rethinking Broken eBook",
    },
    {
        id: "audiobook",
        title: "Rethinking Broken",
        subtitle: "Audiobook",
        price: "$21.99",
        pricing: audiobookPrice,
        image: "/audiobook-cover.png",
        alt: "Rethinking Broken Audiobook",
    },
];

const ShopPage = () => {
    return (
        <>
            <div className='fixed inset-0 -z-10 bg-brand-dark-red speckled' />

            <main>
                <Nav />

                <div className='relative mt-10 z-10 w-full h-64 overflow-hidden'>
                            <Image 
                                src='/hero-banner.png'
                                alt='Rethinking Broken bookstore'
                                fill
                                className='object-cover object-top'
                                priority
                                sizes='100vw'
                            />
                            <div className='absolute inset-0 bg-black/30 flex items-center justify-center'>
                                <h1 className='font-heading text-5xl text-brand-yellow tracking-wide'>
                                    The Bookstore
                                </h1>
                            </div>
                        </div>

                <section className='relative z-10 py-20 px-8 lg:px-16'>
                    <div className='max-w-7xl mx-auto'>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                            {products.map((p) => (
                                <div
                                    key={p.id}
                                    className='flex flex-col bg-text-gold/10 rounded p-2'
                                >

                                    <Link href={`/shop/${p.id}`} className='relative w-full aspect-3/4 overflow-hidden block'>

                                        {p.pricing && isOnSale(p.pricing) && <SaleBadge />}

                                        <Image 
                                            src={p.image}
                                            alt={p.alt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className='object-cover transition-transform duration-500 hover:scale-105'
                                            priority={p.id === 'book'}
                                            loading={p.id === 'book' ? undefined : 'eager'}
                                        />
                                    </Link>

                                    <div className='p-5 flex flex-col flex-1'>
                                        <h2 className='font-heading text-lg text-text-light tracking-wide'>
                                            {p.title}
                                        </h2>
                                        <p className='font-body text-text-light/50 text-sm mt-1 mb-4'>
                                            {p.subtitle}
                                        </p>

                                        <div className='flex items-center justify-between mt-auto'>
                                            {p.pricing ? (
                                                <PriceTag price={p.pricing} className='text-lg' />
                                            ) : (
                                                <span className='font-heading text-brand-yellow text-lg'>
                                                    {p.price}
                                                </span>
                                            )}
                                            <Link
                                                href={`/shop/${p.id}`}
                                                className='px-5 py-2 border border-text-gold/40 font-heading text-xs font-bold tracking-widest text-text-gold hover:bg-brand-yellow hover:text-black hover:border-brand-yellow transition-colors duration-200'
                                            >
                                                Details
                                            </Link>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Footer />
            </main>
        </>
    );
};

export default ShopPage