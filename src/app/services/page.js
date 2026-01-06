"use client";
import { useLanguage } from "../context/LanguageContext";

const servicesText = {
  en: {
    pageTitle: "Our Services",
    
    // Services Array
    services: [
      {
        title: "Marriage & Party Light Decoration",
        description: "Professional LED lighting, fairy lights, stage decoration, and venue illumination with custom designs.",
        icon: "💡",
        learnMore: "Learn More"
      },
      {
        title: "DJ Floor & Dance Floor",
        description: "Complete DJ setup with lighting effects, dance floors, and party atmosphere creation.",
        icon: "🎵",
        learnMore: "Learn More"
      },
      {
        title: "Professional Sound System",
        description: "High-quality audio equipment for crystal clear sound at any venue size.",
        icon: "🔊",
        learnMore: "Learn More"
      },
      {
        title: "Bhagwat Katha & Ramayan Path",
        description: "Complete spiritual event setup with traditional decor and audio systems.",
        icon: "🕉️",
        learnMore: "Learn More"
      },
      {
        title: "Birthday & Retirement Events",
        description: "Specialized decoration and sound for personal celebrations and milestone events.",
        icon: "🎉",
        learnMore: "Learn More"
      },
      {
        title: "Silent & Non-Silent Generators",
        description: "Power solutions from 7.5kw to 62.5kw for uninterrupted event power supply.",
        icon: "⚡",
        learnMore: "Learn More"
      }
    ],
    
    // Generator Section
    generatorTitle: "Generator Capacity Range",
    capacities: ['7.5KW', '15KW', '25KW', '37.5KW', '50KW', '62.5KW'],
    powerGenerator: "Power Generator",
    
    // Why Choose Us Section
    whyChooseUs: "Why Choose Our Services?",
    features: [
      { 
        title: "Professional Team", 
        desc: "Experienced professionals with 10+ years in event services", 
        icon: "👨‍💼" 
      },
      { 
        title: "Premium Equipment", 
        desc: "Latest technology and well-maintained equipment", 
        icon: "🔧" 
      },
      { 
        title: "24/7 Support", 
        desc: "Round the clock customer support and emergency services", 
        icon: "📞" 
      }
    ],
    
    // CTA Section
    ctaButton: "Book Your Event Now",
    ctaDescription: "Contact us for customized packages and special offers"
  },
  hi: {
    pageTitle: "हमारी सेवाएं",
    
    // Services Array
    services: [
      {
        title: "शादी और पार्टी लाइट डेकोरेशन",
        description: "कस्टम डिजाइन के साथ पेशेवर एलईडी लाइटिंग, फेयरी लाइट्स, स्टेज डेकोरेशन और वेन्यू इल्लुमिनेशन।",
        icon: "💡",
        learnMore: "और जानें"
      },
      {
        title: "डीजे फ्लोर और डांस फ्लोर",
        description: "लाइटिंग इफेक्ट्स, डांस फ्लोर और पार्टी वातावरण निर्माण के साथ पूर्ण डीजी सेटअप।",
        icon: "🎵",
        learnMore: "और जानें"
      },
      {
        title: "पेशेवर साउंड सिस्टम",
        description: "किसी भी वेन्यू साइज के लिए क्रिस्टल क्लियर साउंड के लिए उच्च गुणवत्ता वाले ऑडियो उपकरण।",
        icon: "🔊",
        learnMore: "और जानें"
      },
      {
        title: "भागवत कथा और रामायण पाठ",
        description: "पारंपरिक डेकोर और ऑडियो सिस्टम के साथ पूर्ण आध्यात्मिक कार्यक्रम सेटअप।",
        icon: "🕉️",
        learnMore: "और जानें"
      },
      {
        title: "जन्मदिन और सेवानिवृत्ति कार्यक्रम",
        description: "व्यक्तिगत उत्सवों और मील के पत्थर कार्यक्रमों के लिए विशेष सजावट और साउंड।",
        icon: "🎉",
        learnMore: "और जानें"
      },
      {
        title: "साइलेंट और नॉन-साइलेंट जनरेटर",
        description: "बिना रुकावट इवेंट पावर सप्लाई के लिए 7.5kw से 62.5kw तक की पावर सॉल्यूशंस।",
        icon: "⚡",
        learnMore: "और जानें"
      }
    ],
    
    // Generator Section
    generatorTitle: "जनरेटर क्षमता सीमा",
    capacities: ['7.5KW', '15KW', '25KW', '37.5KW', '50KW', '62.5KW'],
    powerGenerator: "पावर जनरेटर",
    
    // Why Choose Us Section
    whyChooseUs: "हमारी सेवाएं क्यों चुनें?",
    features: [
      { 
        title: "पेशेवर टीम", 
        desc: "इवेंट सेवाओं में 10+ वर्षों का अनुभव रखने वाले पेशेवर", 
        icon: "👨‍💼" 
      },
      { 
        title: "प्रीमियम उपकरण", 
        desc: "नवीनतम तकनीक और अच्छी तरह से रखरखाव वाले उपकरण", 
        icon: "🔧" 
      },
      { 
        title: "24/7 समर्थन", 
        desc: "राउंड द क्लॉक ग्राहक समर्थन और आपातकालीन सेवाएं", 
        icon: "📞" 
      }
    ],
    
    // CTA Section
    ctaButton: "अपना इवेंट अभी बुक करें",
    ctaDescription: "कस्टमाइज्ड पैकेज और विशेष ऑफर्स के लिए हमसे संपर्क करें"
  }
};

