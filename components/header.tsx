"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-primary/90">
          <Home className="w-7 h-7" />
          <span>InmobiApp</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-slate-700 hover:text-primary font-medium">
            Inicio
          </Link>
          <Link href="#propiedades" className="text-slate-700 hover:text-primary font-medium">
            Propiedades
          </Link>
          <Link href="/" className="text-slate-700 hover:text-primary font-medium">
            Contacto
          </Link>
        </nav>
        <Link href="/admin/login">
          <Button className="bg-primary hover:bg-primary/90">Admin</Button>
        </Link>
      </div>
    </header>
  )
}
