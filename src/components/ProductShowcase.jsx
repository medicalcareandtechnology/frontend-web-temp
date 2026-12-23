import React from 'react';
import { motion as Motion } from 'framer-motion';

const callouts = [
    'Soft, breathable materials',
    'Ultra-thin, discreet profile',
    'Precision-fit design',
    'Intuitive one-touch control',
];

const ProductShowcase = () => {
    return (
        <section id="product-showcase" className="w-full bg-mct-base pt-20 md:pt-28 pb-12 px-4 md:px-8">
            <div className="max-w-[1200px] mx-auto">
                <Motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="font-supreme text-[32px] md:text-[48px] lg:text-[56px] font-semibold leading-[1.18] tracking-[-0.02em] text-mct-primary mb-6">
                        Relief, Designed Around You
                        <br />
                        That Feels Like You.
                    </h2>
                    <p className="font-sans text-[16px] md:text-[18px] text-mct-muted max-w-3xl leading-relaxed mb-16 md:mb-24 mt-4">
                        EaseBand combines targeted heat and gentle vibration in a wearable, thoughtfully designed therapeutic device form; helping you manage menstrual discomfort while keeping you comfortable and free to move through your day.
                    </p>
                </Motion.div>

                {/* Product Graphic with Animated Callout Pins */}
                <div className="relative w-full max-w-[1000px] mx-auto mt-14 md:mt-20 mb-10 md:mb-24">
                    <div className="w-full aspect-auto md:aspect-[2/1] border border-mct-primary/15 rounded-[24px] md:rounded-[32px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(20,28,36,0.12)] bg-mct-surface">
                        <picture className="block w-full md:h-full">
                            <source
                                media="(max-width: 767px)"
                                srcSet="https://res.cloudinary.com/dkganhypn/image/upload/v1791456035/easebandProduct_xcwdml.jpg"
                            />
                            <img
                                src="https://res.cloudinary.com/dkganhypn/image/upload/v1791124413/easeband_Product_gc6z7x.jpg"
                                alt="EaseBand Wearable Device"
                                className="w-full h-auto object-contain md:h-full md:object-cover"
                            />
                        </picture>
                    </div>

                    {/* Top Left Callout */}
                    <Motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="absolute top-0 left-[6%] md:left-[10%] -translate-y-full hidden md:flex items-end"
                    >
                        <svg width="44" height="40" viewBox="0 0 44 40" fill="none" className="overflow-visible">
                            <path d="M 0 40 L 0 10 L 44 10" stroke="var(--color-mct-primary)" strokeOpacity="0.4" strokeWidth="1" />
                            <circle cx="44" cy="10" r="2.75" fill="var(--color-mct-secondary)" />
                        </svg>
                        <span className="absolute bottom-[32px] left-[52px] font-sans text-[14px] font-medium whitespace-nowrap text-mct-primary">
                            Intuitive one-touch control
                        </span>
                    </Motion.div>

                    {/* Top Right Callout */}
                    <Motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="absolute top-0 right-[18%] md:right-[22%] -translate-y-full hidden md:flex items-end"
                    >
                        <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="overflow-visible">
                            <path d="M 0 40 L 0 10 L 60 10" stroke="var(--color-mct-primary)" strokeOpacity="0.4" strokeWidth="1" />
                            <circle cx="60" cy="10" r="2.75" fill="var(--color-mct-secondary)" />
                        </svg>
                        <span className="absolute bottom-[32px] left-[68px] font-sans text-[14px] font-medium whitespace-nowrap text-mct-primary">
                            Soft, breathable materials
                        </span>
                    </Motion.div>

                    {/* Bottom Left Callout */}
                    <Motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="absolute bottom-0 left-[6%] md:left-[10%] translate-y-full hidden md:flex flex-col items-center"
                    >
                        <svg width="20" height="40" viewBox="0 0 20 40" fill="none" className="overflow-visible">
                            <path d="M 10 0 L 10 40" stroke="var(--color-mct-primary)" strokeOpacity="0.4" strokeWidth="1" />
                            <circle cx="10" cy="40" r="2.75" fill="var(--color-mct-secondary)" />
                        </svg>
                        <span className="absolute top-[48px] font-sans text-[14px] font-medium whitespace-nowrap text-mct-primary">
                            Ultra-thin, discreet profile
                        </span>
                    </Motion.div>

                    {/* Bottom Right Callout */}
                    <Motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                        className="absolute bottom-0 right-[25%] md:right-[30%] translate-y-full hidden md:flex items-start"
                    >
                        <svg width="40" height="60" viewBox="0 0 40 60" fill="none" className="overflow-visible">
                            <path d="M 0 0 L 0 40 L 40 40" stroke="var(--color-mct-primary)" strokeOpacity="0.4" strokeWidth="1" />
                            <circle cx="40" cy="40" r="2.75" fill="var(--color-mct-secondary)" />
                        </svg>
                        <span className="absolute top-[48px] left-[48px] font-sans text-[14px] font-medium whitespace-nowrap text-mct-primary">
                            Precision-fit design
                        </span>
                    </Motion.div>
                </div>

                {/* Mobile Callout Pills */}
                <div className="flex flex-wrap gap-2.5 justify-center md:hidden mt-6">
                    {callouts.map((label) => (
                        <span
                            key={label}
                            className="px-4 py-2 rounded-full bg-mct-surface border border-mct-primary/10 text-[12px] font-sans font-medium text-mct-primary"
                        >
                            {label}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
