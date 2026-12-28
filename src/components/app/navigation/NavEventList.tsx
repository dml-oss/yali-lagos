'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon, MapPinIcon } from 'lucide-react';

import { upcomingEvents } from '@/_data/seed';
import { siteConfig } from '@/_data/site-config';
import { themeFor } from '@/app/events/eventTheme';
import { cx } from '@/lib/utils';

interface INavEventList {
    theme?: 'light' | 'dark';
    onNavigate?: () => void;
}

export function NavEventList({ theme = 'light', onNavigate }: INavEventList) {
    const isDark = theme === 'dark';

    return (
        <div className="w-full">
            <p
                className={cx(
                    'mb-3 px-2 text-xs font-semibold tracking-wider uppercase',
                    isDark ? 'text-white/60' : 'text-stone-500',
                )}
            >
                Upcoming events
            </p>

            <ul className="space-y-1">
                {upcomingEvents.map((event) => {
                    const eventTheme = themeFor(event.type);
                    const hasDate = /\d/.test(event.day);

                    return (
                        <li key={event.slug}>
                            <Link
                                href={`/events/${event.slug}`}
                                onClick={onNavigate}
                                className={cx(
                                    'group grid grid-cols-[52px_1fr_56px] items-center gap-3 rounded-lg p-2 transition-colors',
                                    isDark ? 'hover:bg-white/5' : 'hover:bg-stone-50',
                                )}
                            >
                                <span
                                    className={cx(
                                        'flex h-14 flex-col items-center justify-center rounded-lg leading-none',
                                        eventTheme.solid,
                                    )}
                                >
                                    <span className="text-[10px] font-semibold tracking-[0.14em] opacity-80">
                                        {event.month}
                                    </span>
                                    <span className="mt-1 text-[20px] tracking-[-0.06em]">
                                        {hasDate ? event.day : 'TBA'}
                                    </span>
                                </span>

                                <span className="min-w-0">
                                    <span
                                        className={cx(
                                            'block truncate text-[15px] font-semibold leading-tight',
                                            isDark ? 'text-white' : 'text-[#171817]',
                                        )}
                                    >
                                        {event.title}
                                    </span>
                                    <span
                                        className={cx(
                                            'mt-1 flex items-center gap-1.5 text-[13px]',
                                            isDark ? 'text-white/60' : 'text-stone-500',
                                        )}
                                    >
                                        <span className="truncate">{eventTheme.label}</span>
                                        <span aria-hidden="true">·</span>
                                        <MapPinIcon size={12} aria-hidden="true" className="shrink-0" />
                                        <span className="truncate">{event.location}</span>
                                    </span>
                                </span>

                                <span className="relative size-14 overflow-hidden rounded-lg bg-stone-200">
                                    <Image
                                        src={event.image ?? '/images/blocks/yali-impact.jpeg'}
                                        alt=""
                                        fill
                                        sizes="56px"
                                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <Link
                href={siteConfig.baseLinks.events}
                onClick={onNavigate}
                className={cx(
                    'group mt-3 flex h-11 items-center justify-between rounded-sm px-4 text-sm font-semibold transition-colors',
                    isDark
                        ? 'bg-white text-[#171817] hover:bg-[#fff21f]'
                        : 'bg-[#15150d] text-white hover:bg-[#2aaae0]',
                )}
            >
                View all events
                <ArrowRightIcon size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
        </div>
    );
}
