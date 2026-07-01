import { useState } from 'react'

const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#partenaire', label: 'Partenaire' },
  { href: '#temoignage', label: 'Témoignage' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#accueil"
          className="text-xl font-bold text-white tracking-wide hover:text-gray-300 transition-colors"
        >
          ParBa
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#connexion"
            className="text-sm text-white hover:text-gray-300 transition-colors"
          >
            Connexion
          </a>
          <a
            href="#inscription"
            className="text-sm px-5 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Inscription
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav className="lg:hidden border-t border-white/10 bg-black px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
            <a
              href="#connexion"
              className="text-white py-1"
              onClick={() => setMenuOpen(false)}
            >
              Connexion
            </a>
            <a
              href="#inscription"
              className="text-center px-5 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-all"
              onClick={() => setMenuOpen(false)}
            >
              Inscription
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
