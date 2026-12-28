'use client';

import { SOCIAL_LINKS } from '@/_data/seed';
import { XIcon } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Stamp from './Stamp';

interface IComingSoonDialog {
    open: boolean;
    onClose: () => void;
}

const EXIT_MS = 200;

const ComingSoonDialog = ({ open, onClose }: IComingSoonDialog) => {
    const [mounted, setMounted] = useState(open);
    const [visible, setVisible] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const primaryRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (open) {
            setMounted(true);
            const frame = requestAnimationFrame(() => setVisible(true));
            return () => cancelAnimationFrame(frame);
        }

        setVisible(false);
        const timeout = setTimeout(() => setMounted(false), EXIT_MS);
        return () => clearTimeout(timeout);
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }
            if (event.key !== 'Tab' || !dialogRef.current) return;

            const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previouslyFocused?.focus();
        };
    }, [open, onClose]);

    useEffect(() => {
        if (visible) primaryRef.current?.focus();
    }, [visible]);

    if (!mounted) return null;

    return (
        <div
            className={`fixed inset-0 z-[200] flex items-end justify-center bg-[#0D242A]/85 p-3 transition-opacity duration-200 ease-out motion-reduce:transition-none sm:items-center sm:p-6 ${
                visible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={onClose}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="coming-soon-title"
                aria-describedby="coming-soon-desc"
                className={`relative w-full max-w-[480px] overflow-hidden rounded-lg bg-white text-[#171817] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    visible ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-10 -rotate-2 opacity-0'
                }`}
                onClick={(event) => event.stopPropagation()}
            >
                <div
                    className="h-3 bg-[repeating-linear-gradient(90deg,#19A9DE_0_28px,#2695bd_28px_68px,#fff21f_28px_48px,#15150d_68px_78px,#f85c27_78px_98px,#2695bd_98px_118px,#e8e3dc_118px_138px)]"
                    aria-hidden="true"
                />

                <div className="px-6 pb-6 pt-5 sm:px-9 sm:pb-8 sm:pt-6">
                    <div className="flex items-center justify-between gap-4">
                        <p className="m-0 text-[14px] text-[#686562]">YALI Network Lagos newsletter</p>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="-mr-2 flex size-10 items-center justify-center rounded-sm text-[#171817] transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2aaae0]"
                        >
                            <XIcon size={20} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="mt-8 flex items-end justify-between gap-4 sm:mt-10">
                        <h2
                            id="coming-soon-title"
                            className="m-0 text-[clamp(46px,12vw,68px)] font-normal leading-[0.9] tracking-[-0.07em]"
                        >
                            Coming
                            <br />
                            soon
                        </h2>
                        <Stamp className="mb-1 rotate-[7deg]" aria-hidden="true">
                            <span className="flex h-[80px] w-[70px] items-center justify-center border border-dashed border-[#2695bd]/50 bg-[#d4eefa] p-2">
                                <Image src="/blocks/yali-sIte.svg" alt="" width={56} height={40} className="h-auto w-full" />
                            </span>
                        </Stamp>
                    </div>

                    <p
                        id="coming-soon-desc"
                        className="mt-6 max-w-[38ch] text-[16px] leading-[1.55] text-[#5d5a57]"
                    >
                        We&rsquo;re putting the finishing touches on our newsletter. Until it launches, follow
                        us for event dates, recaps and opportunities across Lagos.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-[#ece9e6] pt-5">
                        <ul className="-ml-2.5 flex list-none items-center p-0" aria-label="Follow YALI Network Lagos">
                            {SOCIAL_LINKS.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={item.label}
                                        className="flex size-9 items-center justify-center rounded-sm text-[#171817] transition-colors hover:text-[#2695bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2aaae0] sm:size-10 [&_svg]:size-4"
                                    >
                                        {item.icon}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <button
                            ref={primaryRef}
                            type="button"
                            onClick={onClose}
                            className="inline-flex h-11 shrink-0 items-center justify-center rounded-sm bg-[#2aaae0] px-5 text-[15px] sm:px-6 font-medium text-white transition-colors hover:bg-[#2198ca] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D242A]"
                        >
                            Got it
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComingSoonDialog;
