"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Check token + fetch admin profile
  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      router.push("/admin/login");
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("adminToken");
          router.push("/admin/login");
          return;
        }
        return res.json();
      })
      .then((data) => {
        setAdmin(data.admin);
        setLoading(false);
      })
      .catch(() => {
        localStorage.removeItem("adminToken");
        router.push("/admin/login");
      });
  }, [router]);

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("adminToken");
    router.push("/admin/login");
  };

  if (loading) {
    return <p className="p-6 text-lg">Loading Dashboard...</p>;
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Welcome Sufan Singh , {admin?.email}
        </h1>

        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded p-6">
          <h2 className="text-xl font-semibold mb-2">Programs</h2>
          <p>Manage light & sound programs</p>
          <button onClick={() => router.push("/admin/programs")} className="mt-4 bg-blue-600 text-white px-3 py-2 rounded">
            Manage
          </button>
        </div>

        <div className="bg-white shadow rounded p-6">
          <h2 className="text-xl font-semibold mb-2">Bookings</h2>
          <p>View customer bookings</p>
          <button onClick={() => router.push("/admin/bookings")} className="mt-4 bg-green-600 text-white px-3 py-2 rounded">
            View
          </button>
        </div>

        <div className="bg-white shadow rounded p-6">
          <h2 className="text-xl font-semibold mb-2">Profile</h2>
          <p>Admin account details</p>
          <button onClick={() => router.push("/admin/profile")}  className="mt-4 bg-gray-800 text-white px-3 py-2 rounded">
            Manage
          </button>
        </div>

      </div>
    </div>
  );
}
