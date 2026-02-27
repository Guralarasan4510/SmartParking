"use client"

import { motion } from "framer-motion"
import {
    TrendingUp, Users, MapPin,
    DollarSign, Clock, AlertTriangle,
    ArrowUpRight, ArrowDownRight, Activity
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function OwnerDashboard() {
    const stats = [
        { label: "Total Revenue", value: "₹45,230", change: "+12.5%", trend: "up", icon: DollarSign, color: "text-green-500" },
        { label: "Active Bookings", value: "128", change: "+3.2%", trend: "up", icon: Activity, color: "text-blue-500" },
        { label: "Avg. Occupancy", value: "78%", change: "-2.1%", trend: "down", icon: Users, color: "text-purple-500" },
        { label: "Today's Entry", value: "24", change: "+5.4%", trend: "up", icon: TrendingUp, color: "text-pink-500" },
    ]

    const recentBookings = [
        { id: "BK-9021", lot: "Central Block A", vehicle: "KA-01-MJ-5021", type: "Car", time: "10:30 AM", status: "Active" },
        { id: "BK-9022", lot: "North Wing", vehicle: "KA-03-HL-1224", type: "Bike", time: "11:15 AM", status: "suspicious" },
        { id: "BK-9023", lot: "Central Block A", vehicle: "KA-05-AB-7890", type: "Bus", time: "11:45 AM", status: "Active" },
        { id: "BK-9024", lot: "East Annex", vehicle: "KA-02-ZZ-3344", type: "Car", time: "12:10 PM", status: "Active" },
    ]

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Owner Dashboard</h1>
                    <p className="text-white/50">Welcome back, Varshini. Here's what's happening today.</p>
                </div>
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold neon-blue transition-all flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Add New Lot
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 rounded-3xl"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl bg-white/5 ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className={cn(
                                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                                stat.trend === "up" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                            )}>
                                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.change}
                            </div>
                        </div>
                        <p className="text-white/50 text-sm mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-black">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart Placeholder */}
                <div className="lg:col-span-2 glass-card p-8 rounded-[32px] min-h-[400px]">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold">Revenue Analytics</h3>
                        <div className="flex gap-2">
                            {['Daily', 'Weekly', 'Monthly'].map(period => (
                                <button key={period} className="px-4 py-1.5 text-xs rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mock Chart Visualization */}
                    <div className="relative h-64 flex items-end gap-3 px-4">
                        {[40, 65, 45, 90, 75, 55, 85, 30, 60, 95, 80, 70].map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${val}%` }}
                                transition={{ delay: i * 0.05, duration: 1 }}
                                className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400/50 rounded-t-lg relative group"
                            >
                                <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded">
                                    ₹{val * 50}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-4 text-[10px] text-white/30 font-bold uppercase tracking-widest">
                        <span>Jan</span>
                        <span>Mar</span>
                        <span>May</span>
                        <span>Jul</span>
                        <span>Sep</span>
                        <span>Nov</span>
                    </div>
                </div>

                {/* Live Feed / Suspects */}
                <div className="glass-card p-8 rounded-[32px]">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Clock className="text-blue-500 w-5 h-5" />
                        Live Activity
                    </h3>
                    <div className="space-y-6">
                        {recentBookings.map((booking, i) => (
                            <div key={i} className="flex gap-4 items-start pb-6 border-b border-white/5 last:border-0">
                                <div className={cn(
                                    "w-2 h-2 rounded-full mt-2 ring-4 ring-offset-0 transition-all",
                                    booking.status === 'Active' ? "bg-green-500 ring-green-500/20" : "bg-yellow-500 ring-yellow-500/20 animate-pulse"
                                )} />
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-sm">{booking.vehicle}</span>
                                        <span className="text-[10px] text-white/40 uppercase font-black">{booking.time}</span>
                                    </div>
                                    <p className="text-xs text-white/50">{booking.lot} • {booking.type}</p>

                                    {booking.status === 'suspicious' && (
                                        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-red-400">
                                                <AlertTriangle className="w-3 h-3" />
                                                <span className="text-[10px] font-bold uppercase tracking-tight">Unverified Plate</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="text-[10px] bg-red-500 px-2 py-1 rounded text-white font-bold">Reject</button>
                                                <button className="text-[10px] bg-green-600 px-2 py-1 rounded text-white font-bold">Verify</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 border border-white/10 rounded-2xl text-sm font-bold hover:bg-white/5 transition-colors">
                        View All Logs
                    </button>
                </div>
            </div>
        </div>
    )
}
