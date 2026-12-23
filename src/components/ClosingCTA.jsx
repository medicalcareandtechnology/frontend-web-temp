import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClosingCTA = () => {
    return (
        <section className="w-full px-4 md:px-8 py-12 md:py-20 bg-mct-base">
            <Motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7 }}
                className="max-w-[1200px] mx-auto rounded-[36px] md:rounded-[48px] bg-mct-surface border border-mct-primary/10 px-6 py-16 md:px-16 md:py-24 relative overflow-hidden text-center shadow-[0_24px_60px_-28px_rgba(20,28,36,0.12)]"
            >
                {/* Ambient Accents */}
                <div
                    className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(43,91,115,0.12) 0%, transparent 70%)' }}
                />
                <div
                    className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(184,93,114,0.12) 0%, transparent 70%)' }}
                />

                <div className="relative z-10 max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mct-base border border-mct-primary/10 text-[11px] font-sans font-bold tracking-[0.22em] uppercase text-mct-secondary mb-8">
                        Technology For Humanity
                    </span>

                    <h2 className="font-supreme text-[34px] md:text-[50px] lg:text-[58px] font-semibold leading-[1.15] tracking-[-0.02em] text-mct-primary mb-6">
                        Care that moves at the{' '}
                        <span className="font-serif italic font-medium text-mct-secondary">
                            pace of real life.
                        </span>
                    </h2>

                    <p className="font-sans text-[15px] md:text-[18px] text-mct-muted leading-relaxed max-w-2xl mx-auto mb-10">
                        From EaseBand’s discreet everyday relief to NeoArm’s human-centered engineering, MCT builds assistive technology designed to restore comfort, confidence, and independence.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/pre-order"
                            className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-mct-primary text-mct-base font-sans text-[13px] font-bold tracking-[0.14em] uppercase transition-all duration-300 hover:bg-mct-secondary shadow-md w-full sm:w-auto"
                        >
                            <span>Reserve EaseBand</span>
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <Link
                            to="/shop"
                            className="inline-flex items-center justify-center px-9 py-4 rounded-full border border-mct-primary/25 bg-mct-base/70 text-mct-primary font-sans text-[13px] font-bold tracking-[0.14em] uppercase hover:bg-mct-base hover:border-mct-primary/50 transition-all duration-300 w-full sm:w-auto"
                        >
                            Explore Product
                        </Link>
                    </div>
                </div>
            </Motion.div>
        </section>
    );
};

export default ClosingCTA;
