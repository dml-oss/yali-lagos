import { IEventPerson } from '@/utils/interfaces.util';

const avatarColours = [
    'bg-[#fff21f] text-[#171817]',
    'bg-[#2695bd] text-white',
    'bg-[#f85c27] text-white',
    'bg-[#15150d] text-white',
    'bg-[#e8e3dc] text-[#171817]',
];

const initials = (name: string) =>
    name
        .replace(/^(Dr|Mrs|Mr|Ms)\.?\s+/i, '')
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

interface IPersonAvatar {
    person: IEventPerson;
    index?: number;
    size?: 'sm' | 'lg';
}

const PersonAvatar = ({ person, index = 0, size = 'lg' }: IPersonAvatar) => {
    const dimensions =
        size === 'sm' ? 'size-8 text-[11px] ring-2 ring-white' : 'size-16 text-lg';

    if (person.image) {
        return (
            <img
                src={person.image}
                alt=""
                className={`${dimensions} shrink-0 rounded-full bg-[#dce0e8] object-cover`}
            />
        );
    }

    return (
        <span
            aria-hidden="true"
            className={`${dimensions} flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide ${avatarColours[index % avatarColours.length]}`}
        >
            {initials(person.name)}
        </span>
    );
};

export default PersonAvatar;
