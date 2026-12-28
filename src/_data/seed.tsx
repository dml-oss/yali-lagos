import {
    ICollection,
    IEvent,
    IPagination,
    IPurposeCard,
    IStory,
    ITeamMember,
    ITestimonial,
    NavItem,
} from '@/utils/interfaces.util';
import { siteConfig } from './site-config';

export const NavigationItems: NavItem[] = [
    {
        label: 'Who we are',
        dropdownItems: [
            {
                title: 'About the Network',
                description: 'Learn about our mission and vision.',
                href: siteConfig.baseLinks.whoweare,
                image: '/images/blocks/yali-impact.jpeg',
            },
            {
                title: 'Our History',
                description: 'Explore our journey, milestones and impact',
                href: '/who-we-are/our-history',
                image: '/blocks/dental-outreach-exam.jpeg',
                iconVariant: 'neutral',
            },
            {
                title: 'The Leadership Team',
                description: 'Meet the 2026 executive team',
                href: '/who-we-are/leadership',
                image: '/images/blocks/ynl-img5.jpeg',
                iconVariant: 'neutral',
            },
            {
                title: 'Network Committees',
                description: 'How members work together to deliver impact.',
                href: '/who-we-are/committees',
                external: true,
                image: '/blocks/football-team-pitch.jpeg',
                iconVariant: 'neutral',
            },
            {
                title: 'Constitution and Governance',
                description: 'Understand the YALI Network Lagos constitution.',
                href: '/who-we-are/governance',
                external: true,
                image: '/images/blocks/Join-yali.jpeg',
                iconVariant: 'neutral',
            },
        ],
    },
    {
        label: 'Activities',
        href: siteConfig.baseLinks.activities,
    },
    {
        label: 'Events',
        sections: [
            {
                label: 'UPCOMING EVENTS',
                items: [
                    {
                        title: 'Virtual Monthly Meeting',
                        description: 'Learn and connect with members online',
                        href: '/events/virtual-monthly-meeting-jan-2027',
                        image: '/images/blocks/ynl-img4.jpeg',
                        iconVariant: 'neutral',
                    },
                    {
                        title: 'Face2Face Meeting',
                        description: 'Meet members in person in Lagos',
                        href: '/events/face2face-2027',
                        image: '/images/blocks/yali-work.jpeg',
                        iconVariant: 'neutral',
                    },
                    {
                        title: 'Skills Lab 2027',
                        description: 'Practical skills for young leaders',
                        href: '/events/skills-lab-2027',
                        image: '/blocks/digital-bridge-volunteer.jpeg',
                        iconVariant: 'brand',
                    },
                    {
                        title: 'Adopt a School 2027',
                        description: 'Support schools across the divisions',
                        href: '/events/adopt-a-school-2027',
                        image: '/blocks/education-is-my-right-pupils.jpeg',
                        iconVariant: 'neutral',
                    },
                ],
            },
        ],
    },

    {
        label: 'Stories',
        href: siteConfig.baseLinks.stories,
    },
    {
        label: 'FAQs',
        href: siteConfig.baseLinks.faqs,
    },
];

export const COMPANY_LINKS = [
    { href: '/who-we-are', label: 'About YALI Lagos' },
    { href: '/who-we-are/our-history', label: 'Our History' },
    { href: '/who-we-are/leadership', label: 'Leadership' },
    { href: 'mailto:yalinetworklagos@gmail.com', label: 'Contact' },
];

// const LEGAL_LINKS = [
//     { href: "/terms-of-service", label: "Join the Network" },
//     { href: "/privacy-policy", label: "Partner with us" },
//     { href: "/accessibility", label: "Sponsor a program" },
// ];

export const COMMUNITY = [
    { href: 'https://yali.state.gov/network/', label: 'Join the Network' },
    {
        href: 'mailto:yalinetworklagos@gmail.com?subject=Partnership',
        label: 'Partner with us',
    },
    {
        href: 'mailto:yalinetworklagos@gmail.com?subject=Programme%20sponsorship',
        label: 'Sponsor a programme',
    },
];

