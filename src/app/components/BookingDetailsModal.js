"use client";

import { useEffect } from "react";
import StatusBadge from "./StatusBadge";

const BookingDetailsModal = ({ booking, onClose }) => {
  if (!booking) return null;

  // Modal ke bahar click karne pe close
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount || 0);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Booking #{booking.id}
            </h2>
            <p className="text-gray-600">
              Created on {formatDate(booking.booking_date || booking.created_at)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* CUSTOMER DETAILS */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                👤 Customer Details
              </h3>
              <div className="space-y-2">
                <div>
                  <label className="text-sm text-gray-500">Full Name</label>
                  <p className="font-medium">{booking.customer_name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Phone</label>
                  <p className="font-medium">{booking.customer_phone}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Email</label>
                  <p className="font-medium">{booking.customer_email || "Not provided"}</p>
                </div>
              </div>
            </div>

            {/* EVENT DETAILS */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                📅 Event Details
              </h3>
              <div className="space-y-2">
                <div>
                  <label className="text-sm text-gray-500">Event Type</label>
                  <p className="font-medium">{booking.event_type}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Date & Time</label>
                  <p className="font-medium">
                    {formatDate(booking.event_date)}
                    {booking.event_time && (
                      <span className="text-gray-600 ml-2">at {booking.event_time}</span>
                    )}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Location</label>
                  <p className="font-medium">{booking.event_location || "Not specified"}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Guests</label>
                  <p className="font-medium">{booking.guests_count || "Not specified"}</p>
                </div>
              </div>
            </div>

            {/* BOOKING STATUS */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                📊 Booking Status
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-500">Status</label>
                  <div className="mt-1">
                    <StatusBadge status={booking.booking_status} />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Payment Status</label>
                  <p className={`font-medium ${
                    booking.payment_status === "paid" 
                      ? "text-green-600" 
                      : booking.payment_status === "partial" 
                        ? "text-yellow-600" 
                        : "text-red-600"
                  }`}>
                    {booking.payment_status?.toUpperCase() || "Pending"}
                  </p>
                </div>
              </div>
            </div>

            {/* FINANCIAL DETAILS */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                💰 Financial Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-bold">{formatCurrency(booking.total_amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Advance Paid:</span>
                  <span className="font-bold text-green-600">
                    {formatCurrency(booking.advance_paid)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-gray-600">Balance Due:</span>
                  <span className="font-bold text-red-600">
                    {formatCurrency((booking.total_amount || 0) - (booking.advance_paid || 0))}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* SPECIAL REQUIREMENTS */}
          {booking.special_requirements && (
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-semibold text-yellow-800 mb-2">🎯 Special Requirements</h4>
              <p className="text-yellow-700">{booking.special_requirements}</p>
            </div>
          )}

          {/* PROGRAM DETAILS (if linked) */}
          {booking.program_title && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">✨ Selected Program</h4>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-blue-700 font-medium">{booking.program_title}</p>
                  {booking.program_price && (
                    <p className="text-blue-600 text-sm">
                      Price: {formatCurrency(booking.program_price)}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => window.location.href = `/admin/programs`}
                  className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  View Program
                </button>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="sticky bottom-0 bg-gray-50 border-t px-6 py-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Close
          </button>
          <button
            onClick={() => {
              alert(`Edit booking #${booking.id}`);
              onClose();
            }}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Edit Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsModal;