import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const CODIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <path d="M12 15h.01" />
    </svg>
);

const communityStories = [
    { id: 1, name: 'Khushi', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1787279777/Khushi.mp4' },
    { id: 2, name: 'Ritika', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1787279020/Easeband_1.mp4' },
    { id: 3, name: 'Riddhi', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1786980230/riddhi.mov' },
    { id: 4, name: 'Kashish', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1786980268/kashish.mp4' },
    { id: 5, name: 'Jasman', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1786981636/jasman_1.mov' },
    { id: 6, name: 'Kalyani', videoUrl: 'https://res.cloudinary.com/ka8ice0a/video/upload/v1786983973/kalvani.mp4' },
];

const Shop = () => {
    const [activeImage, setActiveImage] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

    const navigate = useNavigate();

    const images = [
        'https://res.cloudinary.com/ka8ice0a/image/upload/v1786951182/WhatsApp_Image_2026-08-17_at_11.56.55.jpg',
        'https://res.cloudinary.com/dkganhypn/image/upload/v1766934940/pic2_vjwyyy.jpg',
        'https://res.cloudinary.com/dkganhypn/image/upload/v1766934940/pic1_mrjyiv.jpg',
        'https://res.cloudinary.com/dkganhypn/image/upload/v1766934940/layers_niv9is.jpg',
    ];

    const handleMouseMove = (e) => {
        if (!isZoomed) return;
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setMousePosition({ x, y });
    };

    const handleBuyNow = () => {
        navigate('/pre-order');
    };

    return (
        <div className="bg-mct-base min-h-screen text-mct-primary font-sans selection:bg-mct-secondary/20">
            <SEO
                title="EaseBand | MCT MedTech Product"
                description="Buy the EaseBand wearable menstrual cramp-relief device. Targeted heat and vibration therapy, secure checkout, free shipping across India."
                keywords="buy easeband, EaseBand price, heating pad for periods, menstrual relief device shop"
                url="/shop"
            />

            {/* Hero Banner */}
            <div className="relative w-full h-[46vh] md:h-[78vh] min-h-[360px] overflow-hidden bg-mct-surface">
                <picture className="block w-full h-full">
                    <source
                        media="(max-width: 767px)"
                        srcSet="https://res.cloudinary.com/dkganhypn/image/upload/v1791555501/ChatGPT_Image_Oct_9_2026_07_42_37_PM_ztdrjp.png"
                    />
                    <img
                        src="https://res.cloudinary.com/ka8ice0a/image/upload/v1786960335/banner.jpg"
                        alt="EaseBand Product Banner"
                        className="w-full h-full object-cover object-center"
                    />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-mct-base via-transparent to-mct-primary/20" />
            </div>

            {/* Intro Glass Card */}
            <div className="relative z-10 -mt-16 md:-mt-28 max-w-5xl mx-auto px-4 sm:px-6 mb-20">
                <Motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="bg-mct-base/90 backdrop-blur-xl border border-mct-primary/12 rounded-[32px] p-8 md:p-14 shadow-[0_24px_60px_-24px_rgba(20,28,36,0.14)]"
                >
                    <h1 className="font-supreme text-[36px] md:text-[54px] font-semibold tracking-[-0.02em] text-mct-primary mb-5 leading-[1.1]">
                        Meet EaseBand
                    </h1>
                    <p className="font-sans text-[16px] md:text-[20px] leading-relaxed text-mct-muted font-normal">
                        EaseBand is a wearable menstrual cramp-relief device designed to provide targeted comfort through a combination of heat and gentle vibration therapy. Its ergonomic design allows it to be comfortably worn around the lower abdomen, delivering soothing warmth and therapeutic relief while letting you continue your daily routine.
                    </p>
                </Motion.div>
            </div>

            {/* 1. PRODUCT GALLERY & BUY PANEL */}
            <section className="pb-24 px-4 sm:px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
                        {/* Left: Product Gallery */}
                        <div className="w-full lg:w-1/2">
                            <div
                                className="relative aspect-[4/5] bg-mct-surface border border-mct-primary/10 rounded-[28px] overflow-hidden cursor-crosshair mb-5 shadow-sm"
                                onMouseEnter={() => setIsZoomed(true)}
                                onMouseLeave={() => setIsZoomed(false)}
                                onMouseMove={handleMouseMove}
                            >
                                <img
                                    src={images[activeImage]}
                                    alt="EaseBand View"
                                    className={`w-full h-full object-cover transition-transform duration-200 ${
                                        isZoomed ? 'scale-150' : 'scale-100'
                                    }`}
                                    style={isZoomed ? { transformOrigin: `${mousePosition.x}% ${mousePosition.y}%` } : {}}
                                />
                                {!isZoomed && (
                                    <div className="absolute bottom-4 right-4 bg-mct-base/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-mct-primary/80 pointer-events-none border border-mct-primary/10">
                                        Hover to Zoom
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails */}
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setActiveImage(idx)}
                                        className={`w-20 h-20 rounded-xl overflow-hidden transition-all flex-shrink-0 border cursor-pointer ${
                                            activeImage === idx
                                                ? 'ring-2 ring-mct-secondary border-mct-secondary'
                                                : 'border-mct-primary/10 opacity-75 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={img} alt={`EaseBand thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right: Product Details & Purchase */}
                        <div className="w-full lg:w-1/2 flex flex-col pt-2 lg:pt-6">
                            <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-mct-secondary mb-3">
                                Wearable Relief Device
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif font-medium text-mct-primary mb-4 leading-tight">
                                EaseBand
                            </h2>
                            <p className="text-lg md:text-xl text-mct-muted font-light mb-8 max-w-md leading-relaxed">
                                Relief that moves with you. The intelligent wearable for natural, instant comfort.
                            </p>

                            {/* Price Block */}
                            <div className="bg-mct-surface border border-mct-primary/10 p-6 md:p-8 rounded-[24px] mb-6 max-w-md">
                                <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                                    <span className="text-4xl font-bold text-mct-primary">₹1,699</span>
                                    <span className="text-lg text-mct-muted line-through">₹3,000</span>
                                    <span className="text-mct-base text-xs font-bold bg-mct-accent px-2.5 py-1 rounded-full tracking-wide">
                                        LAUNCH OFFER
                                    </span>
                                </div>
                                <p className="text-xs text-mct-muted mb-5">
                                    Inclusive of all taxes. Free shipping across India.
                                </p>

                                <div className="flex gap-5 text-xs text-mct-primary/80 font-medium py-3 border-t border-mct-primary/10 mb-5">
                                    <div className="flex items-center gap-1.5">
                                        <ShieldCheck size={15} className="text-mct-secondary" /> 1 Year Warranty
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Truck size={15} className="text-mct-secondary" /> Free Delivery
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleBuyNow}
                                    className="w-full group relative h-14 border border-mct-primary overflow-hidden rounded-full cursor-pointer transition-all duration-300 font-sans bg-transparent"
                                >
                                    <span className="relative z-10 text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 flex justify-center items-center gap-3 text-mct-primary group-hover:text-mct-base">
                                        PRE-ORDER Ease Band
                                    </span>
                                    <div className="absolute inset-0 bg-mct-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                                </button>
                                <p className="text-center text-[10px] text-mct-muted mt-3 font-bold uppercase tracking-wider">
                                    Safe & Secure Checkout via Razorpay
                                </p>
                            </div>

                            {/* Trust Signals */}
                            <div className="grid grid-cols-3 gap-3 max-w-md">
                                {[
                                    { icon: CODIcon, label: 'Cash on Delivery Available' },
                                    { icon: RotateCcw, label: '7 Day Replacement' },
                                    { icon: Check, label: '100% Original Product' },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex flex-col items-center text-center gap-2.5 p-3.5 bg-mct-surface/70 border border-mct-primary/10 rounded-2xl"
                                    >
                                        <div className="p-2 bg-mct-base rounded-full text-mct-primary shadow-sm">
                                            <item.icon size={16} />
                                        </div>
                                        <span className="text-[11px] font-semibold text-mct-primary/80 leading-tight">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. WHY THIS EXISTS */}
            <section className="py-20 bg-mct-surface border-y border-mct-primary/10">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl md:text-5xl font-serif text-mct-primary mb-6 leading-tight">
                                Because life <br /> doesn't pause.
                            </h2>
                            <p className="text-mct-muted leading-relaxed font-light text-lg mb-6">
                                We know those days. The meetings you can't skip, the classes that drag on, or just the desire to feel <i>okay</i> without relying on painkillers.
                            </p>
                            <p className="text-mct-primary font-medium">
                                EaseBand isn't a cure. It's a companion. <br />
                                <span className="text-mct-muted font-normal">A gentle way to reclaim your day, naturally.</span>
                            </p>
                        </div>

                        <div className="md:w-1/2 w-full">
                            <div className="bg-mct-base border border-mct-primary/10 p-8 rounded-[28px] shadow-sm">
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-mct-secondary mb-6">
                                    Designed For
                                </h3>
                                <ul className="space-y-4">
                                    {[
                                        'Long work meetings',
                                        'University lectures',
                                        'Travel days',
                                        'Quiet evenings at home',
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mct-accent" />
                                            <span className="text-mct-primary/80 font-light">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-8 pt-5 border-t border-mct-primary/10 text-[11px] text-mct-muted leading-relaxed italic">
                                    Note: EaseBand provides symptom relief for menstrual cramps. It is not a medical treatment for conditions like Endometriosis.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. HOW IT WORKS */}
            <section className="py-20 bg-mct-primary text-mct-base">
                <div className="container mx-auto px-6 max-w-5xl text-center">
                    <h2 className="text-3xl md:text-5xl font-serif mb-14">Simple as 1, 2, 3.</h2>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { step: '01', title: 'Strap It On', desc: 'Adjust the flexible band for a snug fit around your waist.' },
                            { step: '02', title: 'Power Up', desc: 'Long press to start. Select your preferred heat & massage mode.' },
                            { step: '03', title: 'Live Free', desc: 'Go about your day while the warmth melts the tension away.' },
                        ].map((s, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-20 h-20 bg-mct-base/10 border border-mct-base/15 rounded-full flex items-center justify-center text-mct-accent text-2xl font-serif italic mb-5">
                                    {s.step}
                                </div>
                                <h3 className="text-xl font-medium mb-2">{s.title}</h3>
                                <p className="text-mct-base/70 text-sm max-w-xs font-light">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. REAL RELIEF. REAL STORIES */}
            <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="font-supreme text-[32px] md:text-[46px] font-semibold tracking-[-0.02em] text-mct-primary mb-3">
                        Real Relief. Real Stories.
                    </h2>
                    <p className="font-sans text-[16px] md:text-[18px] text-mct-muted max-w-2xl mx-auto">
                        See what our community has to say about their experience with EaseBand.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {communityStories.map((story) => (
                        <div
                            key={story.id}
                            onClick={() => window.open(story.videoUrl, '_blank', 'noopener,noreferrer')}
                            className="group relative w-full aspect-[9/16] bg-mct-surface rounded-[24px] overflow-hidden cursor-pointer border border-mct-primary/10"
                        >
                            <video
                                src={story.videoUrl}
                                className="absolute inset-0 w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-mct-primary/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1">
                                <span className="font-sans text-white text-[15px] font-semibold">
                                    {story.name}
                                </span>
                                <span className="font-sans text-white/75 text-[11px] uppercase tracking-wider font-medium">
                                    Watch Full Story
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Shop;
