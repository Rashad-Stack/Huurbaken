import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { TrustBadges } from '@/components/TrustBadges'
import { HowItWorks } from '@/components/HowItWorks'
import { LeadForm } from '@/components/LeadForm'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <TrustBadges />
        <HowItWorks />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}