"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Car, Mail, Lock, User, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const router = useRouter()

    const handleRegister = async () => {
        // Mock registration for now to keep the flow alive
        alert("Registration sequence initialized. Your identity has been recorded on the ledger.")
        router.push("/login")
    }

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-6 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2D6A4F]/10 blur-[150px] rounded-full -z-10" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 md:p-16 rounded-[60px] w-full max-w-xl border-white/5 relative overflow-hidden"
            >
                <div className="relative z-10">
                    <div className="flex flex-col items-center mb-12">
                        <div className="w-20 h-20 bg-[#2D6A4F] rounded-[24px] flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(45,106,79,0.3)]">
                            <ShieldCheck className="text-white w-10 h-10" />
                        </div>
                        <h1 className="text-4xl font-black mb-3 text-white uppercase tracking-tighter italic">Identity Setup</h1>
                        <p className="text-[#2D6A4F] text-xs font-black uppercase tracking-[0.4em]">Establish your network footprint</p>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] pl-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F] group-focus-within:text-white transition-colors" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Neural Identifier"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold placeholder:text-white/10"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] pl-1">Identity Vector (Email)</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F] group-focus-within:text-white transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="node@neural-park.ai"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold placeholder:text-white/10"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] pl-1">Access Cipher (Password)</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F] group-focus-within:text-white transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold placeholder:text-white/10"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleRegister}
                            className="w-full group relative py-6 bg-[#2D6A4F] text-white rounded-[24px] font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(45,106,79,0.3)] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            Initialize Account
                        </button>
                    </div>

                    <p className="mt-12 text-center text-[10px] font-black uppercase tracking-widest text-white/20">
                        Already have an identity?
                        <Link href="/login" className="text-[#2D6A4F] hover:text-[#40916C] ml-2 transition-colors">Neural Login</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
