import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - Ventex AI</title>
        <meta name="description" content="Ventex AI Privacy Policy" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>

      <Header />

      <main className="bg-white-base min-h-screen py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <article className="max-w-none">
            <h1 className="text-4xl font-medium text-gray-900 mb-8">Privacy Policy</h1>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-600 mb-4">
                Ventex AI is designed to operate entirely locally on your machine. This privacy policy outlines our approach to data and privacy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Data Collection</h2>
              <p className="text-gray-600 mb-4">
                <span className="font-medium text-gray-900">Ventex AI does not collect, transmit, or store any of the following:</span>
              </p>
              <ul className="space-y-2 text-gray-600 ml-4 list-disc">
                <li>Text descriptions you enter for 3D generation</li>
                <li>Generated 3D models or geometry data</li>
                <li>Usage statistics or behavior patterns</li>
                <li>Machine or system information</li>
                <li>Any form of telemetry</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Local Execution</h2>
              <p className="text-gray-600 mb-4">
                All processing occurs on your local machine. No data is sent to remote servers except during the initial model download, which is required only once.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Model Download</h2>
              <p className="text-gray-600 mb-4">
                On first launch, Ventex AI downloads AI models necessary for 3D generation. This download is performed once and cached locally. The download URL and basic connection data may be logged by the distribution server, but no content is associated with your download beyond the request itself.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Your Responsibility</h2>
              <p className="text-gray-600 mb-4">
                Generated 3D models and any work created with Ventex AI are your responsibility. Ensure compliance with applicable laws, intellectual property rights, and organizational policies when creating and exporting models.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 mb-4">
                We may update this privacy policy to reflect changes in the product or legal requirements. Updates will be posted with a new effective date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Questions</h2>
              <p className="text-gray-600">
                For privacy-related questions, contact us through the official Ventex AI support channels.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  )
}
