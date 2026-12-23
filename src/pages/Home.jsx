import React from 'react';
import Hero from '../components/Hero';
import EthosSection from '../components/EthosSection';
import QuestionsSection from '../components/QuestionsSection';
import ProductShowcase from '../components/ProductShowcase';
import Features from '../components/Features';
import ClosingCTA from '../components/ClosingCTA';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

function Home() {
    return (
        <div className="bg-mct-base min-h-screen text-mct-primary selection:bg-mct-secondary/20 selection:text-mct-primary">
            <SEO
                title="MCT MedTech — Technology For Humanity | EaseBand"
                description="Discover EaseBand and human-centered medical technology by MCT MedTech. Thoughtful, wearable relief engineered for comfort and everyday care."
                keywords="MCT MedTech, EaseBand, NeoArm, menstrual pain relief, wearable heating pad, women's health technology"
                url="/"
            />
            <Hero />
            <EthosSection />
            <QuestionsSection />
            <ProductShowcase />
            <Features />
            <ClosingCTA />
            <Footer />
        </div>
    );
}

export default Home;
