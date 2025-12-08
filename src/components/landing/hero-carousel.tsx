"use client"

import React, { useEffect, useState } from "react"
import { motion, useAnimation, useMotionValue } from "framer-motion"

const images = [
    "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1080&auto=format&fit=crop", // Wedding
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1080&auto=format&fit=crop", // Party
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1080&auto=format&fit=crop", // Celebration
    "https://images.unsplash.com/photo-1530103862676-de3c9a59af57?q=80&w=1080&auto=format&fit=crop", // Event
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1080&auto=format&fit=crop", // Gathering
    "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1080&auto=format&fit=crop", // Party
]

export function HeroCarousel() {
    const [centerIndex, setCenterIndex] = useState(0)
    const controls = useAnimation()

    // Auto-rotate effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCenterIndex((prev) => (prev + 1) % images.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden flex items-center justify-center mask-gradient-b">
            <div className="absolute top-[-200px] md:top-[-300px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] rounded-full border border-dashed border-zinc-800/50 opacity-20 pointer-events-none animate-spin-slow" />

            <div className="relative w-full max-w-5xl h-full flex items-center justify-center perspective-1000">
                {images.map((src, index) => {
                    // Calculate relative position to center
                    let offset = index - centerIndex

                    // Handle wrapping for infinite loop visual
                    if (offset < -2) offset += images.length
                    if (offset > 2) offset -= images.length

                    // Only render visible items (optimization)
                    if (Math.abs(offset) > 2) return null

                    const isActive = offset === 0

                    return (
                        <motion.div
                            key={index}
                            className="absolute top-10 md:top-20 w-[180px] md:w-[240px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 bg-zinc-900"
                            initial={false}
                            animate={{
                                x: offset * 220, // Horizontal spacing
                                y: Math.abs(offset) * 40, // Arc effect (lower items on sides)
                                rotate: offset * 10, // Rotation effect
                                scale: isActive ? 1.1 : 0.9, // Scale effect
                                zIndex: 10 - Math.abs(offset), // Layering
                                opacity: 1 - Math.abs(offset) * 0.3, // Fade out sides
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 20
                            }}
                        >
                            <img
                                src={src}
                                alt={`Invitation ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/20" />
                        </motion.div>
                    )
                })}
            </div>

            {/* Gradient overlay for smooth fade at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
        </div>
    )
}
