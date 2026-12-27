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
            'Under Coordinator Ugochi Obidiegwu, the hub runs a Good Governance and Transparency campaign and a Mandela Day medical and dental outreach, and members start sharing their stories on YALI Lagos Stories.',
    },
    {
        year: '2018',
        title: 'Learning, serving and connecting',
        description:
            'With the U.S. Consulate General, Lagos, the hub hosts an International Women’s Day panel for women entrepreneurs, holds a YALILearns session on the rights of women and girls at the American Corner in Yaba, runs monthly Face2Face meetups and takes YALI to Caleb University.',
    },
    {
        year: '2019',
        title: 'Young voices for credible elections',
        description:
            'As part of the #9jaVotes2019 campaign, the hub hosts a Lagos gubernatorial debate with 11 candidates, and partners with AWLO on an awareness walk for peaceful, free and fair elections.',
    },
    {
        year: '2020',
        title: 'Standing against sexual violence',
        description:
            'Members lead the #YaliLagosStandAgainstRape campaign online, calling for justice and action after a wave of sexual violence cases across Nigeria.',
    },
    {
        year: '2021',
        title: 'Serving through the pandemic',
        description:
            'On International Day of Charity, members donate school bags, sandals, notebooks and textbooks to children in Ajegunle, and the hub hosts its first Evening with Young CEOs masterclass on resilience and reinvention.',
    },
    {
        year: '2022',
        title: 'Care for widows and a stand against violence',
        description:
            'With Health Volunteers Nigeria Initiative, the hub holds a medical outreach for widows in Iwaya, Yaba. Members host a virtual 16 Days of Activism conversation and join the WARIF No Tolerance March with the U.S. Consul General.',
    },
    {
        year: '2023',
        title: 'The divisions lead the way',
        description:
            'For Mandela Day, the Ikeja Division reaches 81 residents with a medical outreach in Agege, the Yaba group hosts a community outreach day and the Badagry Division supports a local entrepreneur. Inductees teach menstrual hygiene in Aiyetoro and support 50+ widows in Ikotun.',
    },
    {
        year: '2024',
        title: 'Books, health and reading',
        description:
            'Members donate books to the Lagos State Children’s Correctional Centre, offer free genotype testing in Ajegunle with NIRVANA Sickle Cell Initiative, stock the Ajegunle children’s library with Grace Hub Foundation and launch a Reading Culture Drive in Makoko.',
    },
    {
        year: '2025',
        title: 'Back to Makoko',
        description:
            'Under Coordinator Ojo Semasa, members mark World Cleanup Day in Akesan, Alimosho, and return to Makoko with a Back to School Project for 150+ children at Makoko Dream Foundation School.',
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

            <ol className="mt-12 lg:mt-16">
                {milestones.map((milestone) => (
                    <li key={milestone.year} className="pb-12 last:pb-0">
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
