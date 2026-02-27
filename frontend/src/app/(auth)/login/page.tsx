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
                body: JSON.stringify({ email, password, full_name: "Login Attempt", role })
            });

            if (response.ok) {
                const data = await response.json();
                setAuth(data.user, data.user.role, data.access_token);
                router.push(data.user.role === 'owner' ? '/owner' : '/user/search');
            } else {
                alert("Login failed. Check your credentials.");
            }
        } catch (error) {
            console.error("Login error:", error);
        }
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 rounded-[48px] w-full max-w-lg border border-white/10 relative overflow-hidden"
            >
                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/20 blur-[80px] rounded-full" />

                <div className="relative z-10">
                    <div className="flex flex-col items-center mb-10">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 neon-blue">
                            <Car className="text-white w-10 h-10" />
                        </div>
                        <h1 className="text-4xl font-black mb-2">Welcome Back</h1>
                        <p className="text-white/50">Experience the future of parking</p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest pl-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-blue-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest pl-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-blue-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => handleLogin('user')}
                                className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all neon-blue"
                            >
                                Login as User
                            </button>
                            <button
                                onClick={() => handleLogin('owner')}
                                className="flex-1 py-4 glass hover:bg-white/10 text-white rounded-2xl font-bold border border-white/10 transition-all flex items-center justify-center gap-2"
                            >
                                As Owner
                            </button>
                        </div>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#020617] px-2 text-white/30">Or continue with</span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                                <Github className="w-4 h-4" /> Github
                            </button>
                            <button className="py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.32-2.26 4.48-1.44 1.24-3.76 2.16-7.84 2.16-6.64 0-12.04-5.4-12.04-12s5.4-12 12.04-12c3.56 0 6.2 1.4 8.16 3.24L20.6 6.32C18.4 4.24 15.36 2.76 12.04 2.76 6.04 2.76 1 7.76 1 13.76s5.04 11 11.04 11c3.24 0 5.68-1.08 7.6-3.08 2.04-2.04 2.68-4.92 2.68-7.36 0-1-.08-1.72-.24-2.4h-10z" /></svg> Google
                            </button>
                        </div>
                    </div>

                    <p className="mt-10 text-center text-sm text-white/40">
                        Don't have an account?
                        <Link href="/register" className="text-blue-500 font-bold ml-1 hover:underline">Create Account</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
