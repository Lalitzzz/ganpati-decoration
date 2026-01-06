"use client"
import { useLanguage } from "./context/LanguageContext";

const pageText = {
  en: {
    heroTitle: "Light Decoration & Sound Services",
    heroDescription: "We provide premium light decoration, DJ floor, sound systems, generators and spiritual event services for marriages, parties and religious events.",
    exploreBtn: "Explore Our Services",
    lightDecor: "Light Decorations",
    soundSystems: "Sound Systems",
    djServices: "DJ Services",
    
    // Gallery section
    galleryTitle: "Our Work Gallery",
    galleryDescription: "Explore our premium light decorations, generator setups, and sound systems that have illuminated countless celebrations",
    allServices: "All Services",
    lightDecoration: "Light Decoration",
    generators: "Generators",
    soundSystems: "Sound Systems",
    
    // Image titles and descriptions
    weddingStage: "Wedding Stage Lights",
    weddingDesc: "Royal wedding stage with premium lighting",
    gardenParty: "Garden Party Lights",
    gardenDesc: "Outdoor fairy light decorations",
    generator62: "62.5 KVA Generator",
    generatorDesc: "Heavy duty power backup solution",
    houseDeco: "House Decoration",
    houseDesc: "Light house decoration",
    djSetup: "Professional DJ Setup",
    djDesc: "Complete DJ console with speakers",
    concertSound: "Concert Sound System",
    concertDesc: "Large venue professional audio",
    
    // Hover texts
    goldenWedding: "Golden Wedding Setup",
    goldenDesc: "Complete stage lighting with chandeliers",
    gardenLighting: "Garden Lighting",
    gardenHoverDesc: "Fairy lights and hanging decorations",
    industrialGen: "Industrial Generator",
    industrialDesc: "For large events and weddings",
    hourLighting: "24*7 lighting",
    hourDesc: "For outdoor events and parties",
    djSound: "DJ Sound System",
    djHoverDesc: "Professional grade audio setup",
    concertAudio: "Concert Audio",
    concertHoverDesc: "For large gatherings and concerts",
    
    viewProjects: "View All Projects"
  },
  hi: {
    heroTitle: "लाइट सजावट और साउंड सेवाएं",
    heroDescription: "हम शादियों, पार्टियों और धार्मिक कार्यक्रमों के लिए प्रीमियम लाइट डेकोरेशन, डीजे फ्लोर, साउंड सिस्टम, जनरेटर और आध्यात्मिक कार्यक्रम सेवाएं प्रदान करते हैं।",
    exploreBtn: "हमारी सेवाएं देखें",
    lightDecor: "लाइट सजावट",
    soundSystems: "साउंड सिस्टम",
    djServices: "डीजे सेवाएं",
    
    // Gallery section
    galleryTitle: "हमारे कार्यों की गैलरी",
    galleryDescription: "हमारी प्रीमियम लाइट डेकोरेशन, जनरेटर सेटअप और साउंड सिस्टम की खोज करें जिन्होंने अनगिनत उत्सवों को रोशन किया है",
    allServices: "सभी सेवाएं",
    lightDecoration: "लाइट सजावट",
    generators: "जनरेटर",
    soundSystems: "साउंड सिस्टम",
    
    // Image titles and descriptions
    weddingStage: "शादी का मंच प्रकाश",
    weddingDesc: "प्रीमियम लाइटिंग के साथ शाही शादी का मंच",
    gardenParty: "गार्डन पार्टी लाइट्स",
    gardenDesc: "आउटडोर फेयरी लाइट सजावट",
    generator62: "62.5 केवीए जनरेटर",
    generatorDesc: "भारी शक्ति बैकअप समाधान",
    houseDeco: "घर की सजावट",
    houseDesc: "हल्की घर सजावट",
    djSetup: "पेशेवर डीजे सेटअप",
    djDesc: "स्पीकर के साथ पूर्ण डीजे कंसोल",
    concertSound: "कॉन्सर्ट साउंड सिस्टम",
    concertDesc: "बड़े वेन्यू के लिए पेशेवर ऑडियो",
    
    // Hover texts
    goldenWedding: "गोल्डन वेडिंग सेटअप",
    goldenDesc: "झाड़ फानूस के साथ पूर्ण मंच प्रकाश व्यवस्था",
    gardenLighting: "गार्डन लाइटिंग",
    gardenHoverDesc: "फेयरी लाइट्स और लटकती सजावट",
    industrialGen: "औद्योगिक जनरेटर",
    industrialDesc: "बड़े कार्यक्रमों और शादियों के लिए",
    hourLighting: "24*7 प्रकाश व्यवस्था",
    hourDesc: "आउटडोर कार्यक्रमों और पार्टियों के लिए",
    djSound: "डीजे साउंड सिस्टम",
    djHoverDesc: "पेशेवर ग्रेड ऑडियो सेटअप",
    concertAudio: "कॉन्सर्ट ऑडियो",
    concertHoverDesc: "बड़े समारोहों और संगीत समारोहों के लिए",
    
    viewProjects: "सभी प्रोजेक्ट देखें"
  }
};

