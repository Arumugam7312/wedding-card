import HeroSection from '@/components/HeroSection'
import OurStory from '@/components/OurStory'
import WeddingEvents from '@/components/WeddingEvents'
import BlessingsVenue from '@/components/BlessingsVenue'
import Countdown from '@/components/Countdown'
import RSVP from '@/components/RSVP'
import Footer from '@/components/Footer'
import Petals from '@/components/Petals'
import MusicButton from '@/components/MusicButton'

export default function Home() {
  return (
    <main>
      {/* Ambient falling petals across entire site */}
      <Petals />

      {/* Curtain edge decorations */}
      <div className="curtain-left" />
      <div className="curtain-right" />

      {/* Music toggle */}
      <MusicButton />

      {/* Sections */}
      <HeroSection />
      <OurStory />
      <WeddingEvents />
      <Countdown />
      <BlessingsVenue />
      <RSVP />
      <Footer />
    </main>
  )
}
