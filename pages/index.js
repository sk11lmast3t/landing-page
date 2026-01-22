import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import Logo from '../components/Logo'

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

      <main>
        {/* Hero Section */}
        <section className="bg-dark-900 py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Logo
                className="mx-auto"
                iconSize="w-24 h-24 md:w-32 md:h-32"
                textSize="text-6xl md:text-7xl"
                taglineSize="text-xs md:text-sm"
              />
            </div>
            <p className="text-xl text-gray-300 mb-2">
              Offline Text-to-3D Generation Using Your GPU
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Local, private, GPU-accelerated 3D model creation for enterprise environments.
            </p>
            <Link
              href="/download/windows"
              className="inline-block px-8 py-4 bg-blue-accent text-dark-900 rounded font-semibold hover:bg-blue-light transition-colors text-lg"
            >
              Download for Windows
            </Link>
          </div>
        </section>

        {/* What Ventex AI Does */}
        <section className="bg-dark-800 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">What Ventex AI Does</h2>
            <div className="space-y-6 text-gray-300">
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
        </section>

        {/* Key Capabilities */}
        <section className="bg-dark-900 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12">Key Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-dark-700 rounded p-6">
                <h3 className="text-lg font-semibold text-blue-accent mb-3">Fully Offline</h3>
                <p className="text-gray-300">
                  After initial setup, all operations run without internet. Your data never leaves your machine.
                </p>
              </div>
              <div className="border border-dark-700 rounded p-6">
                <h3 className="text-lg font-semibold text-blue-accent mb-3">GPU Accelerated</h3>
                <p className="text-gray-300">
                  NVIDIA CUDA acceleration for fast generation. Scales with your GPU memory and compute capacity.
                </p>
              </div>
              <div className="border border-dark-700 rounded p-6">
                <h3 className="text-lg font-semibold text-blue-accent mb-3">Standard Export</h3>
                <p className="text-gray-300">
                  Export to OBJ and GLB formats. Compatible with industry-standard design and 3D tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy & Offline Operation */}
        <section className="bg-dark-800 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">Privacy and Offline Operation</h2>
            <div className="space-y-6 text-gray-300 border-l-4 border-blue-accent pl-6">
              <p>
                <strong className="text-white">No cloud processing.</strong> All 3D generation happens on your local GPU. Proprietary designs, confidential models, and sensitive projects remain on your machine.
              </p>
              <p>
                <strong className="text-white">No telemetry or tracking.</strong> Ventex AI does not collect usage data, model descriptions, or user behavior. Your work is yours alone.
              </p>
              <p>
                <strong className="text-white">One-time setup.</strong> Download the model files on first run. After that, no internet connection required for generation.
              </p>
              <p>
                <strong className="text-white">Suitable for enterprise environments.</strong> Works with corporate networks and security policies that require local execution and offline capability.
              </p>
            </div>
          </div>
        </section>

        {/* System Requirements */}
        <section className="bg-dark-900 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">System Requirements</h2>
            <div className="bg-dark-800 rounded border border-dark-700 p-8">
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-blue-accent font-bold mt-1">•</span>
                  <span><strong className="text-white">Operating System:</strong> Windows 10 or Windows 11 (64-bit)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-accent font-bold mt-1">•</span>
                  <span><strong className="text-white">GPU:</strong> NVIDIA GPU with CUDA support (GeForce RTX or Tesla series recommended)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-accent font-bold mt-1">•</span>
                  <span><strong className="text-white">VRAM:</strong> Minimum 8 GB VRAM</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-accent font-bold mt-1">•</span>
                  <span><strong className="text-white">Storage:</strong> At least 20 GB available space for models and cache</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-accent font-bold mt-1">•</span>
                  <span><strong className="text-white">Internet:</strong> Required only on first run for model download (~5-10 GB)</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-dark-800 py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Get Started</h2>
            <p className="text-lg text-gray-300 mb-8">
              Download Ventex AI for Windows. Free early access.
            </p>
            <Link
              href="/download/windows"
              className="inline-block px-8 py-4 bg-blue-accent text-dark-900 rounded font-semibold hover:bg-blue-light transition-colors text-lg"
            >
              Download for Windows
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
