'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import OutfitBuilder from '@/components/OutfitBuilder'
import DripRating from '@/components/DripRating'
import WeeklyThemes from '@/components/WeeklyThemes'
import SearchEngine from '@/components/SearchEngine'
import Footer from '@/components/Footer'

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')

  return (
    <main className="min-h-screen bg-destiny-dark">
      <Header onSectionChange={setActiveSection} />
      
      {activeSection === 'hero' && <Hero onGetStarted={() => setActiveSection('builder')} />}
      {activeSection === 'builder' && <OutfitBuilder />}
      {activeSection === 'rating' && <DripRating />}
      {activeSection === 'themes' && <WeeklyThemes />}
      {activeSection === 'search' && <SearchEngine />}
      
      <Footer />
    </main>
  )
}
