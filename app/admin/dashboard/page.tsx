"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { properties as initialProperties } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Trash2, Edit2, Plus, LogOut } from "lucide-react"

type Property = (typeof initialProperties)[0]

export default function AdminDashboard() {
  const [isClient, setIsClient] = useState(false)
  const [properties, setProperties] = useState<Property[]>(initialProperties)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Property>>({
    titulo: "",
    zona: "",
    precio: 0,
    habitaciones: 1,
    m2: 0,
    garage: false,
    descripcion: "",
    fotos: [],
  })
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
    }
  }, [router])

  if (!isClient) return null

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    router.push("/")
  }

  const handleOpenModal = (property?: Property) => {
    if (property) {
      setEditingId(property.id)
      setFormData(property)
    } else {
      setEditingId(null)
      setFormData({
        titulo: "",
        zona: "",
        precio: 0,
        habitaciones: 1,
        m2: 0,
        garage: false,
        descripcion: "",
        fotos: [],
      })
    }
    setIsModalOpen(true)
  }

  const handleSave = () => {
    if (!formData.titulo || !formData.zona) {
      alert("Por favor completa todos los campos")
      return
    }

    if (editingId) {
      setProperties(properties.map((p) => (p.id === editingId ? { ...p, ...formData } : p)))
    } else {
      const newProperty: Property = {
        id: `prop-${Date.now()}`,
        titulo: formData.titulo || "",
        zona: formData.zona || "",
        precio: formData.precio || 0,
        habitaciones: formData.habitaciones || 1,
        m2: formData.m2 || 0,
        garage: formData.garage || false,
        descripcion: formData.descripcion || "",
        fotos: formData.fotos || [],
      }
      setProperties([...properties, newProperty])
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta propiedad?")) {
      setProperties(properties.filter((p) => p.id !== id))
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">📊 Panel de Admin</h1>
          <div className="flex gap-2">
            <Link href="/">
              <Button variant="outline">Ver sitio</Button>
            </Link>
            <Button variant="destructive" onClick={handleLogout} size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Propiedades ({properties.length})</h2>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="w-4 h-4 mr-2" />
            Nueva propiedad
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <Card key={property.id} className="flex flex-col">
              <div className="relative w-full h-40 bg-muted overflow-hidden rounded-t-lg">
                {property.fotos.length > 0 && (
                  <img
                    src={property.fotos[0] || "/placeholder.svg"}
                    alt={property.titulo}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-base line-clamp-2">{property.titulo}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                <div className="text-sm">
                  <p className="text-muted-foreground">Zona: {property.zona}</p>
                  <p className="font-semibold">${property.precio.toLocaleString()}</p>
                  <p className="text-muted-foreground">
                    {property.habitaciones} hab • {property.m2} m²
                  </p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleOpenModal(property)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(property.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md max-h-96 overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar propiedad" : "Nueva propiedad"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Título</label>
              <Input
                value={formData.titulo || ""}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                placeholder="Ej: Casa en la playa"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Zona</label>
              <Input
                value={formData.zona || ""}
                onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                placeholder="Ej: Centro"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Precio</label>
              <Input
                type="number"
                value={formData.precio || 0}
                onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Habitaciones</label>
              <Input
                type="number"
                value={formData.habitaciones || 1}
                onChange={(e) => setFormData({ ...formData, habitaciones: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Metros cuadrados</label>
              <Input
                type="number"
                value={formData.m2 || 0}
                onChange={(e) => setFormData({ ...formData, m2: Number(e.target.value) })}
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.garage || false}
                onChange={(e) => setFormData({ ...formData, garage: e.target.checked })}
                id="garage"
                className="w-4 h-4"
              />
              <label htmlFor="garage" className="text-sm font-medium">
                Tiene garaje
              </label>
            </div>
            <div>
              <label className="text-sm font-medium">Descripción</label>
              <Textarea
                value={formData.descripcion || ""}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                placeholder="Descripción de la propiedad"
                rows={3}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button className="flex-1" onClick={handleSave}>
                Guardar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
