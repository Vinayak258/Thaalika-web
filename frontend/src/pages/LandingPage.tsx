import React from 'react';
import { Navbar } from '../layouts/Navbar';
import { Footer } from '../layouts/Footer';
import { HeroSection } from '../components/public/HeroSection';
import { FeatureGrid } from '../components/public/FeatureGrid';
import { TestimonialCard } from '../components/public/TestimonialCard';
import { FAQAccordion } from '../components/public/FAQAccordion';

export const LandingPage: React.FC = () => {
  const testimonials = [
    {
      name: "Rahul Verma",
      role: "Engineering Student",
      content: "THAALIKA solved my daily food problem. I just scan my QR code at the mess and my meal is served. Huge time saver!",
      rating: 5
    },
    {
      name: "Sneha Patel",
      role: "Medical Student",
      content: "The quality of food discovery is unmatched. I found a great pure veg mess near my hostel within minutes.",
      rating: 5
    },
    {
      name: "Anand Sharma",
      role: "Mess Owner",
      content: "Managing 200+ students was a nightmare with paper cards. THAALIKA's dashboard made everything digital and transparent.",
      rating: 4
    }
  ];

  const faqs = [
    { question: "How does the subscription work?", answer: "You can pay for weekly or monthly plans via the app. The mess owner receives the payment and you get daily digital meal tokens." },
    { question: "Can I cancel my plan?", answer: "Yes, you can pause or cancel your plan. The remaining balance is automatically refunded to your THAALIKA wallet." },
    { question: "Is this available in my city?", answer: "Currently, we are rolling out in major educational hubs. You can search your area in the 'Explore' section." }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 -mt-16">
        <HeroSection />
        
        {/* How It Works Section */}
        <section className="py-20 bg-orange-50/30">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
               <div className="flex flex-col items-center">
                 <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
                 <h3 className="text-xl font-bold mb-2">Find a Mess</h3>
                 <p className="text-gray-600">Discover and compare the best messes around you.</p>
               </div>
               <div className="flex flex-col items-center">
                 <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
                 <h3 className="text-xl font-bold mb-2">Subscribe</h3>
                 <p className="text-gray-600">Choose a weekly or monthly plan and pay securely.</p>
               </div>
               <div className="flex flex-col items-center">
                 <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
                 <h3 className="text-xl font-bold mb-2">Scan & Eat</h3>
                 <p className="text-gray-600">Simply show your daily QR token at the mess counter.</p>
               </div>
             </div>
           </div>
        </section>

        <FeatureGrid />

        {/* Testimonials */}
        <section className="py-20 bg-cream">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-gray-900">Loved by Students & Owners</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}
             </div>
           </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
             </div>
             <FAQAccordion faqs={faqs} />
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
