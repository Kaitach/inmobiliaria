"use client"

import type React from "react"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, DoorOpen, GanttChart, Star, ArrowRight } from "lucide-react"
import { properties } from "@/lib/mock-data"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  const [filters, setFilters] = useState({
    zona: "",
    precioMin: "",
    precioMax: "",
    habitaciones: "",
    garage: false,
  })

  const [email, setEmail] = useState("")

  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      if (filters.zona && prop.zona.toLowerCase() !== filters.zona.toLowerCase()) return false
      if (filters.precioMin && prop.precio < Number(filters.precioMin)) return false
      if (filters.precioMax && prop.precio > Number(filters.precioMax)) return false
      if (filters.habitaciones && prop.habitaciones !== Number(filters.habitaciones)) return false
      if (filters.garage && !prop.garage) return false
      return true
    })
  }, [filters])

  const destacadas = properties.slice(0, 3)
  const zonas = [...new Set(properties.map((p) => p.zona))]

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Gracias por suscribirse: ${email}`)
    setEmail("")
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* HERO SECTION */}
      <section className="relative h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-slate-600 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Encuentra tu <span className="text-primary">hogar ideal</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Explora propiedades exclusivas con las mejores ubicaciones, características premium y precios competitivos
          </p>
          <Link href="#propiedades">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              Explorar propiedades
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* DESTACADAS SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Propiedades Destacadas</h2>
            <p className="text-lg text-slate-600">Las mejores propiedades seleccionadas para ti</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destacadas.map((property) => (
              <Card
                key={property.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative w-full h-64 bg-slate-200 overflow-hidden group">
                  <img
                    src={property.fotos[0] || "/placeholder.svg"}
                    alt={property.titulo}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                    ${property.precio.toLocaleString()}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg line-clamp-2 text-slate-900">{property.titulo}</CardTitle>
                  <div className="flex items-center gap-1 text-sm text-slate-600 mt-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    {property.zona}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-t border-slate-200">
                    <div className="text-center">
                      <DoorOpen className="w-5 h-5 text-primary mx-auto mb-1" />
                      <span className="text-sm text-slate-600">{property.habitaciones} hab</span>
                    </div>
                    <div className="text-center">
                      <GanttChart className="w-5 h-5 text-primary mx-auto mb-1" />
                      <span className="text-sm text-slate-600">{property.m2} m²</span>
                    </div>
                    {property.garage && (
                      <div className="text-center">
                        <span className="text-sm text-slate-600">Garaje</span>
                      </div>
                    )}
                  </div>
                  <Link href={`/propiedad/${property.id}`}>
                    <Button className="w-full bg-primary hover:bg-primary/90">Ver detalles</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BÚSQUEDA AVANZADA */}
      <section id="propiedades" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Todas las Propiedades</h2>
            <p className="text-lg text-slate-600">Filtra por zona, precio, habitaciones y más</p>
          </div>

          {/* FILTROS */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Filtros de búsqueda</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Select value={filters.zona} onValueChange={(value) => setFilters({ ...filters, zona: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las zonas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las zonas</SelectItem>
                  {zonas.map((zona) => (
                    <SelectItem key={zona} value={zona}>
                      {zona}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                type="number"
                placeholder="Precio mínimo"
                value={filters.precioMin}
                onChange={(e) => setFilters({ ...filters, precioMin: e.target.value })}
                className="bg-white"
              />

              <Input
                type="number"
                placeholder="Precio máximo"
                value={filters.precioMax}
                onChange={(e) => setFilters({ ...filters, precioMax: e.target.value })}
                className="bg-white"
              />

              <Select
                value={filters.habitaciones}
                onValueChange={(value) => setFilters({ ...filters, habitaciones: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Habitaciones" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="1">1 habitación</SelectItem>
                  <SelectItem value="2">2 habitaciones</SelectItem>
                  <SelectItem value="3">3 habitaciones</SelectItem>
                  <SelectItem value="4">4+ habitaciones</SelectItem>
                </SelectContent>
              </Select>

              <label className="flex items-center gap-2 cursor-pointer bg-white p-3 rounded-lg border border-slate-200">
                <input
                  type="checkbox"
                  checked={filters.garage}
                  onChange={(e) => setFilters({ ...filters, garage: e.target.checked })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-slate-700">Con garaje</span>
              </label>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Mostrando {filteredProperties.length} propiedad{filteredProperties.length !== 1 ? "es" : ""}
            </p>
          </div>

          {/* LISTADO */}
          {filteredProperties.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-600 text-lg">No se encontraron propiedades con esos filtros</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() =>
                  setFilters({
                    zona: "",
                    precioMin: "",
                    precioMax: "",
                    habitaciones: "",
                    garage: false,
                  })
                }
              >
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative w-full h-48 bg-slate-200 overflow-hidden group">
                    <img
                      src={property.fotos[0] || "/placeholder.svg"}
                      alt={property.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ${property.precio.toLocaleString()}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-base line-clamp-2 text-slate-900">{property.titulo}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-slate-600 mt-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {property.zona}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <DoorOpen className="w-4 h-4 text-primary" />
                        <span className="text-sm text-slate-600">{property.habitaciones} hab</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GanttChart className="w-4 h-4 text-primary" />
                        <span className="text-sm text-slate-600">{property.m2} m²</span>
                      </div>
                      {property.garage && (
                        <div className="flex items-center gap-1">
                          <span className="text-sm text-slate-600">Garaje</span>
                        </div>
                      )}
                    </div>
                    <Link href={`/propiedad/${property.id}`}>
                      <Button className="w-full bg-primary hover:bg-primary/90">Ver detalles</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Lo que dicen nuestros clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                nombre: "María García",
                ciudad: "Centro",
                texto: "Encontré la casa de mis sueños. El equipo fue muy profesional y atento en todo el proceso.",
              },
              {
                nombre: "Carlos López",
                ciudad: "Zona Premium",
                texto: "Excelente servicio. La propiedad superó mis expectativas. Muy recomendado.",
              },
              {
                nombre: "Ana Martínez",
                ciudad: "Playa",
                texto: "Increíble experiencia. El proceso fue rápido y transparente. Totalmente satisfecho.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic">"{testimonial.texto}"</p>
                <p className="text-white font-semibold">{testimonial.nombre}</p>
                <p className="text-slate-400 text-sm">{testimonial.ciudad}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-primary">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Suscríbete a nuestro Newsletter</h2>
          <p className="text-primary-foreground/80 mb-8">
            Recibe las últimas propiedades y ofertas exclusivas directamente en tu correo
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
            <Input
              type="email"
              placeholder="Tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white text-slate-900 placeholder-slate-500"
            />
            <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white">
              Suscribirse
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
