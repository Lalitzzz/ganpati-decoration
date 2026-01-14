"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateProgram() {
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        location: "",
        event_date: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }

    const submitForm = async (e) => {
        e.preventDefault();

        try {

            const token = localStorage.getItem("adminToken");
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/programs`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(form),
            });

            alert("Program added successfully");
            router.push("/admin/programs");
        } catch (error) {
            alert("Create failed");
        }
    }


    return (
        <div className="p-4 max-w-md mx-auto bg-white shadow-lg rounded-lg">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Program</h1>

            <form onSubmit={submitForm} className="space-y-2">
                {/* Title Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Title
                    </label>
                    <input
                        name="title"
                        placeholder="Enter program title"
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                </div>

                {/* Price Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Price
                    </label>
                    <input
                        name="price"
                        placeholder="Enter price"
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                </div>

                {/* Location Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Location
                    </label>
                    <input
                        name="location"
                        placeholder="Enter location"
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                </div>

                {/* Date Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Date
                    </label>
                    <input
                        type="date"
                        name="event_date"
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                </div>

                {/* Description Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        name="description"
                        placeholder="Enter program description"
                        rows="4"
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                        Save Program
                    </button>
                </div>
            </form>
        </div>
    )
}
