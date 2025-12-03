import Link from "next/link"
import { Home, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold text-white">InmobiApp</h3>
            </div>
            <p className="text-slate-400">Tu agencia inmobiliaria de confianza para encontrar el hogar perfecto.</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="#propiedades" className="hover:text-primary transition">
                  Propiedades
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Acerca de
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contacto</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +34 123 456 789
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                info@inmobiapp.es
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Madrid, España
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Síguenos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition">
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2025 InmobiApp. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/" className="text-slate-400 hover:text-primary text-sm transition">
              Privacidad
            </Link>
            <Link href="/" className="text-slate-400 hover:text-primary text-sm transition">
              Términos
            </Link>
            <Link href="/" className="text-slate-400 hover:text-primary text-sm transition">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
