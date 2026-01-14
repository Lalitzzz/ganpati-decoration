"use client";

import { useState } from "react";

const AddBookingModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    event_type: "Wedding",
    event_date: "",
    event_time: "",
    event_location: "",
    program_id: null,
    guests_count: "",
    booking_status: "pending",
    total_amount: "",
    advance_paid: "",
    payment_status: "pending",
    special_requirements: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Special handling for numeric fields
    if (["guests_count", "total_amount", "advance_paid"].includes(name)) {
      setFormData(prev => ({
        ...prev,
        [name]: value === "" ? "" : parseFloat(value)
      }));
    } else if (name === "program_id") {
      setFormData(prev => ({
        ...prev,
        [name]: value === "" ? null : parseInt(value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const token = localStorage.getItem("adminToken");
      
      // Prepare data for API
      const submitData = {
        ...formData,
        // Ensure empty string becomes null for program_id
        program_id: formData.program_id || null,
        // Convert numeric values
        guests_count: formData.guests_count ? parseInt(formData.guests_count) : null,
        total_amount: formData.total_amount ? parseFloat(formData.total_amount) : null,
        advance_paid: formData.advance_paid ? parseFloat(formData.advance_paid) : 0
      };

    //   const response = await fetch("http://localhost:8080/bookings", {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccess("✅ Booking created successfully!");
        
        // Clear form after 1.5 seconds
        setTimeout(() => {
          if (onSuccess) {
            onSuccess(result.data);
          }
          onClose();
        }, 1500);
      } else {
        throw new Error(result.message || "Failed to create booking");
      }
    } catch (err) {
      setError(`❌ ${err.message}`);
      console.error("Create booking error:", err);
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
        {/* MODAL HEADER */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">➕ Add New Booking</h2>
            <p className="text-gray-600 text-sm">Create a new customer booking</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl"
            disabled={loading}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* SUCCESS/ERROR MESSAGES */}
          {success && (
            <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg border border-green-200">
              {success}
            </div>
          )}
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg border border-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* CUSTOMER DETAILS */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 border-b pb-2">👤 Customer Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  placeholder="Enter customer full name"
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
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  placeholder="Enter 10-digit phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="customer@example.com"
                />
              </div>
            </div>

            {/* EVENT DETAILS */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 border-b pb-2">📅 Event Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type *
                </label>
                <select
                  name="event_type"
                  value={formData.event_type}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {eventTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    name="event_date"
                    value={formData.event_date}
                    onChange={handleChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time (Optional)
                  </label>
                  <input
                    type="time"
                    name="event_time"
                    value={formData.event_time}
                    onChange={handleChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Location
                </label>
                <input
                  type="text"
                  name="event_location"
                  value={formData.event_location}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter venue address"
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
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  placeholder="Approximate guest count"
                />
              </div>
            </div>

            {/* BOOKING & PAYMENT STATUS */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 border-b pb-2">📊 Status</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Booking Status
                </label>
                <select
                  name="booking_status"
                  value={formData.booking_status}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {paymentStatusOptions.map(status => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Link to Program (Optional)
                </label>
                <input
                  type="number"
                  name="program_id"
                  value={formData.program_id || ""}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Program ID (leave empty if none)"
                  min="1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter program ID if booking is for a specific program
                </p>
              </div>
            </div>

            {/* FINANCIAL DETAILS */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 border-b pb-2">💰 Financial Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Amount (₹)
                </label>
                <input
                  type="number"
                  name="total_amount"
                  value={formData.total_amount}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                  step="0.01"
                  placeholder="Enter total amount"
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
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                  step="0.01"
                  placeholder="Advance payment received"
                />
              </div>

              {/* CALCULATED BALANCE */}
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-gray-700">Balance Due:</span>
                  <span className="font-bold text-lg text-red-600">
                    ₹{((parseFloat(formData.total_amount) || 0) - (parseFloat(formData.advance_paid) || 0)).toFixed(2)}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  Total - Advance = Balance
                </div>
              </div>
            </div>

          </div>

          {/* SPECIAL REQUIREMENTS */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📝 Special Requirements / Notes
            </label>
            <textarea
              name="special_requirements"
              value={formData.special_requirements}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows="3"
              placeholder="Any special arrangements, notes, or instructions..."
            />
          </div>

          {/* FORM ACTIONS */}
          <div className="mt-8 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Creating...
                </>
              ) : (
                "➕ Create Booking"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookingModal;