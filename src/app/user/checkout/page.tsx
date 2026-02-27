"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Camera, Upload, ShieldCheck,
    Cpu, CheckCircle2, AlertCircle,
    CreditCard, Loader2, Info
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function CheckoutPage() {
    const [step, setStep] = useState(1) // 1: Info, 2: Verification, 3: Payment
    const [isScanning, setIsScanning] = useState(false)
    const [isVerified, setIsVerified] = useState(false)
    const [vehicleNumber, setVehicleNumber] = useState("")

    const simulateScan = () => {
        setIsScanning(true)
        setTimeout(() => {
            setIsScanning(false)
            setIsVerified(true)
            setVehicleNumber("KA-01-MJ-5021")
        }, 3000)
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            {/* Checkout Steps */}
            <div className="flex justify-between mb-12 relative px-10">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 -z-10" />
                {[1, 2, 3].map((num) => (
                    <div
                        key={num}
                        className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all",
                            step >= num
                                ? "bg-[#1B4332] text-[#F8F1E5] shadow-lg"
                                : "bg-white text-[#1B4332]/40 border border-[#E5DCCB]"
                        )}
                    >
                        {step > num ? <CheckCircle2 className="w-6 h-6" /> : num}
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-10 rounded-[40px] border border-[#E5DCCB] shadow-sm"
                    >
                        <div className="mb-10">
                            <h2 className="text-3xl font-black text-[#1B4332] uppercase mb-2">Vehicle Details</h2>
                            <p className="text-[#1B4332]/50">Enter plate number for AI gate verification</p>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#1B4332]/70 uppercase tracking-widest">Enter Vehicle Number</label>
                                <input
                                    value={vehicleNumber}
                                    onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                                    placeholder="E.G. PY 01 MJ 5021"
                                    className="w-full bg-[#F8F1E5]/50 border border-[#E5DCCB] rounded-2xl py-4 px-6 text-xl font-bold tracking-widest focus:border-[#2D6A4F] outline-none transition-all placeholder:text-[#1B4332]/20 text-[#1B4332]"
                                />
                            </div>

                            <div className="flex items-center gap-4 py-4 px-6 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
                                <Info className="text-blue-400 w-5 h-5 flex-shrink-0" />
                                <p className="text-sm text-blue-200/70">
                                    Your vehicle size will be automatically classified at the entry gate.
                                    Incorrect classification will result in price adjustments.
                                </p>
                            </div>

                            <button
                                onClick={() => setStep(2)}
                                disabled={!vehicleNumber}
                                className="w-full mt-6 py-4 bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95"
                            >
                                Proceed to AI Verification
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-card p-10 rounded-[40px] text-center"
                    >
                        <h2 className="text-3xl font-black mb-8">AI Plate Vision</h2>

                        <div className="relative w-full aspect-video bg-black/40 rounded-[32px] overflow-hidden border border-white/10 mb-8 flex flex-col items-center justify-center">
                            {isScanning ? (
                                <>
                                    <motion.div
                                        animate={{ top: ['0%', '100%', '0%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-x-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)] z-10"
                                    />
                                    <div className="space-y-4">
                                        <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
                                        <p className="text-blue-400 font-bold animate-pulse uppercase tracking-[0.2em]">Analyzing Plate Segments...</p>
                                    </div>
                                </>
                            ) : isVerified ? (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="space-y-4"
                                >
                                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                                        <ShieldCheck className="w-12 h-12 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-green-400">PLATE VERIFIED</h3>
                                    <div className="text-5xl font-black tracking-[0.3em] bg-white/10 px-6 py-3 rounded-xl border border-white/10">
                                        {vehicleNumber}
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="flex flex-col items-center gap-6">
                                    <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
                                        <Camera className="w-12 h-12" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-white/50">Upload a clear photo of your number plate</p>
                                        <button
                                            onClick={simulateScan}
                                            className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold border border-white/10 transition-all flex items-center gap-2"
                                        >
                                            <Upload className="w-4 h-4" />
                                            Upload Image
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 text-left">
                                <Cpu className="text-blue-500" />
                                <div>
                                    <p className="text-[10px] uppercase text-white/30 font-black">AI Model</p>
                                    <p className="text-sm font-bold">YOLOv8-Nano</p>
                                </div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 text-left">
                                <ShieldCheck className="text-green-500" />
                                <div>
                                    <p className="text-[10px] uppercase text-white/30 font-black">Confidence</p>
                                    <p className="text-sm font-bold">{isVerified ? "98.4%" : "Pending"}</p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setStep(3)}
                            disabled={!isVerified}
                            className="w-full mt-10 py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-2xl font-bold text-lg shadow-2xl neon-blue transition-all"
                        >
                            Continue to Payment
                        </button>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-card p-10 rounded-[40px]"
                    >
                        <h2 className="text-3xl font-black mb-8">Secure Payment</h2>

                        <div className="mb-10 p-6 bg-slate-900 rounded-3xl border border-white/10 border-l-4 border-l-blue-600">
                            <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                                <span className="text-white/50">Slot Selection</span>
                                <span className="font-bold">Slot-12 (BLOCK A)</span>
                            </div>
                            <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                                <span className="text-white/50">Vehicle</span>
                                <span className="font-bold">{vehicleNumber}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-xl font-bold">Grand Total</span>
                                <span className="text-3xl font-black text-blue-500">₹50.00</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button className="w-full py-4 bg-white text-black hover:bg-white/90 rounded-2xl font-black flex items-center justify-center gap-3 transition-all">
                                <CreditCard className="w-5 h-5" />
                                PAY WITH RAZORPAY
                            </button>
                            <div className="flex items-center justify-center gap-2 text-white/30 text-xs">
                                <ShieldCheck className="w-4 h-4" />
                                AES-256 Encrypted Transaction
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center">
                            <p className="text-xs text-center text-white/40 max-w-xs">
                                By paying, you agree to the SmartPark AI
                                <span className="text-blue-500 underline ml-1">Terms of Service</span> and
                                <span className="text-blue-500 underline ml-1">Parking Policy</span>.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
