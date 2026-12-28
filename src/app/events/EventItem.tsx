import { pastEvents, upcomingEvents } from '@/_data/seed';
import GetInvolvedSection from '@/components/app/navigation/GetInvolve';
import { IEvent } from '@/utils/interfaces.util';
import {
    ArrowRightIcon,
    ArrowUpRightIcon,
    BuildingIcon,
    CalendarDaysIcon,
    MapPinIcon,
    PlusIcon,
    UserIcon,
    UsersIcon,
    VideoIcon,
} from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
import EventTile from './EventTile';
import PersonAvatar from './PersonAvatar';
import { eventPalette, eventThemes } from './eventTheme';

interface IEventData {
    data: IEvent;
}

type Action = { href: string; label: string; external: boolean } | null;

const ActionLink = ({
    action,
    className,
    children,
}: {
    action: Action;
    className: string;
    children: ReactNode;
}) => {
    if (!action) return null;
    return action.external ? (
        <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    ) : (
        <Link href={action.href} className={className}>
            {children}
        </Link>
    );
};

const SectionHeading = ({ id, title }: { id: string; title: string }) => (
    <h2
        id={id}
        className="m-0 mb-6 text-[clamp(28px,3.4vw,40px)] font-normal leading-[1.05] tracking-[-0.05em] sm:mb-8"
    >
        {title}
    </h2>
);

const paletteAt = (index: number) => eventPalette[index % eventPalette.length];
const brand = eventThemes.ONLINE;

