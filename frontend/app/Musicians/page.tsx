"use client"

import React, { useState } from "react"
import Image from "next/image"
import { MapPin, Search, Music, Filter, Star, Users, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

// --- DATA STRUCTURE FOR MUSICIANS ---
const MUSICIAN_DATA = [
  { 
    id: 1, 
    name: "The Jazz Collective", 
    genres: ["Jazz", "Blues"], 
    location: "Mumbai, IN", 
    rating: 5.0, 
    reviews: 2, 
    price: "₹15,000 - ₹25,000", 
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80" 
  },
  { 
    id: 2, 
    name: "Indie Vibes Band", 
    genres: ["Indie", "Rock"], 
    location: "Bangalore, IN", 
    rating: 4.5, 
    reviews: 8, 
    price: "₹10,000 - ₹18,000", 
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&q=80" 
  },
  { 
    id: 3, 
    name: "Acoustic Soul", 
    genres: ["Pop", "Classical"], 
    location: "Delhi, IN", 
    rating: 4.9, 
    reviews: 15, 
    price: "₹8,000 - ₹12,000", 
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&q=80" 
  },
  { 
    id: 4, 
    name: "Ayu", 
    genres: ["Electronic", "Pop"], 
    location: "Goa, IN", 
    rating: 0.0, 
    reviews: 0, 
    price: "Custom Quote", 
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80" 
  },
]

const GENRES = ["All Genres", "Jazz", "Rock", "Blues", "Classical", "Pop", "Indie", "Electronic"]

const Musicians = () => {
  const [selectedGenre, setSelectedGenre] = useState("All Genres")

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 selection:bg-purple-500/30">
      
      {/* --- HERO SECTION --- */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-4 bg-zinc-900 text-zinc-400 border-zinc-800 px-4 py-1 rounded-full uppercase tracking-tighter">
            🎸 500+ Verified Artists
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 italic">
            FIND YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">SOUND</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Book world-class musicians for your weddings, corporate events, or private parties.
          </p>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="container mx-auto px-4 mb-16">
        <div className="bg-zinc-900/40 backdrop-blur-xl p-2 rounded-3xl border border-white/5 flex flex-col lg:flex-row gap-2 shadow-2xl">
          
          {/* Location Search */}
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Filter by location..." 
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm placeholder:text-zinc-600"
            />
          </div>

          {/* Genre Selection */}
          <div className="relative lg:w-80 group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                <Music size={18} />
            </div>
            <select 
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm text-zinc-300 appearance-none cursor-pointer"
            >
              {GENRES.map(g => <option key={g} value={g} className="bg-zinc-950">{g}</option>)}
            </select>
          </div>

          <Button className="lg:w-48 bg-white text-black hover:bg-blue-500 hover:text-white py-7 rounded-2xl font-bold uppercase transition-all duration-300">
            Search Musicians
          </Button>
        </div>
      </div>

      {/* --- MUSICIANS GRID --- */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MUSICIAN_DATA.map((artist) => (
            <Card key={artist.id} className="group bg-zinc-950/50 border-zinc-900 overflow-hidden hover:border-blue-500/40 transition-all duration-500 shadow-2xl flex flex-col">
                
                {/* Image Wrap */}
                <div className="relative h-72 w-full overflow-hidden">
                <Image
                    src={artist.image} 
                    alt={artist.name} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90" />
                
                {/* Genre Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                    {artist.genres.map(g => (
                        <Badge key={g} className="bg-black/40 backdrop-blur-md text-white border-white/10 px-3 py-1 font-medium">
                            {g}
                        </Badge>
                    ))}
                </div>
                </div>

                <CardHeader className="space-y-1 pt-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-yellow-500 text-sm font-bold">
                        <Star size={16} className="fill-yellow-500 mr-1" />
                        {artist.rating.toFixed(1)}
                        <span className="text-zinc-500 font-normal ml-1">({artist.reviews} reviews)</span>
                    </div>
                </div>
                <CardTitle className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">
                    {artist.name}
                </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow">
                <div className="flex items-center text-zinc-400 text-sm font-medium">
                    <MapPin size={16} className="mr-2 text-zinc-600" />
                    {artist.location}
                </div>
                </CardContent>

                <CardFooter className="flex flex-col border-t border-white/5 p-6 bg-zinc-900/20 gap-4">
                    <div className="w-full flex justify-between items-end">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest text-left">Starting from</span>
                            <span className="text-xl font-black text-white">{artist.price}</span>
                        </div>
                        <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest pb-1">Per Night</span>
                    </div>
                    
                    <Button variant="outline" className="w-full border-zinc-800 hover:bg-white hover:text-black transition-all rounded-xl py-6 font-bold group/btn">
                        View Profile
                        <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                </CardFooter>
            </Card>
            ))}
        </div>

        {/* --- FOOTER CTA --- */}
        <div className="mt-20 text-center border-t border-zinc-900 pt-20">
            <h3 className="text-2xl font-bold mb-4">Are you a performer?</h3>
            <Button size="lg" className="bg-zinc-100 text-black hover:bg-blue-500 hover:text-white rounded-2xl px-8 py-6 font-black uppercase tracking-tighter transition-all">
                <Users size={20} className="mr-2" />
                Join as a Musician
            </Button>
        </div>
      </div>
    </div>
  )
}

export default Musicians;