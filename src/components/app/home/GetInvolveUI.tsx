import InvolvementCard from './GetInvolveItem';

export type IGetInvolved = {
    eventsHref?: string;
    joinHref?: string;
    coursesHref?: string;
    partnerHref?: string;
};


const  GetInvolved = (data: IGetInvolved) => {
    
    const {
        eventsHref = '/events',
        joinHref = 'https://yali.state.gov/network/',
        coursesHref = 'https://yali.state.gov/courses/',
        partnerHref = 'mailto:yalinetworklagos@gmail.com?subject=Partnership',
    } = data;

    return (
        <section
            className="flex min-h-screen items-center bg-[#f5f0f0] px-6 py-20 text-[#171817] sm:px-10 lg:py-24"
            aria-labelledby="get-involved-title"
        >
            <div className="mx-auto w-full max-w-[1200px]">
                <div className="mb-14 grid items-end gap-10 lg:grid-cols-[minmax(380px,0.9fr)_minmax(0,1.35fr)] lg:gap-20">
                    <div>
                        <span className="mb-7 inline-flex rounded-md bg-[#e8e3dc] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em]">
                            Get involved
                        </span>
                        <h1
                            id="get-involved-title"
                            className="m-0 max-w-[490px] text-[clamp(52px,4vw,76px)] font-normal leading-[0.98] tracking-[-0.07em]"
                        >
                            Get involved with
                            <br />
                            YALI Network Lagos.
                        </h1>
                    </div>
                    <p className="m-0 max-w-[760px] pb-1 text-[clamp(20px,1.45vw,27px)] leading-[1.35] tracking-[-0.025em] text-[#5d5a57]">
                        There are lots of ways to get involved, from attending
                        monthly meetings and Skills Lab to leading community
                        projects in your division.
                    </p>
                </div>

                <div
                    id="ways-to-help"
                    className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 "
                >
                    <InvolvementCard
                        title="Attend a meeting"
                        description="Join a Face2Face or virtual monthly meeting and meet members across Lagos."
                        action="See events"
                        href={eventsHref}
                        className="bg-[#fff21f]"
                    />
                    <InvolvementCard
                        title="Become a member"
                        description="Sign up for the YALI Network, then join our next intending member cohort."
                        action="Join the network"
                        href={joinHref}
                        className="bg-white"
                    />
                    <InvolvementCard
                        title="Take free courses"
                        description="Build your skills with free YALI Network online courses and earn certificates."
                        action="Start learning"
                        href={coursesHref}
                        className="bg-[#15150d]"
                        dark
                    />
                    <InvolvementCard
                        title="Partner with us"
                        description="Organisations can host, sponsor or support our programmes."
                        action="Get in touch"
                        href={partnerHref}
                        className="bg-[#2695bd]"
                        dark
                    />
                </div>
            </div>
        </section>
    );
}


export default GetInvolved
