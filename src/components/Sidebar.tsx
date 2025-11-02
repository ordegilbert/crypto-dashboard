"use client";
import { BarChart2, LayoutDashboard, Settings, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Sidebar() {
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Markets", path: "/markets", icon: BarChart2 },
    { name: "Favorites", path: "/favorites", icon: Star },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <>
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-950 text-white flex flex-col z-40 border-r-4 border-cyan-900`}
      >
        <h1 className="text-xl font-bold mb-8 mt-8 ml-4 hidden md:block">
          CRYPTONLINE
        </h1>

        <nav className="flex flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon; 
            return(
              <Link
                key={item.path}
                href={item.path}
                className={`h-12 p-2 pl-4 hover:border-l-2 transition flex items-center text-gray-400 ${
                  router.pathname === item.path ? "bg-linear-to-r from-cyan-950 to-transparent to-80% border-l-2 font-bold flex text-white" : ""
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  );
}
