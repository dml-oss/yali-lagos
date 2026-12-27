'use client';

import { pastEvents, upcomingEvents } from '@/_data/seed';
import PageBanner from '@/components/common/PageBanner';
import UpcomingEventList from './UpcomingEventList';
import PastEventList from './PastEventList';
import GetInvolvedSection from '@/components/app/home/GetInvolveUI';

const page = () => {
    return (
        <div className="">
            <div className="">
                <PageBanner
                    tag="Our Events"
                    title="Meet, learn,"
                    titleSub="connect."
                    desc="Face2Face and virtual monthly meetings, Skills Lab sessions and community projects across Lagos. Come as you are and bring a friend."
                />

                <UpcomingEventList events={upcomingEvents} />

                <PastEventList events={pastEvents} />

                <GetInvolvedSection />
            </div>
        </div>
    );
};

export default page;
