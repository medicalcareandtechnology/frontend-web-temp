import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';

const teamAvatars = [
    {
        name: 'Rohit Kumar',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980672/Rohit_pnspxe.jpg',
    },
    {
        name: 'Ritika',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Ritika_zoomed_fmyjdb.jpg',
    },
    {
        name: 'Manvendra',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980699/Manvendra_vqdps2.jpg',
    },
    {
        name: 'Deva Nandhan',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Deva_Nandhan_R_D_Head_zoigy8.png',
    },
    {
        name: 'Sachin Kumar Nishad',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Sachin_Kumar_Nishad_Technical_zscpou.jpg',
    },
];

const EthosSection = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section id="ethos" className="relative z-10 py-24 md:py-32 px-4 md:px-8 flex flex-col items-center text-center bg-mct-base">
            <Motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-5xl mx-auto"
            >
                <h2 className="font-supreme text-[32px] md:text-[48px] lg:text-[56px] font-semibold leading-[1.2] tracking-[-0.02em] text-mct-primary mb-6">
                    Thoughtful people. Meaningful
                    <br />
                    problems.
                    <span className="inline-block align-middle w-[104px] md:w-[160px] h-[40px] md:h-[60px] rounded-full border border-mct-primary/20 mx-2.5 shadow-sm overflow-hidden relative bg-mct-surface">
                        <video
                            src="https://res.cloudinary.com/ka8ice0a/video/upload/v1786947224/hero.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </span>
                    <br />
                    Technology with purpose.
                </h2>

                <p className="font-sans text-[16px] md:text-[18px] font-normal mb-10 leading-[26px] md:leading-[29px] text-mct-muted max-w-2xl mx-auto">
                    At MCT, we bring together curious minds, engineering, and empathy to turn real-world challenges into meaningful solutions. We build technology not simply for what it can do, but for the difference it can make in people’s lives.
                </p>

                {/* Overlapping Team Avatar Stack */}
                <div className="flex justify-center items-center pl-4">
                    {teamAvatars.map((member, idx) => {
                        const isHovered = hoveredIndex === idx;
                        return (
                            <Motion.div
                                key={member.name}
                                className="relative -ml-4 md:-ml-5 first:ml-0"
                                style={{ zIndex: isHovered ? 30 : teamAvatars.length - idx }}
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                whileHover={{ scale: 1.15, y: -4 }}
                                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                            >
                                <img
                                    src={member.url}
                                    alt={member.name}
                                    className="w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] border-mct-base object-cover shadow-md cursor-pointer bg-mct-surface"
                                />
                                {isHovered && (
                                    <span className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full mt-2.5 px-3 py-1 rounded-full bg-mct-primary text-mct-base text-[11px] font-sans font-medium whitespace-nowrap shadow-md pointer-events-none">
                                        {member.name}
                                    </span>
                                )}
                            </Motion.div>
                        );
                    })}
                </div>
            </Motion.div>
        </section>
    );
};

export default EthosSection;
