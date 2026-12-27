'use client';

import React, { useState } from 'react';
import { NewspaperIcon } from 'lucide-react';

import PageBanner from '@/components/common/PageBanner';
import { stories } from '@/_data/seed';
import StoryList from './StoryList';
import GetInvolvedSection from '@/components/app/navigation/GetInvolve';

const page = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    return (
        <div className="bg-white">
            <PageBanner
                tag="Our Stories"
                title="Stories of"
                titleSub="impact."
                icon={<NewspaperIcon size={15} />}
                desc="News, recaps and stories from YALI Network Lagos members turning ideas into action across Lagos."
            />

            <StoryList data={stories} />

            <GetInvolvedSection />
        </div>
    );
};

export default page;
