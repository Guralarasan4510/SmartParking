import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/Navbar";
import { InteractiveBackground } from "@/components/shared/InteractiveBackground";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "SmartPark AI | Intelligent Slot Booking",
    description: "Futuristic AI-powered parking slot booking and vehicle verification system.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-[#2D6A4F] selection:text-white overflow-x-hidden`}
            >
                <InteractiveBackground />
                <Navbar />
                <main className="relative z-10 pt-24 min-h-screen">
                    {children}
                </main>
            </body>
        </html>
    );
}
