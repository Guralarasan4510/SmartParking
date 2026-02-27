"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { QRCodeSVG } from "qrcode.react"
import {
    CheckCircle2, Download, Share2,
    MapPin, Calendar, Clock, Car,
    ArrowLeft, Info
} from "lucide-react"
import Link from "next/link"

export default function ConfirmationPage() {
    const [ticketId, setTicketId] = useState("")

    useEffect(() => {
        setTicketId(`SP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`)
    }, [])

    return (
        <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-lg"
            >
                <div className="glass-card rounded-[40px] overflow-hidden relative border border-white/10">
                    {/* Header */}
                    <div className="bg-blue-600 p-8 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-white/20 blur-[60px] rounded-full" />
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-white/30">
                                <CheckCircle2 className="w-10 h-10 text-white" />
                            </div>
                            <h1 className="text-2xl font-black text-white uppercase tracking-widest">Booking Confirmed</h1>
                            <p className="text-white/60 text-sm mt-1">Order #{ticketId}</p>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-8 space-y-8">
                        <div className="flex flex-col items-center gap-6">
                            <div className="p-4 bg-white rounded-3xl shadow-2xl neon-blue ring-8 ring-blue-600/10">
                                <QRCodeSVG
                                    value={`https://smartpark.ai/verify/${ticketId}`}
                                    size={200}
                                    level="H"
                                    includeMargin={true}
                                />
                            </div>
                            <p className="text-center text-sm text-white/50 max-w-[240px]">
                                Scan this QR code at the entry gate sensor to open the barrier.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-white/40 mb-2">
                                    <MapPin className="w-3 h-3" />
                                    <span className="text-[10px] uppercase font-black tracking-tighter">Location</span>
                                </div>
                                <p className="text-sm font-bold truncate">Grand Central Block A</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-white/40 mb-2">
                                    <Car className="w-3 h-3" />
                                    <span className="text-[10px] uppercase font-black tracking-tighter">Slot</span>
                                </div>
                                <p className="text-sm font-bold">Slot A-12 (Ground)</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-white/40 mb-2">
                                    <Calendar className="w-3 h-3" />
                                    <span className="text-[10px] uppercase font-black tracking-tighter">Date</span>
                                </div>
                                <p className="text-sm font-bold">Feb 26, 2026</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-white/40 mb-2">
                                    <Clock className="w-3 h-3" />
                                    <span className="text-[10px] uppercase font-black tracking-tighter">Time</span>
                                </div>
                                <p className="text-sm font-bold">14:30 - 15:30</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl">
                            <Info className="text-yellow-500 w-4 h-4 flex-shrink-0" />
                            <p className="text-[10px] text-yellow-200/50 uppercase font-bold leading-tight">
                                Verification Required: AI camera at entry will verify your plate KA-01-MJ-5021.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 bg-white/5 border-t border-white/5 flex gap-4">
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all">
                            <Download className="w-4 h-4" /> Download PDF
                        </button>
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all">
                            <Share2 className="w-4 h-4" /> Share Ticket
                        </button>
                    </div>
                </div>

                <Link
                    href="/user/bookings"
                    className="mt-8 flex items-center justify-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-bold group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    View All My Bookings
                </Link>
            </motion.div>
        </div>
    )
}
