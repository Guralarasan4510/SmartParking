import { create } from 'zustand'

interface AuthState {
    user: any | null
    role: 'owner' | 'user' | null
    token: string | null
    setAuth: (user: any, role: 'owner' | 'user', token: string) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    role: null,
    token: null,
    setAuth: (user, role, token) => set({ user, role, token }),
    logout: () => set({ user: null, role: null, token: null }),
}))

interface ParkingState {
    selectedSlot: string | null
    setSelectedSlot: (slotId: string | null) => void
    bookingDetails: any
    setBookingDetails: (details: any) => void
}

export const useParkingStore = create<ParkingState>((set) => ({
    selectedSlot: null,
    setSelectedSlot: (slotId) => set({ selectedSlot: slotId }),
    bookingDetails: null,
    setBookingDetails: (details) => set({ bookingDetails: details }),
}))
