import { HTMLAttributes } from 'react';

interface IStamp extends HTMLAttributes<HTMLSpanElement> {
    color?: string;
}

// Perforations are white dots, so a stamp must sit on a white surface and its outer size must stay a
// multiple of 10px for the dots to line up with its edges.
const Stamp = ({ color = '#d4eefa', className = '', style, children, ...rest }: IStamp) => (
    <span
        className={`block shrink-0 p-[5px] ${className}`}
        style={{
            background: `radial-gradient(circle at 5px 5px, #fff 2.6px, ${color} 3px) -5px -5px / 10px 10px`,
            ...style,
        }}
        {...rest}
    >
        {children}
    </span>
);

export default Stamp;
