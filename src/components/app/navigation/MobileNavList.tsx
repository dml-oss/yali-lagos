'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

import { cx } from '@/lib/utils';
import { NavDropdownLink } from './NavDropdownLink';
import { NavDropdownItem, NavItem } from '@/utils/interfaces.util';
import { NavEventList } from './NavEventList';

function MobileNavRow({
    item,
    onNavigate,
}: {
    item: NavDropdownItem;
    onNavigate: () => void;
}) {
    return (
        <NavDropdownLink
            item={item}
            onNavigate={onNavigate}
            className="px-3 py-2 bg-transparent hover:bg-[#2aaae0] text-white group w-full"
        />
    );
}

function MobileAccordionPanel({
    link,
    onNavigate,
}: {
    link: NavItem;
    onNavigate: () => void;
}) {
    if ('sections' in link && link.sections) {
        const isEventsSection = link.label === 'Events';

        if (isEventsSection) {
            return (
                <div className="mt-5 w-full max-w-[420px]">
                    <NavEventList theme="dark" onNavigate={onNavigate} />
                </div>
            );
        }

        return (
            <div className="mt-6 space-y-6 w-full max-w-[380px]">
                {link.sections.map((section) => (
                    <div key={section.label} className="space-y-1">
                        <p className="mb-3 text-xs font-medium tracking-wider text-white/50 uppercase">
                            {section.label}
                        </p>
                        {section.items.map((item) => (
                            <MobileNavRow
                                key={item.title}
                                item={item}
                                onNavigate={onNavigate}
                            />
                        ))}
                    </div>
                ))}
            </div>
        );
    }

    const items = getMobileDropdownItems(link);
    return (
        <div className="mt-6 space-y-1 w-full max-w-[380px]">
            {items.map((item) => (
                <MobileNavRow
                    key={item.title}
                    item={item}
                    onNavigate={onNavigate}
                />
            ))}
        </div>
    );
}

export function MobileNavList({
    items,
    pathname,
    openDropdown,
    onToggleDropdown,
    onNavigate,
}: {
    items: NavItem[];
    pathname: string;
    openDropdown: string | null;
    onToggleDropdown: (label: string) => void;
    onNavigate: () => void;
}) {
    return (
        <nav className="divide-border flex flex-1 flex-col divide-y divide-white/10 w-full overflow-x-hidden">
            {items.map((link) => {
                const dropdownItems =
                    'dropdownItems' in link && link.dropdownItems
                        ? link.dropdownItems
                        : 'sections' in link && link.sections
                          ? link.sections.flatMap((section) => section.items)
                          : [];

                if (dropdownItems.length > 0) {
                    const isOpen = openDropdown === link.label;

                    return (
                        <div
                            key={link.label}
                            className="py-5 first:pt-0 last:pb-0"
                        >
                            <button
                                type="button"
                                onClick={() => onToggleDropdown(link.label)}
                                className="flex w-full items-center justify-between text-2xl font-normal tracking-tight text-white"
                            >
                                {link.label}
                                <ChevronDown
                                    className={cx(
                                        'size-5 shrink-0 text-white/60 transition-transform duration-200',
                                        isOpen && 'rotate-180',
                                    )}
                                />
                            </button>
                            <div
                                className={cx(
                                    'overflow-hidden transition-all duration-300',
                                    isOpen
                                        ? 'max-h-[3000px] opacity-100'
                                        : 'max-h-0 opacity-0',
                                )}
                            >
                                <MobileAccordionPanel
                                    link={link}
                                    onNavigate={onNavigate}
                                />
                            </div>
                        </div>
                    );
                }

                if ('href' in link && link.href) {
                    return (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={cx(
                                'py-5 text-2xl font-normal tracking-tight text-white transition-colors hover:text-[#2aaae0] first:pt-0 last:pb-0',
                                pathname === link.href && 'text-[#2aaae0]',
                            )}
                            onClick={onNavigate}
                        >
                            {link.label}
                        </Link>
                    );
                }

                return null;
            })}
        </nav>
    );
}

export function getMobileDropdownItems(item: NavItem): NavDropdownItem[] {
    if ('dropdownItems' in item && item.dropdownItems) {
        return item.dropdownItems;
    }
    if ('sections' in item && item.sections) {
        return item.sections.flatMap((section) => section.items);
    }
    return [];
}