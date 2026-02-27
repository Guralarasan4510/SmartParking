"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, Calendar, Clock, Car, Bike, Truck, Bus, Check, Star, Navigation, Filter } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const VEHICLE_TYPES = [
    { id: 'bike', name: 'Bike', icon: Bike, price: 20 },
    { id: 'car', name: 'Car', icon: Car, price: 50 },
    { id: 'van', name: 'Van', icon: Truck, price: 80 },
    { id: 'bus', name: 'Bus', icon: Bus, price: 120 },
]

export default function SearchPage() {
    const [selectedType, setSelectedType] = useState('car')
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
    const [area, setArea] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [hours, setHours] = useState('1')
    const [searchStep, setSearchStep] = useState(0)
    const [selectedLot, setSelectedLot] = useState<any>(null)

    const AREAS = ["Pondy Bus Stand", "Promenade Beach", "White Town", "Mission Street", "Heritage Town", "Auroville"]

    const LOTS_BY_AREA: Record<string, any[]> = {
        "Pondy Bus Stand": [
            { id: 'lot-1', name: 'PVR Muruga Lot', distance: '100m', price: 40, rating: 4.8, image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=400' },
            { id: 'lot-2', name: 'Bus Stand Public', distance: '300m', price: 20, rating: 4.2, image: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&q=80&w=400' },
            { id: 'lot-3', name: 'Sri Lakshmi Complex', distance: '500m', price: 60, rating: 4.9, image: 'https://images.unsplash.com/photo-1590674899484-d5640e52263d?auto=format&fit=crop&q=80&w=400' },
        ],
        "Promenade Beach": [
            { id: 'lot-4', name: 'Gandhi Statue Parking', distance: '50m', price: 50, rating: 4.7, image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=400' },
            { id: 'lot-5', name: 'Rock Beach Shared', distance: '200m', price: 30, rating: 4.5, image: 'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&q=80&w=400' },
        ]
    }

    const slots = Array.from({ length: 48 }, (_, i) => ({
        id: `slot-${i + 1}`,
        status: Math.random() > 0.7 ? 'booked' : Math.random() > 0.9 ? 'reserved' : 'available',
    }))

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 rounded-[40px] mb-12 border-white/5"
            >
                <h2 className="text-3xl font-black mb-8 flex items-center gap-4 text-white uppercase tracking-tight">
                    <div className="w-12 h-12 bg-[#2D6A4F] rounded-2xl flex items-center justify-center">
                        <Search className="text-white w-6 h-6" />
                    </div>
                    Configure Your Arrival
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    <div className="space-y-3">
                        <label className="text-xs text-white/40 font-black uppercase tracking-widest pl-1">Destination</label>
                        <div className="relative group">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F] group-focus-within:scale-110 transition-transform" />
                            <select
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white appearance-none font-bold"
                            >
                                <option value="" className="bg-[#050A0E]">Select Area</option>
                                {AREAS.map(a => (
                                    <option key={a} value={a} className="bg-[#050A0E]">{a}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-xs text-white/40 font-black uppercase tracking-widest pl-1">Arrival Date</label>
                        <div className="relative group">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F]" />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-xs text-white/40 font-black uppercase tracking-widest pl-1">Entry Time</label>
                        <div className="relative group">
                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F]" />
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-xs text-white/40 font-black uppercase tracking-widest pl-1">Duration (Hrs)</label>
                        <div className="relative group">
                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F]" />
                            <input
                                type="number"
                                min="1"
                                max="24"
                                value={hours}
                                onChange={(e) => setHours(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-[#2D6A4F] focus:bg-white/10 outline-none transition-all text-white font-bold"
                            />
                        </div>
                    </div>

                    <div className="flex items-end">
                        <button
                            onClick={() => area && setSearchStep(1)}
                            className="w-full bg-[#2D6A4F] hover:bg-[#40916C] text-white font-black py-4 rounded-2xl transition-all shadow-[0_10px_20px_rgba(45,106,79,0.3)] active:scale-95 group"
                        >
                            <span className="group-hover:tracking-widest transition-all">SCAN LOTS</span>
                        </button>
                    </div>
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {searchStep === 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-between items-center">
                            <h3 className="text-3xl font-black text-white italic">NEURAL RESULTS: {area}</h3>
                            <button onClick={() => setSearchStep(0)} className="text-sm font-black text-[#2D6A4F] hover:text-white transition-colors flex items-center gap-2">
                                <Filter className="w-4 h-4" /> RE-SCAN
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {(LOTS_BY_AREA[area] || LOTS_BY_AREA["Pondy Bus Stand"]).map((lot) => (
                                <motion.div
                                    key={lot.id}
                                    whileHover={{ y: -15 }}
                                    className="glass-card rounded-[40px] overflow-hidden border-white/5 cursor-pointer group flex flex-col h-full"
                                    onClick={() => {
                                        setSelectedLot(lot);
                                        setSearchStep(2);
                                    }}
                                >
                                    <div className="relative h-60 overflow-hidden">
                                        <img src={lot.image} alt={lot.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050A0E] via-transparent to-transparent opacity-60" />
                                        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-2xl text-sm font-black text-white flex items-center gap-2 border border-white/10">
                                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {lot.rating}
                                        </div>
                                    </div>
                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-2xl font-black text-white uppercase">{lot.name}</h4>
                                            <span className="text-sm font-black text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1.5 rounded-xl border border-[#2D6A4F]/20">₹{lot.price}/HR</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-white/40 text-sm mb-8 font-bold">
                                            <Navigation className="w-4 h-4" />
                                            {lot.distance} from centroid
                                        </div>
                                        <button className="mt-auto w-full py-4 glass border-white/10 group-hover:bg-[#2D6A4F] text-white rounded-[20px] font-black tracking-widest transition-all">
                                            INITIALIZE
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {searchStep === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-12"
                    >
                        {/* Selector Controls */}
                        <div className="lg:col-span-1 space-y-8">
                            <div className="glass-card p-8 rounded-[40px] border-white/5">
                                <h3 className="text-lg font-black mb-6 text-white uppercase tracking-widest border-b border-white/10 pb-4">VEHICLE CLASS</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {VEHICLE_TYPES.map((v) => {
                                        const Icon = v.icon
                                        const isSelected = selectedType === v.id
                                        return (
                                            <motion.button
                                                key={v.id}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setSelectedType(v.id)}
                                                className={cn(
                                                    "flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300",
                                                    isSelected
                                                        ? "bg-[#2D6A4F]/20 border-[#2D6A4F] text-white shadow-[0_0_20px_rgba(45,106,79,0.2)]"
                                                        : "bg-white/5 border-white/10 text-white/30 hover:border-white/20"
                                                )}
                                            >
                                                <Icon className={cn("w-8 h-8 mb-3", isSelected ? "text-[#2D6A4F]" : "")} />
                                                <span className="text-sm font-black">{v.name}</span>
                                                <span className="text-[10px] font-bold opacity-50 mt-1">₹{v.price}/HR</span>
                                            </motion.button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="glass-card p-8 rounded-[40px] border-white/5">
                                <h3 className="text-lg font-black mb-6 text-white uppercase tracking-widest border-b border-white/10 pb-4">SYSTEM LEGEND</h3>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Available Node', color: 'bg-white/5 border-white/10' },
                                        { label: 'Occupied Sector', color: 'bg-red-500/20 border-red-500/40' },
                                        { label: 'Reserved Buffer', color: 'bg-yellow-500/20 border-yellow-500/40' },
                                        { label: 'Active Pointer', color: 'bg-[#2D6A4F] border-[#40916C]' }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4">
                                            <div className={cn("w-5 h-5 rounded-lg border", item.color)} />
                                            <span className="text-xs text-white/50 font-black uppercase tracking-widest">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Interactive Grid */}
                        <div className="lg:col-span-2">
                            <div className="glass-card p-10 rounded-[50px] border-white/5 relative overflow-hidden flex flex-col h-full">
                                <div className="mb-12 flex justify-between items-start">
                                    <div>
                                        <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none mb-2">{selectedLot?.name}</h3>
                                        <p className="text-[#2D6A4F] text-xs font-black uppercase tracking-[0.3em]">SPATIAL SELECTION INTERFACE</p>
                                    </div>
                                    <button onClick={() => setSearchStep(1)} className="text-white/30 hover:text-red-500 font-black text-xs uppercase transition-colors">Abort Selection</button>
                                </div>

                                <div className="perspective-1000 flex-1 flex items-center justify-center py-10 bg-white/[0.02] rounded-[40px] border border-white/5">
                                    <div className="grid grid-cols-6 md:grid-cols-8 gap-4 md:gap-6 p-6 preserve-3d rotate-x-30">
                                        {slots.map((slot) => (
                                            <motion.button
                                                key={slot.id}
                                                whileHover={slot.status === 'available' ? { translateZ: 15, scale: 1.1 } : {}}
                                                onClick={() => slot.status === 'available' && setSelectedSlot(slot.id)}
                                                disabled={slot.status !== 'available'}
                                                className={cn(
                                                    "relative w-10 h-10 md:w-14 md:h-14 rounded-xl flex items-center justify-center transition-all preserve-3d",
                                                    slot.status === 'available' ? (
                                                        selectedSlot === slot.id
                                                            ? "bg-[#2D6A4F] border-2 border-[#40916C] shadow-[0_0_25px_rgba(45,106,79,0.4)]"
                                                            : "bg-white/5 border border-white/10 hover:border-[#2D6A4F]/50"
                                                    ) : slot.status === 'booked'
                                                        ? "bg-red-500/10 border border-red-500/20 cursor-not-allowed opacity-30"
                                                        : "bg-yellow-500/10 border border-yellow-500/20 cursor-not-allowed opacity-30"
                                                )}
                                            >
                                                <span className="text-[8px] font-black text-white/20 absolute -bottom-4 translate-z-10">{slot.id.split('-')[1]}</span>
                                                {selectedSlot === slot.id && <Check className="w-6 h-6 text-white" />}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {selectedSlot && (
                                        <motion.div
                                            initial={{ y: 100, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: 100, opacity: 0 }}
                                            className="mt-12 flex flex-col md:flex-row items-center justify-between p-8 bg-[#2D6A4F] rounded-[32px] text-white shadow-[0_20px_50px_rgba(45,106,79,0.3)] border border-white/20"
                                        >
                                            <div className="flex gap-12">
                                                <div>
                                                    <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Target Node</p>
                                                    <p className="font-black text-xl">{selectedSlot}</p>
                                                </div>
                                                <div>
                                                    <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Computational Cost</p>
                                                    <p className="text-3xl font-black">₹{((VEHICLE_TYPES.find(v => v.id === selectedType)?.price || 0) * parseInt(hours))}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-6 mt-8 md:mt-0">
                                                <button onClick={() => setSelectedSlot(null)} className="font-black text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors">Reset</button>
                                                <Link
                                                    href={`/user/checkout?slot=${selectedSlot}&type=${selectedType}&hours=${hours}&lot=${selectedLot?.name}`}
                                                    className="px-12 py-5 bg-white text-[#2D6A4F] rounded-[20px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all"
                                                >
                                                    Finalize Booking
                                                </Link>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
