import Link from 'next/link'
import { useRef } from 'react'
import { useInViewOnce } from './useInViewOnce'
import FooterSignature from './FooterSignature'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const signatureRef = useRef(null)
  const signatureInView = useInViewOnce(signatureRef, { rootMargin: '0px 0px -15% 0px', threshold: 0.2 })

  return (
    <footer className="bg-white-base border-t border-gray-200 mt-32">
      <div className="max-w-7xl mx-auto px-8 py-16">
        {/* Signature mark (no CTA, no links) */}
        <div ref={signatureRef} className="py-20 md:py-28 flex justify-center">
          <FooterSignature play={signatureInView} />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          <div className="max-w-md">
            <p className="text-sm text-gray-600 leading-relaxed">
              Ventex AI generates 3D models from text using local GPU computation. 
              Privacy-first, offline-first, professional tool.
            </p>
          </div>
          <nav className="flex flex-col gap-2">
            <Link href="/download/windows" className="text-sm text-gray-600 hover:text-orange-accent transition-colors">
              Download
            </Link>
            <a href="/privacy" className="text-sm text-gray-600 hover:text-orange-accent transition-colors">
              Privacy Policy
            </a>
          </nav>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <p className="text-xs text-gray-500">
            © {currentYear} Ventex AI
          </p>
        </div>
      </div>
    </footer>
  )
}
