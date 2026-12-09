interface Props {
    className?: string; // size overrides, e.g. 'w-24 h-24 text-base'
    position?: string; // placement within the image container, e.g. 'top-3 left-3'
}

// Seal outline: alternating outer/inner radius points around a circle (viewBox 0–100).
const POINTS = 40;
const OUTER = 50;
const INNER = 44;
const sealPath = Array.from({ length: POINTS * 2 }, (_, i) => {
    const r = i % 2 === 0 ? OUTER : INNER;
    const angle = (Math.PI * i) / POINTS - Math.PI / 2;
    return `${(50 + r * Math.cos(angle)).toFixed(2)},${(50 + r * Math.sin(angle)).toFixed(2)}`;
}).join(' ');

const SaleBadge = ({ className = 'w-20 h-20 text-sm', position = 'top-3 right-3' }: Props) => {
    return (
        <span
            className={`absolute ${position} z-10 flex items-center justify-center text-black font-heading font-bold tracking-widest drop-shadow-lg ${className}`}
        >
            <svg viewBox='0 0 100 100' aria-hidden='true' className='absolute inset-0 w-full h-full text-brand-yellow'>
                <polygon points={sealPath} fill='currentColor' />
            </svg>
            <span className='relative'>SALE</span>
        </span>
    );
};

export default SaleBadge;
