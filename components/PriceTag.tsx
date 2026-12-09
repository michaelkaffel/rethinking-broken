import { type Price, isOnSale, formatUsd } from '@/lib/pricing';

interface Props {
    price: Price;
    className?: string; // size/spacing for the current price, e.g. 'text-lg' or 'text-3xl'
}

const PriceTag = ({ price, className = '' }: Props) => {
    if (!isOnSale(price)) {
        return (
            <span className={`font-heading text-brand-yellow ${className}`}>
                {formatUsd(price.regular)}
            </span>
        );
    }

    return (
        <span className={`font-heading inline-flex items-baseline gap-3 ${className}`}>
            <span className='sr-only'>Was {formatUsd(price.regular)}, now {formatUsd(price.sale!)}</span>
            <s aria-hidden='true' className='text-text-light/40 text-[0.7em] decoration-brand-red decoration-2'>
                {formatUsd(price.regular)}
            </s>
            <span aria-hidden='true' className='text-brand-yellow'>
                {formatUsd(price.sale!)}
            </span>
        </span>
    );
};

export default PriceTag;
