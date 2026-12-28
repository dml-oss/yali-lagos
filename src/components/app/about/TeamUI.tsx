import { profiles } from "@/_data/seed";
import { ITeamMember } from "@/utils/interfaces.util";
import { cx } from "@/lib/utils";

const initialsOf = (name: string) =>
    name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

interface ITeam {
    title?: string;
    members?: ITeamMember[];
    className?: string;
}

export function Team({
    title = 'Meet the 2026 Executive Team',
    members = profiles,
    className,
}: ITeam) {
    return (
        <div
            className={cx('bg-white px-5 py-24 sm:px-8 lg:px-[4.3vw]', className)}
            aria-label={title}
        >
            <div className="relative mx-auto mb-2 flex min-h-[140px] max-w-[1900px] items-end overflow-hidden rounded-lg bg-[#d3effa] bg-[radial-gradient(#F95C26_1px,transparent_1px)] bg-[size:18px_18px] p-5 sm:min-h-[180px] sm:bg-[size:22px_22px] sm:p-8 lg:min-h-[220px]">
                <h2 className="m-0 max-w-[14ch] text-[clamp(32px,4.4vw,64px)] font-normal leading-[0.98] tracking-[-0.06em] text-[#171817]">
                    {title}
                </h2>
            </div>

            <div
                className="mx-auto grid max-w-[1900px] grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
                aria-label="Meet the team"
            >
                {members.map((profile) => (
                    <article
                        key={profile.name}
                        className="group relative min-h-[460px] overflow-hidden max-sm:aspect-auto sm:aspect-[0.72] rounded-lg bg-[#dedbd5] shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:min-h-[520px] lg:aspect-auto lg:min-h-[min(72vh,550px)]"
                    >
                        {profile.image ? (
                            <img
                                src={profile.image}
                                alt={profile.alt}
                                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                style={{ objectPosition: profile.position }}
                            />
                        ) : (
                            <div
                                className="absolute inset-0 flex items-center justify-center bg-[#0D252B] bg-[radial-gradient(rgba(42,170,224,0.35)_1px,transparent_1px)] bg-[size:18px_18px] pb-24"
                                role="img"
                                aria-label={profile.alt}
                            >
                                <span className="font-serif text-[clamp(88px,9vw,132px)] leading-none tracking-[-0.04em] text-[#2aaae0] transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                                    {initialsOf(profile.name)}
                                </span>
                            </div>
                        )}
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"
                            aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-white sm:px-6 sm:pb-6">
                            <h2 className="m-0 font-serif text-[24px] font-semibold leading-tight">
                                {profile.name}
                            </h2>
                            <p className="mt-1 m-0 font-serif text-[14px] leading-tight text-white/80">
                                {profile.role}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
