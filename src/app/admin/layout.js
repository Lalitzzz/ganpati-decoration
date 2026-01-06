"use client" ;

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({children}) {
    const router = useRouter();

    useEffect(()=>{
        const token = localStorage.getItem("adminToken");
        if(!token) {
            router.push("/admin/login");
        }
    },[]);


  return (
    <div className="min-h-screen bg-gray-100">
        {children}
    </div>
  )
}
