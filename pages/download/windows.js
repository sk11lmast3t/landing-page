import Head from 'next/head'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useState } from 'react'

export default function DownloadWindows() {
  const checksumExample = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  const fileSizeExample = '850 MB'
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleDownload = (e) => {
    if (email && !submitted) {
      console.log('Email collected:', email)
      setSubmitted(true)
    }
  }

  return (
    <>
      <Head>
        <title>Download Ventex AI for Windows</title>
        <meta
          name="description"
          content="Download Ventex AI for Windows 64-bit. Free early access to offline text-to-3D generation."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>

      <Header />

      <main className="bg-white-base min-h-screen py-24 px-8">
        <div className="max-w-3xl mx-auto">
          {/* Page Title */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-4">
              Download
            </h1>
            <p className="text-lg text-gray-600">
              Ventex AI for Windows 64-bit
            </p>
          </div>

          {/* Download Section */}
          <section className="mb-20 pb-20 border-b border-gray-200">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-2">Version 1.0.0</h2>
              <p className="text-sm text-gray-500">Windows Executable (EXE)</p>
            </div>

            <div className="mb-8">
              {/* Optional Email Field */}
              <div className="mb-6 max-w-md">
                <label htmlFor="email" className="block text-sm text-gray-600 mb-2">
                  Optional: receive update notifications and release notes
                </label>
                {submitted ? (
                  <div className="text-sm text-gray-500 py-2">
                    Thank you. We'll keep you updated.
                  </div>
                ) : (
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white-pure border border-gray-300 rounded px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-accent/50 transition-colors text-sm"
                  />
                )}
              </div>

              <a
                href="#"
                onClick={handleDownload}
                className="inline-block text-sm text-orange-accent hover:text-orange-hover transition-colors border-b border-orange-accent/30 hover:border-orange-accent pb-1"
              >
                Download VentexAI-Setup.exe ({fileSizeExample})
              </a>
              <p className="text-sm text-gray-500 mt-4">Free early access • No account required</p>
            </div>
          </section>

          {/* File Information */}
          <section className="mb-20 pb-20 border-b border-gray-200">
            <h2 className="text-2xl font-medium text-gray-900 mb-8">File Information</h2>

            <div className="space-y-6 text-gray-600">
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Installer Type</span>
                <span>Windows Executable (EXE)</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">File Size</span>
                <span>{fileSizeExample}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Operating System</span>
                <span>Windows 10, Windows 11 (64-bit)</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Release</span>
                <span>Early Access</span>
              </div>
            </div>
          </section>

          {/* SHA-256 Checksum */}
          <section className="mb-20 pb-20 border-b border-gray-200">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">Verify Integrity</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              You can verify the authenticity of the downloaded file using this SHA-256 checksum.
            </p>
            <div className="bg-gray-50 rounded p-4 font-mono text-xs text-gray-500 break-all border border-gray-200 mb-6">
              {checksumExample}
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              To verify on Windows, open PowerShell and run:
            </p>
            <div className="bg-gray-50 rounded p-4 font-mono text-xs text-gray-600 border border-gray-200 mt-3">
              <code>Get-FileHash -Path "VentexAI-Setup.exe" | Format-List</code>
            </div>
          </section>

          {/* Windows SmartScreen Notice */}
          <section className="mb-20 pb-20 border-b border-gray-200">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">Windows SmartScreen Notice</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Ventex AI is a new software product. When you first run the installer, Windows may display a security warning because the publisher has not yet established a reputation with Microsoft.
              </p>
              <p>
                This is normal for new applications. The installer is safe and can be verified using the checksum provided above. If you are uncertain, you may verify the file hash before proceeding.
              </p>
              <p>
                To proceed with installation, click "More info" and then "Run anyway" in the Windows SmartScreen dialog.
              </p>
            </div>
          </section>

          {/* System Requirements */}
          <section className="mb-20 pb-20 border-b border-gray-200">
            <h2 className="text-2xl font-medium text-gray-900 mb-8">System Requirements</h2>

            <div className="space-y-4 text-gray-600">
              <div className="flex gap-4">
                <span className="text-orange-accent font-mono text-sm w-24 flex-shrink-0">OS</span>
                <span>Windows 10 or Windows 11 (64-bit)</span>
              </div>
              <div className="flex gap-4">
                <span className="text-orange-accent font-mono text-sm w-24 flex-shrink-0">GPU</span>
                <span>NVIDIA GPU with CUDA support</span>
              </div>
              <div className="flex gap-4">
                <span className="text-orange-accent font-mono text-sm w-24 flex-shrink-0">VRAM</span>
                <span>Minimum 8 GB</span>
              </div>
              <div className="flex gap-4">
                <span className="text-orange-accent font-mono text-sm w-24 flex-shrink-0">Storage</span>
                <span>At least 20 GB available space</span>
              </div>
              <div className="flex gap-4">
                <span className="text-orange-accent font-mono text-sm w-24 flex-shrink-0">Internet</span>
                <span>Required only on first run for model download</span>
              </div>
            </div>
          </section>

          {/* After Installation */}
          <section className="mb-20">
            <h2 className="text-2xl font-medium text-gray-900 mb-8">After Installation</h2>

            <div className="space-y-8 text-gray-600">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">1. Download Models</h3>
                <p className="leading-relaxed">
                  On first launch, Ventex AI will download the required AI models (~5-10 GB). This requires an active internet connection and typically takes 10-30 minutes depending on your connection speed.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">2. Generate 3D Models</h3>
                <p className="leading-relaxed">
                  Enter a text description of what you want to generate. Generation takes approximately 1–5 minutes depending on complexity and your GPU.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">3. Export Results</h3>
                <p className="leading-relaxed">
                  Export generated models in OBJ or GLB format. Files are saved to <code className="bg-gray-50 px-2 py-1 rounded text-gray-700 text-sm font-mono">C:\Users\Public\VentexAIExports</code>.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Technical Specifications</h3>
                <p className="leading-relaxed">
                  Maximum geometry per model: 100,000 triangles, 16 parts. Models are optimized for standard 3D tools and game engines.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
