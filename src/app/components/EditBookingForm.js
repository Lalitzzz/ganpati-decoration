"use client";

import { useState, useEffect } from "react";

const EditBookingForm = ({ booking, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        customer_name: "",
        customer_email: "",
        customer_phone: "",
        event_type: "",
        event_date: "",
        event_time: "",
        event_location: "",
        guests_count: "",
        booking_status: "pending",
        total_amount: "",
        advance_paid: "",
        payment_status: "pending",
        special_requirements: "",
        program_id: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Booking data form mein load karna
    useEffect(() => {
        if (booking) {
            setFormData({
                customer_name: booking.customer_name || "",
                customer_email: booking.customer_email || "",
                customer_phone: booking.customer_phone || "",
                event_type: booking.event_type || "",
                event_date: booking.event_date ? booking.event_date.split("T")[0] : "",
                event_time: booking.event_time || "",
                event_location: booking.event_location || "",
                guests_count: booking.guests_count || "",
                booking_status: booking.booking_status || "pending",
                total_amount: booking.total_amount || "",
                advance_paid: booking.advance_paid || "",
                payment_status: booking.payment_status || "pending",
                special_requirements: booking.special_requirements || "",
                program_id: booking.program_id || null
            });
        }
    }, [booking]);

    // Form input change handle karna
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Form submit handle karna
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const token = localStorage.getItem("adminToken");
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${booking.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to update booking");
            }

            const result = await response.json();
            if (result.success) {
                alert("Booking updated successfully!");
                onSave(result.data);
            } else {
                throw new Error(result.message || "Update failed");
            }
        } catch (err) {
            setError(err.message);
            console.error("Update error:", err);
        } finally {
            setLoading(false);
        }
    };

    const eventTypes = ["Wedding", "Birthday", "Corporate", "Engagement", "Anniversary", "Other"];
    const statusOptions = ["pending", "confirmed", "completed", "cancelled"];
    const paymentStatusOptions = ["pending", "partial", "paid"];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Edit Booking #{booking?.id}
                    </h2>
                    <button
                        onClick={onCancel}
                        className="text-gray-500 hover:text-gray-800 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    {error && (
                        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
                            ❌ {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* CUSTOMER DETAILS */}
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-700 border-b pb-2">Customer Details</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Customer Name *
                                </label>
                                <input
                                    type="text"
                                    name="customer_name"
                                    value={formData.customer_name}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    name="customer_phone"
                                    value={formData.customer_phone}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="customer_email"
                                    value={formData.customer_email}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                />
                            </div>
                        </div>

                        {/* EVENT DETAILS */}
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-700 border-b pb-2">Event Details</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Event Type *
                                </label>
                                <select
                                    name="event_type"
                                    value={formData.event_type}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    required
                                >
                                    <option value="">Select Event Type</option>
                                    {eventTypes.map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Event Date *
                                    </label>
                                    <input
                                        type="date"
                                        name="event_date"
                                        value={formData.event_date}
                                        onChange={handleChange}
                                        className="w-full p-2 border border-gray-300 rounded"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Time
                                    </label>
                                    <input
                                        type="time"
                                        name="event_time"
                                        value={formData.event_time}
                                        onChange={handleChange}
                                        className="w-full p-2 border border-gray-300 rounded"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    name="event_location"
                                    value={formData.event_location}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Number of Guests
                                </label>
                                <input
                                    type="number"
                                    name="guests_count"
                                    value={formData.guests_count}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    min="1"
                                />
                            </div>
                        </div>

                        {/* BOOKING STATUS */}
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-700 border-b pb-2">Booking Status</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Booking Status
                                </label>
                                <select
                                    name="booking_status"
                                    value={formData.booking_status}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                >
                                    {statusOptions.map(status => (
                                        <option key={status} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Payment Status
                                </label>
                                <select
                                    name="payment_status"
                                    value={formData.payment_status}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                >
                                    {paymentStatusOptions.map(status => (
                                        <option key={status} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* FINANCIAL DETAILS */}
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-700 border-b pb-2">Financial Details</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Total Amount (₹)
                                </label>
                                <input
                                    type="number"
                                    name="total_amount"
                                    value={formData.total_amount}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    min="0"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Advance Paid (₹)
                                </label>
                                <input
                                    type="number"
                                    name="advance_paid"
                                    value={formData.advance_paid}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded"
                                    min="0"
                                    step="0.01"
                                />
                            </div>

                            <div className="p-3 bg-gray-50 rounded">
                                <div className="flex justify-between">
                                    <span className="font-medium">Balance Due:</span>
                                    <span className="font-bold text-red-600">
                                        ₹{((parseFloat(formData.total_amount) || 0) - (parseFloat(formData.advance_paid) || 0)).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* SPECIAL REQUIREMENTS */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Special Requirements
                        </label>
                        <textarea
                            name="special_requirements"
                            value={formData.special_requirements}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded"
                            rows="3"
                            placeholder="Any special requirements or notes..."
                        />
                    </div>

                    {/* FORM ACTIONS */}
                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditBookingForm;