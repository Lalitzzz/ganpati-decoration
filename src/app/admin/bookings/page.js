"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import StatusBadge from "@/app/components/StatusBadge";
import BookingDetailsModal from "@/app/components/BookingDetailsModal";
import EditBookingForm from "@/app/components/EditBookingForm";

import AddBookingModal from "@/app/components/AddBookingModal";

export default function BookingsPage() {
    const router = useRouter();

    // Main State
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addModalOpen, setAddModalOpen] = useState(false);

    // Filter State
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    // Modal State
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);

    // ✅ 1. TOKEN CHECK KARNA
    useEffect(() => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
            router.push("/admin/login");
        }
    }, [router]);

    // ✅ 2. DATA FETCH KARNA BACKEND SE
    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("adminToken");

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to fetch bookings");
            }

            const data = await response.json();
            if (data.success) {
                setBookings(data.data);
            } else {
                throw new Error(data.message || "Failed to load bookings");
            }
        } catch (err) {
            setError(err.message);
            console.error("Fetch bookings error:", err);
        } finally {
            setLoading(false);
        }
    };

    // ✅ 3. FILTER LOGIC
    const filteredBookings = bookings.filter((booking) => {
        // Search filter
        const matchesSearch =
            search === "" ||
            booking.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
            booking.customer_email?.toLowerCase().includes(search.toLowerCase()) ||
            booking.customer_phone?.includes(search);

        // Status filter
        const matchesStatus =
            statusFilter === "all" ||
            booking.booking_status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // ✅ 4. FORMAT CURRENCY (₹)
    const formatCurrency = (amount) => {
        if (!amount) return "₹0";
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    // ✅ 5. DELETE BOOKING FUNCTION
    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this booking? This action cannot be undone.")) return;

        try {
            const token = localStorage.getItem("adminToken");
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await response.json();

            if (response.ok && data.success) {
                alert("✅ Booking deleted successfully!");
                // Remove from local state
                setBookings(prev => prev.filter(booking => booking.id !== id));
            } else {
                alert(`❌ ${data.message || "Failed to delete booking"}`);
            }
        } catch (err) {
            alert("❌ Error deleting booking");
            console.error(err);
        }
    };

    // ✅ 6. FORMAT DATE
    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // ✅ 7. HANDLE EDIT SUCCESS
    const handleEditSuccess = (updatedBooking) => {
        // Update local state
        setBookings(prev => prev.map(b =>
            b.id === updatedBooking.id ? { ...b, ...updatedBooking } : b
        ));
        setEditModalOpen(false);
        setSelectedBooking(null);
    };

    // ✅ 8. LOADING STATE
    if (loading) {
        return (
            <div className="p-8 flex flex-col items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                <div className="text-lg text-gray-600">Loading bookings...</div>
            </div>
        );
    }

    // ✅ 9. ERROR STATE
    if (error) {
        return (
            <div className="p-8">
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-4">
                    <strong>Error loading bookings:</strong> {error}
                </div>
                <button
                    onClick={fetchBookings}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    🔄 Retry
                </button>
            </div>
        );
    }

    // ✅ 10. MAIN RENDER
    return (
        <div className="p-4 md:p-6 min-h-screen bg-gray-50">
            {/* HEADER */}
            <div className="mb-6 md:mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">📋 Bookings Management</h1>
                        <p className="text-gray-600 mt-1">View and manage all customer bookings</p>
                    </div>
                    <button
                        onClick={() => router.push("/admin/dashboard")}
                        className="text-sm bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 self-start md:self-center"
                    >
                        ← Back to Dashboard
                    </button>
                </div>
            </div>

            {/* FILTERS SECTION */}
            <div className="bg-white p-4 rounded-lg shadow mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* SEARCH INPUT */}
                    <div className="flex-1">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                🔍
                            </div>
                            <input
                                type="text"
                                placeholder="Search by customer name, email or phone..."
                                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* STATUS FILTER */}
                    <div className="w-full md:w-64">
                        <select
                            className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">📊 All Status</option>
                            <option value="pending">⏳ Pending</option>
                            <option value="confirmed">✅ Confirmed</option>
                            <option value="completed">🏁 Completed</option>
                            <option value="cancelled">❌ Cancelled</option>
                        </select>
                    </div>

                    {/* REFRESH BUTTON */}
                    <button
                        onClick={fetchBookings}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                        <span>🔄</span>
                        <span>Refresh</span>
                    </button>
                </div>
            </div>

            {/* BOOKINGS COUNT & ADD BUTTON */}
            <div className="mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="text-gray-700 bg-white px-4 py-2 rounded-lg shadow">
                    Showing <span className="font-bold text-blue-600">{filteredBookings.length}</span> of{" "}
                    <span className="font-bold">{bookings.length}</span> bookings
                </div>
                <button
                    onClick={() => setAddModalOpen(true)}
                    className="bg-green-600 text-white px-5 py-2.5 rounded-lg hover:bg-green-700 flex items-center gap-2"
                >
                    <span>➕</span>
                    <span>Add New Booking</span>
                </button>
            </div>

            {/* BOOKINGS TABLE */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {filteredBookings.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Customer
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Event
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Amount
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">#{booking.id}</div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div>
                                                <div className="font-medium text-gray-900">{booking.customer_name}</div>
                                                <div className="text-sm text-gray-500">{booking.customer_phone}</div>
                                                {booking.customer_email && (
                                                    <div className="text-sm text-gray-500 truncate max-w-[150px]">
                                                        {booking.customer_email}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{booking.event_type}</div>
                                            <div className="text-xs text-gray-500 truncate max-w-[120px]">
                                                {booking.event_location || "Location not specified"}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {formatDate(booking.event_date)}
                                            </div>
                                            {booking.event_time && (
                                                <div className="text-xs text-gray-500">{booking.event_time}</div>
                                            )}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <StatusBadge status={booking.booking_status} />
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="text-sm font-semibold text-gray-900">
                                                {formatCurrency(booking.total_amount)}
                                            </div>
                                            {booking.advance_paid > 0 && (
                                                <div className="text-xs text-green-600">
                                                    Adv: {formatCurrency(booking.advance_paid)}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => {
                                                        setSelectedBooking(booking);
                                                        setViewModalOpen(true);
                                                    }}
                                                    className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                                                    title="View Details"
                                                >
                                                    👁️ View
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setSelectedBooking(booking);
                                                        setEditModalOpen(true);
                                                    }}
                                                    className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                                                    title="Edit Booking"
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(booking.id)}
                                                    className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                                                    title="Delete Booking"
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <div className="text-gray-400 text-5xl mb-4">📭</div>
                        <h3 className="text-xl font-medium text-gray-700 mb-2">
                            {bookings.length === 0
                                ? "No bookings found"
                                : "No bookings match your search/filter"}
                        </h3>
                        <p className="text-gray-500 mb-6">
                            {bookings.length === 0
                                ? "Start by creating your first booking!"
                                : "Try adjusting your search or filter criteria."}
                        </p>
                        {bookings.length === 0 && (
                            <button
                                onClick={() => alert("Add new booking feature coming soon!")}
                                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700"
                            >
                                ➕ Create First Booking
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* FOOTER INFO */}
            <div className="mt-6 text-sm text-gray-500 bg-white p-4 rounded-lg shadow">
                <div className="flex items-center gap-2">
                    <span className="text-blue-500">💡</span>
                    <span>
                        <strong>Tip:</strong> Click on View to see complete booking details, Edit to modify, or Delete to remove.
                        Bookings can be filtered by status using the dropdown above.
                    </span>
                </div>
            </div>

            {/* MODALS */}
            {viewModalOpen && selectedBooking && (
                <BookingDetailsModal
                    booking={selectedBooking}
                    onClose={() => {
                        setViewModalOpen(false);
                        setSelectedBooking(null);
                    }}
                />
            )}

            {editModalOpen && selectedBooking && (
                <EditBookingForm
                    booking={selectedBooking}
                    onSave={handleEditSuccess}
                    onCancel={() => {
                        setEditModalOpen(false);
                        setSelectedBooking(null);
                    }}
                />
            )}


            {/* Add New Booking Modal */}
            {addModalOpen && (
                <AddBookingModal
                    onClose={() => setAddModalOpen(false)}
                    onSuccess={(newBooking) => {
                        // Add new booking to the beginning of the list
                        setBookings(prev => [newBooking, ...prev]);
                        setAddModalOpen(false);
                    }}
                />
            )}
        </div>
    );
}