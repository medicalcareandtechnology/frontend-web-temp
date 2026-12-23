import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroSlides = [
    {
        id: 'ecosystem',
        label: 'MCT Ecosystem',
        desktop: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791124413/mct1_ccipxz.jpg',
        mobile: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791456036/m1_grws83.jpg',
    },
    {
        id: 'easeband',
        label: 'EaseBand',
        desktop: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791124413/mct2_clgabq.jpg',
        mobile: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791456036/m2_l7wqvn.jpg',
    },
    {
        id: 'neoarm',
        label: 'NeoArm',
        desktop: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791124413/mct3_egq1er.jpg',
        mobile: 'https://res.cloudinary.com/dkganhypn/image/upload/v1791456035/m3_kyp54k.jpg',
    },
];

const Hero = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % heroSlides.length);
        }, 4800);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative bg-mct-base pt-20 md:pt-0">
            <div className="relative h-[78vh] min-h-[520px] md:h-screen w-full overflow-hidden bg-mct-surface">
                {heroSlides.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                        <picture
                            key={slide.id}
                            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-out ${
                                isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                            }`}
                        >
                            <source media="(max-width: 767px)" srcSet={slide.mobile} />
                            <source media="(min-width: 768px)" srcSet={slide.desktop} />
                            <img
                                src={slide.desktop}
                                alt={`MCT ${slide.label}`}
                                className="w-full h-full object-cover object-center"
                            />
                        </picture>
                    );
                })}

                {/* Subtle bottom gradient for crisp controls readability */}
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-mct-primary/45 via-mct-primary/15 to-transparent z-20 pointer-events-none" />

                {/* Refined Bottom Hero Controls & Quick Actions */}
                <div className="absolute bottom-6 md:bottom-8 inset-x-0 z-30 px-4 md:px-10">
                    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                        {/* Slide Switcher Pill */}
                        <div className="flex items-center gap-1.5 bg-mct-base/85 backdrop-blur-xl border border-mct-primary/15 rounded-full p-1.5 shadow-lg">
                            {heroSlides.map((slide, idx) => {
                                const isCurrent = idx === activeSlide;
                                return (
                                    <button
                                        key={slide.id}
                                        type="button"
                                        onClick={() => setActiveSlide(idx)}
                                        className={`relative px-3.5 py-1.5 rounded-full text-[11px] md:text-[12px] font-sans font-semibold tracking-wide transition-colors cursor-pointer ${
                                            isCurrent ? 'text-mct-base' : 'text-mct-primary/70 hover:text-mct-primary'
                                        }`}
                                    >
                                        {isCurrent && (
                                            <Motion.span
                                                layoutId="hero-slide-pill"
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                                className="absolute inset-0 rounded-full bg-mct-primary"
                                            />
                                        )}
                                        <span className="relative z-10 flex items-center gap-1.5">
                                            <span className="opacity-60">0{idx + 1}</span>
                                            <span>{slide.label}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center gap-3">
                            <a
                                href="#product-showcase"
                                className="px-5 py-2.5 rounded-full bg-mct-base/85 backdrop-blur-xl border border-mct-primary/15 text-mct-primary font-sans text-[12px] font-semibold tracking-wide hover:bg-mct-base transition-colors shadow-sm"
                            >
                                Explore EaseBand
                            </a>
                            <Link
                                to="/pre-order"
                                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-mct-primary text-mct-base font-sans text-[12px] font-semibold tracking-wide hover:bg-mct-secondary transition-colors shadow-md"
                            >
                                <span>Reserve Now</span>
                                <ArrowDownRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
