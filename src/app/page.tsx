"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Shield, Zap, Target, Activity, ArrowRight, ParkingCircle, MousePointer2, ChevronDown } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollY } = useScroll()

    const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
    const heroScale = useTransform(scrollY, [0, 400], [1, 0.9])

    const features = [
        {
            title: "AI Plate Vision",
            description: "Automated vehicle number plate recognition using YOLOv8 & OCR technology with 99% accuracy.",
            icon: Target,
            color: "from-[#2D6A4F] to-[#1B4332]"
        },
        {
            title: "Smart Recommendations",
            description: "Neural algorithms find the perfect slot based on vehicle size, proximity, and traffic patterns.",
            icon: Zap,
            color: "from-purple-500/50 to-purple-900/50"
        },
        {
            title: "Secure Payments",
            description: "Blockchain-ready instant booking with Stripe integration and dynamic QR generation.",
            icon: Shield,
            color: "from-green-500/50 to-green-900/50"
        },
        {
            title: "Real-time Analytics",
            description: "Live occupancy tracking, revenue forecasting, and IoT sensor integration for lot owners.",
            icon: Activity,
            color: "from-pink-500/50 to-pink-900/50"
        }
    ]

    return (
        <div ref={containerRef} className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="z-10"
                >
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#2D6A4F]/20 text-xs font-bold text-[#40916C] mb-8"
                    >
                        <ParkingCircle className="w-4 h-4 animate-pulse" />
                        <span className="tracking-[0.2em]">POWERED BY NEURAL NETWORKS</span>
                    </motion.div>

                    <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none">
                        <span className="text-white">SMART</span>
                        <span className="bg-gradient-to-r from-[#2D6A4F] via-[#40916C] to-[#1B4332] bg-clip-text text-transparent italic">park</span>
                        <span className="text-white"> AI</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[#F8F1E5]/60 max-w-3xl mb-12 leading-relaxed mx-auto">
                        The definitive OS for modern parking.
                        <span className="text-white"> Real-time computer vision</span>,
                        automated occupancy, and friction-less digital access.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <Link
                            href="/user/search"
                            className="group relative px-10 py-5 bg-[#2D6A4F] text-white rounded-2xl font-black text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(45,106,79,0.3)] hover:shadow-[0_0_50px_rgba(45,106,79,0.5)] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            <div className="flex items-center gap-3">
                                Find Parking <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        <Link
                            href="/owner/register"
                            className="px-10 py-5 glass hover:bg-white/5 text-white rounded-2xl font-black text-lg border border-white/10 transition-all hover:scale-105 active:scale-95"
                        >
                            Register Lot
                        </Link>
                    </div>
                </motion.div>

                {/* Animated Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">Scroll to Explore</span>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <ChevronDown className="w-6 h-6 text-[#2D6A4F]" />
                    </motion.div>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-[800px]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2D6A4F]/20 blur-[150px] rounded-full animate-pulse-soft" />
                </div>
            </section>

            {/* Feature Grid */}
            <section className="w-full max-w-7xl px-6 py-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            whileHover={{ y: -10 }}
                            className="glass-card p-10 rounded-[40px] group flex flex-col h-full"
                        >
                            <div className={`w-16 h-16 rounded-[24px] bg-gradient-to-br ${feature.color} flex items-center justify-center mb-10 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                                <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-white uppercase tracking-tight">{feature.title}</h3>
                            <p className="text-[#F8F1E5]/50 text-base leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Premium Interactive Showcase */}
            <section className="w-full max-w-7xl px-6 py-32">
                <div className="relative glass-card rounded-[60px] p-1 overflow-hidden">
                    <div className="bg-[#0D1317] rounded-[59px] p-8 md:p-20 overflow-hidden relative">
                        {/* Glow effect */}
                        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#2D6A4F]/20 blur-[120px] rounded-full" />

                        <div className="flex flex-col lg:flex-row gap-20 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="flex-1 space-y-10"
                            >
                                <div className="space-y-4">
                                    <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.9]">
                                        REVOLUTIONARY <br />
                                        <span className="text-[#2D6A4F]">3D VISUALS.</span>
                                    </h2>
                                    <p className="text-[#F8F1E5]/60 text-xl leading-relaxed">
                                        Navigate parking lots like never before. High-fidelity 3D grids
                                        provide real-time spatial awareness and instant availability mapping.
                                    </p>
                                </div>
                                <div className="space-y-6">
                                    {[
                                        "Spatial occupancy mapping",
                                        "Multi-vehicle profile support",
                                        "Biometric-safe gate access",
                                        "Predictive revenue engine"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 group">
                                            <div className="w-10 h-10 rounded-xl glass border border-[#2D6A4F]/30 flex items-center justify-center group-hover:bg-[#2D6A4F]/20 transition-colors">
                                                <div className="w-2 h-2 rounded-full bg-[#2D6A4F]" />
                                            </div>
                                            <span className="text-white font-bold tracking-wide">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="flex-1 w-full perspective-1000"
                            >
                                <motion.div
                                    whileHover={{ rotateY: 15, rotateX: 10 }}
                                    className="relative w-full aspect-square md:aspect-video glass-card rounded-[40px] p-8 border-[#2D6A4F]/30 preserve-3d"
                                >
                                    {/* Mock 3D Grid */}
                                    <div className="h-full w-full flex flex-col gap-6">
                                        <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                                            <div className="h-3 w-32 bg-white/10 rounded-full" />
                                            <div className="flex gap-2">
                                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-5 gap-4 flex-1">
                                            {[...Array(20)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    whileHover={{ translateZ: 20 }}
                                                    className={cn(
                                                        "rounded-xl border border-white/5 relative",
                                                        i === 7 || i === 12 ? "bg-[#2D6A4F]/40 border-[#2D6A4F]" : "bg-white/5"
                                                    )}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                                                </motion.div>
                                            ))}
                                        </div>
                                        <div className="h-16 bg-[#2D6A4F] rounded-2xl flex items-center justify-center font-black text-white shadow-xl">
                                            ACTIVE MONITORING
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full max-w-7xl px-6 py-32 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="glass-card rounded-[50px] p-20 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#2D6A4F]/10 to-transparent" />
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8">
                        JOIN THE <span className="text-[#2D6A4F]">FUTURE</span>
                    </h2>
                    <p className="text-[#F8F1E5]/60 text-xl max-w-2xl mx-auto mb-12">
                        Whether you're a driver looking for a spot or a lot owner
                        looking to optimize, SmartPark AI is your complete solution.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <Link
                            href="/register"
                            className="px-12 py-5 bg-white text-[#050A0E] rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl"
                        >
                            Get Started Free
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl px-6 py-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#2D6A4F] rounded-xl flex items-center justify-center shadow-lg">
                        <ParkingCircle className="text-white w-6 h-6" />
                    </div>
                    <span className="font-bold text-xl text-white">SmartPark <span className="text-[#2D6A4F] lowercase">ai</span></span>
                </div>
                <div className="flex gap-10 text-white/40 text-sm font-medium">
                    <a href="#" className="hover:text-[#2D6A4F] transition-colors">Twitter</a>
                    <a href="#" className="hover:text-[#2D6A4F] transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-[#2D6A4F] transition-colors">GitHub</a>
                </div>
                <p className="text-white/20 text-xs font-bold tracking-widest uppercase">© 2024 NEURAL SYSTEMS INC.</p>
            </footer>
        </div>
    )
}

function cn(...classes: any[]) {
    return classes.filter(Boolean).join(" ")
}
