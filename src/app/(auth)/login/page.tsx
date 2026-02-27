"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Car, Mail, Lock, ArrowRight, Github } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useStore"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()
    const setAuth = useAuthStore(state => state.setAuth)

    const handleLogin = async (role: 'owner' | 'user') => {
        try {
            const response = await fetch("http://localhost:8000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role })
            });

            const data = await response.json();

            if (response.ok) {
                setAuth(data.user, data.user.role, data.access_token);
                setTimeout(() => {
                    const target = data.user.role === 'owner' ? '/owner' : '/user/search';
                    router.push(target);
                }, 500);
            } else {
                alert(`Authentication Error: ${data.detail || "Invalid access tokens"}`);
            }
        } catch (error) {
            alert("Neural connection failed. Ensure backend node is active.");
        }
    }

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2D6A4F]/10 blur-[150px] rounded-full -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-12 md:p-16 rounded-[60px] w-full max-w-xl border-white/5 relative overflow-hidden"
            >
                <div className="relative z-10">
                    <div className="flex flex-col items-center mb-12">
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 1 }}
                            className="w-20 h-20 bg-[#2D6A4F] rounded-[24px] flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(45,106,79,0.3)]"
                        >
                            <Car className="text-white w-10 h-10" />
                        </motion.div>
                        <h1 className="text-4xl font-black mb-3 text-white uppercase tracking-tighter italic">Neural Access</h1>
                        <p className="text-[#2D6A4F] text-xs font-black uppercase tracking-[0.4em]">Integrated Authentication UI</p>
                    </div>

                    <div className="space-y-8">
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

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <button
                                onClick={() => handleLogin('user')}
                                className="group relative py-5 bg-[#2D6A4F] text-white rounded-[24px] font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(45,106,79,0.2)] overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                Authenticate User
                            </button>
                            <button
                                onClick={() => handleLogin('owner')}
                                className="py-5 glass border-white/10 hover:bg-white/5 text-white rounded-[24px] font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
                            >
                                Owner Node
                            </button>
                        </div>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.4em] text-white/10"><span className="bg-[#0D1317] px-6">Secure Sync</span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="py-4 glass border-white/5 rounded-2xl hover:bg-white/5 transition-all flex items-center justify-center gap-3 text-xs font-black text-white/40 hover:text-white uppercase tracking-widest">
                                <Github className="w-4 h-4" /> Github
                            </button>
                            <button className="py-4 glass border-white/5 rounded-2xl hover:bg-white/5 transition-all flex items-center justify-center gap-3 text-xs font-black text-white/40 hover:text-white uppercase tracking-widest">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.32-2.26 4.48-1.44 1.24-3.76 2.16-7.84 2.16-6.64 0-12.04-5.4-12.04-12s5.4-12 12.04-12c3.56 0 6.2 1.4 8.16 3.24L20.6 6.32C18.4 4.24 15.36 2.76 12.04 2.76 6.04 2.76 1 7.76 1 13.76s5.04 11 11.04 11c3.24 0 5.68-1.08 7.6-3.08 2.04-2.04 2.68-4.92 2.68-7.36 0-1-.08-1.72-.24-2.4h-10z" /></svg> Google
                            </button>
                        </div>
                    </div>

                    <p className="mt-12 text-center text-[10px] font-black uppercase tracking-widest text-white/20">
                        New to the network?
                        <Link href="/register" className="text-[#2D6A4F] hover:text-[#40916C] ml-2 transition-colors">Initialize Account</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
