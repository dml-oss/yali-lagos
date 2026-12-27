import {
    GraduationCapIcon,
    HeartHandshakeIcon,
    LucideIcon,
    PresentationIcon,
    SchoolIcon,
    SparklesIcon,
    UsersIcon,
    VideoIcon,
} from 'lucide-react';

export type EventTheme = {
    label: string;
    icon: LucideIcon;
    solid: string;
    soft: string;
};

export const eventThemes: Record<string, EventTheme> = {
    ONLINE: { label: 'Online', icon: VideoIcon, solid: 'bg-[#16ABDF] text-white', soft: 'bg-[#e3f5fc]' },
    FACE2FACE: { label: 'Face2Face', icon: UsersIcon, solid: 'bg-[#fff21f] text-[#171817]', soft: 'bg-[#fffbd1]' },
    'SKILLS LAB': { label: 'Skills Lab', icon: GraduationCapIcon, solid: 'bg-[#f85c27] text-white', soft: 'bg-[#ffe9e0]' },
    PROJECT: { label: 'Projects', icon: SchoolIcon, solid: 'bg-[#3fae5a] text-white', soft: 'bg-[#e4f5e8]' },
    OUTREACH: { label: 'Outreach', icon: HeartHandshakeIcon, solid: 'bg-[#e4508f] text-white', soft: 'bg-[#fde7f0]' },
    PITCH: { label: 'Pitch', icon: PresentationIcon, solid: 'bg-[#7b61ff] text-white', soft: 'bg-[#ece8ff]' },
};

export const allEventsTheme: EventTheme = {
    label: 'All events',
    icon: SparklesIcon,
    solid: 'bg-[#15150d] text-white',
    soft: 'bg-stone-100',
};

export const eventPalette = Object.values(eventThemes);

export const themeFor = (type: string) => eventThemes[type] ?? allEventsTheme;
