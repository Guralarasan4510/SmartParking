"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { QRCodeSVG } from "qrcode.react"
import {
    CheckCircle2, Download, Share2,
    MapPin, Calendar, Clock, Car,
    ArrowLeft, Info, QrCode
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
                    <div className="bg-[#1B4332] p-8 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#2D6A4F]/20 blur-[60px] rounded-full" />
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-[#2D6A4F]/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-[#2D6A4F]/30">
                                <CheckCircle2 className="w-10 h-10 text-[#F8F1E5]" />
                            </div>
                            <h1 className="text-2xl font-black text-[#F8F1E5] uppercase tracking-widest">Booking Confirmed</h1>
                            <p className="text-[#F8F1E5]/60 text-sm mt-1 uppercase font-bold tracking-widest">For Vehicle: PY 01 MJ 5021</p>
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
                            <div className="bg-[#F8F1E5]/50 border border-[#E5DCCB] p-6 rounded-3xl flex justify-between items-center group hover:bg-[#F8F1E5] transition-colors">
                                <div>
                                    <p className="text-[10px] font-black text-[#1B4332]/40 uppercase tracking-widest mb-1">Pass Code</p>
                                    <p className="text-3xl font-black text-[#1B4332] tracking-[0.2em]">XPR-90</p>
                                </div>
                                <div className="w-16 h-16 bg-white rounded-2xl border border-[#E5DCCB] flex items-center justify-center shadow-sm">
                                    <QrCode className="w-10 h-10 text-[#1B4332]" />
                                </div>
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

                        <div className="mt-8 p-4 bg-[#1B4332]/5 border border-[#1B4332]/10 rounded-2xl flex gap-3">
                            <Info className="w-5 h-5 text-[#2D6A4F] shrink-0" />
                            <p className="text-xs text-[#1B4332]/70 leading-relaxed">
                                Verification Required: AI camera at entry will verify your plate PY-01-MJ-5021.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 bg-[#F8F1E5]/30 border-t border-[#E5DCCB] flex gap-4">
                        <button className="flex-1 py-4 bg-[#1B4332] hover:bg-[#2D6A4F] text-[#F8F1E5] rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg">
                            <Download className="w-5 h-5" />
                            Download Ticket
                        </button>
                        <button className="flex-1 py-4 bg-white border border-[#E5DCCB] text-[#1B4332] hover:bg-slate-50 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm">
                            <Share2 className="w-5 h-5" />
                            Share Receipt
                        </button>
                    </div>

                </div>

                <Link
                    href="/user/bookings"
                    className="mt-8 flex items-center justify-center gap-2 text-slate-400 hover:text-[#0A192F] transition-colors text-sm font-bold group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Bookings
                </Link>
            </motion.div>
        </div>
    )
}