const EventItem = ({ data }: IEventData) => {
    const {
        location,
        title,
        image,
        desc,
        alt,
        slug,
        status,
        day,
        month,
        dateLabel,
        time,
        format,
        cost,
        organiser,
        registerUrl,
        registerLabel,
        storySlug,
        expectTitle,
        topicsTitle,
        agendaTitle,
        speakersTitle,
        teamTitle,
        tags = [],
        content = [],
        expect = [],
        topics = [],
        agenda = [],
        speakers = [],
        team = [],
        results = [],
        finalists = [],
        partners = [],
        faqs = [],
    } = data;

    const isPast = status === 'past';
    const isOnline = format === 'Online';
    const when = dateLabel ?? `${day} ${month}`;
    const timeText = time && /\d/.test(time) ? time : null;

    const related = [...upcomingEvents, ...pastEvents]
        .filter((event) => event.slug !== slug)
        .sort((a, b) => Number(b.status === status) - Number(a.status === status))
        .slice(0, 3);

    const primaryAction: Action =
        !isPast && registerUrl
            ? { href: registerUrl, label: registerLabel ?? 'Register', external: true }
            : storySlug
              ? {
                    href: `/stories/${storySlug}`,
                    label: isPast ? 'Read the full story' : 'See last year\u2019s recap',
                    external: false,
                }
              : null;

    const ticketTitle = isPast ? 'This event has ended' : cost ?? 'Free';
    const sectionClass = 'mt-14 sm:mt-16';

    return (
        <div className="min-h-screen bg-white text-[#171817]">
            <section
                className="relative overflow-hidden bg-blue-100/30 px-3 py-10 sm:px-6 sm:py-20"
                aria-labelledby="article-title"
            >
                <div
                    className="pointer-events-none absolute inset-y-0 right-0 hidden w-[22%] bg-[radial-gradient(#19A9DE_3px,transparent_3px)] bg-[size:80px_80px] lg:block"
                    aria-hidden="true"
                />

                <div className="relative z-10 mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-3 sm:gap-4 lg:min-h-[460px] lg:grid-cols-[1fr_1.16fr]">
                    {/* Image: First on mobile */}
                    <div className="relative order-1 h-[260px] overflow-hidden rounded-lg bg-blue-200 sm:h-[380px] lg:order-2 lg:h-auto lg:min-h-[460px]">
                        <img src={image} alt={alt || title} className="size-full object-cover" />
                    </div>

                    {/* Event information */}
                    <div className="order-2 flex flex-col justify-between gap-[120px] rounded-lg bg-stone-200 p-6 pb-8 sm:gap-10 sm:p-8 lg:order-1 lg:p-10">
                        {tags.length > 0 && (
                            <div className="flex flex-wrap gap-3 sm:gap-2">
                                {tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-sm bg-black/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div>
                            <h1
                                id="article-title"
                                className="m-0 max-w-[480px] text-[clamp(36px,7vw,65px)] font-normal leading-[0.98] tracking-[-0.065em] sm:text-[clamp(43px,5vw,65px)]"
                            >
                                {title}
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_360px] lg:gap-16">
                <div className="min-w-0">
                    {/* Organiser */}
                    <div className={`flex flex-wrap items-center justify-between gap-4 rounded-lg p-4 sm:p-5 ${brand.soft}`}>
                        <div className="flex items-center gap-3">
                            <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5">
                                <img src="/blocks/yali-favicon.svg" alt="YALI Network Lagos" className="size-full object-contain" />
                            </span>
                            <div>
                                <p className="m-0 text-[13px] text-[#686562]">Organised by</p>
                                <p className="m-0 text-[17px] font-semibold leading-tight">
                                    {organiser ?? 'YALI Network Lagos'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* When and where */}
                    <div className="mt-10 grid gap-6 sm:grid-cols-2">
                        <div className="flex gap-4">
                            <span className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${brand.solid}`}>
                                <CalendarDaysIcon size={22} aria-hidden="true" />
                            </span>
                            <div>
                                <h2 className="m-0 text-[17px] font-semibold">Date and time</h2>
                                <p className="mt-1 text-[15px] leading-snug text-[#55514d]">{when}</p>
                                {time && <p className="mt-0.5 text-[15px] text-[#55514d]">{time}</p>}
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <span className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${brand.solid}`}>
                                {isOnline ? (
                                    <VideoIcon size={22} aria-hidden="true" />
                                ) : (
                                    <MapPinIcon size={22} aria-hidden="true" />
                                )}
                            </span>
                            <div>
                                <h2 className="m-0 text-[17px] font-semibold">Location</h2>
                                <p className="mt-1 text-[15px] leading-snug text-[#55514d]">
                                    {isOnline ? `Online event · ${location}` : location}
                                </p>
                                {!isOnline && (
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-1 inline-flex items-center gap-1 text-[15px] font-semibold text-[#2695bd] hover:underline"
                                    >
                                        Show map
                                        <ArrowUpRightIcon size={15} aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    <article aria-labelledby="about-event-title" className={sectionClass}>
                        <SectionHeading id="about-event-title" title="About this event" />
                        <div className="space-y-5">
                            {content.length > 0 ? (
                                content.map((paragraph, index) => (
                                    <p key={index} className="text-[17px] leading-[1.8] text-[#55514d]">
                                        {paragraph}
                                    </p>
                                ))
                            ) : (
                                <p className="text-[17px] leading-[1.8] text-[#55514d]">{desc}</p>
                            )}
                        </div>
                    </article>

                    {results.length > 0 && (
                        <section aria-labelledby="results-title" className={sectionClass}>
                            <SectionHeading id="results-title" title="And the winners are" />
                            <ol className="grid gap-3 sm:grid-cols-3">
                                {results.map((result, index) => (
                                    <li
                                        key={result.name}
                                        className={`flex min-h-[190px] flex-col justify-between rounded-lg p-6 ${
                                            ['bg-[#fff21f] text-[#171817]', 'bg-[#16ABDF] text-white', 'bg-[#f85c27] text-white'][
                                                index % 3
                                            ]
                                        }`}
                                    >
                                        <span className="text-[clamp(44px,5vw,60px)] leading-none tracking-[-0.06em]">
                                            {result.place}
                                        </span>
                                        <span>
                                            <span className="block text-xl font-semibold leading-tight tracking-[-0.02em]">
                                                {result.name}
                                            </span>
                                            {result.note && (
                                                <span className="mt-1 block text-[14px] opacity-85">{result.note}</span>
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                            {finalists.length > 0 && (
                                <div className="mt-6 rounded-lg bg-[#ece8ff] p-5">
                                    <p className="m-0 mb-3 text-[15px] font-semibold">
                                        Top {finalists.length}: scholarships to Youniverse Business School
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {finalists.map((name) => (
                                            <li key={name} className="rounded-full bg-white px-4 py-2 text-[15px]">
                                                {name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </section>
                    )}

                    {expect.length > 0 && (
                        <section aria-labelledby="expect-title" className={sectionClass}>
                            <SectionHeading id="expect-title" title={expectTitle ?? 'What to expect'} />
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {expect.map((item, index) => {
                                    const colour = paletteAt(index);
                                    return (
                                        <li key={item.title} className={`rounded-lg p-5 sm:p-6 ${colour.soft}`}>
                                            <span
                                                className={`flex size-10 items-center justify-center rounded-full text-[15px] font-semibold ${colour.solid}`}
                                            >
                                                {index + 1}
                                            </span>
                                            <span className="mt-4 block text-xl leading-tight tracking-[-0.03em]">
                                                {item.title}
                                            </span>
                                            <span className="mt-2 block text-[15px] leading-[1.6] text-[#55514d]">
                                                {item.description}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    )}

                    {agenda.length > 0 && (
                        <section aria-labelledby="agenda-title" className={sectionClass}>
                            <SectionHeading id="agenda-title" title={agendaTitle ?? 'Programme'} />
                            <ol className="relative">
                                {agenda.map((session, index) => {
                                    const colour = paletteAt(index);
                                    return (
                                        <li key={session.title} className="flex gap-5 pb-8 last:pb-0">
                                            <span
                                                className={`flex size-11 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${colour.solid}`}
                                            >
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <div className={`flex-1 rounded-lg p-5 ${colour.soft}`}>
                                                {session.time && (
                                                    <p className="m-0 mb-1 text-[14px] font-semibold text-[#d6481a]">
                                                        {session.time}
                                                    </p>
                                                )}
                                                <p className="m-0 text-lg leading-tight tracking-[-0.02em] sm:text-xl">
                                                    {session.title}
                                                </p>
                                                {session.description && (
                                                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[#55514d]">
                                                        {session.description}
                                                    </p>
                                                )}
                                                {session.who && (
                                                    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[14px]">
                                                        <UserIcon size={14} aria-hidden="true" />
                                                        {session.who}
                                                    </p>
                                                )}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </section>
                    )}

                    {speakers.length > 0 && (
                        <section aria-labelledby="speakers-title" className={sectionClass}>
                            <SectionHeading id="speakers-title" title={speakersTitle ?? 'Speakers'} />
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {speakers.map((person, index) => (
                                    <li
                                        key={person.name}
                                        className={`flex items-center gap-4 rounded-lg p-5 ${paletteAt(index + 2).soft}`}
                                    >
                                        <PersonAvatar person={person} index={index} />
                                        <span>
                                            <span className="block text-lg font-semibold leading-tight tracking-[-0.02em]">
                                                {person.name}
                                            </span>
                                            <span className="mt-1 block text-[14px] leading-snug text-[#55514d]">
                                                {person.role}
                                            </span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {team.length > 0 && (
                        <section aria-labelledby="team-title" className={sectionClass}>
                            <SectionHeading id="team-title" title={teamTitle ?? 'The team'} />
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-5">
                                {team.map((person, index) => (
                                    <li key={person.name} className="flex flex-col items-center text-center">
                                        <PersonAvatar person={person} index={index + 1} />
                                        <span className="mt-3 block text-[15px] font-semibold leading-tight">
                                            {person.name}
                                        </span>
                                        <span className="mt-1 block text-[13px] leading-snug text-[#686562]">
                                            {person.role}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {topics.length > 0 && (
                        <section aria-labelledby="topics-title" className={sectionClass}>
                            <SectionHeading id="topics-title" title={topicsTitle ?? 'Topics'} />
                            <ul className="flex flex-wrap gap-2.5">
                                {topics.map((topic, index) => (
                                    <li
                                        key={topic}
                                        className={`rounded-full px-4 py-2.5 text-[15px] ${paletteAt(index).soft}`}
                                    >
                                        {topic}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {partners.length > 0 && (
                        <section aria-labelledby="partners-title" className={sectionClass}>
                            <SectionHeading id="partners-title" title="Delivered with" />
                            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {partners.map((partner) => (
                                    <li
                                        key={partner}
                                        className="flex min-h-[92px] items-center justify-center rounded-lg border border-[#e4e0df] p-4 text-center text-[15px] font-semibold leading-snug"
                                    >
                                        {partner}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {faqs.length > 0 && (
                        <section aria-labelledby="event-faqs-title" className={sectionClass}>
                            <SectionHeading id="event-faqs-title" title="Frequently asked questions" />
                            <div className={`divide-y divide-black/10 rounded-lg ${brand.soft}`}>
                                {faqs.map((faq) => (
                                    <details key={faq.question} name="event-faqs" className="group p-5 sm:p-6">
                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg leading-tight tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                                            {faq.question}
                                            <span
                                                className={`flex size-8 shrink-0 items-center justify-center rounded-full ${brand.solid}`}
                                            >
                                                <PlusIcon
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="transition-transform group-open:rotate-45"
                                                />
                                            </span>
                                        </summary>
                                        <p className="mt-3 text-[15px] leading-[1.7] text-[#55514d] sm:text-base">
                                            {faq.answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Ticket card */}
                <aside aria-label="Event details" className="hidden lg:block">
                    <div className="sticky top-28 overflow-hidden rounded-lg border border-[#e4e0df] bg-white shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
                        <div className="p-6">
                            <p className="m-0 text-[26px] leading-tight tracking-[-0.04em]">{ticketTitle}</p>
                            <p className="mt-2 text-[15px] text-[#686562]">
                                {when}
                                {timeText ? ` · ${timeText}` : ''}
                            </p>
                            <ActionLink
                                action={primaryAction}
                                className={`mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm text-[16px] font-semibold transition-transform hover:-translate-y-0.5 ${brand.solid}`}
                            >
                                {primaryAction?.label}
                                {primaryAction?.external ? (
                                    <ArrowUpRightIcon size={18} aria-hidden="true" />
                                ) : (
                                    <ArrowRightIcon size={18} aria-hidden="true" />
                                )}
                            </ActionLink>
                            <dl className="mt-6 flex flex-col gap-3 border-t border-[#e4e0df] pt-5 text-[14px]">
                                <div className="flex items-start gap-3">
                                    <MapPinIcon size={17} className="mt-0.5 shrink-0 text-[#7d7976]" aria-hidden="true" />
                                    <div>
                                        <dt className="sr-only">Location</dt>
                                        <dd className="m-0">{location}</dd>
                                    </div>
                                </div>
                                {format && (
                                    <div className="flex items-start gap-3">
                                        <UsersIcon size={17} className="mt-0.5 shrink-0 text-[#7d7976]" aria-hidden="true" />
                                        <div>
                                            <dt className="sr-only">Format</dt>
                                            <dd className="m-0">{format}</dd>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-start gap-3">
                                    <BuildingIcon size={17} className="mt-0.5 shrink-0 text-[#7d7976]" aria-hidden="true" />
                                    <div>
                                        <dt className="sr-only">Organiser</dt>
                                        <dd className="m-0">{organiser ?? 'YALI Network Lagos'}</dd>
                                    </div>
                                </div>
                            </dl>
                        </div>
                    </div>
                </aside>
            </div>

            {related.length > 0 && (
                <section aria-labelledby="related-events-title" className="mt-6 bg-stone-100 px-5 py-14 sm:px-8 sm:py-20">
                    <div className="mx-auto max-w-[1200px]">
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <h2
                                id="related-events-title"
                                className="m-0 text-[clamp(28px,3.4vw,40px)] font-normal leading-[1.05] tracking-[-0.05em]"
                            >
                                More from YALI Network Lagos
                            </h2>
                            <Link href="/events" className="inline-flex items-center gap-2 text-[15px] font-semibold">
                                All events
                                <ArrowRightIcon size={16} aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((event) => (
                                <EventTile key={event.slug} data={event} tone="stone" />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <GetInvolvedSection />

        </div>
    );
};

export default EventItem;
