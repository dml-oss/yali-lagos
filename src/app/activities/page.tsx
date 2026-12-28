'use client';

import Image from 'next/image';
import {
    BookOpen,
    Briefcase,
    GraduationCap,
    Handshake,
    HeartPulse,
    Landmark,
    Laptop,
    LucideIcon,
    School,
    SparklesIcon,
    Users,
} from 'lucide-react';
import GetInvolvedSection from '@/components/app/home/GetInvolveUI';
import PageBanner from '@/components/common/PageBanner';
import Stamp from '@/components/common/Stamp';

const activityAreas = [
    {
        title: 'Leadership and Human Development',
        description:
            'We help young people grow the skills and confidence to lead themselves and others.',
        image: '/blocks/financial-literacy-students.jpeg',
        alt: 'Students holding savings boxes after a financial literacy session',
        programmes: [
            'Skills Lab: practical sessions on AI, financial management, storytelling and leadership. Six editions ran in 2026.',
            'Face2Face and virtual monthly meetings with guest facilitators.',
            'Free YALI Network online courses, with certificates on completion.',
        ],
    },
    {
        title: 'Community and Social Impact',
        description:
            'Members in each IBILE division lead projects that respond to real needs in their communities.',
        image: '/blocks/blood-pressure-check.jpeg',
        alt: 'A member checking a resident’s blood pressure at a health outreach',
        programmes: [
            'Adopt a School: educational, mentorship, health and digital learning support for underserved schools.',
            'Digital Bridge: digital literacy and responsible AI training for 200+ students in Ajegunle.',
            'Health outreach, including free medical and dental check-ups on Mandela Day.',
        ],
    },
    {
        title: 'Civic Collaboration and Action',
        description:
            'We connect young people with partners and opportunities to turn ideas into action.',
        image: '/blocks/football-team-medals.jpeg',
        alt: 'Members in U.S. flag jerseys showing their medals after a football match',
        programmes: [
            'Business Clinic and Mini Accelerator: mentorship, training and a pitch competition for young entrepreneurs.',
            'Good governance, transparency and safe elections campaigns with young people and communities.',
            'Programmes with partners like American Corner Ikeja, the U.S. Consulate General, Lagos and MWFAAN Nigeria.',
        ],
    },
];

const areaStyles: { stamp: string; icons: LucideIcon[] }[] = [
    { stamp: '#d4eefa', icons: [GraduationCap, Users, BookOpen] },
    { stamp: '#2aaae0', icons: [School, Laptop, HeartPulse] },
    { stamp: '#0D252B', icons: [Briefcase, Landmark, Handshake] },
];

const siteStripe =
    'bg-[repeating-linear-gradient(90deg,#19A9DE_0_28px,#2695bd_28px_68px,#fff21f_28px_48px,#15150d_68px_78px,#f85c27_78px_98px,#2695bd_98px_118px,#e8e3dc_118px_138px)]';

const page = () => {
    return (
        <div className="bg-white">
            <PageBanner
                tag="Our Activities"
                title="Learn, serve,"
                titleSub="lead."
                icon={<SparklesIcon size={15} />}
                desc="Skills Lab, the Business Clinic, Adopt a School and community projects across the five IBILE divisions of Lagos."
            />

            <section
                className="bg-stone-100 px-3 py-10 sm:px-6 sm:py-16 lg:py-24"
                aria-label="Activity areas"
            >
                <div className="mx-auto flex max-w-[1200px] flex-col gap-5 sm:gap-8">
                    {activityAreas.map((area, index) => {
                        const style = areaStyles[index % areaStyles.length];
                        const flipped = index % 2 === 1;

                        return (
                            <article
                                key={area.title}
                                className="overflow-hidden rounded-lg bg-white text-[#171817]"
                            >
                                <div className="px-5 pb-4 pt-5 sm:px-10 sm:pb-6 sm:pt-6">
                                    <div className="flex items-center justify-end gap-4 text-[14px] text-[#686562]">
                                        <p className="m-0 tabular-nums" aria-hidden="true">
                                            {String(index + 1).padStart(2, '0')} /{' '}
                                            {String(activityAreas.length).padStart(2, '0')}
                                        </p>
                                    </div>

                                    <div
                                        className={`mt-8 grid items-end gap-10 sm:mt-10 lg:gap-16 ${
                                            flipped
                                                ? 'lg:grid-cols-[auto_minmax(0,1fr)]'
                                                : 'lg:grid-cols-[minmax(0,1fr)_auto]'
                                        }`}
                                    >
                                        <div className={flipped ? 'lg:order-last' : ''}>
                                            <h2 className="m-0 max-w-[12ch] text-[clamp(40px,6vw,76px)] font-normal leading-[0.92] tracking-[-0.065em]">
                                                {area.title}
                                            </h2>
                                            <p className="mb-0 mt-6 max-w-[38ch] text-[17px] leading-[1.55] text-[#5d5a57] sm:text-[18px]">
                                                {area.description}
                                            </p>
                                        </div>

                                        <Stamp
                                            color={style.stamp}
                                            className={`h-[220px] w-[290px] sm:h-[300px] sm:w-[400px] lg:mb-2 ${
                                                flipped ? '-rotate-[3deg]' : 'rotate-[3deg]'
                                            }`}
                                        >
                                            <span
                                                className="block h-full w-full p-2"
                                                style={{ background: style.stamp }}
                                            >
                                                <span className="relative block h-full w-full overflow-hidden">
                                                    <Image
                                                        src={area.image}
                                                        alt={area.alt}
                                                        fill
                                                        sizes="(min-width: 640px) 380px, 270px"
                                                        className="object-cover"
                                                    />
                                                </span>
                                            </span>
                                        </Stamp>
                                    </div>

                                    <ul className="mb-0 mt-10 grid list-none grid-cols-1 border-t border-[#ece9e6] p-0 sm:mt-14 md:grid-cols-3 md:divide-x md:divide-[#ece9e6]">
                                        {area.programmes.map((programme, programmeIndex) => {
                                            const Icon = style.icons[programmeIndex] ?? SparklesIcon;

                                            return (
                                                <li
                                                    key={programme}
                                                    className="flex gap-4 border-b border-[#ece9e6] py-5 last:border-b-0 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0"
                                                >
                                                    <Icon
                                                        className="mt-0.5 size-5 shrink-0 text-[#2695bd]"
                                                        strokeWidth={1.6}
                                                        aria-hidden="true"
                                                    />
                                                    <span className="text-[15px] leading-relaxed text-[#3f3d3b]">
                                                        {programme}
                                                    </span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                <div className={`h-3 ${siteStripe}`} aria-hidden="true" />
                            </article>
                        );
                    })}
                </div>
            </section>

            <GetInvolvedSection />
        </div>
    );
};

export default page;
