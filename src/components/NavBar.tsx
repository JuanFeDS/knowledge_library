import Link from 'next/link'

export function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 backdrop-blur-md bg-[#050810]/60">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold text-white/90 hover:text-white transition-colors"
      >
        <span className="text-[#7c83fd]">✦</span>
        <span>Knowledge Library</span>
      </Link>
      <div className="flex items-center gap-6 text-sm text-white/50">
        <Link href="/notas" className="hover:text-white transition-colors">
          Explorar
        </Link>
        <Link href="/grafo" className="hover:text-white transition-colors">
          Grafo
        </Link>
        <Link href="/pendientes" className="hover:text-white transition-colors">
          Pendientes
        </Link>
      </div>
    </nav>
  )
}
