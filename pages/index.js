import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Ventex AI - Offline Text-to-3D Generation</title>
        <meta
          name="description"
          content="Ventex AI: Offline text-to-3D generation using your GPU. Enterprise-grade AI running locally on Windows."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>

      <Header />

      <main className="bg-white-base">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-medium text-gray-900 mb-8 leading-tight">
              Ventex AI
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl">
              Offline text-to-3D generation using local GPU computation. 
              Privacy-first, enterprise-ready desktop software for Windows.
            </p>
            <div>
              <Link
                href="/download/windows"
                className="inline-block text-sm text-orange-accent hover:text-orange-hover transition-colors border-b border-orange-accent/30 hover:border-orange-accent pb-1"
              >
                Download for Windows →
              </Link>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-24 px-8 border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
                Overview
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Ventex AI generates 3D models from text descriptions. You describe what you want—a chair, a building, a mechanical part—and the application creates a usable 3D asset on your machine.
                </p>
                <p>
                  The entire process runs on your GPU, locally. No data leaves your computer. No cloud. No API calls. No subscriptions. Suitable for enterprises, technical teams, and professionals who require full control and privacy.
                </p>
                <p>
                  Generated models export in industry-standard formats: OBJ and GLB, ready for use in design tools, game engines, and rendering software.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-24 px-8 border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
                Technical Specifications
              </h2>
              <div className="space-y-8 text-gray-600">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Offline Operation</h3>
                  <p className="leading-relaxed">
                    After initial setup, all operations run without internet. Your data never leaves your machine. No telemetry or tracking. One-time model download on first run, then fully offline.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">GPU Acceleration</h3>
                  <p className="leading-relaxed">
                    NVIDIA CUDA acceleration for fast generation. Scales with your GPU memory and compute capacity. Minimum 8 GB VRAM required.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Export Formats</h3>
                  <p className="leading-relaxed">
                    Export to OBJ and GLB formats. Compatible with industry-standard design and 3D tools. Maximum geometry per model: 100,000 triangles, 16 parts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy and Security */}
        <section className="py-24 px-8 border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
                Privacy and Security
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  <span className="text-gray-900 font-medium">No cloud processing.</span> All 3D generation happens on your local GPU. Proprietary designs, confidential models, and sensitive projects remain on your machine.
                </p>
                <p>
                  <span className="text-gray-900 font-medium">No telemetry or tracking.</span> Ventex AI does not collect usage data, model descriptions, or user behavior. Your work is yours alone.
                </p>
                <p>
                  <span className="text-gray-900 font-medium">Enterprise-ready.</span> Works with corporate networks and security policies that require local execution and offline capability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* System Requirements */}
        <section className="py-24 px-8 border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
                System Requirements
              </h2>
              <div className="space-y-4 text-gray-600">
                <div className="flex gap-4">
                  <span className="text-orange-accent font-mono text-sm w-32 flex-shrink-0">OS</span>
                  <span>Windows 10 or Windows 11 (64-bit)</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-orange-accent font-mono text-sm w-32 flex-shrink-0">GPU</span>
                  <span>NVIDIA GPU with CUDA support (GeForce RTX or Tesla series recommended)</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-orange-accent font-mono text-sm w-32 flex-shrink-0">VRAM</span>
                  <span>Minimum 8 GB VRAM</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-orange-accent font-mono text-sm w-32 flex-shrink-0">Storage</span>
                  <span>At least 20 GB available space for models and cache</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-orange-accent font-mono text-sm w-32 flex-shrink-0">Internet</span>
                  <span>Required only on first run for model download (~5-10 GB)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section className="py-24 px-8 border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Download
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Free early access. Direct EXE download for Windows. No account required.
              </p>
              <Link
                href="/download/windows"
                className="inline-block text-sm text-orange-accent hover:text-orange-hover transition-colors border-b border-orange-accent/30 hover:border-orange-accent pb-1"
              >
                Download for Windows →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
