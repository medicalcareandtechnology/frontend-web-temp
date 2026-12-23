import React from 'react';
import { motion as Motion } from 'framer-motion';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const teamMembers = [
    {
        name: 'Ritika',
        role: 'Operations Head',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Ritika_zoomed_fmyjdb.jpg',
    },
    {
        name: 'Manvendra',
        role: 'Engineering & Backend',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980699/Manvendra_vqdps2.jpg',
    },
    {
        name: 'Deva Nandhan',
        role: 'R&D Head',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Deva_Nandhan_R_D_Head_zoigy8.png',
    },
    {
        name: 'Sachin Kumar Nishad',
        role: 'Technical Systems',
        url: 'https://res.cloudinary.com/ka8ice0a/image/upload/v1786980683/Sachin_Kumar_Nishad_Technical_zscpou.jpg',
    },
    {
        name: 'Shivansh Srivastav',
        role: 'Technical Engineering',
        url: 'https://res.cloudinary.com/dkganhypn/image/upload/v1784042623/Shivansh_Srivastav_Technical_zq41df.jpg',
    },
    {
        name: 'Subham',
        role: 'IT & Systems',
        url: 'https://res.cloudinary.com/dkganhypn/image/upload/v1769411606/sonu_zoomed_eptgjs.jpg',
    },
];

const AboutTeam = () => {
    return (
        <div className="bg-mct-base min-h-screen text-mct-primary font-sans selection:bg-mct-secondary/20 flex flex-col">
            <SEO
                title="About Us | MCT MedTech"
                description="Meet the engineers, researchers, and builders behind MCT MedTech, EaseBand, and NeoArm."
                url="/team"
            />

            <main className="flex-grow pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
                {/* Header */}
                <Motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-20"
                >
                    <img
                        src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786980985/mct_logo.png"
                        alt="MCT Logo"
                        className="h-16 md:h-20 w-auto object-contain mx-auto mb-6"
                    />
                    <h1 className="font-supreme text-[42px] md:text-[60px] font-semibold text-mct-primary leading-none tracking-[-0.02em] mb-5">
                        About Us
                    </h1>
                    <div className="w-20 h-1 bg-mct-secondary mx-auto rounded-full" />
                </Motion.div>

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-mct-surface border border-mct-primary/10 p-8 md:p-12 rounded-[32px] shadow-sm"
                    >
                        <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-mct-secondary block mb-3">
                            01 · Looking Forward
                        </span>
                        <h2 className="font-serif text-[32px] md:text-[40px] text-mct-primary mb-5">
                            Vision
                        </h2>
                        <p className="font-sans text-[16px] md:text-[18px] text-mct-muted leading-relaxed">
                            To create a world where technology is accessible, meaningful, and designed around real human needs; empowering people to live healthier, more independent, and better lives through thoughtful innovation.
                        </p>
                    </Motion.div>

                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-mct-surface border border-mct-primary/10 p-8 md:p-12 rounded-[32px] shadow-sm"
                    >
                        <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-mct-accent block mb-3">
                            02 · Our Purpose
                        </span>
                        <h2 className="font-serif text-[32px] md:text-[40px] text-mct-primary mb-5">
                            Mission
                        </h2>
                        <p className="font-sans text-[16px] md:text-[18px] text-mct-muted leading-relaxed">
                            To transform real-world challenges into thoughtful, accessible technology by combining engineering, innovation, and human-centered design to create practical solutions that improve everyday lives.
                        </p>
                    </Motion.div>
                </div>

                {/* Founder's Note */}
                <Motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-24"
                >
                    <h2 className="font-sans text-[12px] text-mct-secondary tracking-[0.25em] uppercase font-bold text-center mb-12">
                        Founder’s Note
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center bg-mct-surface/60 border border-mct-primary/10 rounded-[36px] p-6 md:p-10">
                        <div className="aspect-[3/4] rounded-[26px] overflow-hidden shadow-sm bg-mct-surface">
                            <img
                                src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786980672/Rohit_pnspxe.jpg"
                                alt="Rohit Kumar — Founder, MCT"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col justify-center">
                            <p className="font-serif italic text-[20px] md:text-[24px] text-mct-primary leading-relaxed border-l-4 border-mct-secondary pl-6 md:pl-8 mb-6">
                                “At MCT, we believe the true measure of technology is not how advanced it is, but how meaningfully it can improve a person’s life. We started with a simple belief; that real-world problems deserve thoughtful, accessible solutions. Every product we build begins with understanding people, their challenges, and the lives they want to live. As we continue to innovate, our commitment remains the same: to create technology with purpose, empathy, and humanity at its core.”
                            </p>
                            <div className="pl-6 md:pl-8">
                                <p className="font-sans font-bold text-[15px] text-mct-primary">Rohit Kumar</p>
                                <p className="font-sans text-[12px] uppercase tracking-[0.18em] text-mct-muted">
                                    Founder · MCT MedTech
                                </p>
                            </div>
                        </div>
                    </div>
                </Motion.div>

                {/* Meet the Team */}
                <div className="text-center">
                    <h2 className="font-sans text-[12px] text-mct-secondary tracking-[0.25em] uppercase font-bold mb-12">
                        Meet the Team
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-14">
                        {teamMembers.map((member) => (
                            <Motion.div
                                key={member.name}
                                whileHover={{ y: -4 }}
                                className="flex flex-col items-center group"
                            >
                                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-mct-surface shadow-md overflow-hidden mb-3 bg-mct-surface">
                                    <img
                                        src={member.url}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="font-sans text-[14px] font-semibold text-mct-primary">
                                    {member.name}
                                </h3>
                                <p className="font-sans text-[11px] uppercase tracking-wider text-mct-muted mt-0.5">
                                    {member.role}
                                </p>
                            </Motion.div>
                        ))}
                    </div>
                    <p className="font-sans text-[17px] md:text-[20px] text-mct-muted leading-relaxed max-w-3xl mx-auto">
                        Behind every MCT innovation is a team committed to understanding real problems, challenging possibilities, and building technology that makes a meaningful difference.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AboutTeam;
