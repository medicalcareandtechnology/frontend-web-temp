import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const narrativeItems = [
    {
        index: '01',
        tag: 'Human-First Empathy',
        question: 'What Drives Us?',
        answer:
            'We believe technology should begin with people. Every meaningful innovation starts by understanding a real need, listening to the people experiencing it, and asking how technology can make their lives better.',
    },
    {
        index: '02',
        tag: 'Accessible Engineering',
        question: 'What Do We Build?',
        answer:
            'We design and develop thoughtful, accessible technology that addresses real-world challenges; turning ideas, engineering, and human insight into practical solutions people can actually use.',
    },
    {
        index: '03',
        tag: 'Purposeful Innovation',
        question: 'Why MCT?',
        answer:
            'Because innovation means more than building something new. It means building something useful, meaningful, and human. At MCT, we bring together engineering and empathy to create technology with a purpose.',
    },
];

const QuestionsSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % narrativeItems.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [isPaused]);

    const current = narrativeItems[activeIndex];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + narrativeItems.length) % narrativeItems.length);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % narrativeItems.length);
    };

    return (
        <section
            id="philosophy"
            className="relative z-10 w-full px-4 md:px-8 py-16 md:py-24 bg-mct-base"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="max-w-[1200px] mx-auto">
                {/* Section Eyebrow */}
                <div className="flex items-center justify-between mb-8 md:mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-px bg-mct-secondary" />
                        <span className="font-sans text-[11px] md:text-[12px] font-bold tracking-[0.22em] uppercase text-mct-secondary">
                            Our Philosophy
                        </span>
                    </div>
                    <span className="hidden sm:inline font-sans text-[12px] text-mct-muted">
                        Select a pillar to explore
                    </span>
                </div>

                {/* Redesigned Split Editorial Panel */}
                <div className="rounded-[32px] md:rounded-[48px] bg-mct-surface border border-mct-primary/10 p-4 md:p-6 shadow-[0_24px_60px_-24px_rgba(20,28,36,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
                    {/* Left Column: Interactive Question Selector */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                        <div className="flex flex-col gap-3">
                            {narrativeItems.map((item, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={item.index}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        className={`relative text-left rounded-[24px] p-5 md:p-6 transition-colors duration-300 cursor-pointer border ${
                                            isActive
                                                ? 'bg-mct-base border-mct-primary/15 shadow-sm'
                                                : 'bg-transparent border-transparent hover:bg-mct-base/55'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="space-y-1.5">
                                                <div className="flex items-center gap-2.5">
                                                    <span
                                                        className={`font-sans text-[11px] font-bold tracking-[0.2em] uppercase ${
                                                            isActive ? 'text-mct-accent' : 'text-mct-muted'
                                                        }`}
                                                    >
                                                        {item.index}
                                                    </span>
                                                    <span className="w-1 h-1 rounded-full bg-mct-primary/20" />
                                                    <span className="font-sans text-[11px] font-semibold tracking-wider uppercase text-mct-muted">
                                                        {item.tag}
                                                    </span>
                                                </div>
                                                <h3
                                                    className={`font-serif text-[22px] md:text-[26px] leading-snug transition-colors ${
                                                        isActive ? 'text-mct-primary font-semibold' : 'text-mct-primary/65 font-normal'
                                                    }`}
                                                >
                                                    {item.question}
                                                </h3>
                                            </div>
                                            <span
                                                className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                                                    isActive
                                                        ? 'bg-mct-primary text-mct-base translate-x-0'
                                                        : 'bg-mct-primary/5 text-mct-primary/40'
                                                }`}
                                            >
                                                <ArrowRight size={15} />
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Controls Bar */}
                        <div className="hidden lg:flex items-center justify-between px-4 pt-3">
                            <div className="flex items-center gap-2">
                                {narrativeItems.map((item, idx) => (
                                    <button
                                        key={item.index}
                                        type="button"
                                        aria-label={`Go to ${item.question}`}
                                        onClick={() => setActiveIndex(idx)}
                                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                            idx === activeIndex ? 'w-8 bg-mct-primary' : 'w-2 bg-mct-primary/20 hover:bg-mct-primary/40'
                                        }`}
                                    />
                                ))}
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    aria-label="Previous question"
                                    className="w-9 h-9 rounded-full border border-mct-primary/15 flex items-center justify-center text-mct-primary hover:bg-mct-primary hover:text-mct-base transition-colors cursor-pointer"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    aria-label="Next question"
                                    className="w-9 h-9 rounded-full border border-mct-primary/15 flex items-center justify-center text-mct-primary hover:bg-mct-primary hover:text-mct-base transition-colors cursor-pointer"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: High-Contrast Obsidian Narrative Stage */}
                    <div className="lg:col-span-7 relative rounded-[26px] md:rounded-[38px] bg-mct-primary text-mct-base p-8 md:p-14 flex flex-col justify-between min-h-[340px] md:min-h-[430px] overflow-hidden">
                        {/* Ambient Radial Glows */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse at 15% 15%, rgba(43,91,115,0.35) 0%, transparent 55%), radial-gradient(ellipse at 90% 85%, rgba(184,93,114,0.22) 0%, transparent 55%)',
                            }}
                        />

                        {/* Watermark Index */}
                        <span
                            aria-hidden="true"
                            className="font-serif text-[120px] md:text-[170px] leading-none text-mct-base/[0.05] select-none absolute -top-3 right-6 md:right-10 pointer-events-none"
                        >
                            {current.index}
                        </span>

                        <AnimatePresence mode="wait">
                            <Motion.div
                                key={current.index}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="relative z-10 flex flex-col h-full justify-between gap-10"
                            >
                                <div className="space-y-4">
                                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mct-base/10 border border-mct-base/15 text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-mct-base/85">
                                        <span className="w-1.5 h-1.5 rounded-full bg-mct-accent" />
                                        {current.tag}
                                    </span>

                                    <h3 className="font-serif text-[32px] md:text-[46px] leading-[1.12] text-mct-base font-medium">
                                        {current.question}
                                    </h3>
                                </div>

                                <p className="font-sans text-[17px] md:text-[22px] leading-[1.6] text-mct-base/85 font-light max-w-2xl">
                                    {current.answer}
                                </p>
                            </Motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuestionsSection;
