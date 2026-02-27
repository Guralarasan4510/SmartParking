"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, Calendar, Clock, Car, Bike, Truck, Bus, Check, Info } from "lucide-react"
import { cn } from "@/lib/utils"

const VEHICLE_TYPES = [
    { id: 'bike', name: 'Bike', icon: Bike, price: 20 },
    { id: 'car', name: 'Car', icon: Car, price: 50 },
    { id: 'van', name: 'Van', icon: Truck, price: 80 },
    { id: 'bus', name: 'Bus', icon: Bus, price: 120 },
]

export default function SearchPage() {
    const [selectedType, setSelectedType] = useState('car')
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null)

    // Mock data for slots
    const slots = Array.from({ length: 48 }, (_, i) => ({
        id: `slot-${i + 1}`,
        status: Math.random() > 0.7 ? 'booked' : Math.random() > 0.9 ? 'reserved' : 'available',
        type: i < 12 ? 'bike' : i < 36 ? 'car' : 'large'
    }))

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Search Header */}
            <div className="glass-card p-8 rounded-[32px] mb-8 border border-white/10">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Search className="text-blue-500" />
                    Quick Search
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm text-white/50 font-medium">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                            <input
                                placeholder="Where are you going?"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm text-white/50 font-medium">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                            <input
                                type="date"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm text-white/50 font-medium">Time</label>
                        <div className="relative">
                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                            <input
                                type="time"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex items-end">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-2xl transition-all neon-blue">
                            Search Parking
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Vehicle Type and Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-6 rounded-[24px]">
                        <h3 className="font-bold mb-4">Vehicle Type</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {VEHICLE_TYPES.map((type) => {
                                const Icon = type.icon
                                const isSelected = selectedType === type.id
                                return (
                                    <button
                                        key={type.id}
                                        onClick={() => setSelectedType(type.id)}
                                        className={cn(
                                            "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all",
                                            isSelected
                                                ? "bg-blue-600/20 border-blue-500 text-white"
                                                : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
                                        )}
                                    >
                                        <Icon className={cn("w-6 h-6 mb-2", isSelected ? "text-blue-400" : "")} />
                                        <span className="text-sm font-semibold">{type.name}</span>
                                        <span className="text-xs opacity-60">₹{type.price}/hr</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-[24px]">
                        <h3 className="font-bold mb-4">Slot Legend</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded bg-white/10 border border-white/20" />
                                <span className="text-sm text-white/60">Available</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded bg-red-500/50 border border-red-500" />
                                <span className="text-sm text-white/60">Occupied</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded bg-yellow-500/50 border border-yellow-500" />
                                <span className="text-sm text-white/60">Reserved</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded bg-blue-600 border border-blue-400 neon-blue shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                                <span className="text-sm text-white">Your Selection</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: 3D Parking Grid */}
                <div className="lg:col-span-2">
                    <div className="glass-card p-8 rounded-[32px] min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
                        <div className="mb-12 text-center">
                            <h3 className="text-xl font-bold mb-2">Grand Central Parking - Block A</h3>
                            <p className="text-white/40 text-sm">Tap on a slot to book</p>
                        </div>

                        <div className="parking-container w-full h-full flex items-center justify-center py-12">
                            <div className="parking-grid grid grid-cols-6 gap-x-4 gap-y-8 p-8 border-4 border-white/5 rounded-3xl bg-slate-900/30">
                                {slots.map((slot) => (
                                    <motion.button
                                        key={slot.id}
                                        whileHover={slot.status === 'available' ? { translateZ: 15, scale: 1.05 } : {}}
                                        onClick={() => slot.status === 'available' && setSelectedSlot(slot.id)}
                                        disabled={slot.status !== 'available'}
                                        className={cn(
                                            "parking-slot relative w-12 h-16 md:w-16 md:h-20 rounded-lg flex items-center justify-center transition-all",
                                            slot.status === 'available' ? (
                                                selectedSlot === slot.id
                                                    ? "bg-blue-600 border-2 border-blue-400 neon-blue"
                                                    : "bg-white/5 border border-white/10"
                                            ) : slot.status === 'booked'
                                                ? "bg-red-500/20 border border-red-500/50 cursor-not-allowed opacity-50"
                                                : "bg-yellow-500/20 border border-yellow-500/50 cursor-not-allowed opacity-50"
                                        )}
                                    >
                                        <span className="text-[10px] font-bold opacity-30">{slot.id.split('-')[1]}</span>
                                        {selectedSlot === slot.id && (
                                            <Check className="absolute w-6 h-6 text-white" />
                                        )}

                                        {/* Sides for 3D effect */}
                                        <div className="absolute inset-0 border-r-4 border-b-4 border-black/20 rounded-lg -z-10 translate-x-1 translate-y-1" />
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Total and Book Button */}
                        <AnimatePresence>
                            {selectedSlot && (
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: 50, opacity: 0 }}
                                    className="mt-12 w-full flex flex-col md:flex-row items-center justify-between p-6 bg-blue-600/10 border border-blue-500/30 rounded-2xl gap-6"
                                >
                                    <div>
                                        <p className="text-sm text-white/50">Selected Slot: <span className="text-white font-bold">{selectedSlot}</span></p>
                                        <p className="text-xl font-bold">Total: ₹{VEHICLE_TYPES.find(v => v.id === selectedType)?.price || 0}</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => setSelectedSlot(null)}
                                            className="px-6 py-3 rounded-xl border border-white/10 font-bold"
                                        >
                                            Cancel
                                        </button>
                                        <Link
                                            href={`/user/checkout?slot=${selectedSlot}&type=${selectedType}`}
                                            className="px-10 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold neon-blue transition-all"
                                        >
                                            Continue to Payment
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}
