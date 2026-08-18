import { useState, useEffect } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  onOpenCandidateDossier?: () => void
}

const navLinks = [
  { label: 'Product', href: '#explainable-scoring' },
  { label: 'How It Works', href: '#role-intelligence' },
  { label: 'Security', href: '#security-trust' },
  { label: 'Demo', href: '#product-demo' },
]

export default function Navbar({ onOpenCandidateDossier }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#030712]/90 backdrop-blur-md border-b border-gray-800/80 shadow-md shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm group-hover:bg-gray-200 transition-colors">
              <span className="text-gray-950 font-black text-xs tracking-tighter">A</span>
            </div>
            <span className="font-extrabold text-base sm:text-lg text-white tracking-tight">
              AcdyON <span className="text-gray-400 font-semibold">AI</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-gray-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#early-access-form"
            className="text-xs font-medium text-gray-400 hover:text-white px-3 py-1.5 transition-colors"
          >
            Sign In
          </a>

          <a href="#early-access-form" className="btn-primary text-xs py-2 px-4 font-bold">
            Get Early Access
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            className="p-2 text-gray-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#030712]/98 backdrop-blur-xl border-b border-gray-800 px-4 py-4 space-y-3"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-white rounded-lg hover:bg-gray-900"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-800 flex flex-col gap-2">
              <a
                href="#early-access-form"
                className="btn-primary w-full justify-center text-xs py-2.5 font-bold"
                onClick={() => setMobileOpen(false)}
              >
                Get Early Access
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
