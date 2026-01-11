"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { usePathname } from "next/navigation"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

const navLinks = [
  { title: "Events", href: "/Events" },
  { title: "Musicians", href: "/Musicians" },
  { title: "Venues", href: "/Venues" },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/70 backdrop-blur border-b border-white/10">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">

        {/* Brand */}
        <Link
          href={"/" as any}
          className="text-2xl font-black tracking-tight text-amber-400"
        >
          EncoreEats
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href

              return (
                <NavigationMenuItem key={link.title}>
                  <NavigationMenuLink
                    asChild
                    className={`
                      px-5 py-2 rounded-lg
                      text-lg font-semibold
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-amber-400 text-black"
                          : "text-white hover:bg-white/10 hover:text-amber-300"
                      }
                    `}
                  >
                    <Link href={link.href as any}>{link.title}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Auth */}
        <div className="hidden md:flex gap-3">
          <Button
            variant="ghost"
            className="text-white hover:text-amber-300"
            asChild
          >
            <Link href={"/auth/login/VisiterLogin" as any}>Log in</Link>
          </Button>
          <Button
            className="bg-amber-400 text-black hover:bg-amber-300"
            asChild
          >
            <Link href={"auth/signup/VisiterSignup" as any} >Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-white" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-black text-white w-[90vw] max-w-sm p-0 flex flex-col"
            >
              <SheetHeader className="border-b border-white/10 px-6 py-6">
                <SheetTitle className="text-3xl font-extrabold text-amber-400">
                  EncoreEats
                </SheetTitle>
                <p className="text-sm text-white/70 mt-1">
                  Live music. Real vibes.
                </p>
              </SheetHeader>

              <nav className="flex flex-col gap-3 px-6 py-6">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href

                  return (
                    <Link
                      key={link.title}
                      href={link.href as any}
                      onClick={() => setIsOpen(false)}
                      className={`
                        rounded-xl px-5 py-4 text-2xl font-bold
                        transition
                        ${
                          isActive
                            ? "bg-amber-400 text-black"
                            : "hover:bg-white/10 hover:text-amber-300"
                        }
                      `}
                    >
                      {link.title}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-auto border-t border-white/10 px-6 py-6 flex flex-col gap-4">
                <Button
                  variant="outline"
                  className="border-white/30 text-black hover:text-amber-300"
                  asChild
                  onClick={() => setIsOpen(false)}
                >
                  <Link href={"/auth/login/VisiterLogin" as any}>Log in</Link>
                </Button>
                <Button
                  className="bg-amber-400 text-black hover:bg-amber-300"
                  asChild
                  onClick={() => setIsOpen(false)}
                >
                  <Link href={"/auth/signup/VisiterSignup" as any}>Get Started</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  )
}

export default Navbar;