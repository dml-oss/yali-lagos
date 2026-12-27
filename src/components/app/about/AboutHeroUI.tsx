const stats = [
    {
        value: '600,000+',
        label: 'YALI Network members across Africa',
    },
    {
        value: '5',
        label: 'IBILE divisions across Lagos',
    },
    {
        value: '6',
        label: 'Skills Lab editions in 2026',
    },
    {
        value: '200+',
        label: 'Students reached through Digital Bridge',
    },
];
export function AboutHero() {
    return (
        <section className="py-8 sm:py-12 lg:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-col justify-between gap-8 md:gap-12 lg:flex-row lg:items-center lg:gap-16 xl:gap-20">
                <div className="flex-[1.5]">
                    <h1 className="text-[clamp(28px,5vw,48px)] tracking-tight text-[#171817]">
                        Empowering you to lead change
                    </h1>

                    <p className="text-[#171817] mt-4 text-[clamp(18px,3vw,28px)] md:text-2xl lg:text-3xl">
                        We are a community of young leaders driving positive
                        change across Lagos and beyond.
                    </p>

                    <p className="text-[#171817] mt-6 hidden max-w-lg space-y-4 text-[clamp(15px,2.4vw,18px)] text-balance md:block lg:mt-10">
                        YALI Network Lagos connects young Nigerians who are
                        committed to leadership, civic engagement,
                        entrepreneurship, and community development. Through
                        learning opportunities, collaborative projects, and
                        community initiatives, we help young people build the
                        skills, networks, and confidence to make a difference.
                        <br />
                        <br />
                        We are the Lagos State hub of the YALI Network, the
                        free online community of the Young African Leaders
                        Initiative, launched by the United States government in
                        2010. Our members meet in person and online, and lead
                        projects across the five IBILE divisions of Lagos:
                        Ikorodu, Badagry, Ikeja, Lagos Island and Epe.
                    </p>
                </div>

                <div
                    className={`relative flex flex-1 flex-col justify-center gap-3 pt-8 lg:pt-0 lg:pl-6`}
                >
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1">
                            <div className="font-display text-[clamp(32px,5vw,48px)] tracking-wide md:text-5xl text-[#171817]">
                                {stat.value}
                            </div>
                            <div className="text-[#171817] text-[clamp(14px,2vw,16px)]">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
