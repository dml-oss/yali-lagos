import { faqs } from '@/_data/seed';
import TitleText from '@/components/animations/TitleText';
import Wrapper from '@/components/ui/Wrapper';
import { PlusIcon } from 'lucide-react';

const Faqs = () => {
    return (
        <>
            <div className="bg-white min-h-screen py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24">
                            {/* Left Column - Title and Info */}
                            <div className="flex flex-col justify-start">
                                <div className="space-y-6">
                                   
                                    <div className="space-y-4">
                                        <h2 className="m-0 text-[clamp(28px,3.4vw,40px)] font-normal leading-[1.05] tracking-[-0.05em] text-[#171817]">
                                            Common questions, straight answers
                                        </h2>
                                        <p className="text-[1rem] sm:text-[1.125rem] font-inter text-black/70 leading-relaxed max-w-md">
                                            Have a question that&apos;s not
                                            covered here? Email us at{' '}
                                            <a
                                                href="mailto:yalinetworklagos@gmail.com"
                                                className="text-black underline underline-offset-2"
                                            >
                                                yalinetworklagos@gmail.com
                                            </a>
                                            .
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - FAQ Items */}
                            <div className="divide-y divide-black/10 rounded-lg bg-[#e3f5fc]">
                                {faqs.map((item) => (
                                    <details key={item.question} name="faqs" className="group p-5 sm:p-6">
                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg leading-tight tracking-[-0.02em] text-[#171817] [&::-webkit-details-marker]:hidden">
                                            {item.question}
                                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#16ABDF] text-white">
                                                <PlusIcon
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="transition-transform group-open:rotate-45"
                                                />
                                            </span>
                                        </summary>
                                        <p className="mt-3 text-[15px] leading-[1.7] text-[#55514d] sm:text-base">
                                            {item.answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </Wrapper>
            </div>
        </>
    );
};

export default Faqs;
