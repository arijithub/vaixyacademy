import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import {
  BootcampSection,
  CTASection,
  FeaturedCourses,
  HeroSection,
  LMSPreview,
  ReferralRewards,
  Testimonials,
  WhyChooseUs,
} from './components/HomepageSections.jsx'
import './App.css'

function App() {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [installMessage, setInstallMessage] = useState('')

  useEffect(() => {
    function handleInstallPrompt(event) {
      event.preventDefault()
      setInstallPrompt(event)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
  }, [])

  async function handleInstall() {
    if (!installPrompt) {
      setInstallMessage('Use your browser menu to add VAIXY Academy to your home screen.')
      return
    }

    await installPrompt.prompt()
    setInstallPrompt(null)
    setInstallMessage('')
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturedCourses />
        <BootcampSection />
        <WhyChooseUs />
        <LMSPreview />
        <ReferralRewards />
        <Testimonials />
        <CTASection />
      </main>
      <Footer onInstall={handleInstall} installMessage={installMessage} />
    </>
  )
}

export default App
