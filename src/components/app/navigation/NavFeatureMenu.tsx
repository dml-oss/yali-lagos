'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';

import type { NavDropdownItem } from '@/utils/interfaces.util';
import { cx } from '@/lib/utils';

interface INavFeatureMenu {
    items: NavDropdownItem[];
    theme?: 'light' | 'dark';
    onNavigate?: () => void;
}

const linkProps = (item: NavDropdownItem) =>
    item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export function NavFeatureMenu({
    items,
    theme = 'light',
    onNavigate,
}: INavFeatureMenu) {
    const isDark = theme === 'dark';
    const [featured, ...rest] = items;

    if (!featured) return null;

    const FeaturedArrow = featured.external ? ArrowUpRightIcon : ArrowRightIcon;

    return (
        <div
            className={cx(
                'grid w-full gap-3',
                !isDark && 'grid-cols-[220px_minmax(0,1fr)]',
            )}
        >
            <Link
                href={featured.href}
                {...linkProps(featured)}
                onClick={onNavigate}
                className={cx(
                    'group/feature relative flex flex-col justify-end overflow-hidden rounded-lg bg-[#0D252B] p-4 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2aaae0]',
                    isDark ? 'min-h-[150px]' : 'min-h-[300px]',
                )}
            >
                {featured.image && (
                    <Image
                        src={featured.image}
                        alt=""
                        fill
                        sizes={isDark ? '420px' : '220px'}
                        className="object-cover transition-transform duration-500 group-hover/feature:scale-105"
                    />
                )}
                <span
                    className="absolute inset-0 bg-gradient-to-t from-[#0D252B] via-[#0D252B]/55 to-[#0D252B]/5"
                    aria-hidden="true"
                />
                <span className="relative flex items-end justify-between gap-3">
                    <span className="min-w-0">
                        <span className="block text-[17px] font-semibold leading-tight">
                            {featured.title}
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-white/75">
                            {featured.description}
                        </span>
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-[#2aaae0] text-white transition-transform duration-200 group-hover/feature:-translate-y-0.5">
                        <FeaturedArrow aria-hidden="true" className="size-4" />
                    </span>
                </span>
            </Link>

            <ul className="flex flex-col gap-1">
                {rest.map((item) => {
                    const Arrow = item.external ? ArrowUpRightIcon : ArrowRightIcon;

                    return (
                        <li key={item.title}>
                            <Link
                                href={item.href}
                                {...linkProps(item)}
                                onClick={onNavigate}
                                className={cx(
                                    'group/row grid grid-cols-[48px_minmax(0,1fr)_16px] items-center gap-3 rounded-lg p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2aaae0]',
                                    isDark ? 'hover:bg-white/5' : 'hover:bg-[#eef8fd]',
                                )}
                            >
                                <span
                                    className={cx(
                                        'relative size-12 overflow-hidden rounded-lg',
                                        isDark ? 'bg-white/10' : 'bg-stone-200',
                                    )}
                                >
                                    {item.image && (
                                        <Image
                                            src={item.image}
                                            alt=""
                                            fill
                                            sizes="48px"
                                            className="object-cover"
                                        />
                                    )}
                                </span>

                                <span className="min-w-0">
                                    <span
                                        className={cx(
                                            'block truncate text-[15px] font-semibold leading-snug transition-colors',
                                            isDark
                                                ? 'text-white'
                                                : 'text-[#171817] group-hover/row:text-[#1d8fbf]',
                                        )}
                                    >
                                        {item.title}
                                    </span>
                                    <span
                                        className={cx(
                                            'mt-0.5 line-clamp-2 text-[13px] leading-snug',
                                            isDark ? 'text-white/60' : 'text-stone-500',
                                        )}
                                    >
                                        {item.description}
                                    </span>
                                </span>

                                <Arrow
                                    aria-hidden="true"
                                    className={cx(
                                        'size-4 transition-all duration-200',
                                        isDark
                                            ? 'text-white/50'
                                            : '-translate-x-1 text-[#1d8fbf] opacity-0 group-hover/row:translate-x-0 group-hover/row:opacity-100 group-focus-visible/row:opacity-100',
                                    )}
                                />
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
