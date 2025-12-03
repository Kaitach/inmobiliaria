"use client"

import { useState } from "react"
import Link from "next/link"
import { properties } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Home, GanttChart, DoorOpen, ChevronLeft, ChevronRight } from "lucide-react"
import { useParams } from "next/navigation"

export default function PropiedadDetail() {
  const params = useParams()
  const id = params.id as string
  const property = properties.find((p) => p.id === id)
  const [fotoActual, setFotoActual] = useState(0)

  if (!property) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Propiedad no encontrada</h1>
          <Link href="/">
            <Button>Volver al listado</Button>
          </Link>
        </div>
      </main>
    )
  }

  const siguienteFoto = () => {
    setFotoActual((prev) => (prev + 1) % property.fotos.length)
  }

  const fotoAnterior = () => {
    setFotoActual((prev) => (prev - 1 + property.fotos.length) % property.fotos.length)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-primary hover:underline">
            <ChevronLeft className="w-5 h-5" />
            Volver al listado
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Galería */}
          <div className="lg:col-span-2">
            <div className="relative w-full h-96 bg-muted rounded-lg overflow-hidden mb-4">
              <img
                src={property.fotos[fotoActual] || "/placeholder.svg"}
                alt={`${property.titulo} - Foto ${fotoActual + 1}`}
                className="w-full h-full object-cover"
              />
              {property.fotos.length > 1 && (
                <>
                  <button
                    onClick={fotoAnterior}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={siguienteFoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {fotoActual + 1} / {property.fotos.length}
                  </div>
                </>
              )}
            </div>

            {/* Miniaturas */}
            <div className="grid grid-cols-4 gap-2">
              {property.fotos.map((foto, idx) => (
                <button
                  key={idx}
                  onClick={() => setFotoActual(idx)}
                  className={`w-full h-20 rounded overflow-hidden border-2 transition ${
                    fotoActual === idx ? "border-primary" : "border-border"
                  }`}
                >
                  <img
                    src={foto || "/placeholder.svg"}
                    alt={`Miniatura ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Descripción */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Descripción</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{property.descripcion}</p>
              </CardContent>
            </Card>
          </div>

          {/* Info lateral */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-3xl">${property.precio.toLocaleString()}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <h2 className="text-2xl font-bold">{property.titulo}</h2>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{property.zona}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Home className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Habitaciones</span>
                    </div>
                    <p className="text-lg font-semibold">{property.habitaciones}</p>
                  </div>

                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GanttChart className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Metros</span>
                    </div>
                    <p className="text-lg font-semibold">{property.m2} m²</p>
                  </div>

                  {property.garage && (
                    <div className="bg-muted p-3 rounded-lg col-span-2">
                      <div className="flex items-center gap-2 mb-1">
                        <DoorOpen className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Garaje</span>
                      </div>
                      <p className="text-lg font-semibold">Disponible</p>
                    </div>
                  )}
                </div>

                <Button className="w-full" size="lg">
                  Contactar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
