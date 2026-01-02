"use client";
import { useState } from "react";

export default function Programmes() {
    const [programmes, setProgrammes] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        date: "",
        type: "",
        location: "",
    });
    const [editIndex, setEditIndex] = useState(null);

    // handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // add or update programme
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editIndex !== null) {
            const updated = [...programmes];
            updated[editIndex] = formData;
            setProgrammes(updated);
            setEditIndex(null);
        } else {
            setProgrammes([...programmes, { ...formData, id: Date.now() }]);
        }

        setFormData({
            name: "",
            date: "",
            type: "",
            location: "",
        });
    };

    // edit programme
    const handleEdit = (index) => {
        setFormData(programmes[index]);
        setEditIndex(index);
    };

    // delete programme
    const handleDelete = (index) => {
        const filtered = programmes.filter((_, i) => i !== index);
        setProgrammes(filtered);
    };

    // Share via WhatsApp
    const handleShareWhatsApp = (programme) => {
        const message = `*Programme Details:*\n\n*Name:* ${programme.name}\n*Date:* ${programme.date}\n*Type:* ${programme.type}\n*Location:* ${programme.location}\n\nBooked via Light & Sound Services`;
        const whatsappUrl = `https://wa.me/919413928862?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    // Share all programmes via WhatsApp
    const handleShareAll = () => {
        if (programmes.length === 0) return;
        
        let message = `*All Programme Bookings:*\n\n`;
        programmes.forEach((prog, index) => {
            message += `*${index + 1}. ${prog.name}*\n`;
            message += `  Date: ${prog.date}\n`;
            message += `  Type: ${prog.type}\n`;
            message += `  Location: ${prog.location}\n\n`;
        });
        message += `Total: ${programmes.length} programme(s)\n\nBooked via Light & Sound Services`;
        
        const whatsappUrl = `https://wa.me/919413928862?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 py-20 overflow-hidden">
            
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Moving spotlights */}
                <div className="absolute top-10 left-1/4 w-80 h-80 bg-yellow-500 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-bounce-slow"></div>
                <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full opacity-12 blur-3xl animate-float"></div>
                
                {/* Twinkling lights */}
                <div className="absolute top-32 left-40 w-2.5 h-2.5 bg-white rounded-full animate-twinkle"></div>
                <div className="absolute top-20 right-40 w-3 h-3 bg-yellow-300 rounded-full animate-twinkle-delay"></div>
                <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white rounded-full animate-twinkle-delay-2"></div>
                <div className="absolute top-1/2 right-48 w-2.5 h-2.5 bg-blue-300 rounded-full animate-twinkle"></div>
                
                {/* Sound wave animation */}
                <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-center items-end">
                    {[...Array(15)].map((_, i) => (
                        <div 
                            key={i}
                            className="mx-1 w-2 bg-gradient-to-t from-yellow-400/40 to-transparent rounded-t-lg"
                            style={{
                                height: `${Math.random() * 30 + 10}px`,
                                animation: `soundWave 1.8s ease-in-out infinite`,
                                animationDelay: `${i * 0.1}s`
                            }}
                        ></div>
                    ))}
                </div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Title with glow effect */}
                <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 animate-glow">
                    <span className="text-yellow-400">Programme Bookings</span>
                    <span className="block w-1/3 mx-auto h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-6 animate-pulse"></span>
                </h1>

                {/* Form Section */}
                <div className="bg-gradient-to-br from-gray-900/80 to-black/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 mb-12 animate-fadeIn">
                    <h2 className="text-3xl font-bold mb-8 text-white">
                        {editIndex !== null ? "Edit Programme" : "Add New Programme"}
                        <div className="w-16 h-1 bg-gradient-to-r from-yellow-500 to-transparent mt-2"></div>
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Programme Name */}
                            <div className="group">
                                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                                    Programme Name *
                                </label>
                                <select
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30 appearance-none"
                                    required
                                >
                                    <option value="" className="bg-gray-900">Select Programme</option>
                                    <option value="Marriage" className="bg-gray-900">Marriage</option>
                                    <option value="Birthday / Retirement" className="bg-gray-900">Birthday / Retirement</option>
                                    <option value="Spiritual Related" className="bg-gray-900">Spiritual Related</option>
                                    <option value="Light Decoration" className="bg-gray-900">Light Decoration</option>
                                    <option value="Generator Light" className="bg-gray-900">Generator Light</option>
                                </select>
                                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
                            </div>

                            {/* Programme Date */}
                            <div className="group">
                                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                                    Programme Date *
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30"
                                    required
                                />
                                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
                            </div>

                            {/* Programme Type */}
                            <div className="group">
                                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                                    Programme Type *
                                </label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30 appearance-none"
                                    required
                                >
                                    <option value="" className="bg-gray-900">Select Type</option>
                                    <option value="Light Decoration" className="bg-gray-900">Light Decoration</option>
                                    <option value="DJ & Sound" className="bg-gray-900">DJ & Sound</option>
                                    <option value="Spiritual Event" className="bg-gray-900">Spiritual Event</option>
                                    <option value="Generator Only" className="bg-gray-900">Generator Only</option>
                                    <option value="Full Package" className="bg-gray-900">Full Package</option>
                                </select>
                                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
                            </div>

                            {/* Location */}
                            <div className="group">
                                <label className="block text-gray-300 mb-2 group-hover:text-yellow-300 transition-colors">
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    placeholder="Event Location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full bg-gray-900/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 group-hover:border-yellow-500/30"
                                    required
                                />
                                <div className="h-1 w-0 group-focus-within:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500 mt-1"></div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="mt-8">
                            <button
                                type="submit"
                                className="relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg px-8 py-3 rounded-xl hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 animate-pulse-button shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] group"
                            >
                                <span className="relative z-10 flex items-center justify-center">
                                    {editIndex !== null ? "Update Programme" : "Add Programme"}
                                    <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {editIndex !== null ? 
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /> :
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        }
                                    </svg>
                                </span>
                                <div className="absolute inset-0 bg-yellow-400 rounded-xl blur opacity-50 group-hover:opacity-70 animate-ping-slow"></div>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Share All Button */}
                {programmes.length > 0 && (
                    <div className="flex justify-end mb-6 animate-fadeIn">
                        <button
                            onClick={handleShareAll}
                            className="relative bg-gradient-to-r from-green-500 to-green-600 text-white font-bold px-6 py-3 rounded-xl hover:from-green-400 hover:to-green-500 transform hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] group"
                        >
                            <span className="relative z-10 flex items-center justify-center">
                                Share All via WhatsApp
                                <svg className="w-5 h-5 ml-3" fill="white" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.491-8.418"/>
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-green-400 rounded-xl blur opacity-30 group-hover:opacity-50"></div>
                        </button>
                    </div>
                )}

                {/* Table Section */}
                <div className="bg-gradient-to-br from-gray-900/80 to-black/70 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden animate-fadeIn">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-900 to-black border-b border-gray-700/50">
                                    <th className="p-4 text-left text-yellow-300 font-bold">Name</th>
                                    <th className="p-4 text-left text-yellow-300 font-bold">Date</th>
                                    <th className="p-4 text-left text-yellow-300 font-bold">Type</th>
                                    <th className="p-4 text-left text-yellow-300 font-bold">Location</th>
                                    <th className="p-4 text-left text-yellow-300 font-bold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {programmes.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center p-8 text-gray-400">
                                            <div className="flex flex-col items-center">
                                                <div className="text-4xl mb-4">📅</div>
                                                <p className="text-lg">No programmes booked yet</p>
                                                <p className="text-sm">Add your first programme using the form above</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    programmes.map((item, index) => (
                                        <tr 
                                            key={index} 
                                            className={`border-t border-gray-700/30 hover:bg-gray-800/30 transition-all duration-300 group
                                                ${index % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-900/10'}`}
                                        >
                                            <td className="p-4">
                                                <div className="flex items-center">
                                                    <div className={`w-3 h-3 rounded-full mr-3 ${
                                                        item.name === "Marriage" ? "bg-pink-500" :
                                                        item.name === "Birthday / Retirement" ? "bg-blue-500" :
                                                        item.name === "Spiritual Related" ? "bg-purple-500" :
                                                        item.name === "Light Decoration" ? "bg-yellow-500" :
                                                        "bg-green-500"
                                                    }`}></div>
                                                    <span className="font-medium">{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center">
                                                    <span className="text-yellow-400 mr-2">📅</span>
                                                    {item.date}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="inline-block bg-gradient-to-r from-gray-800 to-gray-900 px-3 py-1 rounded-full text-sm border border-gray-700">
                                                    {item.type}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center">
                                                    <span className="text-blue-400 mr-2">📍</span>
                                                    {item.location}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(index)}
                                                        className="relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-4 py-2 rounded-lg hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 group/edit"
                                                    >
                                                        <span className="relative z-10 flex items-center">
                                                            Edit
                                                            <svg className="w-4 h-4 ml-2 group-hover/edit:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </span>
                                                    </button>
                                                    <button
                                                        onClick={() => handleShareWhatsApp(item)}
                                                        className="relative bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-400 hover:to-green-500 transform hover:scale-105 transition-all duration-300 group/share"
                                                    >
                                                        <span className="relative z-10 flex items-center">
                                                            Share
                                                            <svg className="w-4 h-4 ml-2" fill="white" viewBox="0 0 24 24">
                                                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.491-8.418"/>
                                                            </svg>
                                                        </span>
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(index)}
                                                        className="relative bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:from-red-400 hover:to-red-500 transform hover:scale-105 transition-all duration-300 group/delete"
                                                    >
                                                        <span className="relative z-10 flex items-center">
                                                            Delete
                                                            <svg className="w-4 h-4 ml-2 group-hover/delete:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Summary Card */}
                {programmes.length > 0 && (
                    <div className="mt-8 bg-gradient-to-r from-gray-900/60 to-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                            <div className="bg-gradient-to-b from-yellow-500/20 to-yellow-600/10 p-4 rounded-xl border border-yellow-500/30">
                                <div className="text-3xl font-bold text-yellow-400">{programmes.length}</div>
                                <div className="text-sm text-gray-300">Total Programmes</div>
                            </div>
                            <div className="bg-gradient-to-b from-blue-500/20 to-blue-600/10 p-4 rounded-xl border border-blue-500/30">
                                <div className="text-3xl font-bold text-blue-400">
                                    {programmes.filter(p => p.name === "Marriage").length}
                                </div>
                                <div className="text-sm text-gray-300">Marriages</div>
                            </div>
                            <div className="bg-gradient-to-b from-purple-500/20 to-purple-600/10 p-4 rounded-xl border border-purple-500/30">
                                <div className="text-3xl font-bold text-purple-400">
                                    {programmes.filter(p => p.name === "Spiritual Related").length}
                                </div>
                                <div className="text-sm text-gray-300">Spiritual Events</div>
                            </div>
                            <div className="bg-gradient-to-b from-green-500/20 to-green-600/10 p-4 rounded-xl border border-green-500/30">
                                <div className="text-3xl font-bold text-green-400">
                                    {programmes.filter(p => p.name === "Birthday / Retirement").length}
                                </div>
                                <div className="text-sm text-gray-300">Celebrations</div>
                            </div>
                        </div>
                    </div>
                )}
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
                    50% { height: 30px; opacity: 0.8; }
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