export const SOCIAL_LINKS = [
    {
        href: 'https://x.com/yalinetworklag',
        label: 'X',
        icon: (
            <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622 5.91-3.202zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        href: 'https://www.linkedin.com/company/yali-network-lagos/',
        label: 'LinkedIn',
        icon: (
            <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        href: 'https://www.instagram.com/yalinetworklagos',
        label: 'Instagram',
        icon: (
            <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
        ),
    },
    {
        href: 'https://www.facebook.com/share/18yr7JUXmD/',
        label: 'Facebook',
        icon: (
            <svg
                width="9"
                height="16"
                viewBox="0 0 320 512"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M80 299.3V512h116V299.3h86.5l18-97.8H196v-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4.4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
            </svg>
        ),
    },
    {
        href: 'https://www.tiktok.com/@yalinetworklagos',
        label: 'TikTok',
        icon: (
            <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
        ),
    },
    {
        href: 'https://www.youtube.com/@yalilagosimpacttv',
        label: 'YouTube',
        icon: (
            <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
        ),
    },
];

export const purposeCards: IPurposeCard[] = [
    {
        number: '01',
        label: 'Connect',
        title: 'Community of leaders',
        description:
            'Face2Face and virtual monthly meetings where young leaders connect, share ideas, learn and build friendships across Lagos.',
        className: 'bg-[#d4eefa]',
    },
    {
        number: '02',
        label: 'Serve',
        title: 'Social impact projects',
        description:
            'Members in our five IBILE divisions lead projects like Adopt a School and Digital Bridge, responding to real needs in their communities.',
        className: 'bg-[#0D252B]',
        dark: true,
    },
    {
        number: '03',
        label: 'Lead',
        title: 'Leaders for the city',
        description:
            'Through Skills Lab, the Business Clinic and YALI Network online courses, we equip young people to lead in business, government and civil society.',
        className: 'bg-[#2aaae0]',
    },
];

export const testimonials: ITestimonial[] = [
    {
        quote: 'When innovative and impact-driven minds unite with a shared vision for change, even a nation in ruins can rise again. The power to make a difference lies in our collective determination. Let us continue to push forward, inspire one another, and never lose sight of the future we are building together.',
        name: 'Kamikun John Ogunjobi',
        role: 'Founder, Imperial Initiative Africa',
        brand: 'Leadership',
        image: '/blocks/kamikun-john-ogunjobi.jpeg',
        alt: 'Kamikun John Ogunjobi, Founder of Imperial Initiative Africa',
    },
    {
        quote: 'YALI has reshaped my perspective on leadership. I had to unlearn old habits, relearn better approaches, stay optimistic, become more time-conscious, and most importantly, embrace leadership in every space I find myself.',
        name: 'Favour Uwaezuoke',
        role: 'Certified member, 2026',
        brand: 'Growth',
        image: '/blocks/favour-uwaezuoke.jpeg',
        alt: 'Favour Uwaezuoke, certified member',
    },
    {
        quote: 'The YALI Network continues to be a powerful force for leadership and development, and I am always grateful to be part of this transformative journey.',
        name: 'Obeten Mbang',
        role: 'Member and 2025 Programs Manager',
        brand: 'Community',
        image: '/blocks/obeten-mbang.jpeg',
        alt: 'Obeten Mbang, member and 2025 Programs Manager',
    },
];

export const Images = [
    { src: '/images/blocks/yali-work.jpeg', alt: 'A member speaking at a community event' },
    { src: '/images/blocks/yali-impact.jpeg', alt: 'Members at a community outreach' },
    { src: '/images/blocks/yali-capacity.jpeg', alt: 'Members at a capacity-building session' },
    { src: '/images/blocks/yali-inclusive.jpeg', alt: 'A mental health awareness campaign in Lagos' },
];

export const blogCategories = [
    { title: 'All Blogs', category: 'all' },
    { title: 'Culture', category: 'culture' },
    { title: 'Design', category: 'design' },
    { title: 'Tips', category: 'trends' },
    { title: 'tips', category: 'tips' },
    { title: 'insights', category: 'insights' },
    { title: 'tools', category: 'tools' },
    { title: 'accessibility', category: 'accessibility' },
];

export const stories: IStory[] = [
    {
        author: 'YALI Network Lagos',
        image: '/images/blocks/ynl-img2.jpeg',
        alt: 'A Business Clinic winner receiving an award plaque',
        tags: ['ENTREPRENEURSHIP', 'NEWS'],
        title: 'Business Clinic 2026: 150+ businesses, 10 finalists, 3 winners',
        desc: 'Our maiden Business Clinic and Mini Accelerator ended with a pitch competition, award plaques and five business school scholarships.',
        slug: 'business-clinic-2026',
        content: [
            `On Thursday, 19 November 2026, YALI Network Lagos hosted the pitch competition that closed its maiden Business Clinic and Mini Accelerator Programme. Ten finalists, shortlisted from more than 150 registrations, pitched their businesses to a panel of judges.`,

            `The programme was designed to equip young entrepreneurs with practical business knowledge, mentorship and business development skills. More than 90 participants took part in the four-week Mini Accelerator, learning how to build sustainable business models, improve their competitiveness and present their businesses to partners and investors.`,

            `Scholar Tutor Online (STOT), founded by Abdulrasheed Sifawu, took first place. Ummisnature came second and Balcreatives came third. The finalists represented EdTech, the creative industries, manufacturing, healthcare, climate technology and other sectors.`,

            `Trophies were only part of the reward. The top five businesses (STOT, Ummisnature, Balcreatives, Ndà Wears and Climate Alpha) each received a scholarship to take one of five professional courses at Youniverse Business School free of charge, and the top six were offered newspaper features.`,

            `The Business Clinic was organised with our headline partners, American Corner Ikeja and Youniverse Business School, alongside The Mirror Newspaper, The Excellent Isaac Foundation, SEP Concept Media Agency, Ashabi Sauce and El Stanza. Mrs Susanne Ogunleye, National Vice President, Mandela Washington Fellowship, gave the keynote address.`,

            `The planning committee was led by Adeyemi Oluwabunmi, Programme Chair and Convener, with Morenike Ajidagba (Programme Director), Chosen Chigozie Onyegbula (Programme Secretary), Ifunaya Ernest (Public Relations Officer) and Edward Oko (Operations Lead).`,

            `Building better businesses: learn, grow, pitch. Follow YALI Network Lagos as we keep spotlighting the entrepreneurs who emerged from the Business Clinic.`,
        ],
    },
    {
        author: 'YALI Network Lagos',
        image: '/images/blocks/yali-masterclass.jpeg',
        alt: 'Members holding their certificates after a masterclass',
        tags: ['LEADERSHIP', 'RECAP'],
        title: 'Six Skills Labs, one mission: building purposeful leaders',
        desc: 'Our 2026 Skills Lab series covered AI, financial management, storytelling and leadership, ending at the U.S. Consulate General, Lagos.',
        slug: 'skills-lab-2026',
        content: [
            `In 2026, YALI Network Lagos delivered six editions of Skills Lab, our professional development series for young people who want to grow as leaders.`,

            `Across the series, sessions covered artificial intelligence, financial management, storytelling, leadership and other essential professional skills, giving members room to learn, exchange ideas, challenge existing perspectives, unlearn and relearn.`,

            `The sixth and final edition, Skills Lab 6.0: Leadership in Action – Essential Skills for Leading Yourself and Others, took place on Tuesday, 24 November 2026 at the U.S. Consulate General, Lagos. It featured sessions from Dr Wale Olasoji, Ayisat Agbaje and Yusuf Temilola Nurudeen.`,

            `The showcase day was delivered with our partners, MWFAAN Nigeria, the Mandela Washington Fellowship alumni association, and planned by a committee of Adeyemi Oluwabunmi, Susanne Ogunleye, Julius Ilori, Emonena A. Akwara and Rahbihat Rabiu.`,

            `Six series down, countless lessons gained and many more possibilities ahead. Follow us to hear when the 2027 series opens.`,
        ],
    },
    {
        author: 'YALI Network Lagos',
        image: '/blocks/digital-bridge-lesson.jpeg',
        alt: 'A facilitator teaching digital literacy and responsible AI to secondary school students',
        tags: ['EDUCATION', 'IMPACT'],
        title: 'Digital Bridge: 200+ Ajegunle students trained in digital skills',
        desc: 'Our September 2026 intending member cohort taught digital literacy and responsible AI use in three secondary schools.',
        slug: 'digital-bridge-ajegunle',
        content: [
            `On Friday, 20 November 2026, the September 2026 Intending Member Cohort of YALI Network Lagos delivered Digital Bridge in Ajegunle, Lagos.`,

            `More than 200 secondary school students across three schools received training in digital literacy and the responsible use of artificial intelligence, helping prepare them for opportunities in an increasingly digital world.`,

            `The project was led by intending members as part of their journey into the network. It showed that leadership is not just about belonging to a network. It is about taking action, solving problems and creating lasting impact.`,

            `We thank Olumide D. Fakorede for his mentorship, guidance and support throughout the project, and JAG Media for their partnership in telling its story.`,
        ],
    },
    {
        author: 'YALI Network Lagos',
        image: '/blocks/makoko-dream-school-donation.jpeg',
        alt: 'Members with pupils outside the Makoko Dream Foundation school',
        tags: ['EDUCATION', 'PROJECT'],
        title: 'Adopt a School: supporting schools across the five IBILE divisions',
        desc: 'Our first major project of 2026 brought members together to support underserved schools in Ikorodu, Badagry, Ikeja, Lagos Island and Epe.',
        slug: 'adopt-a-school-2026',
        content: [
            `In March 2026, YALI Network Lagos launched Adopt a School, a state-wide initiative to promote sustainable educational development in communities across Lagos State.`,

            `The project runs across the five IBILE divisions: Ikorodu, Badagry, Ikeja, Lagos Island and Epe. In each division, members lead interventions in a selected school, from educational support and mentorship to infrastructure support, health awareness and digital learning.`,

            `Each division meets to select a Division Lead, then develops a project plan naming the school, the proposed intervention and the implementation date. Plans are approved by the hub leadership, and the division secures consent from the school management before work begins.`,

            `Members document their work with photos, share it on social media and submit a short report at the end, so the network can capture the outcomes and impact of every intervention.`,

            `Adopt a School is an official hub initiative coordinated by the YALI Network Lagos leadership. It reflects what we believe: young leaders can deliver meaningful, measurable impact in their own communities.`,
        ],
    },
    {
        author: 'YALI Network Lagos',
        image: '/blocks/medical-outreach-tents.jpeg',
        alt: 'Tents set up for a free community medical outreach in Lagos',
        tags: ['HISTORY', 'SPOTLIGHT'],
        title: 'From Face2Face meetups to a state-wide network',
        desc: 'How YALI Network Lagos grew from volunteer workshops in 2016 into a hub with divisions across the state.',
        slug: 'our-story',
        content: [
            `The YALI Network gives young Africans free tools, online courses and connections to become a positive force for change in their communities. In Lagos, members have long met in person to turn that learning into action.`,

            `In February 2016, the YALI Network Face2Face group in Lagos organised its maiden Productivity Enhancement Series workshop at the University of Lagos, a free session on purpose, careers, business and civic engagement.`,

            `In 2017, Ugochi Obidiegwu led the rebirth of YALI Network Lagos as Coordinator. Her executive team ran a Good Governance and Transparency campaign that trained young people in Ijora Badia, sensitised market women and trained members of the Lagos State Youth Parliament.`,

            `The team also ran a safe elections campaign, including a sensitisation walk in Alausa and a gubernatorial debate with governorship candidates, and marked Mandela Day with a free medical and dental check-up for a local community on Lagos Island.`,

            `Today the hub is organised into five IBILE divisions, meets at Face2Face and virtual monthly meetings, and runs programmes like Skills Lab, the Business Clinic and Adopt a School.`,
        ],
    },
];

export const profiles: ITeamMember[] = [
    {
        name: 'Rahbihat Rabiu',
        role: 'State Coordinator',
        image: '/blocks/rahbihat.svg',
        alt: 'Rahbihat Rabiu, State Coordinator',
        position: 'center 35%',
    },
    {
        name: 'Adeyemi Oluwabunmi',
        role: 'Deputy Coordinator',
        image: '/blocks/adeyemi.svg',
        alt: 'Adeyemi Oluwabunmi, Deputy Coordinator',
        position: 'center 35%',
    },
    {
        name: 'Excellent Isaac',
        role: 'Programmes Coordinator',
        image: '/blocks/excellent.svg',
        alt: 'Excellent Isaac, Programmes Coordinator',
        position: 'center 28%',
    },
    {
        name: 'Ugomma Arhuere',
        role: 'General Secretary',
        image: '/blocks/ugomma.svg',
        alt: 'Ugomma Arhuere, General Secretary',
        position: 'center 32%',
    },
    {
        name: 'Odeyemi Emmanuel',
        role: 'Social Media Manager',
        image: '/blocks/emmanuel.svg',
        alt: 'Odeyemi Emmanuel, Social Media and Communications Manager',
        position: 'center 25%',
    },
    {
        name: 'Theresa Chibogu',
        role: 'Financial Secretary',
        image: '/blocks/theresa.svg',
        alt: 'Theresa Chibogu, Financial Secretary',
        position: 'center 25%',
    },
];

export const profiles2027: ITeamMember[] = [
    {
        name: 'Adeyemi Oluwabunmi',
        role: 'Coordinator',
        image: '/blocks/adeyemi-2027.jpg',
        alt: 'Adeyemi Oluwabunmi, Coordinator',
        position: 'center 25%',
    },
    {
        name: 'Theresa Chibogu',
        role: 'Deputy Coordinator and Director of Partnership',
        image: '/blocks/theresa.svg',
        alt: 'Theresa Chibogu, Deputy Coordinator and Director of Partnership',
        position: 'center 25%',
    },
    {
        name: 'James Asu',
        role: 'General Secretary',
        image: '/blocks/james.jpeg',
        alt: 'James Asu, General Secretary',
        position: 'center 25%',
    },
    {
        name: 'Onuawuchi Blessing Chiwendu',
        role: 'Assistant General Secretary',
        image: '/blocks/blessing.jpg',
        alt: 'Onuawuchi Blessing Chiwendu, Assistant General Secretary',
        position: 'center 25%',
    },
    {
        name: 'Odeyemi Emmanuel',
        role: 'Financial Secretary',
        image: '/blocks/emmanuel.svg',
        alt: 'Odeyemi Emmanuel, Financial Secretary',
        position: 'center 25%',
    },
    {
        name: 'Excellent Isaac',
        role: 'Treasurer',
        image: '/blocks/excellent.svg',
        alt: 'Excellent Isaac, Treasurer',
        position: 'center 28%',
    },
    {
        name: 'Marcelo Onyeukwu',
        role: 'Programs Manager',
        image: '/blocks/marcelo.jpg',
        alt: 'Marcelo Onyeukwu, Programs Manager',
        position: 'center 25%',
    },
    {
        name: 'Toheeb Olamide Kolawole',
        role: 'Communication and Social Media Manager',
        image: '/blocks/toheeb-kolawole.jpeg',
        alt: 'Toheeb Olamide Kolawole, Communication and Social Media Manager',
        position: 'center 25%',
    },
];

export const pastCoordinators: ITeamMember[] = [
    {
        name: 'Rahbihat Rabiu',
        role: 'Coordinator, 2026',
        image: '/blocks/rahbihat.svg',
        alt: 'Rahbihat Rabiu, Coordinator in 2026',
        position: 'center 35%',
    },
    {
        name: 'Ojo Semasa',
        role: 'Coordinator, 2025',
        image: '/blocks/ojo-semasa.jpeg',
        alt: 'Ojo Semasa, Coordinator in 2025',
        position: 'center 25%',
    },
    {
        name: 'George Adjete',
        role: 'Coordinator, 2024',
        image: '/blocks/george.jpg',
        alt: 'George Adjete, Coordinator in 2024',
        position: 'center 25%',
    },
    {
        name: 'Olufunmi Olaosun',
        role: 'Coordinator, 2023',
        image: '/blocks/olufunmi-olaosun.jpeg',
        alt: 'Olufunmi Olaosun, Coordinator in 2023',
        position: 'center 25%',
    },
    {
        name: 'Abdulkareem Musa Olayinka',
        role: 'Coordinator, 2022',
        image: '/blocks/abdulkareem-musa-olayinka.jpeg',
        alt: 'Abdulkareem Musa Olayinka, Coordinator in 2022',
        position: 'center 30%',
    },
    {
        name: 'Ruhamah Ifere',
        role: 'Coordinator, 2019',
        image: '/blocks/ruhamah-ifere.jpeg',
        alt: 'Ruhamah Ifere, Coordinator in 2019',
        position: 'center 25%',
    },
    {
        name: 'Julius Abraham Ilori',
        role: 'Coordinator, 2018',
        image: '/blocks/julius-ilori.jpeg',
        alt: 'Julius Abraham Ilori, Coordinator in 2018',
        position: 'center 25%',
    },
    {
        name: 'Ugochi Obidiegwu',
        role: 'Coordinator, 2017',
        image: '/blocks/ugochi.jpg',
        alt: 'Ugochi Obidiegwu, Coordinator in 2017',
        position: 'center 25%',
    },
];

const meetingFaqs = [
    {
        question: 'Who can attend?',
        answer: 'YALI Network Lagos meetings are open to members and intending members. If you are new, sign up for the YALI Network online (it is free) and send us an email to get connected to the hub.',
    },
    {
        question: 'How do I find the date and link?',
        answer: 'Dates, venues and meeting links are shared on our Instagram, X, LinkedIn and Facebook pages, and through member groups.',
    },
    {
        question: 'Does it cost anything?',
        answer: 'No. The YALI Network and its online courses are free, and our community meetings are free to attend.',
    },
];

export const upcomingEvents: IEvent[] = [
    {
        day: 'TBA',
        month: 'JAN',
        type: 'ONLINE',
        location: 'Google Meet',
        title: 'Virtual Monthly Meeting',
        description:
            'Our first monthly meeting of 2027: a guest facilitator, open discussion and a chance to connect with members across Lagos.',
        accent: 'bg-[#15150d] text-white',
        image: '/images/blocks/ynl-img4.jpeg',
        tags: ['ONLINE', 'MONTHLY MEETING'],
        status: 'upcoming',
        dateLabel: 'January 2027 · date to be announced',
        time: 'To be announced',
        format: 'Online',
        cost: 'Free',
        organiser: 'YALI Network Lagos',
        registerUrl: 'https://www.instagram.com/yalinetworklagos/',
        registerLabel: 'Follow for the date',
        content: [
            `Every month, YALI Network Lagos members meet online to learn from a guest facilitator, discuss issues shaping Lagos and Africa, and stay connected between in-person events.`,
            `Because the meeting is online, members from all five IBILE divisions (Ikorodu, Badagry, Ikeja, Lagos Island and Epe) can take part without travelling across Lagos. All you need is a phone or laptop and an internet connection.`,
            `Each session centres on a theme chosen for its relevance to young Africans, from leadership and entrepreneurship to culture, careers and civic life. A guest facilitator opens the conversation, then members ask questions, share their own experience and challenge ideas.`,
            `Recent sessions have covered topics like the future of tourism in Africa. The November 2026 meeting also hosted our first virtual inauguration of intending members, showing how the monthly meeting has become a home for the whole community.`,
            `The date and theme for January 2027 will be shared on our social channels.`,
        ],
        expect: [
            {
                title: 'A guest facilitator',
                description: 'Each session is led by a practitioner who knows the topic first-hand.',
            },
            {
                title: 'Open discussion',
                description: 'Ask questions, share your view and hear how other young leaders think about the issue.',
            },
            {
                title: 'Network updates',
                description: 'Hear about Skills Lab, projects in your division and opportunities across the network.',
            },
            {
                title: 'Join from anywhere',
                description: 'No travel needed. Join from your phone or laptop wherever you are in Lagos.',
            },
        ],
        topics: ['Leadership', 'Entrepreneurship', 'Civic engagement', 'Careers'],
        faqs: meetingFaqs,
        slug: 'virtual-monthly-meeting-jan-2027',
    },
    {
        day: 'TBA',
        month: '2027',
        type: 'FACE2FACE',
        location: 'Lagos',
        title: 'Face2Face Meeting',
        description:
            'Members meet in person to share ideas, hear from facilitators and plan action on issues affecting young people in Lagos.',
        accent: 'bg-[#fff21f]',
        image: '/images/blocks/yali-work.jpeg',
        tags: ['IN PERSON', 'COMMUNITY'],
        status: 'upcoming',
        dateLabel: '2027 · date to be announced',
        time: 'To be announced',
        format: 'In person',
        cost: 'Free',
        organiser: 'YALI Network Lagos',
        registerUrl: 'https://www.instagram.com/yalinetworklagos/',
        registerLabel: 'Follow for the date',
        content: [
            `Face2Face meetings bring YALI Network Lagos members together in person for discussions, facilitated sessions and networking. Past meetings have been hosted at the American Corner, Ikeja.`,
            `Face2Face is where the YALI Network moves from online to in person. The network gives young Africans free online courses, tools and connections. Face2Face meetings give members in the same city a place to meet, share what they are learning and turn it into action in their communities.`,
            `In Lagos, the tradition goes back years. In February 2016, the YALI Network Face2Face group in Lagos organised its maiden Productivity Enhancement Series workshop at the University of Lagos, a free session on purpose, careers, business and civic engagement. Since then, Face2Face meetings have helped launch campaigns, outreaches and community projects across the state.`,
            `A typical meeting includes a facilitated session on a leadership, career or community topic, open discussion and time to plan next steps. Members from all five IBILE divisions (Ikorodu, Badagry, Ikeja, Lagos Island and Epe) come together, so it is also the best way to meet the wider network.`,
            `New to the network? Face2Face is a great first step. Sign up for the YALI Network online, then come along to meet the people behind YALI Network Lagos.`,
            `Dates and venues are announced on our social channels.`,
        ],
        expect: [
            {
                title: 'Meet the network',
                description: 'Put faces to names and meet members from all five IBILE divisions.',
            },
            {
                title: 'Facilitated sessions',
                description: 'Practical conversations on leadership, careers and community issues.',
            },
            {
                title: 'Plan action',
                description: 'Turn ideas into projects you can lead in your own community.',
            },
            {
                title: 'Build friendships',
                description: 'The connections made at Face2Face often outlast the meeting itself.',
            },
        ],
        topics: ['Networking', 'Leadership', 'Community projects', 'Volunteering'],
        faqs: meetingFaqs,
        slug: 'face2face-2027',
    },
    {
        day: 'TBA',
        month: '2027',
        type: 'SKILLS LAB',
        location: 'Lagos',
        title: 'Skills Lab 2027',
        description:
            'A new series of practical sessions on leadership, technology, finance and storytelling for young leaders.',
        accent: 'bg-[#2695bd] text-white',
        image: '/blocks/digital-bridge-volunteer.jpeg',
        tags: ['SKILLS LAB', 'PROFESSIONAL DEVELOPMENT'],
        status: 'upcoming',
        dateLabel: '2027 · series to be announced',
        time: 'To be announced',
        format: 'In person',
        cost: 'Free',
        organiser: 'YALI Network Lagos',
        registerUrl: 'https://www.instagram.com/yalinetworklagos/',
        registerLabel: 'Follow for the dates',
        content: [
            `Skills Lab is our professional development series. In 2026 we delivered six editions covering artificial intelligence, financial management, storytelling and leadership, closing at the U.S. Consulate General, Lagos.`,
            `The series is designed for young people who want to grow as leaders. Each edition focuses on a practical skill, giving members room to learn, exchange ideas, challenge existing perspectives, unlearn and relearn.`,
            `The 2026 series closed with Skills Lab 6.0: Leadership in Action – Essential Skills for Leading Yourself and Others, held at the U.S. Consulate General, Lagos with sessions from Dr Wale Olasoji, Ayisat Agbaje and Yusuf Temilola Nurudeen. The showcase day was delivered with MWFAAN Nigeria, the Mandela Washington Fellowship alumni association.`,
            `Skills Lab 2027 builds on that foundation. Whether you are early in your career, running a business or leading in your community, it is a chance to sharpen your skills alongside other ambitious young leaders.`,
            `The 2027 series will be announced on our social channels.`,
        ],
        expect: [
            {
                title: 'Practical sessions',
                description: 'Skills you can use at work and in your community the next day.',
            },
            {
                title: 'Expert facilitators',
                description: 'Sessions led by experienced professionals and Mandela Washington Fellows.',
            },
            {
                title: 'Learn, unlearn, relearn',
                description: 'Room to exchange ideas and challenge existing perspectives.',
            },
            {
                title: 'A growing network',
                description: 'Meet ambitious young leaders working across every sector.',
            },
        ],
        topicsTitle: 'Topics from the 2026 series',
        topics: ['Artificial intelligence', 'Financial management', 'Storytelling', 'Leadership', 'Professional skills'],
        faqs: meetingFaqs,
        storySlug: 'skills-lab-2026',
        slug: 'skills-lab-2027',
    },
    {
        day: 'TBA',
        month: '2027',
        type: 'PROJECT',
        location: 'IBILE divisions',
        title: 'Adopt a School 2027',
        description:
            'Members across Ikorodu, Badagry, Ikeja, Lagos Island and Epe support underserved schools in their divisions.',
        accent: 'bg-[#e8e3dc]',
        image: '/blocks/education-is-my-right-pupils.jpeg',
        tags: ['EDUCATION', 'COMMUNITY'],
        status: 'upcoming',
        dateLabel: '2027 · dates set by each division',
        time: 'Set by each division',
        format: 'In person',
        cost: 'Volunteer project',
        organiser: 'YALI Network Lagos leadership',
        registerUrl: 'mailto:yalinetworklagos@gmail.com?subject=Adopt%20a%20School%202027',
        registerLabel: 'Volunteer with us',
        content: [
            `Adopt a School is a state-wide YALI Network Lagos initiative. Each IBILE division adopts a school and delivers educational support, mentorship, infrastructure support, health awareness or digital learning.`,
            `The initiative launched in March 2026 to promote sustainable educational development in communities across Lagos State. It runs across all five IBILE divisions: Ikorodu, Badagry, Ikeja, Lagos Island and Epe.`,
            `Each division meets to select a Division Lead, then develops a project plan naming the school, the proposed intervention and the implementation date. Plans are approved by the hub leadership, and the division secures consent from the school management before work begins.`,
            `Members document their work with photos, share it on social media and submit a short report at the end, so the network can capture the outcomes and impact of every intervention.`,
            `Adopt a School reflects what we believe: young leaders can deliver meaningful, measurable impact in their own communities. Organisations that want to support a school can partner with a division by emailing yalinetworklagos@gmail.com.`,
            `Details for the 2027 edition will be shared with members through their divisions.`,
        ],
        highlights: [
            { value: '5', label: 'IBILE divisions' },
        ],
        expectTitle: 'How divisions can help',
        expect: [
            { title: 'Educational support', description: 'Learning materials and support for teachers and students.' },
            { title: 'Mentorship', description: 'Members share their journeys and guide students.' },
            { title: 'Infrastructure support', description: 'Practical improvements to the school environment.' },
            { title: 'Health awareness', description: 'Sessions that help students look after their health.' },
            { title: 'Digital learning', description: 'Introducing students to digital skills and tools.' },
        ],
        topicsTitle: 'Participating divisions',
        topics: ['Ikorodu', 'Badagry', 'Ikeja', 'Lagos Island', 'Epe'],
        faqs: [
            {
                question: 'Who can take part?',
                answer: 'Adopt a School is delivered by YALI Network Lagos members through their IBILE divisions.',
            },
            {
                question: 'How is a Division Lead chosen?',
                answer: 'Each division meets and chooses who will lead its project.',
            },
            {
                question: 'What goes into a project plan?',
                answer: 'The plan names the school, the proposed intervention and the implementation date.',
            },
            {
                question: 'Who approves a project?',
                answer: 'Plans are approved by the hub leadership, and the school management gives consent before work begins.',
            },
            {
                question: 'How is the intervention delivered?',
                answer: 'Members carry out the project in the school and document it with photos.',
            },
            {
                question: 'How is the impact reported?',
                answer: 'Each division submits a short report on outcomes at the end of its project.',
            },
            {
                question: 'Can my organisation support a school?',
                answer: 'Yes. Email yalinetworklagos@gmail.com to discuss partnering with a division.',
            },
        ],
        storySlug: 'adopt-a-school-2026',
        slug: 'adopt-a-school-2027',
    },
];

export const pastEvents: IEvent[] = [
    {
        day: '28',
        month: 'NOV',
        type: 'ONLINE',
        location: 'Google Meet',
        title: 'The Future of Tourism in Africa',
        description:
            'Our November virtual monthly meeting, which also welcomed 2026 intending members into the network.',
        accent: 'bg-[#15150d] text-white',
        image: '/images/blocks/ynl-img1.jpeg',
        tags: ['ONLINE', 'MONTHLY MEETING'],
        status: 'past',
        dateLabel: 'Saturday, 28 November 2026',
        time: '10:00 AM WAT',
        format: 'Online',
        cost: 'Free',
        organiser: 'YALI Network Lagos',
        content: [
            `The November 2026 edition of the YALI Network Lagos Virtual Monthly Meeting explored how Africa can harness its cultural heritage, natural attractions, creativity and technology to grow its tourism industry, create jobs and strengthen its global relevance.`,
            `The session was facilitated by Adeyemi Oluwabunmi, award-winning tourism researcher and founder of Trippers by Bidaymi AMA Ltd, and held on Saturday, 28 November 2026 at 10:00 AM WAT.`,
            `Tourism is one of the sectors where Africa's young people can build businesses and careers. The conversation looked at what the continent already has, from its heritage and landscapes to its creative talent, and how technology can help connect those assets to travellers and markets around the world.`,
            `It also marked a milestone for the network: our first virtual inauguration session for 2026 intending members, officially welcoming them into the YALI Network Lagos community.`,
            `Holding the inauguration online meant new members from across Lagos could be welcomed together, wherever they were. It closed a year in which intending members had already led projects such as Digital Bridge in Ajegunle.`,
        ],
        highlights: [
            { value: '1st', label: 'Virtual inauguration of intending members' },
            { value: '10:00', label: 'AM WAT start on Google Meet' },
        ],
        topicsTitle: 'What we explored',
        topics: ['Cultural heritage', 'Natural attractions', 'Creativity', 'Technology', 'Job creation'],
        agendaTitle: 'Programme',
        agenda: [
            {
                time: '10:00 AM',
                title: 'The Future of Tourism in Africa',
                description: 'How Africa can grow its tourism industry, create jobs and strengthen its global relevance.',
                who: 'Adeyemi Oluwabunmi',
            },
            {
                title: 'Inauguration of 2026 intending members',
                description: 'Our first virtual inauguration, welcoming new members into the community.',
                who: 'YALI Network Lagos',
            },
        ],
        speakersTitle: 'Facilitator',
        speakers: [
            {
                name: 'Adeyemi Oluwabunmi',
                role: 'Tourism researcher · Founder, Trippers by Bidaymi AMA Ltd',
                image: '/blocks/adeyemi.svg',
            },
        ],
        slug: 'future-of-tourism-in-africa',
    },
    {
        day: '24',
        month: 'NOV',
        type: 'SKILLS LAB',
        location: 'U.S. Consulate General, Lagos',
        title: 'Skills Lab 6.0: Leadership in Action',
        description:
            'The final edition of our 2026 Skills Lab series: essential skills for leading yourself and others.',
        accent: 'bg-[#e8e3dc]',
        image: '/images/blocks/yali-capacity.jpeg',
        tags: ['SKILLS LAB', 'LEADERSHIP'],
        status: 'past',
        dateLabel: 'Tuesday, 24 November 2026',
        format: 'In person',
        organiser: 'YALI Network Lagos with MWFAAN Nigeria',
        content: [
            `Skills Lab 6.0: Leadership in Action – Essential Skills for Leading Yourself and Others was the sixth and final edition of the 2026 YALI Network Lagos Skills Lab series, held on Tuesday, 24 November 2026 at the U.S. Consulate General, Lagos.`,
            `Facilitators Dr Wale Olasoji, Ayisat Agbaje and Yusuf Temilola Nurudeen led sessions for members and guests. The showcase day was delivered in partnership with MWFAAN Nigeria, the Mandela Washington Fellowship alumni association.`,
            `The theme brought the year's learning together. After editions on artificial intelligence, financial management and storytelling, the finale turned to leadership itself: how to lead yourself well, and how to lead and support others.`,
            `Across the 2026 series, Skills Lab gave members room to learn, exchange ideas, challenge existing perspectives, unlearn and relearn. Hosting the finale at the U.S. Consulate General, Lagos made it a fitting close to the year.`,
            `The showcase was planned by a committee of Adeyemi Oluwabunmi, Susanne Ogunleye, Julius Ilori, Emonena A. Akwara and Rahbihat Rabiu.`,
            `Six series down, countless lessons gained and many more possibilities ahead. Follow us to hear when the 2027 series opens.`,
        ],
        topicsTitle: 'Across the 2026 series',
        topics: ['Leading yourself', 'Leading others', 'Artificial intelligence', 'Financial management', 'Storytelling'],
        speakersTitle: 'Facilitators',
        speakers: [
            { name: 'Dr Wale Olasoji', role: 'BSc, MBA, FCA, M.IoD, FCMI' },
            { name: 'Ayisat Agbaje', role: 'Facilitator' },
            { name: 'Yusuf Temilola Nurudeen', role: 'Facilitator' },
        ],
        teamTitle: 'Planning committee',
        team: [
            { name: 'Adeyemi Oluwabunmi', role: 'Planning committee', image: '/blocks/adeyemi.svg' },
            { name: 'Susanne Ogunleye', role: 'Planning committee' },
            { name: 'Julius Ilori', role: 'Planning committee' },
            { name: 'Emonena A. Akwara', role: 'Planning committee' },
            { name: 'Rahbihat Rabiu', role: 'Planning committee' },
        ],
        storySlug: 'skills-lab-2026',
        slug: 'skills-lab-6',
    },
    {
        day: '20',
        month: 'NOV',
        type: 'OUTREACH',
        location: 'Ajegunle, Lagos',
        title: 'Digital Bridge',
        description:
            'Digital literacy and responsible AI training for 200+ students across three secondary schools.',
        accent: 'bg-[#2695bd] text-white',
        image: '/blocks/digital-bridge-classroom.jpeg',
        tags: ['EDUCATION', 'OUTREACH'],
        status: 'past',
        dateLabel: 'Friday, 20 November 2026',
        format: 'In person',
        organiser: 'September 2026 Intending Member Cohort',
        content: [
            `The September 2026 Intending Member Cohort of YALI Network Lagos delivered Digital Bridge in Ajegunle, reaching more than 200 secondary school students across three schools with training in digital literacy and the responsible use of artificial intelligence.`,
            `The training aimed to prepare students for opportunities in an increasingly digital world, from using digital tools with confidence to understanding how to use AI responsibly.`,
            `Digital Bridge was led by intending members as part of their journey into the network. It showed that leadership is not just about belonging to a network. It is about taking action, solving problems and creating lasting impact.`,
            `The project was supported by the mentorship of Olumide D. Fakorede, whose guidance helped the cohort plan and deliver it, and documented in partnership with JAG Media.`,
        ],
        highlights: [
            { value: '200+', label: 'Secondary school students' },
            { value: '3', label: 'Schools reached' },
            { value: '1', label: 'Intending member cohort' },
        ],
        topicsTitle: 'What students learned',
        topics: ['Digital literacy', 'Responsible use of AI', 'Digital opportunities'],
        speakersTitle: 'Mentor',
        speakers: [{ name: 'Olumide D. Fakorede', role: 'Project mentor' }],
        partners: ['JAG Media'],
        storySlug: 'digital-bridge-ajegunle',
        slug: 'digital-bridge-ajegunle',
    },
    {
        day: '19',
        month: 'NOV',
        type: 'PITCH',
        location: 'Lagos',
        title: 'Business Clinic Pitch Competition',
        description:
            'Ten finalists, shortlisted from 150+ registrations, pitched after a four-week Mini Accelerator.',
        accent: 'bg-[#fff21f]',
        image: '/images/blocks/what we do.jpeg',
        tags: ['ENTREPRENEURSHIP', 'BUSINESS CLINIC'],
        status: 'past',
        dateLabel: 'Thursday, 19 November 2026',
        format: 'In person',
        organiser: 'YALI Network Lagos',
        content: [
            `The YALI Network Lagos Business Clinic Pitch Competition closed our maiden Business Clinic and Mini Accelerator Programme. Ten finalists pitched to a panel of judges after weeks of business development training and mentorship.`,
            `More than 90 participants took part in the four-week Mini Accelerator, learning how to build sustainable business models, improve their competitiveness and present their businesses to partners and investors. The finalists represented EdTech, the creative industries, manufacturing, healthcare, climate technology and other sectors.`,
            `Scholar Tutor Online (STOT), founded by Abdulrasheed Sifawu, took first place. Ummisnature came second and Balcreatives came third.`,
            `Trophies were only part of the reward. The top five businesses (STOT, Ummisnature, Balcreatives, Ndà Wears and Climate Alpha) each received a scholarship to take one of five professional courses at Youniverse Business School free of charge, and the top six were offered newspaper features.`,
            `Mrs Susanne Ogunleye, National Vice President, Mandela Washington Fellowship, gave the keynote address. The programme was delivered with headline partners American Corner Ikeja and Youniverse Business School, alongside The Mirror Newspaper, The Excellent Isaac Foundation, SEP Concept Media Agency, Ashabi Sauce and El Stanza.`,
            `The planning committee was led by Adeyemi Oluwabunmi, Programme Chair and Convener, with Morenike Ajidagba, Chosen Chigozie Onyegbula, Ifunaya Ernest and Edward Oko. Building better businesses: learn, grow, pitch.`,
        ],
        highlights: [
            { value: '150+', label: 'Business registrations' },
            { value: '90+', label: 'Mini Accelerator participants' },
            { value: '10', label: 'Finalists on pitch day' },
            { value: '5', label: 'Business school scholarships' },
        ],
        agendaTitle: 'The journey',
        agenda: [
            { title: 'Registration', description: 'More than 150 young entrepreneurs registered for the Business Clinic.' },
            { title: 'Four-week Mini Accelerator', description: 'Over 90 participants learned business models, competitiveness and pitching.' },
            { title: 'Shortlisting', description: 'Ten finalists were selected to pitch.' },
            { title: 'Pitch day', time: '19 Nov', description: 'Finalists pitched to a panel of judges. Keynote by Mrs Susanne Ogunleye.' },
            { title: 'Awards', description: 'Plaques, Youniverse Business School scholarships for the top five and newspaper features for the top six.' },
        ],
        results: [
            { place: '1st', name: 'Scholar Tutor Online (STOT)', note: 'Founded by Abdulrasheed Sifawu' },
            { place: '2nd', name: 'Ummisnature' },
            { place: '3rd', name: 'Balcreatives' },
        ],
        finalists: ['STOT', 'Ummisnature', 'Balcreatives', 'Ndà Wears', 'Climate Alpha'],
        topicsTitle: 'Sectors on stage',
        topics: ['EdTech', 'Creative industries', 'Manufacturing', 'Healthcare', 'Climate technology'],
        speakersTitle: 'Keynote',
        speakers: [
            { name: 'Mrs Susanne Ogunleye', role: 'National Vice President, Mandela Washington Fellowship' },
        ],
        teamTitle: 'Planning committee',
        team: [
            { name: 'Adeyemi Oluwabunmi', role: 'Programme Chair and Convener', image: '/blocks/adeyemi.svg' },
            { name: 'Morenike Ajidagba', role: 'Programme Director' },
            { name: 'Chosen Chigozie Onyegbula', role: 'Programme Secretary' },
            { name: 'Ifunaya Ernest', role: 'Public Relations Officer' },
            { name: 'Edward Oko', role: 'Operations Lead' },
        ],
        partners: [
            'American Corner Ikeja',
            'Youniverse Business School',
            'The Mirror Newspaper',
            'The Excellent Isaac Foundation',
            'SEP Concept Media Agency',
            'Ashabi Sauce',
            'El Stanza',
        ],
        storySlug: 'business-clinic-2026',
        slug: 'business-clinic-pitch-2026',
    },
];

export const faqs = [
    {
        question: 'What is the Young African Leaders Initiative (YALI)?',
        answer: 'YALI is the United States government’s signature effort to invest in the next generation of African leaders. It was launched in 2010 and includes the Mandela Washington Fellowship, the YALI Regional Leadership Centers and the YALI Network.',
    },
    {
        question: 'What is the YALI Network?',
        answer: 'The YALI Network is a free online community of more than 600,000 current and future young leaders across sub-Saharan Africa. Members get access to over 25 free online courses and video series, can earn YALI Network certificates, and take part in initiatives like YALIServes, YALICares and YALIEntrepreneurs.',
    },
    {
        question: 'What is YALI Network Lagos?',
        answer: 'YALI Network Lagos is the Lagos State hub of the YALI Network. We bring members together in person and online to learn, connect and lead community projects across the five IBILE divisions of Lagos: Ikorodu, Badagry, Ikeja, Lagos Island and Epe.',
    },
    {
        question: 'Who can join?',
        answer: 'The YALI Network is open to young Africans aged 18 to 35. YALI Network Lagos welcomes students, young professionals and entrepreneurs in Lagos who are passionate about leadership and making a positive impact in their communities.',
    },
    {
        question: 'How do I join YALI Network Lagos?',
        answer: 'First, sign up for the YALI Network for free at yali.state.gov/network. Then email yalinetworklagos@gmail.com or send a WhatsApp message to 0902 977 4385, and we will share the Lagos registration process. New members join as part of an intending member cohort before being inaugurated into the network.',
    },
    {
        question: 'Does it cost anything to join the YALI Network?',
        answer: 'No. Joining the YALI Network and taking its online courses is free.',
    },
    {
        question: 'What activities does YALI Network Lagos run?',
        answer: 'We hold Face2Face and virtual monthly meetings, the Skills Lab professional development series, the Business Clinic and Mini Accelerator for entrepreneurs, and community projects like Adopt a School and Digital Bridge.',
    },
    {
        question: 'Is YALI Network Lagos the same as the Mandela Washington Fellowship?',
        answer: 'No. The Mandela Washington Fellowship is YALI’s flagship exchange programme, bringing African civic, business and community leaders to U.S. colleges and universities for academic coursework and leadership training. YALI Network members can apply for the Fellowship, and Fellowship alumni through MWFAAN Nigeria partner with us on programmes like Skills Lab.',
    },
    {
        question: 'How can my organisation partner with YALI Network Lagos?',
        answer: 'Email yalinetworklagos@gmail.com. We work with partners to host, sponsor and support programmes. Past partners include American Corner Ikeja, Youniverse Business School, MWFAAN Nigeria, The Mirror Newspaper and The Excellent Isaac Foundation.',
    },
];

export const LOGOS = [
    { src: '/images/blocks/usmission.svg', alt: 'U.S. Mission Nigeria' },
    { src: '/images/blocks/learners.svg', alt: 'Learners Corners Hub' },
    { src: '/images/blocks/corner.svg', alt: 'American Corner' },
    {
        src: '/images/blocks/consulate.svg',
        alt: 'U.S. Consulate General, Lagos',
    },
    { src: '/images/blocks/mwf.svg', alt: 'Mandela Washington Fellowship' },
    { src: '/images/blocks/rlc.svg', alt: 'YALI Regional Leadership Center' },
    { src: '/images/blocks/pacepard.svg', alt: 'Pacepard' },
];

export const pagination: IPagination = {
    next: { page: 1, limit: 25 },
    prev: { page: 1, limit: 25 },
};

export const collection: ICollection = {
    data: [],
    count: 0,
    total: 0,
    pagination: pagination,
    loading: false,
    message: 'There are no data currently',
};

export const avatars = [
    {
        name: 'sandra',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/sandra.png',
    },
    {
        name: 'femi',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/femi.png',
    },
    {
        name: 'vivek',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/vivek.png',
    },
    {
        name: 'zuri',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/zuri.png',
    },
    {
        name: 'minho',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/Minho.png',
    },
    {
        name: 'sophie',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/sophie.png',
    },
    {
        name: 'trab',
        avatar: 'https://storage.googleapis.com/pacepard-buckets/trab.png',
    },
];