export default function Home() {
  const { language } = useLanguage();

  return (
    <>
      {/* Hero Section - Your existing code */}
      <div className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white flex items-center py-20 overflow-hidden">

        {/* Animated Light Beams */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Moving spotlights */}
          <div className="absolute top-10 left-1/4 w-64 h-64 bg-yellow-500 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-1/3 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl animate-bounce-slow"></div>
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-purple-500 rounded-full opacity-15 blur-3xl animate-float"></div>

          {/* Twinkling lights */}
          <div className="absolute top-1/4 left-10 w-4 h-4 bg-white rounded-full animate-twinkle"></div>
          <div className="absolute top-10 right-20 w-3 h-3 bg-yellow-300 rounded-full animate-twinkle-delay"></div>
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-twinkle-delay-2"></div>
          <div className="absolute top-1/2 right-1/2 w-3 h-3 bg-blue-300 rounded-full animate-twinkle"></div>

          {/* Sound wave animation */}
          <div className="absolute bottom-0 left-0 right-0 h-20 flex justify-center items-end">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="mx-1 w-2 bg-gradient-to-t from-yellow-400 to-transparent rounded-t-lg"
                style={{
                  height: `${Math.random() * 40 + 10}px`,
                  animation: `soundWave 1.5s ease-in-out infinite`,
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          {/* Title with flickering effect */}
          <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-6 animate-glow">
            {pageText[language].heroTitle}
            {/* Title highlight effect */}
            <span className="block w-1/2 mx-auto h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-4 animate-pulse"></span>
          </h1>

          {/* Text with fade-in animation */}
          <p className="text-lg md:text-xl mb-8 animate-fadeIn">
            {pageText[language].heroDescription}
          </p>

          {/* Button with hover animation */}
          <button className="relative bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 animate-pulse-button shadow-[0_0_20px_rgba(250,204,21,0.5)] hover:shadow-[0_0_30px_rgba(250,204,21,0.8)]">
            <span className="relative z-10">{pageText[language].exploreBtn}</span>
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-yellow-400 rounded-lg blur opacity-70 animate-ping-slow"></div>
          </button>

          {/* Decorative elements */}
          <div className="mt-16 flex justify-center space-x-8">
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span>{pageText[language].lightDecor}</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2 animate-bounce"></div>
              <span>{pageText[language].soundSystems}</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2 animate-pulse"></div>
              <span>{pageText[language].djServices}</span>
            </div>
          </div>
        </div>
      </div>

      {/* New Gallery/Services Section */}
      <div className="bg-gradient-to-b from-gray-900 to-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4 animate-glow">
              {pageText[language].galleryTitle}
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              {pageText[language].galleryDescription}
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-6 animate-pulse"></div>
          </div>

          {/* Category Tabs */}
          {/* Category Tabs - Updated for mobile */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 px-4">
            <button className="px-4 py-2 md:px-6 md:py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap text-sm md:text-base">
              {pageText[language].allServices}
            </button>
            <button className="px-4 py-2 md:px-6 md:py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-300 hover:shadow-lg whitespace-nowrap text-sm md:text-base">
              {pageText[language].lightDecoration}
            </button>
            <button className="px-4 py-2 md:px-6 md:py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-300 hover:shadow-lg whitespace-nowrap text-sm md:text-base">
              {pageText[language].generators}
            </button>
            <button className="px-4 py-2 md:px-6 md:py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-300 hover:shadow-lg whitespace-nowrap text-sm md:text-base">
              {pageText[language].soundSystems}
            </button>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Light Decoration Images */}
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-purple-900 to-blue-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Light Decoration 1 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/o3b.jpg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].weddingStage}</h3>
                  <p className="text-gray-300">{pageText[language].weddingDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].goldenWedding}</h3>
                  <p className="text-gray-300">{pageText[language].goldenDesc}</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-pink-900 to-red-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Light Decoration 2 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/garden.jpeg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].gardenParty}</h3>
                  <p className="text-gray-300">{pageText[language].gardenDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].gardenLighting}</h3>
                  <p className="text-gray-300">{pageText[language].gardenHoverDesc}</p>
                </div>
              </div>
            </div>

            {/* Generator Images */}
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-yellow-900 to-orange-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Generator 1 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/gena.jpeg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].generator62}</h3>
                  <p className="text-gray-300">{pageText[language].generatorDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].industrialGen}</h3>
                  <p className="text-gray-300">{pageText[language].industrialDesc}</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-900 to-emerald-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Generator 2 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/h42b.jpg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].houseDeco}</h3>
                  <p className="text-gray-300">{pageText[language].houseDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].hourLighting}</h3>
                  <p className="text-gray-300">{pageText[language].hourDesc}</p>
                </div>
              </div>
            </div>

            {/* Sound System Images */}
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-blue-900 to-indigo-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Sound System 1 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/djfloor.jpg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].djSetup}</h3>
                  <p className="text-gray-300">{pageText[language].djDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].djSound}</h3>
                  <p className="text-gray-300">{pageText[language].djHoverDesc}</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-cyan-900 to-teal-800 rounded-2xl flex items-center justify-center">
                {/* Placeholder for Sound System 2 */}
                <div className="text-center p-8">
                  <div className="aspect-w-16 aspect-h-12 relative rounded-2xl overflow-hidden">
                    <img
                      src="/sound.jpeg"
                      alt="Light Decoration"
                      className="w-full h-full object-cover"
                    />
                    {/* Keep the overlay div for hover effect */}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pageText[language].concertSound}</h3>
                  <p className="text-gray-300">{pageText[language].concertDesc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-2">{pageText[language].concertAudio}</h3>
                  <p className="text-gray-300">{pageText[language].concertHoverDesc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* View More Button */}
          <div className="text-center mt-16">
            <button className="group relative px-8 py-4 bg-transparent border-2 border-yellow-500 text-yellow-400 rounded-lg font-semibold text-lg hover:bg-yellow-500 hover:text-black transition-all duration-300 transform hover:scale-105">
              <span className="relative z-10">{pageText[language].viewProjects}</span>
              <div className="absolute inset-0 bg-yellow-500 rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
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
          0%, 100% { height: 10px; opacity: 0.5; }
          50% { height: 40px; opacity: 1; }
        }
        
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px rgba(250, 204, 21, 0.7); }
          50% { text-shadow: 0 0 20px rgba(250, 204, 21, 1), 0 0 30px rgba(250, 204, 21, 0.5); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.7; }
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
    </>
  );
}