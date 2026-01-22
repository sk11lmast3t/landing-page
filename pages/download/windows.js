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
    // If we have an email, we "submit" it (mock)
    if (email && !submitted) {
      console.log('Email collected:', email)
      setSubmitted(true)
    }
    // Download continues immediately - no e.preventDefault()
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

      <main className="bg-dark-900 min-h-screen py-16 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Download Section */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8 mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Ventex AI</h1>
            <p className="text-gray-400 mb-8">v1.0.0 — Windows 64-bit</p>

            <div className="mb-8">
              {/* Optional Email Field */}
              <div className="mb-4 max-w-md">
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                  Optional: receive update notifications and release notes
                </label>
                {submitted ? (
                  <div className="text-green-400 text-sm py-2 px-3 bg-green-400/10 rounded border border-green-400/20">
                    Thanks! We'll keep you updated.
                  </div>
                ) : (
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-dark-900 border border-dark-600 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-accent transition-colors"
                  />
                )}
              </div>

              <a
                href="#"
                onClick={handleDownload}
                className="inline-block w-full md:w-auto px-8 py-4 bg-blue-accent text-dark-900 rounded font-semibold hover:bg-blue-light transition-colors text-center text-lg shadow-lg hover:shadow-cyan-500/20"
              >
                Download for Windows (64-bit)
              </a>
              <p className="text-gray-400 text-sm mt-4">Free early access • No account required</p>
            </div>
          </section>

          {/* File Information */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">File Information</h2>

            <div className="space-y-4">
              <div className="flex justify-between items-start border-b border-dark-700 pb-4">
                <span className="text-gray-300 font-medium">Installer Type</span>
                <span className="text-gray-300">Windows Executable (EXE)</span>
              </div>
              <div className="flex justify-between items-start border-b border-dark-700 pb-4">
                <span className="text-gray-300 font-medium">File Size</span>
                <span className="text-gray-300">{fileSizeExample}</span>
              </div>
              <div className="flex justify-between items-start border-b border-dark-700 pb-4">
                <span className="text-gray-300 font-medium">Operating System</span>
                <span className="text-gray-300">Windows 10, Windows 11 (64-bit)</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-300 font-medium">Release</span>
                <span className="text-gray-300">Early Access</span>
              </div>
            </div>
          </section>

          {/* SHA-256 Checksum */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Verify Integrity</h2>
            <p className="text-gray-300 mb-4">
              You can verify the authenticity of the downloaded file using this SHA-256 checksum.
            </p>
            <div className="bg-dark-900 rounded p-4 font-mono text-xs text-gray-400 break-all border border-dark-700">
              {checksumExample}
            </div>
            <p className="text-gray-400 text-sm mt-4">
              To verify on Windows, open PowerShell and run: <br />
              <code className="bg-dark-900 px-2 py-1 rounded mt-2 inline-block">
                Get-FileHash -Path "VentexAI-Setup.exe" | Format-List
              </code>
            </p>
          </section>

          {/* Windows SmartScreen Notice */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Windows SmartScreen Notice</h2>
            <div className="bg-dark-900 rounded border-l-4 border-blue-accent p-6">
              <p className="text-gray-300 mb-4">
                Ventex AI is a new software product. When you first run the installer, Windows may display a security warning because the publisher has not yet established a reputation with Microsoft.
              </p>
              <p className="text-gray-300 mb-4">
                This is normal for new applications. The installer is safe and can be verified using the checksum provided above. If you are uncertain, you may verify the file hash before proceeding.
              </p>
              <p className="text-gray-300">
                To proceed with installation, click "More info" and then "Run anyway" in the Windows SmartScreen dialog.
              </p>
            </div>
          </section>

          {/* System Requirements Reminder */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">System Requirements</h2>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-accent font-bold">•</span>
                <span><strong className="text-white">OS:</strong> Windows 10 or Windows 11 (64-bit)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-accent font-bold">•</span>
                <span><strong className="text-white">GPU:</strong> NVIDIA GPU with CUDA support</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-accent font-bold">•</span>
                <span><strong className="text-white">VRAM:</strong> Minimum 8 GB</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-accent font-bold">•</span>
                <span><strong className="text-white">Storage:</strong> At least 20 GB available space</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-accent font-bold">•</span>
                <span><strong className="text-white">Internet:</strong> Required only on first run for model download</span>
              </li>
            </ul>
          </section>

          {/* After Installation */}
          <section className="bg-dark-800 rounded-lg border border-dark-700 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">After Installation</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-blue-accent mb-2">1. Download Models</h3>
                <p className="text-gray-300">
                  On first launch, Ventex AI will download the required AI models (~5-10 GB). This requires an active internet connection and typically takes 10-30 minutes depending on your connection speed.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-accent mb-2">2. Generate 3D Models</h3>
                <p className="text-gray-300">
                  Enter a text description of what you want to generate. Generation takes approximately 1–5 minutes depending on complexity and your GPU.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-accent mb-2">3. Export Results</h3>
                <p className="text-gray-300">
                  Export generated models in OBJ or GLB format. Files are saved to <code className="bg-dark-900 px-2 py-1 rounded text-gray-300">C:\Users\Public\VentexAIExports</code>.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-accent mb-2">Technical Specifications</h3>
                <p className="text-gray-300">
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
