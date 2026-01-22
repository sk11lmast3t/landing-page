import Link from 'next/link'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="bg-dark-900 border-b border-dark-700">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo />
        </Link>
        <Link
          href="/download/windows"
          className="px-4 py-2 bg-blue-accent text-dark-900 rounded font-medium hover:bg-blue-light transition-colors"
        >
          Download
        </Link>
      </nav>
    </header>
  )
}
