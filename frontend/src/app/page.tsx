"use client"

import { motion } from "framer-motion"
import { Shield, Zap, Target, Activity, ArrowRight, ParkingCircle, Info } from "lucide-react"
import Link from "next/link"

export default function Home() {
    const features = [
        {
            title: "AI Plate Vision",
            description: "Automated vehicle number plate recognition using YOLOv8 & OCR technology.",
            icon: Target,
            color: "bg-blue-500"
        },
        {
            title: "Smart Recommendations",
            description: "Our algorithm finds the perfect slot based on vehicle size and traffic.",
            icon: Zap,
            color: "bg-purple-500"
        },
        {
            title: "Secure Payments",
            description: "Instant booking with Razorpay integration and QR code generation.",
            icon: Shield,
            color: "bg-green-500"
        },
        {
            title: "Real-time Analytics",
            description: "Live occupancy tracking and revenue insights for parking owners.",
            icon: Activity,
            color: "bg-pink-500"
        }
    ]

    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="relative w-full max-w-7xl px-6 py-20 flex flex-col items-center text-center overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-xs font-semibold text-blue-400 mb-8 mb-8 animate-float">
                        <ParkingCircle className="w-4 h-4" />
                        <span>THE FUTURE OF PARKING IS HERE</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
                        SMART<span className="text-blue-600 text-glow">PARK</span> AI
                    </h1>
                    <p className="text-xl md:text-2xl text-white/60 max-w-3xl mb-12 leading-relaxed">
                        Experience the next generation of parking. Intelligent slot booking,
                        <span className="text-white"> computer vision vehicle verification</span>,
                        and seamless digital payments in one futuristic dashboard.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <Link
                            href="/user/search"
                            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center gap-3 transition-all neon-blue group"
                        >
                            Book a Slot <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/owner/register"
                            className="px-10 py-4 glass hover:bg-white/5 text-white rounded-2xl font-bold border border-white/10 transition-all"
                        >
                            Register your Lot
                        </Link>
                    </div>
                </motion.div>

                {/* Decorative 3D Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-[500px]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full" />
                    <div className="absolute top-1/4 left-1/4 w-[400px] h-[200px] bg-purple-600/10 blur-[100px] rounded-full animate-float" />
                </div>
            </section>

            {/* Feature Grid */}
            <section className="w-full max-w-7xl px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-8 rounded-3xl group hover:border-blue-500/50 transition-colors"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
                                <feature.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-white/50 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Modern Dashboard Preview */}
            <section className="w-full max-w-7xl px-6 py-20">
                <div className="relative glass-card rounded-[40px] p-2 overflow-hidden border border-white/5">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
                    <div className="bg-slate-900/50 rounded-[38px] p-8 md:p-12 overflow-hidden">
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="flex-1">
                                <h2 className="text-4xl md:text-5xl font-bold mb-6">Interactive Slot Selection</h2>
                                <p className="text-white/60 text-lg mb-8">
                                    Visualize your parking space in 3D. Our interactive seat-map style grid
                                    gives you real-time occupancy updates and smart classification for your vehicle type.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "Visual vehicle type selection (Bike, Car, Van, Bus)",
                                        "Price preview based on vehicle size",
                                        "Immediate verification with AI-powered vision",
                                        "Automatic QR code for entry gate access"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-white/80">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
                                                <div className="w-2 h-2 rounded-full bg-blue-400" />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex-1 w-full flex justify-center perspective-[1000px]">
                                <motion.div
                                    whileHover={{ rotateY: 5, rotateX: 5 }}
                                    className="relative w-full aspect-video bg-[#020617] rounded-2xl overflow-hidden border border-white/10 shadow-2xl p-6"
                                >
                                    {/* Mock UI in the preview */}
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="h-6 w-32 bg-white/5 rounded-full" />
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 rounded-full bg-red-500" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                            <div className="w-3 h-3 rounded-full bg-green-500" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        {[...Array(12)].map((_, i) => (
                                            <div key={i} className={`h-12 rounded-lg border border-white/10 ${i === 5 ? 'bg-blue-600 neon-blue' : 'bg-white/5'}`} />
                                        ))}
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
                                        <div className="space-y-2">
                                            <div className="h-4 w-24 bg-white/10 rounded" />
                                            <div className="h-3 w-16 bg-white/5 rounded" />
                                        </div>
                                        <div className="h-10 w-24 bg-blue-600 rounded-xl" />
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
