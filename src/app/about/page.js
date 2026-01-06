"use client";
import { useLanguage } from "../context/LanguageContext";

const aboutText = {
  en: {
    pageTitle: "About Us",
    mainDescription: "We are a professional event decoration and sound service provider. Our services include marriage light decoration, DJ floor, sound systems, generators (7.5kw to 62.5kw), Bhagwat Katha, Ramayan Path and other spiritual events.",
    
    // Service Cards
    lightDecoration: "Light Decoration",
    lightDesc: "Premium LED lighting, fairy lights, stage decoration, and venue illumination for weddings and special events.",
    
    soundSystems: "Sound Systems",
    soundDesc: "Professional audio equipment, speakers, mixers, and sound engineering for crystal clear audio quality.",
    
    djServices: "DJ Services",
    djDesc: "Professional DJs with custom playlists, lighting effects, and dance floor setup for unforgettable parties.",
    
    // Generator Section
    generatorTitle: "Generator Capacity",
    capacities: ['7.5KW', '15KW', '25KW', '37.5KW', '50KW', '62.5KW'],
    
    // Spiritual Events
    spiritualTitle: "Spiritual Event Services",
    bhagwatKatha: "Bhagwat Katha",
    ramayanPath: "Ramayan Path",
    otherSpiritual: "Other Spiritual Events",
    
    // CTA Button
    ctaButton: "Contact Us for Booking"
  },
  hi: {
    pageTitle: "हमारे बारे में",
    mainDescription: "हम एक पेशेवर इवेंट डेकोरेशन और साउंड सेवा प्रदाता हैं। हमारी सेवाओं में शादी की लाइट सजावट, डीजे फ्लोर, साउंड सिस्टम, जनरेटर (7.5kw से 62.5kw), भागवत कथा, रामायण पाठ और अन्य आध्यात्मिक कार्यक्रम शामिल हैं।",
    
    // Service Cards
    lightDecoration: "लाइट सजावट",
    lightDesc: "शादियों और विशेष कार्यक्रमों के लिए प्रीमियम एलईडी लाइटिंग, फेयरी लाइट्स, स्टेज डेकोरेशन और वेन्यू इल्लुमिनेशन।",
    
    soundSystems: "साउंड सिस्टम",
    soundDesc: "क्रिस्टल क्लियर ऑडियो क्वालिटी के लिए पेशेवर ऑडियो उपकरण, स्पीकर, मिक्सर और साउंड इंजीनियरिंग।",
    
    djServices: "डीजे सेवाएं",
    djDesc: "अविस्मरणीय पार्टियों के लिए कस्टम प्लेलिस्ट, लाइटिंग इफेक्ट्स और डांस फ्लोर सेटअप के साथ पेशेवर डीजे।",
    
    // Generator Section
    generatorTitle: "जनरेटर क्षमता",
    capacities: ['7.5KW', '15KW', '25KW', '37.5KW', '50KW', '62.5KW'],
    
    // Spiritual Events
    spiritualTitle: "आध्यात्मिक कार्यक्रम सेवाएं",
    bhagwatKatha: "भागवत कथा",
    ramayanPath: "रामायण पाठ",
    otherSpiritual: "अन्य आध्यात्मिक कार्यक्रम",
    
    // CTA Button
    ctaButton: "बुकिंग के लिए संपर्क करें"
  }
};

