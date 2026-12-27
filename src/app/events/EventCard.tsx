import { IEvent } from '@/utils/interfaces.util';
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import Link from 'next/link';
import PersonAvatar from './PersonAvatar';

interface IEventData {
    data: IEvent;
}

const EventCard = ({ data }: IEventData) => {
    const {
        month,
        day,
        type,
        location,
        title,
        description,
        accent,
        slug,
        time,
        status,
        topics = [],
        highlights = [],
        speakers = [],
    } = data;

    const isPast = status === 'past';
    const highlight = highlights[0];

    return (
        <Link
            href={slug ? `/events/${slug}` : '#event'}
            className="group grid min-h-[164px] grid-cols-[92px_1fr] gap-6 rounded-xl border border-[#e4e0df] bg-white hover:bg-blue-200 transition-colors p-6 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171817] max-sm:grid-cols-[76px_1fr] max-sm:gap-4 max-sm:p-4"
        >
            <time className="flex h-[92px] flex-col items-center justify-center rounded-lg bg-[#15150d] text-white max-sm:h-[76px]">
                <span className=" text-[13px] tracking-[0.15em] text-[#fff21f]">
                    {month}
                </span>

                <span className=" text-[35px] leading-none tracking-[-0.06em]">
                    {day}
                </span>
            </time>

            <div className="flex min-w-0 flex-col justify-center gap-2">
                <div className="flex flex-wrap items-center gap-3">
                    <span
                        className={`rounded-md px-3 py-1.5 text-[13px] font-semibold tracking-[0.08em] ${accent}`}
                    >
                        {type}
                    </span>
                    <span className="text-[18px] text-[#7d7976]">
                        {location}
                    </span>
                    {time && (
                        <span className="inline-flex items-center gap-1.5 text-[15px] text-[#7d7976]">
                            <ClockIcon size={14} aria-hidden="true" />
                            {time}
                        </span>
                    )}
                </div>

                <h2 className="m-0 text-[clamp(21px,1.6vw,28px)] font-normal leading-tight tracking-[-0.045em] text-[#171817]">
                    {title}
                </h2>

                <p className="m-0 text-[17px] leading-[1.3] text-[#686562]">
                    {description}
                </p>

                {topics.length > 0 && (
                    <ul className="mt-1 flex flex-wrap gap-2" aria-label="Topics">
                        {topics.slice(0, 3).map((topic) => (
                            <li
                                key={topic}
                                className="rounded-md bg-stone-100 px-2.5 py-1 text-[13px] text-[#55514d]"
                            >
                                {topic}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e0df] pt-3">
                    {highlight ? (
                        <p className="m-0 text-[15px] text-[#55514d]">
                            <span className="mr-1.5 text-[22px] leading-none tracking-[-0.04em] text-[#171817]">
                                {highlight.value}
                            </span>
                            {highlight.label}
                        </p>
                    ) : speakers.length > 0 ? (
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                                {speakers.slice(0, 3).map((person, index) => (
                                    <PersonAvatar key={person.name} person={person} index={index} size="sm" />
                                ))}
                            </div>
                            <span className="text-[15px] text-[#55514d]">
                                {speakers.length === 1 ? speakers[0].name : `${speakers.length} facilitators`}
                            </span>
                        </div>
                    ) : (
                        <span className="text-[15px] text-[#55514d]">
                            {isPast ? 'Recap available' : 'Free to attend'}
                        </span>
                    )}

                    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#171817]">
                        {isPast ? 'Read recap' : 'View details'}
                        <ArrowRightIcon
                            size={16}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;
