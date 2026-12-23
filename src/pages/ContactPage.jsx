import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Phone, Mail } from 'lucide-react';
import { submitContactForm } from '../services/api';
import SEO from '../components/SEO';
import Footer from '../components/Footer';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        try {
            await submitContactForm(formData);
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });

            setTimeout(() => {
                setStatus('idle');
            }, 5000);
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
            setErrorMessage(
                error.message || 'Unable to submit form. Please check your connection and try again.'
            );
        }
    };

    return (
        <div className="min-h-screen bg-mct-base text-mct-primary flex flex-col font-sans selection:bg-mct-secondary/20">
            <SEO
                title="Contact Us | MCT MedTech"
                description="Get in touch with the MCT team for support, inquiries, or partnership opportunities."
                url="/contact"
            />

            <main className="flex-grow flex flex-col items-center pt-36 pb-24 px-6 max-w-6xl mx-auto w-full">
                {/* Main Heading */}
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16 md:mb-20"
                >
                    <h1 className="font-supreme text-[42px] md:text-[60px] font-semibold tracking-[-0.02em] text-mct-primary mb-4">
                        MCT Support
                    </h1>
                    <p className="text-xs md:text-sm font-bold tracking-[0.22em] uppercase text-mct-secondary">
                        Our dedicated team is here to assist you
                    </p>
                </Motion.div>

                {/* Contact Options Grid */}
                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.7 }}
                    className="w-full mb-24 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    <div className="flex flex-col items-center text-center p-8 rounded-[28px] bg-mct-surface/70 border border-mct-primary/10">
                        <h2 className="text-xs font-bold tracking-[0.2em] uppercase mb-5 text-mct-secondary">
                            Phone
                        </h2>
                        <p className="text-mct-muted text-sm mb-2">
                            Monday - Saturday<br />10 AM - 10 PM (IST)
                        </p>
                        <p className="text-mct-muted text-sm mb-6">
                            Sunday<br />10 AM - 9 PM (IST)
                        </p>
                        <a
                            href="tel:+918699715686"
                            className="inline-flex items-center text-sm font-semibold text-mct-primary hover:text-mct-secondary transition-colors mt-auto"
                        >
                            <Phone className="w-4 h-4 mr-2" />
                            +91 86997 15686
                        </a>
                    </div>

                    <div className="flex flex-col items-center text-center p-8 rounded-[28px] bg-mct-surface/70 border border-mct-primary/10">
                        <h2 className="text-xs font-bold tracking-[0.2em] uppercase mb-5 text-mct-secondary">
                            Email
                        </h2>
                        <p className="text-mct-muted text-sm mb-8 max-w-xs">
                            For general inquiries, support, and partnership opportunities.
                        </p>
                        <a
                            href="mailto:info.medcaretech@gmail.com"
                            className="inline-flex items-center text-sm font-semibold text-mct-primary hover:text-mct-secondary transition-colors mt-auto"
                        >
                            <Mail className="w-4 h-4 mr-2" />
                            info.medcaretech@gmail.com
                        </a>
                    </div>

                    <div className="flex flex-col items-center text-center p-8 rounded-[28px] bg-mct-surface/70 border border-mct-primary/10">
                        <h2 className="text-xs font-bold tracking-[0.2em] uppercase mb-5 text-mct-secondary">
                            Follow Us
                        </h2>
                        <p className="text-mct-muted text-sm mb-8">
                            Stay connected for product & research updates.
                        </p>
                        <div className="flex gap-4 mt-auto">
                            <a
                                href="https://www.instagram.com/medicalcaretechnology/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-11 h-11 rounded-full bg-mct-base border border-mct-primary/15 flex items-center justify-center text-mct-primary/70 hover:text-mct-primary hover:border-mct-primary/40 transition-colors"
                            >
                                <svg
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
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
                                aria-label="LinkedIn"
                                className="w-11 h-11 rounded-full bg-mct-base border border-mct-primary/15 flex items-center justify-center text-mct-primary/70 hover:text-mct-primary hover:border-mct-primary/40 transition-colors"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </Motion.div>

                {/* Form */}
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.7 }}
                    className="w-full max-w-2xl"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-sm font-bold tracking-[0.25em] uppercase text-mct-primary">
                            Send a Message
                        </h2>
                    </div>

                    <form className="space-y-10" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="relative">
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="peer w-full bg-transparent border-b border-mct-primary/25 py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none"
                                    placeholder="Name"
                                />
                                <label
                                    htmlFor="name"
                                    className="absolute left-0 -top-3.5 text-xs font-bold tracking-widest text-mct-muted uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold"
                                >
                                    Name *
                                </label>
                            </div>

                            <div className="relative">
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="peer w-full bg-transparent border-b border-mct-primary/25 py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none"
                                    placeholder="Email"
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute left-0 -top-3.5 text-xs font-bold tracking-widest text-mct-muted uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold"
                                >
                                    Email *
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="relative">
                                <input
                                    type="tel"
                                    id="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="peer w-full bg-transparent border-b border-mct-primary/25 py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none"
                                    placeholder="Phone"
                                />
                                <label
                                    htmlFor="phone"
                                    className="absolute left-0 -top-3.5 text-xs font-bold tracking-widest text-mct-muted uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold"
                                >
                                    Phone (Optional)
                                </label>
                            </div>
                            <div className="hidden md:block" />
                        </div>

                        <div className="relative">
                            <textarea
                                id="message"
                                rows="2"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="peer w-full bg-transparent border-b border-mct-primary/25 py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent resize-none overflow-hidden rounded-none"
                                placeholder="Message"
                                onInput={(e) => {
                                    e.target.style.height = 'auto';
                                    e.target.style.height = e.target.scrollHeight + 'px';
                                }}
                            />
                            <label
                                htmlFor="message"
                                className="absolute left-0 -top-3.5 text-xs font-bold tracking-widest text-mct-muted uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold"
                            >
                                Message *
                            </label>
                        </div>

                        {/* Status */}
                        <div className="min-h-[3rem]">
                            {status === 'success' && (
                                <Motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center justify-center space-x-3 text-mct-primary text-xs font-semibold tracking-[0.16em] uppercase border-y border-mct-primary/15 py-4 bg-mct-surface/50 rounded-xl"
                                >
                                    <CheckCircle className="w-4 h-4 text-mct-secondary" />
                                    <span>Message sent successfully</span>
                                </Motion.div>
                            )}

                            {status === 'error' && (
                                <Motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center justify-center space-x-3 text-red-700 text-xs font-semibold tracking-[0.12em] uppercase border-y border-red-200 py-4 bg-red-50 rounded-xl"
                                >
                                    <AlertCircle className="w-4 h-4" />
                                    <span>{errorMessage || 'Error sending message'}</span>
                                </Motion.div>
                            )}
                        </div>

                        <div className="text-center">
                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="rounded-full bg-mct-primary text-mct-base text-xs font-bold uppercase tracking-[0.2em] px-12 py-4 hover:bg-mct-secondary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
                            >
                                {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
                            </button>
                        </div>
                    </form>
                </Motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default ContactPage;
