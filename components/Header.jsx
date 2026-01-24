import Link from 'next/link'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="bg-white-base border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo iconSize="w-8 h-8" textSize="text-xl" taglineSize="text-[0.4rem]" />
        </Link>
        <Link
          href="/download/windows"
          className="text-sm text-gray-600 hover:text-orange-accent transition-colors font-normal"
        >
          Download
        </Link>
      </nav>
    </header>
  )
}
