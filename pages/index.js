import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AIBranding from '../components/AIBranding'

export default function Home() {
  return (
    <>
      <Head>
        <title>AI-Driven Brand — Starter</title>
        <meta name="description" content="Modernized UI/UX with AI-generated branding. Next.js + Tailwind starter." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-12">
          <section className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Modern website rebuilt with AI ✨</h1>
            <p className="text-lg text-slate-600 mb-8">Next.js + Tailwind template — integrated for AI branding, SEO, and mobile-first design.</p>
            <div className="space-y-8">
              <AIBranding />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 border rounded-lg">
                  <h3 className="font-semibold mb-2">Modern UI/UX</h3>
                  <p className="text-sm text-slate-600">Clean, responsive components inspired by current design trends.</p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="font-semibold mb-2">SEO & Performance</h3>
                  <p className="text-sm text-slate-600">Meta tags, semantic HTML, and image optimization ready.</p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="font-semibold mb-2">Headless CMS</h3>
                  <p className="text-sm text-slate-600">Connect to Strapi or Firebase with examples in `lib/`.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
