import { IEvent } from '@/utils/interfaces.util';
import { ArrowRightIcon, ArrowUpRightIcon, CalendarDaysIcon, MapPinIcon } from 'lucide-react';
import Link from 'next/link';
import EventTile from './EventTile';
import { themeFor } from './eventTheme';

interface IUpcomingEventList {
    events: IEvent[];
}

const FeaturedEvent = ({ event }: { event: IEvent }) => {
    const theme = themeFor(event.type);
    const isYellow = event.type === 'FACE2FACE';

    return (
        <article className="mb-14 grid overflow-hidden rounded-3xl lg:grid-cols-[1.15fr_1fr]">
            <div className="relative h-[260px] sm:h-[360px] lg:h-auto lg:min-h-[420px]">
                <img
                    src={event.image ?? '/images/blocks/yali-impact.jpeg'}
                    alt={event.alt || event.title}
                    className="absolute inset-0 size-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#171817]">
                    Up next
                </span>
            </div>
            <div className={`flex flex-col justify-between gap-10 p-6 sm:p-10 ${theme.solid}`}>
                <div>
                    <p className="m-0 text-[15px] font-semibold opacity-80">{theme.label}</p>
                    <h3 className="mt-3 text-[clamp(34px,4vw,54px)] font-normal leading-[1] tracking-[-0.055em]">
                        {event.title}
                    </h3>
                    <p className="mt-5 max-w-md text-[17px] leading-[1.5] opacity-90">{event.description}</p>
                </div>
                <div>
                    <ul className="mb-7 flex flex-col gap-2 text-[16px]">
                        <li className="flex items-center gap-2.5">
                            <CalendarDaysIcon size={18} aria-hidden="true" />
                            {event.dateLabel}
                        </li>
                        <li className="flex items-center gap-2.5">
                            <MapPinIcon size={18} aria-hidden="true" />
                            {event.location}
                        </li>
                    </ul>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={`/events/${event.slug}`}
                            className={`inline-flex min-h-[48px] items-center gap-2 rounded-sm px-6 text-[15px] font-semibold transition-transform hover:-translate-y-0.5 ${
                                isYellow ? 'bg-[#171817] text-white' : 'bg-white text-[#171817]'
                            }`}
                        >
                            View event
                            <ArrowRightIcon size={17} aria-hidden="true" />
                        </Link>
                        {event.registerUrl && (
                            <a
                                href={event.registerUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex min-h-[48px] items-center gap-2 rounded-sm border px-6 text-[15px] font-semibold ${
                                    isYellow ? 'border-[#171817]' : 'border-white/70'
                                }`}
                            >
                                {event.registerLabel ?? 'Register'}
                                <ArrowUpRightIcon size={17} aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
};

const UpcomingEventList = ({ events }: IUpcomingEventList) => {
    const [featured, ...rest] = events;

    return (
        <section
            className="bg-white px-5 py-14 text-[#171817] sm:px-8 sm:py-20 lg:py-24"
            aria-labelledby="upcoming-events-title"
        >
            <div className="mx-auto max-w-[1200px]">
                <div className="mb-10">
                    <h2
                        id="upcoming-events-title"
                        className="m-0 text-[clamp(32px,4vw,52px)] font-normal leading-[1.02] tracking-[-0.055em]"
                    >
                        Upcoming in Lagos
                    </h2>
                    <p className="mt-3 max-w-xl text-[17px] leading-[1.5] text-[#686562]">
                        Dates go out on our socials first. Follow along so you don&rsquo;t miss the next one.
                    </p>
                </div>

                {featured ? (
                    <>
                        <FeaturedEvent event={featured} />
                        {rest.length > 0 && (
                            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                                {rest.map((event) => (
                                    <EventTile key={event.slug} data={event} />
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="rounded-3xl bg-stone-100 px-6 py-14 text-center">
                        <p className="m-0 text-xl tracking-[-0.02em]">Nothing scheduled yet.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default UpcomingEventList;
