import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { submitPreOrder } from '../services/api';
import SEO from '../components/SEO';
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

const PreOrderFormContent = () => {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
    });

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const [submitError, setSubmitError] = useState('');

    const validateField = (name, value) => {
        let error = '';
        if (name === 'fullName') {
            if (!value.trim()) error = 'Full name is required';
            else if (value.trim().length < 2) error = 'Name must be at least 2 characters';
        } else if (name === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value.trim()) error = 'Email is required';
            else if (!emailRegex.test(value)) error = 'Invalid email address';
        } else if (name === 'phoneNumber') {
            const phoneRegex = /^[0-9]{10}$/;
            if (!value.trim()) error = 'Phone number is required';
            else if (!phoneRegex.test(value.replace(/\D/g, ''))) error = 'Invalid phone number (10 digits)';
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        const error = validateField(name, value);
        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = validateField(name, value);
        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {
            fullName: validateField('fullName', formData.fullName),
            email: validateField('email', formData.email),
            phoneNumber: validateField('phoneNumber', formData.phoneNumber),
        };

        setErrors(newErrors);

        if (Object.values(newErrors).some((err) => err)) {
            return;
        }

        const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
        let recaptchaToken = 'no-token-required';

        if (siteKey) {
            if (!executeRecaptcha) {
                setSubmitError('reCAPTCHA not loaded yet. Please wait a moment and try again.');
                return;
            }
            try {
                recaptchaToken = await executeRecaptcha('pre_order_submit');
            } catch (err) {
                console.error('reCAPTCHA Error:', err);
                recaptchaToken = 'no-token-required';
            }
        }

        setStatus('submitting');
        setSubmitError('');

        try {
            await submitPreOrder({
                ...formData,
                recaptchaToken,
            });
            setStatus('success');
        } catch (err) {
            console.error('Pre-order submission failed:', err);
            setStatus('error');
            setSubmitError('Failed to join the pre-order list. Please try again later.');
        }
    };

    return (
        <div className="min-h-screen bg-mct-base flex flex-col font-sans selection:bg-mct-secondary/20">
            <SEO
                title="Reserve EaseBand | MCT MedTech"
                description="Register now to reserve your EaseBand and get priority access to the first batch."
                url="/pre-order"
            />

            <div className="absolute top-5 left-5 md:top-7 md:left-7 z-20">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="group relative px-5 py-2 bg-transparent border border-mct-base/30 overflow-hidden rounded-full cursor-pointer transition-all duration-300 hover:bg-mct-base/10"
                >
                    <span className="relative z-10 text-xs font-semibold tracking-wide text-mct-base flex items-center gap-2">
                        <ArrowLeft size={15} />
                        Back
                    </span>
                </button>
            </div>

            <main className="flex-1 flex flex-col lg:flex-row relative">
                {/* Left Side: Dark Obsidian Panel */}
                <div className="lg:w-[46%] bg-mct-primary text-mct-base p-8 md:p-12 lg:p-20 pt-24 flex flex-col justify-center relative overflow-hidden min-h-[42vh] lg:min-h-screen">
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(ellipse at 25% 15%, rgba(43,91,115,0.35) 0%, transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(184,93,114,0.2) 0%, transparent 55%)',
                        }}
                    />

                    <div className="relative z-10 max-w-lg">
                        <Motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <span className="text-mct-accent text-xs font-bold tracking-[0.28em] uppercase mb-5 block">
                                Priority Access
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
                                Reserve Your EaseBand.
                            </h1>
                            <p className="text-mct-base/70 text-base md:text-lg font-light leading-relaxed mb-10">
                                We are preparing the next batch of EaseBand. Secure your spot on the priority list with no upfront payment required today.
                            </p>

                            <div className="space-y-4">
                                {[
                                    'Priority access to the upcoming batch',
                                    'Exclusive launch pricing',
                                    'Priority shipping across India',
                                ].map((perk, i) => (
                                    <div key={i} className="flex items-center gap-3.5 text-sm font-light tracking-wide text-mct-base/85">
                                        <div className="w-1.5 h-1.5 bg-mct-accent rounded-full shrink-0" />
                                        {perk}
                                    </div>
                                ))}
                            </div>
                        </Motion.div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="lg:w-[54%] p-8 md:p-12 lg:p-24 flex flex-col justify-center bg-mct-base">
                    <div className="max-w-md w-full mx-auto">
                        <AnimatePresence mode="wait">
                            {status === 'success' ? (
                                <Motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12 bg-mct-surface rounded-[28px] p-8 border border-mct-primary/10 shadow-sm"
                                >
                                    <div className="w-16 h-16 bg-mct-secondary/15 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-8 h-8 text-mct-secondary" />
                                    </div>
                                    <h2 className="text-3xl font-serif text-mct-primary mb-3">You're on the list!</h2>
                                    <p className="text-mct-muted font-light mb-8">
                                        Thank you for registering. We'll notify you directly by email as soon as your EaseBand is ready to ship.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus('idle')}
                                        className="text-xs font-bold tracking-[0.2em] uppercase text-mct-secondary hover:text-mct-primary border-b border-transparent hover:border-mct-primary pb-1 transition-all cursor-pointer"
                                    >
                                        Register Another
                                    </button>
                                </Motion.div>
                            ) : (
                                <Motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <div className="mb-10">
                                        <h2 className="text-3xl md:text-4xl font-serif text-mct-primary mb-3">
                                            Reserve Your Spot
                                        </h2>
                                        <p className="text-mct-muted text-sm md:text-base font-light">
                                            No payment required today. Registering simply secures your priority access.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`peer w-full bg-transparent border-b ${
                                                    errors.fullName ? 'border-red-500' : 'border-mct-primary/25'
                                                } py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none`}
                                                placeholder="Full Name"
                                            />
                                            <label
                                                htmlFor="fullName"
                                                className={`absolute left-0 -top-3.5 text-xs font-bold tracking-widest ${
                                                    errors.fullName ? 'text-red-500' : 'text-mct-muted'
                                                } uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold`}
                                            >
                                                Full Name
                                            </label>
                                            {errors.fullName && (
                                                <p className="absolute -bottom-5 left-0 text-[11px] text-red-500">
                                                    {errors.fullName}
                                                </p>
                                            )}
                                        </div>

                                        <div className="relative">
                                            <input
                                                type="tel"
                                                id="phoneNumber"
                                                name="phoneNumber"
                                                value={formData.phoneNumber}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`peer w-full bg-transparent border-b ${
                                                    errors.phoneNumber ? 'border-red-500' : 'border-mct-primary/25'
                                                } py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none`}
                                                placeholder="Phone Number"
                                            />
                                            <label
                                                htmlFor="phoneNumber"
                                                className={`absolute left-0 -top-3.5 text-xs font-bold tracking-widest ${
                                                    errors.phoneNumber ? 'text-red-500' : 'text-mct-muted'
                                                } uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold`}
                                            >
                                                Phone Number
                                            </label>
                                            {errors.phoneNumber && (
                                                <p className="absolute -bottom-5 left-0 text-[11px] text-red-500">
                                                    {errors.phoneNumber}
                                                </p>
                                            )}
                                        </div>

                                        <div className="relative">
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`peer w-full bg-transparent border-b ${
                                                    errors.email ? 'border-red-500' : 'border-mct-primary/25'
                                                } py-3 text-mct-primary focus:outline-none focus:border-mct-primary transition-colors placeholder-transparent rounded-none`}
                                                placeholder="Email Address"
                                            />
                                            <label
                                                htmlFor="email"
                                                className={`absolute left-0 -top-3.5 text-xs font-bold tracking-widest ${
                                                    errors.email ? 'text-red-500' : 'text-mct-muted'
                                                } uppercase transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-mct-primary peer-focus:text-xs peer-focus:font-bold`}
                                            >
                                                Email Address
                                            </label>
                                            {errors.email && (
                                                <p className="absolute -bottom-5 left-0 text-[11px] text-red-500">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        {submitError && (
                                            <div className="flex items-center gap-2 text-red-600 text-xs font-medium bg-red-50 p-3 rounded-xl">
                                                <AlertCircle size={14} />
                                                {submitError}
                                            </div>
                                        )}

                                        <div className="pt-4">
                                            <button
                                                type="submit"
                                                disabled={status === 'submitting'}
                                                className="w-full group relative h-14 bg-transparent border border-mct-primary overflow-hidden rounded-full cursor-pointer transition-all duration-300 disabled:opacity-70"
                                            >
                                                <span className="relative z-10 text-xs font-bold tracking-[0.2em] uppercase text-mct-primary group-hover:text-mct-base transition-colors duration-300 flex justify-center items-center gap-2">
                                                    {status === 'submitting' ? 'Processing...' : 'Join Pre-Order List'}
                                                </span>
                                                <div className="absolute inset-0 bg-mct-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                                            </button>
                                        </div>
                                    </form>
                                </Motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
};

const PreOrder = () => {
    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    if (siteKey) {
        return (
            <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
                <PreOrderFormContent />
            </GoogleReCaptchaProvider>
        );
    }

    return <PreOrderFormContent />;
};

export default PreOrder;
