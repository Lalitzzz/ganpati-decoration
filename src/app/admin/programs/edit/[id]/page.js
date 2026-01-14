"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProgram() {
    const { id } = useParams();
    const router = useRouter();
    const [form, setForm] = useState(null);


    useEffect(() => {
        const fetchProgram = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/programs`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                });

                const data = await res.json();
                const program = data.find((p) => p.id == id);
                setForm(program);


            } catch (error) {
                alert("Failed to load program");
            }
        }

        fetchProgram();
    }, [id]);



    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }


    const updateProgram = async (e) => {
        e.preventDefault()

        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/programs/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                },
                body: JSON.stringify(form),
            });

            alert("Program updated successfully");
            router.push("/admin/programs")

        } catch (error) {
            alert("Update failed");

        }
    }


    if (!form) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-4 max-w-md mx-auto bg-white rounded-xl shadow-lg mt-14 mb-14">
            <h1 className="text-xl font-bold text-gray-800 mb-8 text-center">Edit Program</h1>

            <form onSubmit={updateProgram} className="space-y-2">
                {/* Title Field */}
                <div className="space-y-2">
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                        Program Title
                    </label>
                    <input
                        id="title"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Enter program title"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    />
                </div>

                {/* Price Field */}
                <div className="space-y-2">
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                        Price (₹)
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500">₹</span>
                        <input
                            id="price"
                            name="price"
                            type="number"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="50000"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                        />
                    </div>
                </div>

                {/* Location Field */}
                <div className="space-y-2">
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                        Location
                    </label>
                    <input
                        id="location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="Enter event location"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    />
                </div>

                {/* Event Date Field */}
                <div className="space-y-2">
                    <label htmlFor="event_date" className="block text-sm font-medium text-gray-700">
                        Event Date
                    </label>
                    <input
                        id="event_date"
                        type="date"
                        name="event_date"
                        value={form.event_date?.slice(0, 10)}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    />
                </div>

                {/* Description Field */}
                <div className="space-y-2">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        rows="5"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter program description"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    />
                </div>

                {/* Update Button */}
                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-0.5"
                    >
                        Update Program
                    </button>
                </div>
            </form>
        </div>
    )
}
