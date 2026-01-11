"use client"

import React, { useState } from "react"
import Image from "next/image"
import { Calendar as CalendarIcon, MapPin, Search, Ticket, Music, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

// --- NOTE: Replace EVENT_DATA with your RTK Query hook data ---
// Example: const { data: EVENT_DATA, isLoading } = useGetEventsQuery();

const EVENT_DATA = [
//   { id: 1, title: "Midnight Neon Rave", genre: "Electronic", date: "2024-10-24", location: "Mumbai, IN", price: "$25", image: "https://images.unsplash.com/photo-1514525253361-bee8a187499b?w=800&q=80" },
  { id: 2, title: "Blue Note Jazz Night", genre: "Jazz", date: "2024-10-25", location: "Delhi, IN", price: "$40", image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80" },
  { id: 3, title: "Rock the Arena", genre: "Rock", date: "2024-10-26", location: "Bangalore, IN", price: "$15", image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&q=80" },
  { id: 4, title: "Indie Sunset Sessions", genre: "Indie", date: "2024-10-27", location: "Goa, IN", price: "Free", image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80" },
  { id: 5, title: "Pop Paradise", genre: "Pop", date: "2024-10-28", location: "Pune, IN", price: "$30", image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80" },
]

const GENRES = ["All Genres", "Jazz", "Rock", "Blues", "Classical", "Pop", "Indie", "Electronic"]

const Events = () => {
  const [selectedGenre, setSelectedGenre] = useState("All Genres")

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 selection:bg-pink-500/30">
      
      {/* --- HERO SECTION --- */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-purple-900/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-4 bg-zinc-900 text-zinc-400 border-zinc-800 px-4 py-1 rounded-full uppercase tracking-tighter">
            ✨ The Night is Young
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 italic">
            DISCOVER <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500">LIVE</span> EVENTS
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            From underground raves to soulful jazz lounges. Experience the best live music at EncoreEats.
          </p>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="container mx-auto px-4 mb-16">
        <div className="bg-zinc-900/40 backdrop-blur-xl p-2 rounded-3xl border border-white/5 flex flex-col lg:flex-row gap-2 shadow-2xl">
          
          {/* City Search */}
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-pink-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by city..." 
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all text-sm placeholder:text-zinc-600"
            />
          </div>

          {/* Date Picker */}
          <div className="relative lg:w-64 group">
            <input 
              type="date" 
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm text-zinc-400 [color-scheme:dark]"
            />
          </div>

          {/* Genre Selection */}
          <div className="relative lg:w-64 group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                <Music size={18} />
            </div>
            <select 
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-sm text-zinc-300 appearance-none cursor-pointer"
            >
              {GENRES.map(g => <option key={g} value={g} className="bg-zinc-950">{g}</option>)}
            </select>
          </div>

          <Button className="lg:w-40 bg-white text-black hover:bg-pink-500 hover:text-white py-7 rounded-2xl font-bold uppercase transition-all duration-300">
            Find Party
          </Button>
        </div>
      </div>

      {/* --- EVENTS GRID --- */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {EVENT_DATA.map((event) => (
            <Card key={event.id} className="group bg-zinc-950/50 border-zinc-900 overflow-hidden hover:border-pink-500/40 transition-all duration-500 shadow-2xl flex flex-col">
                
                {/* Image Wrap */}
                <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={event.image} 
                    alt={event.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
                
                {/* Genre Badge */}
                <Badge className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-white border-white/10 px-3 py-1 font-medium">
                    {event.genre}
                </Badge>
                </div>

                <CardHeader className="space-y-3 pt-6">
                <div className="flex items-center text-pink-500 text-[11px] font-black uppercase tracking-[0.2em]">
                    <CalendarIcon size={14} className="mr-2" />
                    {event.date}
                </div>
                <CardTitle className="text-2xl font-bold text-white group-hover:text-pink-400 transition-colors leading-tight">
                    {event.title}
                </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow">
                <div className="flex items-center text-zinc-400 text-sm font-medium">
                    <MapPin size={16} className="mr-2 text-zinc-600" />
                    {event.location}
                </div>
                </CardContent>

                <CardFooter className="flex justify-between items-center border-t border-white/5 p-6 bg-zinc-900/20">
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">Passes from</span>
                    <span className="text-2xl font-black text-white">{event.price}</span>
                </div>
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl shadow-lg shadow-pink-500/20 transition-all active:scale-95 px-6">
                    <Ticket size={18} className="mr-2" />
                    Reserve
                </Button>
                </CardFooter>
            </Card>
            ))}
        </div>

        {/* --- LOAD MORE / FOOTER LINK --- */}
        <div className="mt-20 text-center">
            <button className="text-zinc-500 hover:text-pink-500 transition-colors font-semibold uppercase tracking-widest text-sm flex items-center mx-auto gap-2">
                <Filter size={16} />
                Load More Awesome Events
            </button>
        </div>
      </div>
    </div>
  )
}

export default Events;