"use client"

import { motion } from "framer-motion"
import {
    TrendingUp, Users, MapPin,
    DollarSign, Clock, AlertTriangle,
    ArrowUpRight, ArrowDownRight, Activity, Plus, MoreVertical,
    CheckCircle2, XCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function OwnerDashboard() {
    const stats = [
        { label: "Total Revenue", value: "₹45,230", change: "+12.5%", trend: "up", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
        { label: "Active Sessions", value: "128", change: "+3.2%", trend: "up", icon: Activity, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Network Occupancy", value: "78%", change: "-2.1%", trend: "down", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
        { label: "Arrivals Today", value: "24", change: "+5.4%", trend: "up", icon: TrendingUp, color: "text-pink-500", bg: "bg-pink-500/10" },
    ]

    const recentBookings = [
        { id: "BK-9021", lot: "Promenade Beach Block A", vehicle: "PY-01-MJ-5021", type: "Car", time: "10:30 AM", status: "Active" },
        { id: "BK-9022", lot: "White Town North", vehicle: "PY-03-HL-1224", type: "Bike", time: "11:15 AM", status: "suspicious" },
        { id: "BK-9023", lot: "Auroville South", vehicle: "PY-05-AB-7890", type: "Bus", time: "11:45 AM", status: "Active" },
        { id: "BK-9024", lot: "Paradise Beach Annex", vehicle: "PY-02-ZZ-3344", type: "Car", time: "12:10 PM", status: "Active" },
    ]

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">Network Control</h1>
                    <p className="text-[#2D6A4F] text-xs font-black uppercase tracking-[0.4em]">Integrated Parking Management System</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-8 py-4 glass border-white/5 hover:bg-white/5 text-white rounded-2xl font-black text-sm transition-all flex items-center gap-3">
                        <Activity className="w-4 h-4" /> EXPORT REPORT
                    </button>
                    <button className="px-8 py-4 bg-[#2D6A4F] hover:bg-[#40916C] text-white rounded-2xl font-black text-sm shadow-[0_10px_20px_rgba(45,106,79,0.3)] transition-all flex items-center gap-3">
                        <Plus className="w-5 h-5" /> EXPAND NETWORK
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="glass-card p-10 rounded-[40px] border-white/5 group"
                    >
                        <div className="flex justify-between items-start mb-8">
                            <div className={cn("p-4 rounded-2xl group-hover:scale-110 transition-transform duration-500", stat.bg, stat.color)}>
                                <stat.icon className="w-7 h-7" />
                            </div>
                            <div className={cn(
                                "flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter px-3 py-1.5 rounded-xl border",
                                stat.trend === "up"
                                    ? "bg-green-500/10 text-green-400 border-green-500/20"
                                    : "bg-red-500/10 text-red-400 border-red-500/20"
                            )}>
                                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.change}
                            </div>
                        </div>
                        <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                        <h3 className="text-4xl font-black text-white tracking-tighter">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Visualizer */}
                <div className="lg:col-span-2 glass-card p-12 rounded-[60px] border-white/5 min-h-[500px] flex flex-col">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-white italic uppercase leading-none mb-2">Revenue Analytics</h3>
                            <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">Real-time Financial Flux</p>
                        </div>
                        <div className="flex gap-3 bg-white/5 p-1.5 rounded-2xl">
                            {['24H', '7D', '30D'].map(period => (
                                <button key={period} className={cn(
                                    "px-5 py-2 text-[10px] rounded-xl font-black transition-all",
                                    period === '7D' ? "bg-[#2D6A4F] text-white shadow-lg" : "text-white/40 hover:text-white"
                                )}>
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Spectral Chart */}
                    <div className="flex-1 relative flex items-end gap-3 md:gap-4 px-4 mb-8">
                        {[40, 65, 45, 90, 75, 55, 85, 30, 60, 95, 80, 70, 85, 50].map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: `${val}%`, opacity: 1 }}
                                transition={{ delay: i * 0.05, duration: 1, ease: "circOut" }}
                                className="flex-1 bg-gradient-to-t from-[#2D6A4F] to-[#40916C] rounded-2xl relative group overflow-hidden"
                            >
                                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="hidden group-hover:flex absolute -top-12 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-xl border-white/10 text-[10px] font-black text-white whitespace-nowrap z-20">
                                    ₹{val * 420}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-between px-4 text-[10px] text-white/10 font-black uppercase tracking-[0.4em]">
                        <span>MON</span>
                        <span>TUE</span>
                        <span>WED</span>
                        <span>THU</span>
                        <span>FRI</span>
                        <span>SAT</span>
                        <span>SUN</span>
                    </div>
                </div>

                {/* Operations Feed */}
                <div className="glass-card p-12 rounded-[60px] border-white/5 flex flex-col">
                    <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                        <h3 className="text-2xl font-black text-white italic uppercase flex items-center gap-4">
                            <Clock className="text-[#2D6A4F] w-6 h-6 animate-spin-slow" />
                            Live Logs
                        </h3>
                        <MoreVertical className="text-white/20 w-5 h-5" />
                    </div>

                    <div className="space-y-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {recentBookings.map((booking, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="flex gap-6 items-start group"
                            >
                                <div className={cn(
                                    "w-3 h-3 rounded-full mt-2 ring-8 transition-all shrink-0",
                                    booking.status === 'Active' ? "bg-green-500 ring-green-500/10" : "bg-red-500 ring-red-500/10 animate-pulse"
                                )} />
                                <div className="flex-1 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="font-black text-lg text-white tracking-tight">{booking.vehicle}</span>
                                        <span className="text-[9px] text-white/20 font-black tracking-widest">{booking.time}</span>
                                    </div>
                                    <p className="text-xs text-white/40 font-bold italic">{booking.lot} • {booking.type}</p>

                                    {booking.status === 'suspicious' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            className="mt-6 p-6 glass border-red-500/20 rounded-3xl space-y-5"
                                        >
                                            <div className="flex items-center gap-3 text-red-400">
                                                <AlertTriangle className="w-4 h-4" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">NEURAL VERIFICATION FAILED</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <button className="flex items-center justify-center gap-2 py-3 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest">
                                                    <XCircle className="w-3 h-3" /> REJECT
                                                </button>
                                                <button className="flex items-center justify-center gap-2 py-3 bg-[#2D6A4F] hover:bg-[#40916C] text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest">
                                                    <CheckCircle2 className="w-3 h-3" /> OVERRIDE
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <button className="w-full mt-10 py-5 glass border-white/5 hover:bg-white/5 text-white text-xs font-black uppercase tracking-[0.3em] rounded-3xl transition-all">
                        ACCESS CORE LOGS
                    </button>
                </div>
            </div>
        </div>
    )
}
