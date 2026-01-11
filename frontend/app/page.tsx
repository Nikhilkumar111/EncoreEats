"use client"

import * as React from "react"
import { Search, CalendarCheck, CheckCircle2, Music2, Users, Music, Building2, ArrowRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import Link from "next/link"

const Home = () => {

  const works = [
    {
      title: "Step 1: Discover Gigs",
      description:
        "Browse through exciting live music events happening near you and filter by genre.",
      icon: <Search className="w-8 h-8" />,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Step 2: Book Tables / Musicians",
      description:
        "Reserve your spot at a venue or hire talented musicians directly for your event.",
      icon: <CalendarCheck className="w-8 h-8" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Step 3: Groove & Review",
      description:
        "Enjoy the live performance and share your experience with our growing community.",
      icon: <Music2 className="w-8 h-8" />,
      color: "bg-green-100 text-green-600",
    },
  ]

  const RealUser = [
    {
      title: "For Music Lovers",
      icon: <Users className="w-6 h-6" />,
      description: "Experience live music like never before with personalized discovery.",
      features: ["Explore live events", "Reserve tables easily", "Exclusive offers", "Rate & review"],
      href: "/Events",
      cta: "Start Exploring",
      color: "text-amber-500",
      bg: "bg-amber-50"
    },
    {
      title: "For Musicians",
      icon: <Music className="w-6 h-6" />,
      description: "Showcase your talent and find the perfect stage for your sound.",
      features: ["Create artist profile", "Get booked by venues", "Manage schedule", "Secure payments"],
      href: '/Musicians',
      cta: "Join as Artist",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "For Venues",
      icon: <Building2 className="w-6 h-6" />,
      description: "Streamline your event management and fill your seats with ease.",
      features: ["List your venue", "Book top-tier talent", "Analytics & insights", "Promote events"],
      href: '/Venues',
      cta: "Register Venue",
      color: "text-green-500",
      bg: "bg-green-50"
    },
  ]

  return (
    <div>
      <section
        className="relative min-h-screen flex items-center justify-center px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1583056998456-fdaa183053a1?q=80&w=1920&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-2xl text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Where Live Music Finds a Home
          </h1>

          <p className="mt-4 text-lg md:text-xl text-white/90">
            Discover live gigs, book tables, and groove to the best music in town
          </p>

          <button className="mt-8 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground hover:scale-105 transition-transform">
            Find Events
          </button>
        </div>
      </section>

      <div className="bg-[#030712] text-white overflow-hidden">

        {/* 1. HOW IT WORKS SECTION */}
        <section className="py-24 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">
                How <span className="text-amber-500">EncoreEats</span> Works
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto">Three simple steps to elevate your live music experience.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {works.map((work, index) => (
                <Card key={index} className="bg-[#1c2743] border-slate-800/50 group hover:border-amber-50/50 transition-all duration-500 shadow-2xl">
                  <CardHeader className="text-center flex flex-col items-center">
                    <div className={`p-4 rounded-2xl mb-4 bg-slate-900 border border-slate-800 group-hover:scale-110 group-hover:border-amber-500/50 transition-all duration-500 shadow-xl`}>
                      <div className="text-amber-500">{work.icon}</div>
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-100">{work.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {work.description}
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center pt-4">
                    <button className="flex items-center gap-1 text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 group/btn transition-colors px-3 py-1 rounded-md">Learn More <ArrowRight className="w-5 h-4 group-hover/btn:translate-x-1 transition-transform" /></button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 2. USER SEGMENTS SECTION */}
        <section className="py-24 bg-[#050A18] relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.05),transparent_50%)]" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">
                Tailored For <span className="text-amber-500 italic underline">You</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {RealUser.map((user, index) => (
                <Card key={index} className="bg-[#0B0F1A]/80 backdrop-blur-md border-slate-800/50 flex flex-col h-full hover:shadow-[0_0_40px_rgba(245,158,11,0.1)] transition-all duration-500 group">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-slate-900 border border-slate-800 group-hover:border-amber-500/50 transition-colors`}>
                      <div className={user.color}>{user.icon}</div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-white tracking-tight">{user.title}</CardTitle>
                    <CardDescription className="text-slate-400 pt-2 leading-relaxed">
                      {user.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-grow">
                    <ul className="space-y-4">
                      {user.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-amber-500/60" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="pt-8">
                    {/* Fixed line 193: added 'as any' to bypass strict typed routing check */}
                    <Link href={user.href as any} className="w-full">
                      <button className="w-full relative flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-4 text-black font-black uppercase tracking-widest text-xs hover:bg-amber-400 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-amber-500/20">
                        {user.cta}
                      </button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home;