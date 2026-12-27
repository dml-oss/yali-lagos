const milestones = [
    {
        year: '2010',
        title: 'YALI is launched',
        description:
            'The United States government launches the Young African Leaders Initiative to support a new generation of African leaders driving economic growth, democratic governance and stronger civil society.',
    },
    {
        year: '2014',
        title: 'The Mandela Washington Fellowship and Regional Leadership Centers',
        description:
            'YALI’s flagship exchange programme is renamed the Mandela Washington Fellowship, and four Regional Leadership Centers are announced in Ghana, Kenya, Senegal and South Africa. The online YALI Network grows alongside them.',
    },
    {
        year: '2016',
        title: 'Face2Face in Lagos',
        description:
            'The YALI Network Face2Face group in Lagos hosts its maiden Productivity Enhancement Series workshop at the University of Lagos, a free session on purpose, careers, business and civic engagement.',
    },
    {
        year: '2017',
        title: 'The rebirth of YALI Network Lagos',
        description:
            'Under Coordinator Ugochi Obidiegwu, the hub runs a Good Governance and Transparency campaign, a safe elections campaign with a sensitisation walk in Alausa and a gubernatorial debate, and a Mandela Day medical and dental outreach.',
    },
    {
        year: '2026',
        title: 'A year of impact across Lagos',
        description:
            'Members launch Adopt a School across the five IBILE divisions, deliver six Skills Lab editions ending at the U.S. Consulate General, Lagos, train 200+ students through Digital Bridge in Ajegunle, and host the maiden Business Clinic and Mini Accelerator.',
    },
];

const History = () => {

    return (
        <section
            className="mx-auto max-w-5xl px-4 py-16 text-[#171817] sm:px-6 lg:py-24"
            aria-labelledby="history-timeline-title"
        >
            <div className="max-w-2xl space-y-4">
                <h2
                    id="history-timeline-title"
                    className="text-[clamp(28px,5vw,48px)] tracking-tight"
                >
                    From a global initiative to a Lagos community
                </h2>
                <p className="text-[clamp(16px,2.4vw,20px)] leading-relaxed text-[#555452]">
                    YALI Network Lagos is part of a movement that started in
                    2010. Here are the milestones that shaped the network and
                    our hub.
                </p>
            </div>

            <ol className="mt-12 border-l-2 border-[#16ABDF] lg:mt-16">
                {milestones.map((milestone) => (
                    <li
                        key={milestone.year}
                        className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
                    >
                        <span
                            className="absolute -left-[9px] top-2 size-4 rounded-full border-2 border-white bg-[#16ABDF]"
                            aria-hidden="true"
                        />
                        <p className="text-[clamp(32px,5vw,48px)] leading-none tracking-tight text-[#16ABDF]">
                            {milestone.year}
                        </p>
                        <h3 className="mt-3 text-[clamp(20px,3vw,26px)] leading-snug">
                            {milestone.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-[clamp(15px,2.4vw,18px)] leading-relaxed text-[#555452]">
                            {milestone.description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    )

}

export default History
