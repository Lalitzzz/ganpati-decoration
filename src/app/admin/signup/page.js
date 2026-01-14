"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
    const router = useRouter();
    
    // Form state
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        role: "admin",
        employee_id: ""
    });
    
    // File state
    const [profilePicture, setProfilePicture] = useState(null);
    const [previewImage, setPreviewImage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // File size check (5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert("File size too large! Maximum 5MB allowed.");
                return;
            }
            
            // File type check
            const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
            if (!allowedTypes.includes(file.type)) {
                alert("Only JPG, PNG, GIF images are allowed");
                return;
            }
            
            setProfilePicture(file);
            
            // Preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogin = () => {
        router.push("/admin/login");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Client-side validation
        if (!form.name || !form.email || !form.password || !form.phone) {
            alert("Please fill all required fields: Name, Email, Password, Phone");
            setLoading(false);
            return;
        }

        if (form.password.length < 6) {
            alert("Password must be at least 6 characters long");
            setLoading(false);
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(form.phone)) {
            alert("Phone number must be exactly 10 digits");
            setLoading(false);
            return;
        }

        // FormData create
        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("password", form.password);
        formData.append("phone", form.phone);
        formData.append("role", form.role);
        formData.append("employee_id", form.employee_id);
        
        if (profilePicture) {
            formData.append("profile_picture", profilePicture);
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/register`, {
                method: "POST",
                body: formData
            });

            const data = await res.json();
            
            if (res.ok) {
                alert("✅ Signup Successful!");
                router.push("/admin/login");
            } else {
                alert(`Signup failed: ${data.message || "Unknown error"}`);
            }
        } catch (error) {
            console.error("Signup error:", error);
            alert("Network error. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded-xl w-full max-w-md mx-4 mt-8 mb-8">
                <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Admin Signup</h2>

                <div className="space-y-5">
                    {/* Name Field */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                        </label>
                        <input
                            id="name"
                            name="name"
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Password *
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Create a strong password"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            Minimum 6 characters with letters, numbers, and symbols
                        </p>
                    </div>

                    {/* Phone Field */}
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="9876543210"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.phone}
                            onChange={handleChange}
                            maxLength="10"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            10-digit phone number without country code
                        </p>
                    </div>

                    {/* Role Field */}
                    <div>
                        <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                            Role *
                        </label>
                        <select
                            id="role"
                            name="role"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option value="admin">Admin</option>
                            <option value="super_admin">Super Admin</option>
                            <option value="manager">Manager</option>
                            <option value="editor">Editor</option>
                        </select>
                    </div>

                    {/* Employee ID Field */}
                    <div>
                        <label htmlFor="employee_id" className="block text-sm font-medium text-gray-700 mb-2">
                            Employee ID (Optional)
                        </label>
                        <input
                            id="employee_id"
                            name="employee_id"
                            placeholder="EMP001"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            value={form.employee_id}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Profile Picture Field */}
                    <div>
                        <label htmlFor="profile_picture" className="block text-sm font-medium text-gray-700 mb-2">
                            Profile Picture (Optional)
                        </label>
                        
                        {previewImage && (
                            <div className="mb-4 flex justify-center">
                                <img 
                                    src={previewImage} 
                                    alt="Preview" 
                                    className="w-24 h-24 rounded-full object-cover border-2 border-blue-200"
                                />
                            </div>
                        )}
                        
                        <div className="flex items-center justify-center w-full">
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <svg className="w-8 h-8 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                                    </svg>
                                    <p className="mb-2 text-sm text-gray-500">
                                        <span className="font-semibold">Click to upload</span>
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        PNG, JPG, GIF up to 5MB
                                    </p>
                                </div>
                                <input 
                                    id="profile_picture" 
                                    name="profile_picture"
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>
                        
                        {profilePicture && (
                            <p className="text-sm text-green-600 mt-2 text-center">
                                Selected: {profilePicture.name}
                            </p>
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-semibold py-3 rounded-lg mt-8 transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                >
                    {loading ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* Login Link */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-center text-sm text-gray-600">
                        Already registered?{" "}
                        <a
                            onClick={handleLogin}
                            className="cursor-pointer text-blue-600 font-semibold hover:text-blue-800 hover:underline transition"
                        >
                            Sign in here
                        </a>
                    </p>
                </div>
            </form>
        </div>
    );
}