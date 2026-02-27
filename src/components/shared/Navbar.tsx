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
                className="glass flex items-center gap-2 px-6 py-3 rounded-full border border-[#1B4332]/10 shadow-xl"
            >
                <Link href="/" className="flex items-center gap-3 mr-10 group">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        className="w-10 h-10 bg-[#2D6A4F] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(45,106,79,0.3)]"
                    >
                        <Car className="text-white w-6 h-6" />
                    </motion.div>
                    <span className="font-black text-xl tracking-tight text-white">
                        SMART<span className="text-[#2D6A4F] italic">park</span> AI
                    </span>
                </Link>

                <div className="flex items-center gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all",
                                    isActive ? "text-white" : "text-white/40 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-bg"
                                        className="absolute inset-0 bg-[#2D6A4F]/20 rounded-xl border border-[#2D6A4F]/30"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <Icon className={cn("w-4 h-4", isActive ? "text-[#2D6A4F]" : "")} />
                                <span>{item.name}</span>
                            </Link>
                        )
                    })}
                </div>

                <div className="ml-10 border-l border-white/10 pl-10 flex items-center gap-6">
                    {!user ? (
                        <Link
                            href="/login"
                            className="px-8 py-2.5 bg-[#2D6A4F] hover:bg-[#40916C] text-white rounded-xl text-sm font-black transition-all shadow-[0_4px_15px_rgba(45,106,79,0.3)] active:scale-95"
                        >
                            LOGIN
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 glass px-4 py-1.5 rounded-xl border-white/5">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2D6A4F] to-[#1B4332] shadow-inner" />
                                <span className="text-sm font-bold text-white/80">{user.name}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2.5 hover:bg-red-500/10 rounded-xl transition-colors group"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5 text-white/20 group-hover:text-red-500 transition-colors" />
                            </button>
                        </div>
                    )}
                </div>


            </motion.div>
        </nav>
    )
}
