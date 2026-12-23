import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ toggleChatbot }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/shop', label: 'Product' },
        { to: '/team', label: 'About Us' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
                <nav
                    className={`pointer-events-auto w-full max-w-5xl rounded-full px-4 md:px-5 py-2 flex items-center justify-between transition-all duration-500 backdrop-blur-xl border ${
                        isScrolled || isMobileMenuOpen
                            ? 'bg-mct-base/95 border-mct-primary/15 shadow-[0_10px_35px_-10px_rgba(20,28,36,0.14)]'
                            : 'bg-mct-base/75 border-mct-primary/12 shadow-[0_8px_28px_-10px_rgba(20,28,36,0.08)]'
                    }`}
                >
                    {/* Brand Logo */}
                    <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="pl-1 md:pl-2 relative group flex items-center">
                        <img
                            src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786980985/mct_logo.png"
                            alt="MCT Logo"
                            className="h-9 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="hidden md:flex absolute left-2 top-full mt-2.5 px-3 py-1 bg-mct-primary text-mct-base text-[11px] font-sans tracking-wide rounded-full opacity-0 group-hover:opacity-100 transition-opacity items-center shadow-md pointer-events-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-mct-accent mr-2" />
                            medcaretech
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8 font-sans text-[15px] font-medium text-mct-primary/85">
                        {navLinks.map((item) => {
                            const isActive = location.pathname === item.to;
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`relative py-1 transition-colors duration-200 hover:text-mct-primary ${
                                        isActive ? 'text-mct-primary font-semibold' : ''
                                    }`}
                                >
                                    {item.label}
                                    {isActive && (
                                        <Motion.span
                                            layoutId="nav-active-dot"
                                            className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-mct-secondary"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2.5 md:gap-3">
                        <button
                            onClick={toggleChatbot}
                            className="p-2.5 rounded-full text-mct-primary/80 hover:text-mct-primary hover:bg-mct-primary/5 transition-colors cursor-pointer"
                            aria-label="Open Chat"
                            title="Ask MCT Assistant"
                        >
                            <MessageSquare size={18} strokeWidth={1.75} />
                        </button>

                        <Link
                            to="/shop"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="group relative overflow-hidden px-5 md:px-6 py-2.5 rounded-full border border-mct-primary/80 text-mct-primary font-sans text-[11px] md:text-[12px] font-bold tracking-[0.14em] uppercase flex items-center justify-center transition-colors duration-300"
                        >
                            <span className="absolute inset-0 bg-mct-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                            <span className="relative z-10 group-hover:text-mct-base transition-colors duration-300">
                                Shop Now
                            </span>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden flex items-center justify-center p-2 rounded-full text-mct-primary hover:bg-mct-primary/5 transition-colors cursor-pointer"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle Menu"
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Full-screen Mobile Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <Motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden fixed inset-0 z-40 bg-mct-base pt-28 px-6 pb-8 flex flex-col"
                    >
                        <div className="flex flex-col space-y-5 font-serif text-[28px] text-mct-primary font-medium">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className="border-b border-mct-primary/10 pb-4 hover:text-mct-secondary transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                to="/pre-order"
                                className="border-b border-mct-primary/10 pb-4 hover:text-mct-secondary transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Reserve EaseBand
                            </Link>
                        </div>

                        <div className="mt-auto flex flex-col items-center gap-2 pt-6">
                            <p className="font-sans text-[11px] text-mct-primary/50 tracking-[0.25em] uppercase font-bold">
                                MCT MedTech · Technology For Humanity
                            </p>
                        </div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
