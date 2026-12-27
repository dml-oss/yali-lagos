'use client';

import Image from 'next/image';
import { SparklesIcon } from 'lucide-react';
import GetInvolvedSection from '@/components/app/home/GetInvolveUI';
import PageBanner from '@/components/common/PageBanner';

const activityAreas = [
    {
        title: 'Leadership and Human Development',
        description:
            'We help young people grow the skills and confidence to lead themselves and others.',
        image: '/images/blocks/yali-masterclass.jpeg',
        alt: 'Members holding certificates after a masterclass',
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
        image: '/images/blocks/ynl-img4.jpeg',
        alt: 'Members with students outside a school in Lagos',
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
        image: '/images/blocks/ynl-img2.jpeg',
        alt: 'A Business Clinic winner receiving an award',
        programmes: [
            'Business Clinic and Mini Accelerator: mentorship, training and a pitch competition for young entrepreneurs.',
            'Good governance, transparency and safe elections campaigns with young people and communities.',
            'Programmes with partners like American Corner Ikeja, the U.S. Consulate General, Lagos and MWFAAN Nigeria.',
        ],
    },
];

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
                className="mx-auto flex max-w-5xl flex-col gap-16 px-4 py-16 text-[#171817] sm:px-6 lg:gap-24 lg:py-24"
                aria-label="Activity areas"
            >
                {activityAreas.map((area, index) => (
                    <article
                        key={area.title}
                        className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-16"
                    >
                        <div
                            className={`relative aspect-[4/3] overflow-hidden rounded-sm ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                        >
                            <Image
                                src={area.image}
                                alt={area.alt}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-[clamp(24px,4vw,36px)] leading-tight">
                                {area.title}
                            </h2>
                            <p className="text-[clamp(15px,2.4vw,18px)] leading-relaxed text-[#555452]">
                                {area.description}
                            </p>
                            <ul className="space-y-3 border-t border-stone-200 pt-4">
                                {area.programmes.map((programme) => (
                                    <li
                                        key={programme}
                                        className="flex gap-3 text-[clamp(15px,2.4vw,17px)] leading-relaxed"
                                    >
                                        <span
                                            className="mt-[0.6em] size-2 shrink-0 rounded-full bg-[#16ABDF]"
                                            aria-hidden="true"
                                        />
                                        {programme}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </section>

            <GetInvolvedSection />
        </div>
    );
};

export default page;