export default function About() {
  const { language } = useLanguage();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-8 py-20 overflow-hidden">
      
      {/* Animated Background Elements - Same as home page */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Moving spotlights */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/3 w-56 h-56 bg-purple-500 rounded-full opacity-12 blur-3xl animate-float"></div>
        
        {/* Twinkling lights */}
        <div className="absolute top-1/4 left-20 w-3 h-3 bg-white rounded-full animate-twinkle"></div>
        <div className="absolute top-40 right-40 w-2.5 h-2.5 bg-yellow-300 rounded-full animate-twinkle-delay"></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white rounded-full animate-twinkle-delay-2"></div>
        <div className="absolute top-1/3 right-32 w-3 h-3 bg-blue-300 rounded-full animate-twinkle"></div>
        <div className="absolute bottom-40 left-40 w-2 h-2 bg-purple-300 rounded-full animate-twinkle-delay"></div>
        
        {/* Subtle sound wave animation at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-center items-end">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i}
              className="mx-1 w-1.5 bg-gradient-to-t from-yellow-400/40 to-transparent rounded-t-lg"
              style={{
                height: `${Math.random() * 30 + 8}px`,
                animation: `soundWave 2s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title with glow effect */}
        <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-8 text-center animate-glow">
          {aboutText[language].pageTitle}
          <span className="block w-1/3 mx-auto h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-6 animate-pulse"></span>
        </h1>

        {/* Main content with fade-in animation */}
        <div className="bg-gradient-to-b from-gray-900/60 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-700/50 shadow-2xl shadow-yellow-500/10 animate-fadeIn">
          <p className="text-xl md:text-2xl mb-10 text-center leading-relaxed">
            {aboutText[language].mainDescription}
          </p>

          {/* Services Grid with Hover Effects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Service Card 1 */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-yellow-500/10 group">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-yellow-400 rounded-full mr-3 animate-pulse group-hover:animate-bounce"></div>
                <h3 className="text-2xl font-semibold text-yellow-300">{aboutText[language].lightDecoration}</h3>
              </div>
              <p className="text-gray-300">
                {aboutText[language].lightDesc}
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10 group">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-blue-500 rounded-full mr-3 animate-pulse group-hover:animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <h3 className="text-2xl font-semibold text-blue-300">{aboutText[language].soundSystems}</h3>
              </div>
              <p className="text-gray-300">
                {aboutText[language].soundDesc}
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transitionall duration-300 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10 group">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-purple-500 rounded-full mr-3 animate-pulse group-hover:animate-bounce" style={{animationDelay: '0.4s'}}></div>
                <h3 className="text-2xl font-semibold text-purple-300">{aboutText[language].djServices}</h3>
              </div>
              <p className="text-gray-300">
                {aboutText[language].djDesc}
              </p>
            </div>
          </div>

          {/* Generator Capacity Section */}
          <div className="mt-12 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50">
            <h2 className="text-3xl font-bold text-center mb-6 text-yellow-300">
              <span className="inline-flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                {aboutText[language].generatorTitle}
              </span>
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              {aboutText[language].capacities.map((capacity, index) => (
                <div 
                  key={capacity}
                  className="relative group"
                >
                  <div className="bg-gradient-to-b from-yellow-500/20 to-yellow-600/10 px-6 py-3 rounded-lg border border-yellow-500/30 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20">
                    <span className="text-xl font-bold">{capacity}</span>
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spiritual Events Section */}
          <div className="mt-12 text-center">
            <h2 className="text-3xl font-bold mb-6 text-white">
              {aboutText[language].spiritualTitle}
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center bg-gradient-to-r from-gray-800/60 to-gray-900/60 px-6 py-3 rounded-full border border-gray-600/50">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-lg">{aboutText[language].bhagwatKatha}</span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-gray-800/60 to-gray-900/60 px-6 py-3 rounded-full border border-gray-600/50">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-lg">{aboutText[language].ramayanPath}</span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-gray-800/60 to-gray-900/60 px-6 py-3 rounded-full border border-gray-600/50">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-lg">{aboutText[language].otherSpiritual}</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 text-center">
            <button className="relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-10 py-4 rounded-xl font-bold text-lg hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 animate-pulse-button shadow-[0_0_25px_rgba(250,204,21,0.3)] hover:shadow-[0_0_35px_rgba(250,204,21,0.5)] group">
              <span className="relative z-10 flex items-center justify-center">
                {aboutText[language].ctaButton}
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-yellow-400 rounded-xl blur opacity-50 group-hover:opacity-70 animate-ping-slow"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Add custom animation styles - Same as home page */}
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
          33% { transform: translateY(-8px) translateX(8px); }
          66% { transform: translateY(4px) translateX(-8px); }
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
          0%, 100% { height: 8px; opacity: 0.4; }
          50% { height: 30px; opacity: 0.8; }
        }
        
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px rgba(250, 204, 21, 0.7); }
          50% { text-shadow: 0 0 20px rgba(250, 204, 21, 1), 0 0 30px rgba(250, 204, 21, 0.5); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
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