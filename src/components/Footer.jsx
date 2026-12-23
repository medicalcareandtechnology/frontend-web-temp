import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 w-full bg-mct-primary text-mct-base pt-20 md:pt-24 pb-12 px-6 md:px-12 lg:px-20 rounded-t-[40px] md:rounded-t-[56px] mt-8 overflow-hidden">
            {/* Subtle ambient glow */}
            <div
                className="absolute -top-32 right-0 w-[500px] h-[300px] pointer-events-none opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(43,91,115,0.45) 0%, transparent 70%)',
                }}
            />

            <div className="max-w-[1200px] mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
                    {/* Brand */}
                    <div className="md:col-span-5 lg:col-span-6 flex flex-col space-y-5">
                        <Link to="/" className="flex items-center gap-3 w-fit group">
                            <span className="font-serif text-[32px] md:text-[40px] font-bold tracking-widest text-mct-base leading-none">
                                MCT
                            </span>
                            <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-mct-base/55 border-l border-mct-base/20 pl-3">
                                MedTech
                            </span>
                        </Link>
                        <p className="font-sans text-[15px] md:text-[17px] leading-relaxed max-w-sm text-mct-base/75 font-light">
                            Thoughtful medical technology designed around real human needs. Comfort, precision, and everyday care.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-3 lg:col-span-3 flex flex-col space-y-5">
                        <h4 className="font-serif text-[20px] md:text-[22px] font-medium text-mct-base">
                            Navigation
                        </h4>
                        <nav className="flex flex-col space-y-3.5 font-sans text-[15px] font-normal text-mct-base/75">
                            <Link to="/" className="hover:text-mct-base transition-colors w-fit">
                                Home
                            </Link>
                            <Link to="/shop" className="hover:text-mct-base transition-colors w-fit">
                                Product
                            </Link>
                            <Link to="/team" className="hover:text-mct-base transition-colors w-fit">
                                About Us
                            </Link>
                            <Link to="/contact" className="hover:text-mct-base transition-colors w-fit">
                                Contact
                            </Link>
                        </nav>
                    </div>

                    {/* Get in Touch */}
                    <div className="md:col-span-4 lg:col-span-3 flex flex-col space-y-5">
                        <h4 className="font-serif text-[20px] md:text-[22px] font-medium text-mct-base">
                            Get in Touch
                        </h4>
                        <div className="flex flex-col space-y-3.5 font-sans text-[15px] font-normal text-mct-base/75">
                            <a
                                href="mailto:info.medcaretech@gmail.com"
                                className="flex items-center gap-2.5 hover:text-mct-base transition-colors w-fit"
                            >
                                <Mail className="w-4 h-4 text-mct-accent shrink-0" />
                                <span>info.medcaretech@gmail.com</span>
                            </a>
                            <a
                                href="tel:+918699715686"
                                className="flex items-center gap-2.5 hover:text-mct-base transition-colors w-fit"
                            >
                                <Phone className="w-4 h-4 text-mct-accent shrink-0" />
                                <span>+91 86997 15686</span>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4 pt-2">
                            <a
                                href="https://www.instagram.com/medicalcaretechnology/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="MCT Instagram"
                                className="w-10 h-10 rounded-full border border-mct-base/20 flex items-center justify-center text-mct-base/70 hover:text-mct-base hover:border-mct-base/50 transition-colors"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                            <a
                                href="https://www.linkedin.com/company/mct-medcaretech/about/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="MCT LinkedIn"
                                className="w-10 h-10 rounded-full border border-mct-base/20 flex items-center justify-center text-mct-base/70 hover:text-mct-base hover:border-mct-base/50 transition-colors"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-mct-base/15 flex flex-col md:flex-row items-center justify-between font-sans text-[13px] text-mct-base/60 gap-4">
                    <p>© {currentYear} MCT MedTech. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <Link to="/privacy" className="hover:text-mct-base transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="hover:text-mct-base transition-colors">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
