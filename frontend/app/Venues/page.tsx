"use client"

import React, { useState } from "react"
import Image from "next/image"
import { MapPin, Search, Coffee, Star, Store, ArrowRight, Utensils, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

// --- DATA STRUCTURE FOR VENUES ---
const VENUE_DATA = [
  { 
    id: 1, 
    name: "Cafe Harmony", 
    category: "Cafe & Restaurant", 
    location: "Mumbai, Bandra", 
    rating: 4.6, 
    reviews: 20, 
    description: "Cozy cafe with live music every weekend. Great ambiance and delicious food.", 
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80" 
  },
  { 
    id: 2, 
    name: "The Groove Room", 
    category: "Cafe & Restaurant", 
    location: "Bangalore, Koramangala", 
    rating: 4.8, 
    reviews: 35, 
    description: "Premier live music venue in the heart of the city. State-of-the-art sound system.", 
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80" 
  },
  { 
    id: 3, 
    name: "Knock knock", 
    category: "Cafe & Restaurant", 
    location: "Delhi, HKV", 
    rating: 0.0, 
    reviews: 0, 
    description: "A hidden gem waiting to be discovered. Perfect for acoustic sets and chill vibes.", 
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" 
  }
  // The duplicate id: 3 was removed from here
]

const CATEGORIES = ["All Categories", "Cafe & Restaurant", "Nightclub", "Lounge", "Hotel Rooftop", "Studio"]

const Venues = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Categories")

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 selection:bg-emerald-500/30">
      
      {/* --- HERO SECTION --- */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-emerald-900/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-4 bg-zinc-900 text-zinc-400 border-zinc-800 px-4 py-1 rounded-full uppercase tracking-tighter">
            📍 200+ Performance Spaces
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 italic">
            EXPLORE <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-500 to-zinc-500">VENUES</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover the perfect stage for your next performance or a cozy spot for your next dinner.
          </p>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="container mx-auto px-4 mb-16">
        <div className="bg-zinc-900/40 backdrop-blur-xl p-2 rounded-3xl border border-white/5 flex flex-col lg:flex-row gap-2 shadow-2xl">
          
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Filter by location..." 
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm placeholder:text-zinc-600"
            />
          </div>

          <div className="relative lg:w-80 group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                <Store size={18} />
            </div>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-sm text-zinc-300 appearance-none cursor-pointer"
            >
              {CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-zinc-950">{cat}</option>)}
            </select>
          </div>

          <Button className="lg:w-48 bg-white text-black hover:bg-emerald-500 hover:text-white py-7 rounded-2xl font-bold uppercase transition-all duration-300">
            Search Venues
          </Button>
        </div>
      </div>

      {/* --- VENUES GRID --- */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {VENUE_DATA.map((venue) => (
            <Card key={venue.id} className="group bg-zinc-950/50 border-zinc-900 overflow-hidden hover:border-emerald-500/40 transition-all duration-500 shadow-2xl flex flex-col">
                
                <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={venue.image} 
                    alt={venue.name} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90" />
                
                <Badge className="absolute top-4 left-4 bg-emerald-500/10 backdrop-blur-md text-emerald-400 border-emerald-500/20 px-3 py-1 font-medium">
                    {venue.category}
                </Badge>
                </div>

                <CardHeader className="space-y-1 pt-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-emerald-500 text-sm font-bold">
                        <Star size={16} className="fill-emerald-500 mr-1" />
                        {venue.rating.toFixed(1)}
                        <span className="text-zinc-500 font-normal ml-1">({venue.reviews} reviews)</span>
                    </div>
                </div>
                <CardTitle className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                    {venue.name}
                </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow space-y-4">
                    <div className="flex items-center text-zinc-400 text-sm font-medium">
                        <MapPin size={16} className="mr-2 text-zinc-600" />
                        {venue.location}
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">
                        {venue.description}
                    </p>
                </CardContent>

                <CardFooter className="border-t border-white/5 p-6 bg-zinc-900/20">
                    <Button variant="outline" className="w-full border-zinc-800 hover:bg-white hover:text-black transition-all rounded-xl py-6 font-bold group/btn">
                        View Venue Profile
                        <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                </CardFooter>
            </Card>
            ))}
        </div>

        {/* --- FOOTER CTA --- */}
        <div className="mt-20 text-center border-t border-zinc-900 pt-20">
            <h3 className="text-2xl font-bold mb-4 text-zinc-300">Own a space?</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
                <Button size="lg" className="bg-zinc-100 text-black hover:bg-emerald-500 hover:text-white rounded-2xl px-8 py-6 font-black uppercase tracking-tighter transition-all">
                    <Utensils size={20} className="mr-2" />
                    List Your Venue
                </Button>
                <Button size="lg" variant="outline" className="border-zinc-800 text-zinc-400 hover:text-white rounded-2xl px-8 py-6 font-black uppercase tracking-tighter transition-all">
                    <Info size={20} className="mr-2" />
                    How it works
                </Button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Venues;