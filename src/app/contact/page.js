"use client"
import { useState } from 'react';
import { useLanguage } from "../context/LanguageContext";

const contactText = {
  en: {
    pageTitle: "Contact Us",
    getInTouch: "Get in Touch",
    contactInfo: [
      {
        icon: "📞",
        title: "Phone Numbers",
        details: ["+919413928862"],
        color: "blue"
      },
      {
        icon: "✉️",
        title: "Email Address",
        details: ["sureshsingh3413@gmail.com"],
        color: "yellow"
      },
      {
        icon: "📍",
        title: "Office Address",
        details: ["Nokha Jodha, Teh - jayal, Dist - Nagaur, Rajasthan, Pincode - 341023"],
        color: "purple"
      },
      {
        icon: "⏰",
        title: "Working Hours",
        details: ["Monday - Sunday: 24/7", "Emergency Support Available"],
        color: "green"
      }
    ],
    whatsappButton: "Instant WhatsApp Support",
    whatsappDescription: "Click to chat directly on WhatsApp",
    formTitle: "Send Us a Message",
    nameLabel: "Your Name *",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address *",
    emailPlaceholder: "Enter your email",
    phoneLabel: "Phone Number *",
    phonePlaceholder: "Enter your phone number",
    eventTypeLabel: "Type of Event *",
    eventOptions: [
      { value: "", label: "Select event type" },
      { value: "Wedding", label: "Wedding" },
      { value: "Birthday Party", label: "Birthday Party" },
      { value: "Corporate Event", label: "Corporate Event" },
      { value: "Bhagwat Katha/Ramayan Path", label: "Bhagwat Katha/Ramayan Path" },
      { value: "Other", label: "Other" }
    ],
    messageLabel: "Your Message *",
    messagePlaceholder: "Tell us about your event requirements...",
    submitButton: "Send via WhatsApp",
    submitNote: "Form data will be sent to WhatsApp for quick response",
    serviceAreasTitle: "Service Areas",
    areas: ['Jayal', 'Didwana', 'Navi Nagaur', 'Nokha Jodha', 'Ladunun', 'Nimbi-Jodha', 'Degana', 'All Nagaur cities and villages'],
    emergencyTitle: "24/7 Emergency Support",
    emergencyPhone: "Click to call: +91 9828928862",
    whatsappTooltip: "Chat on WhatsApp",
    initialWhatsappMessage: "Hello! I'm interested in your services. Please provide more information."
  },
  hi: {
    pageTitle: "हमसे संपर्क करें",
    getInTouch: "संपर्क करें",
    contactInfo: [
      {
        icon: "📞",
        title: "फोन नंबर",
        details: ["+919413928862"],
        color: "blue"
      },
      {
        icon: "✉️",
        title: "ईमेल पता",
        details: ["sureshsingh3413@gmail.com"],
        color: "yellow"
      },
      {
        icon: "📍",
        title: "कार्यालय का पता",
        details: ["नोखा जोधा, तहसील - जयल, जिला - नागौर, राजस्थान, पिनकोड - 341023"],
        color: "purple"
      },
      {
        icon: "⏰",
        title: "कार्य समय",
        details: ["सोमवार - रविवार: 24/7", "आपातकालीन समर्थन उपलब्ध"],
        color: "green"
      }
    ],
    whatsappButton: "तत्काल व्हाट्सएप समर्थन",
    whatsappDescription: "सीधे व्हाट्सएप पर चैट करने के लिए क्लिक करें",
    formTitle: "हमें संदेश भेजें",
    nameLabel: "आपका नाम *",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",
    emailLabel: "ईमेल पता *",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    phoneLabel: "फोन नंबर *",
    phonePlaceholder: "अपना फोन नंबर दर्ज करें",
    eventTypeLabel: "कार्यक्रम का प्रकार *",
    eventOptions: [
      { value: "", label: "कार्यक्रम प्रकार चुनें" },
      { value: "Wedding", label: "शादी" },
      { value: "Birthday Party", label: "जन्मदिन पार्टी" },
      { value: "Corporate Event", label: "कॉर्पोरेट कार्यक्रम" },
      { value: "Bhagwat Katha/Ramayan Path", label: "भागवत कथा/रामायण पाठ" },
      { value: "Other", label: "अन्य" }
    ],
    messageLabel: "आपका संदेश *",
    messagePlaceholder: "अपनी इवेंट आवश्यकताओं के बारे में हमें बताएं...",
    submitButton: "व्हाट्सएप के माध्यम से भेजें",
    submitNote: "त्वरित प्रतिक्रिया के लिए फॉर्म डेटा व्हाट्सएप पर भेजा जाएगा",
    serviceAreasTitle: "सेवा क्षेत्र",
    areas: ['जयल', 'दीदवाना', 'नवी नागौर', 'नोखा जोधा', 'लाडनूं', 'निम्बी-जोधा', 'डेगाना', 'सभी नागौर शहर और गांव'],
    emergencyTitle: "24/7 आपातकालीन समर्थन",
    emergencyPhone: "कॉल करने के लिए क्लिक करें: +91 9828928862",
    whatsappTooltip: "व्हाट्सएप पर चैट करें",
    initialWhatsappMessage: "नमस्ते! मुझे आपकी सेवाओं में रुचि है। कृपया अधिक जानकारी प्रदान करें।"
  }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: ''
  });

  const { language } = useLanguage();
  const text = contactText[language];
  
  const whatsappNumber = "+919413928862";
  const emergencyNumber = "+919828928862";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppClick = () => {
    const text = contactText[language].initialWhatsappMessage;
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Prepare WhatsApp message from form data
    let whatsappMessage = language === 'en' 
      ? `*New Event Inquiry*\n\n` 
      : `*नया कार्यक्रम पूछताछ*\n\n`;
    
    whatsappMessage += language === 'en' ? `*Name:* ` : `*नाम:* `;
    whatsappMessage += `${formData.name || (language === 'en' ? 'Not provided' : 'प्रदान नहीं किया गया')}\n`;
    
    whatsappMessage += language === 'en' ? `*Email:* ` : `*ईमेल:* `;
    whatsappMessage += `${formData.email || (language === 'en' ? 'Not provided' : 'प्रदान नहीं किया गया')}\n`;
    
    whatsappMessage += language === 'en' ? `*Phone:* ` : `*फोन:* `;
    whatsappMessage += `${formData.phone || (language === 'en' ? 'Not provided' : 'प्रदान नहीं किया गया')}\n`;
    
    whatsappMessage += language === 'en' ? `*Event Type:* ` : `*कार्यक्रम प्रकार:* `;
    whatsappMessage += `${formData.eventType || (language === 'en' ? 'Not specified' : 'निर्दिष्ट नहीं')}\n`;
    
    whatsappMessage += language === 'en' ? `*Message:* ` : `*संदेश:* `;
    whatsappMessage += `${formData.message || (language === 'en' ? 'No message provided' : 'कोई संदेश नहीं')}\n\n`;
    
    whatsappMessage += language === 'en' 
      ? `Please respond at your earliest convenience.`
      : `कृपया अपनी सुविधानुसार जल्द से जल्द उत्तर दें।`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp with pre-filled message
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      message: ''
    });
  };

  const handleEmergencyCall = () => {
    window.open(`tel:${emergencyNumber}`);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-8 py-20 overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Moving spotlights */}
        <div className="absolute top-10 left-20 w-72 h-72 bg-yellow-500 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-56 h-56 bg-purple-500 rounded-full opacity-12 blur-3xl animate-float"></div>
        
        {/* Twinkling lights */}
        <div className="absolute top-40 left-40 w-3 h-3 bg-white rounded-full animate-twinkle"></div>
        <div className="absolute top-20 right-32 w-2.5 h-2.5 bg-yellow-300 rounded-full animate-twinkle-delay"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-twinkle-delay-2"></div>
        <div className="absolute top-1/3 right-48 w-3 h-3 bg-blue-300 rounded-full animate-twinkle"></div>
        
        {/* Sound wave animation */}
        <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-center items-end">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="mx-1 w-1.5 bg-gradient-to-t from-yellow-400/40 to-transparent rounded-t-lg"
              style={{
                height: `${Math.random() * 35 + 10}px`,
                animation: `soundWave 2s ease-in-out infinite`,
                animationDelay: `${i * 0.07}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <div 
        className="fixed bottom-6 right-6 z-50 cursor-pointer group"
        onClick={handleWhatsAppClick}
      >
        <div className="relative">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 animate-pulse hover:animate-none hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8" fill="white" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.491-8.418"/>
            </svg>
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center text-xs font-bold animate-ping opacity-75"></div>
          <div className="absolute -top-12 right-0 bg-gray-900 text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            {text.whatsappTooltip}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title with glow effect */}
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 animate-glow">
          <span className="text-yellow-400">{text.pageTitle}</span>
          <span className="block w-1/4 mx-auto h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-6 animate-pulse"></span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-8 text-white animate-fadeIn">
              {text.getInTouch}
              <div className="w-16 h-1 bg-gradient-to-r from-yellow-500 to-transparent mt-2"></div>
            </h2>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {text.contactInfo.map((item, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-gray-900/80 to-black/70 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-yellow-500/10 group"
                  style={{
                    animation: `fadeInUp 0.8s ease-out forwards`,
                    animationDelay: `${index * 0.15}s`,
                    opacity: 0
                  }}
                >
                  <div className="flex items-start mb-4">
                    <div className="text-3xl mr-4 transform group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-yellow-300 mb-2">{item.title}</h3>
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-gray-300 text-sm mb-1">{detail}</p>
                      ))}
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-gray-700 to-transparent group-hover:from-yellow-500 transition-all duration-300"></div>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp Button */}
            <div 
              className="bg-gradient-to-r from-green-900/40 to-green-800/20 backdrop-blur-sm rounded-2xl p-8 border border-green-700/50 animate-fadeIn cursor-pointer hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 group"
              onClick={handleWhatsAppClick}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">{text.whatsappButton}</h3>
                  <p className="text-gray-300">{text.whatsappDescription}</p>
                </div>
                <div className="text-4xl animate-bounce group-hover:animate-none">💬</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-900/80 to-black/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 animate-fadeIn">
            <h2 className="text-3xl font-bold mb-8 text-white">
              {text.formTitle}
              <div className="w-16 h-1 bg-gradient-to-r from-yellow-500 to-transparent mt-2"></div>
            </h2>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="group">
                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                  {text.nameLabel}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={text.namePlaceholder}
                  className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30"
                  required
                />
                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
              </div>

              {/* Email Input */}
              <div className="group">
                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                  {text.emailLabel}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={text.emailPlaceholder}
                  className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30"
                  required
                />
                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
              </div>

              {/* Phone Input */}
              <div className="group">
                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                  {text.phoneLabel}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={text.phonePlaceholder}
                  className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30"
                  required
                />
                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
              </div>

              {/* Event Type Dropdown */}
              <div className="group">
                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                  {text.eventTypeLabel}
                </label>
                <select 
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 appearance-none group-hover:border-yellow-500/30"
                  required
                >
                  {text.eventOptions.map((option, index) => (
                    <option key={index} value={option.value} className="bg-gray-900">
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
              </div>

              {/* Message Textarea */}
              <div className="group">
                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                  {text.messageLabel}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={text.messagePlaceholder}
                  rows="4"
                  className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 resize-none group-hover:border-yellow-500/30"
                  required
                ></textarea>
                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="relative w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg py-5 rounded-xl hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-[1.02] transition-all duration-300 animate-pulse-button shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] group"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {text.submitButton}
                    <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-yellow-400 rounded-xl blur opacity-50 group-hover:opacity-70 animate-ping-slow"></div>
                </button>
                <p className="text-gray-400 text-sm mt-2 text-center">
                  {text.submitNote}
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Map/Area Section */}
        <div className="bg-gradient-to-r from-gray-900/60 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 mb-8 animate-fadeIn">
          <h2 className="text-3xl font-bold mb-6 text-white text-center">
            {text.serviceAreasTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {text.areas.map((area, index) => (
              <div 
                key={index}
                className="bg-gradient-to-b from-gray-800/60 to-gray-900/60 p-4 rounded-xl border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="w-3 h-3 bg-yellow-400 rounded-full mx-auto mb-3 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity"></div>
                <span className="text-lg group-hover:text-yellow-300 transition-colors">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div 
          className="text-center animate-fadeIn cursor-pointer"
          onClick={handleEmergencyCall}
        >
          <div className="inline-flex items-center bg-gradient-to-r from-red-900/40 to-red-800/20 backdrop-blur-sm px-8 py-4 rounded-2xl border border-red-700/50 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 group">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-ping group-hover:animate-none"></div>
            <div>
              <p className="text-xl font-bold">{text.emergencyTitle}</p>
              <p className="text-gray-300 group-hover:text-white transition-colors">{text.emergencyPhone}</p>
            </div>
          </div>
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
          0%, 100% { height: 10px; opacity: 0.4; }
          50% { height: 35px; opacity: 0.8; }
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