import { IEvent } from '@/utils/interfaces.util';
import EventTile from './EventTile';

interface IPastEventList {
    events: IEvent[];
}

const PastEventList = ({ events }: IPastEventList) => {
    return (
        <section
            className="bg-[#15150d] px-5 py-14 text-white sm:px-8 sm:py-20 lg:py-24"
            aria-labelledby="past-events-title"
        >
            <div className="mx-auto max-w-[1200px]">
                <div>
                    <h2
                        id="past-events-title"
                        className="m-0 text-[clamp(32px,4vw,52px)] font-normal leading-[1.02] tracking-[-0.055em]"
                    >
                        2026 in review
                    </h2>
                    <p className="mt-3 max-w-md text-[17px] leading-[1.5] text-white/70">
                        Pitch days, Skills Labs, school outreach and monthly meetings. Tap any event for the recap,
                        the people and the partners.
                    </p>
                </div>

                {events.length > 0 ? (
                    <ul className="-mx-5 mt-12 flex list-none snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-14">
                        {events.map((event) => (
                            <li
                                key={event.slug}
                                className="w-[80%] shrink-0 snap-start sm:w-[44%] lg:w-auto lg:odd:-rotate-[1.5deg] lg:even:translate-y-14 lg:even:rotate-[1.5deg]"
                            >
                                <EventTile data={event} tone="dark" />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-14 rounded-3xl bg-white/5 px-6 py-12 text-center text-lg text-white/70">
                        No past events in this category.
                    </p>
                )}
            </div>
        </section>
    );
};

export default PastEventList;
