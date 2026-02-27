"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Car, User, Settings, LogOut, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthStore } from "@/store/useStore"

export function Navbar() {
    const pathname = usePathname()
    const { user, role, logout } = useAuthStore()

    const navItems = [
        { name: "Home", href: "/", icon: Car },
        ...((role === "user") ? [
            { name: "Find Parking", href: "/user/search", icon: LayoutDashboard },
            { name: "My Bookings", href: "/user/bookings", icon: Settings },
        ] : []),
        ...((role === "owner") ? [
            { name: "Dashboard", href: "/owner", icon: LayoutDashboard },
            { name: "My Lots", href: "/owner/lots", icon: Settings },
        ] : []),
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 shadow-2xl"
            >
                <Link href="/" className="flex items-center gap-2 mr-6">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center neon-blue">
                        <Car className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-lg tracking-tight text-glow">SmartPark AI</span>
                </Link>

                {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                                isActive ? "text-white" : "text-white/60 hover:text-white"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="nav-bg"
                                    className="absolute inset-0 bg-blue-600/20 rounded-full border border-blue-500/30"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <Icon className="w-4 h-4" />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}

                <div className="ml-6 border-l border-white/10 pl-6 flex items-center gap-4">
                    {!user ? (
                        <Link
                            href="/login"
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-semibold transition-all neon-blue"
                        >
                            Login
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border border-white/20" />
                                <span className="text-sm font-medium">{user.name}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-4 h-4 text-white/60 hover:text-red-400" />
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </nav>
    )
}
