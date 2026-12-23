import React from 'react';
import { motion as Motion } from 'framer-motion';

const Features = () => {
    return (
        <section id="features" className="w-full bg-mct-base py-16 md:py-24 px-4 md:px-8">
            <div className="max-w-[1200px] mx-auto">
                <Motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.65 }}
                >
                    <h2 className="font-supreme text-[38px] md:text-[48px] font-semibold text-mct-primary mb-2 tracking-[-0.02em]">
                        Features
                    </h2>
                    <p className="font-sans text-[16px] md:text-[18px] text-mct-muted mb-12">
                        Built with love and engineered to strengthen trust
                    </p>
                </Motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6">
                    {/* Card 1: Tall 45°C Heat */}
                    <Motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-1 md:row-span-2 bg-mct-surface border border-mct-primary/10 rounded-[32px] flex flex-col justify-end relative overflow-hidden min-h-[440px] md:min-h-0"
                    >
                        <img
                            src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786982142/layers.jpg"
                            alt="EaseBand Multi-layer Heating Element"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div className="relative mt-auto p-8 pt-32 flex flex-col justify-end bg-gradient-to-t from-mct-base via-mct-base/92 to-transparent z-10">
                            <div className="flex items-baseline mb-4">
                                <span className="font-sans text-[58px] lg:text-[64px] font-semibold text-mct-primary leading-none">
                                    45°C
                                </span>
                                <span className="font-serif text-[32px] text-mct-accent italic ml-2 leading-none">
                                    Heat
                                </span>
                            </div>
                            <h3 className="font-sans text-[13px] font-bold text-mct-primary uppercase tracking-[0.16em] mb-3">
                                Soothing Warmth
                            </h3>
                            <p className="font-sans text-[15px] text-mct-primary/80 leading-relaxed pr-2">
                                Instant, enveloping heat reaches 45°C in less than 5 seconds. Intelligent monitoring ensures perfectly sustained comfort.
                            </p>
                        </div>
                    </Motion.div>

                    {/* Card 2: Ergonomic Softness */}
                    <Motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-mct-surface border border-mct-primary/10 rounded-[32px] aspect-square md:aspect-auto min-h-[280px] relative overflow-hidden flex flex-col"
                    >
                        <img
                            src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786981643/2.jpg"
                            alt="Ergonomic Softness"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="relative mt-auto p-6 pb-8 bg-gradient-to-t from-mct-primary/70 to-transparent">
                            <h3 className="font-sans text-[13px] font-bold text-white uppercase tracking-[0.2em] text-center">
                                Ergonomic Softness
                            </h3>
                        </div>
                    </Motion.div>

                    {/* Card 3: 3 Modes Gentle Pulse */}
                    <Motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="bg-mct-surface/70 border border-mct-primary/10 rounded-[32px] aspect-square md:aspect-auto min-h-[280px] p-8 flex flex-col justify-center"
                    >
                        <h3 className="font-serif text-[44px] lg:text-[48px] text-mct-primary leading-none mb-3">
                            3 Modes
                        </h3>
                        <div className="w-10 h-px bg-mct-secondary/60 mb-6" />
                        <h4 className="font-sans text-[13px] font-bold text-mct-primary uppercase tracking-[0.16em] mb-3">
                            Gentle Pulse
                        </h4>
                        <p className="font-sans text-[15px] text-mct-muted leading-relaxed">
                            Graceful vibration patterns designed to quietly interrupt pain signals and deeply relax tense muscles.
                        </p>
                    </Motion.div>

                    {/* Card 4: 4 Hours Lasting Relief */}
                    <Motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-mct-surface/70 border border-mct-primary/10 rounded-[32px] aspect-square md:aspect-auto min-h-[280px] p-8 flex flex-col justify-center"
                    >
                        <h3 className="font-sans text-[44px] lg:text-[48px] font-semibold text-mct-primary leading-none mb-3">
                            4 Hours
                        </h3>
                        <div className="w-10 h-px bg-mct-secondary/60 mb-6" />
                        <h4 className="font-sans text-[13px] font-bold text-mct-primary uppercase tracking-[0.16em] mb-3">
                            Lasting Relief
                        </h4>
                        <p className="font-sans text-[15px] text-mct-muted leading-relaxed">
                            Experience uninterrupted comfort. Engineered to support you effortlessly.
                        </p>
                    </Motion.div>

                    {/* Card 5: Invisible Comfort Video */}
                    <Motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="bg-mct-surface border border-mct-primary/10 rounded-[32px] aspect-square md:aspect-auto min-h-[280px] relative overflow-hidden flex flex-col"
                    >
                        <video
                            src="https://res.cloudinary.com/ka8ice0a/video/upload/v1786981644/3.mp4"
                            className="absolute inset-0 w-full h-full object-cover"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                        <div className="relative mt-auto p-6 pb-8 bg-gradient-to-t from-mct-primary/70 to-transparent z-20">
                            <h3 className="font-sans text-[13px] font-bold text-white uppercase tracking-[0.2em] text-center">
                                Invisible Comfort
                            </h3>
                        </div>
                    </Motion.div>
                </div>
            </div>
        </section>
    );
};

export default Features;
