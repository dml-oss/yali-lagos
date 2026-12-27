import { IEvent } from '@/utils/interfaces.util';
import { ArrowUpRightIcon, MapPinIcon } from 'lucide-react';
import Link from 'next/link';
import { themeFor } from './eventTheme';

interface IEventTile {
    data: IEvent;
    tone?: 'light' | 'dark' | 'stone' | 'warm';
}

const notchColours = {
    light: 'bg-white',
    dark: 'bg-[#15150d]',
    stone: 'bg-stone-100',
    warm: 'bg-[#f5f0f0]',
};

const EventTile = ({ data, tone = 'light' }: IEventTile) => {
    const { slug, title, description, image, alt, type, month, day, location, cost, status } = data;
    const theme = themeFor(type);
    const isPast = status === 'past';
    const hasDate = /\d/.test(day);
    const notch = notchColours[tone];

    return (
        <Link
            href={`/events/${slug}`}
            className="group flex h-full flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16ABDF]"
        >
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-[#dce0e8]">
                <img
                    src={image ?? '/images/blocks/yali-impact.jpeg'}
                    alt={alt || title}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-white px-2.5 py-1 text-[12px] font-semibold text-[#171817]">
                    {theme.label}
                </span>
                <span className="absolute right-3 top-3 rounded-sm bg-[#15150d] px-2.5 py-1 text-[12px] font-semibold text-white">
                    {isPast ? 'Recap' : cost ?? 'Free'}
                </span>
            </div>

            <div className={`relative flex flex-1 flex-col rounded-b-2xl px-5 pb-5 pt-7 ${theme.solid}`}>
                <span className={`absolute -left-3 -top-3 size-6 rounded-full ${notch}`} aria-hidden="true" />
                <span className={`absolute -right-3 -top-3 size-6 rounded-full ${notch}`} aria-hidden="true" />
                <span
                    className="absolute inset-x-5 top-0 border-t-2 border-dashed border-current opacity-25"
                    aria-hidden="true"
                />

                <div className="flex items-stretch gap-4">
                    <div className="flex w-[64px] shrink-0 flex-col justify-center leading-none">
                        <span className="text-[12px] font-semibold tracking-[0.16em] opacity-75">{month}</span>
                        <span className="mt-1.5 text-[44px] tracking-[-0.07em]">{hasDate ? day : 'TBA'}</span>
                    </div>
                    <span className="w-px shrink-0 bg-current opacity-20" aria-hidden="true" />
                    <div className="min-w-0 self-center">
                        <h3 className="m-0 text-[22px] font-normal leading-[1.05] tracking-[-0.045em]">{title}</h3>
                        <p className="mt-2 flex items-center gap-1.5 text-[14px] opacity-80">
                            <MapPinIcon size={14} aria-hidden="true" className="shrink-0" />
                            <span className="truncate">{location}</span>
                        </p>
                    </div>
                </div>

                <p className="mt-5 line-clamp-2 text-[15px] leading-[1.5] opacity-85">{description}</p>

                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    <p className="m-0 text-[13px] font-semibold opacity-80">
                        {isPast ? 'See the recap' : 'Get the details'}
                    </p>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-white text-[#171817] transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRightIcon size={20} aria-hidden="true" />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default EventTile;