export default function Services() {
  const { language } = useLanguage();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-8 py-20 overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Moving spotlights */}
        <div className="absolute top-10 left-10 w-80 h-80 bg-yellow-500 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-bounce-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500 rounded-full opacity-12 blur-3xl animate-float"></div>
        
        {/* Twinkling lights */}
        <div className="absolute top-32 left-32 w-2.5 h-2.5 bg-white rounded-full animate-twinkle"></div>
        <div className="absolute top-40 right-48 w-3 h-3 bg-yellow-300 rounded-full animate-twinkle-delay"></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white rounded-full animate-twinkle-delay-2"></div>
        <div className="absolute top-1/2 right-1/3 w-2.5 h-2.5 bg-blue-300 rounded-full animate-twinkle"></div>
        <div className="absolute bottom-48 left-1/4 w-3 h-3 bg-purple-300 rounded-full animate-twinkle-delay"></div>
        
        {/* Sound wave animation */}
        <div className="absolute bottom-0 left-0 right-0 h-20 flex justify-center items-end">
          {[...Array(18)].map((_, i) => (
            <div 
              key={i}
              className="mx-1 w-2 bg-gradient-to-t from-yellow-400/50 to-transparent rounded-t-lg"
              style={{
                height: `${Math.random() * 40 + 10}px`,
                animation: `soundWave 1.8s ease-in-out infinite`,
                animationDelay: `${i * 0.08}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title with glow effect */}
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 animate-glow">
          <span className="text-yellow-400">{servicesText[language].pageTitle}</span>
          <span className="block w-1/4 mx-auto h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-6 animate-pulse"></span>
        </h1>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 animate-fadeIn">
          {servicesText[language].services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-500 hover:transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-yellow-500/10"
              style={{
                animation: `fadeInUp 0.8s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
                opacity: 0
              }}
            >
              {/* Service Icon */}
              <div className={`text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              
              {/* Service Title */}
              <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-300 transition-colors duration-300">
                {service.title}
              </h3>
              
              {/* Service Description */}
              <p className="text-gray-300 mb-6">
                {service.description}
              </p>
              
              {/* Hover Indicator */}
              <div className="flex items-center text-sm text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>{service.learnMore}</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              {/* Glowing Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-yellow-500/30 transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Generator Capacity Section */}
        <div className="bg-gradient-to-r from-gray-900/60 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 mb-12 animate-fadeIn">
          <h2 className="text-3xl font-bold text-center mb-8 text-yellow-300">
            <span className="flex items-center justify-center">
              <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3 animate-pulse"></div>
              {servicesText[language].generatorTitle}
              <div className="w-3 h-3 bg-yellow-400 rounded-full ml-3 animate-pulse" style={{animationDelay: '0.5s'}}></div>
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {servicesText[language].capacities.map((capacity, index) => (
              <div 
                key={capacity}
                className="relative group"
                style={{
                  animation: `fadeIn 0.8s ease-out forwards`,
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0
                }}
              >
                <div className="bg-gradient-to-b from-gray-800 to-gray-900 px-8 py-4 rounded-xl border border-yellow-500/30 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 group-hover:animate-pulse"></div>
                    <span className="text-xl font-bold">{capacity}</span>
                  </div>
                  <div className="text-sm text-gray-400 mt-2">{servicesText[language].powerGenerator}</div>
                </div>
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-yellow-500/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gradient-to-r from-gray-900/60 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 animate-fadeIn">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">
            {servicesText[language].whyChooseUs}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesText[language].features.map((feature, index) => (
              <div 
                key={index}
                className="text-center group"
                style={{
                  animation: `fadeInUp 0.8s ease-out forwards`,
                  animationDelay: `${index * 0.2}s`,
                  opacity: 0
                }}
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-yellow-300">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-fadeIn">
          <button className="relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-5 rounded-xl font-bold text-lg hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 animate-pulse-button shadow-[0_0_25px_rgba(250,204,21,0.3)] hover:shadow-[0_0_35px_rgba(250,204,21,0.5)] group">
            <span className="relative z-10 flex items-center justify-center">
              {servicesText[language].ctaButton}
              <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-yellow-400 rounded-xl blur opacity-50 group-hover:opacity-70 animate-ping-slow"></div>
          </button>
          
          <p className="mt-6 text-gray-400">
            {servicesText[language].ctaDescription}
          </p>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.25; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          33% { transform: translateY(-10px) translateX(10px); }
          66% { transform: translateY(5px) translateX(-10px); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes twinkle-delay {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
        
        @keyframes twinkle-delay-2 {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        
        @keyframes soundWave {
          0%, 100% { height: 10px; opacity: 0.4; }
          50% { height: 40px; opacity: 0.8; }
        }
        
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px rgba(250, 204, 21, 0.7); }
          50% { text-shadow: 0 0 20px rgba(250, 204, 21, 1), 0 0 30px rgba(250, 204, 21, 0.5); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 6s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .animate-twinkle-delay {
          animation: twinkle-delay 4s ease-in-out infinite;
          animation-delay: 1s;
        }
        
        .animate-twinkle-delay-2 {
          animation: twinkle-delay-2 5s ease-in-out infinite;
          animation-delay: 2s;
        }
        
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-pulse-button {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s ease-out infinite;
        }
      `}</style>
    </div>
  );
}