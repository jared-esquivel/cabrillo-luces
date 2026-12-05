import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { Hero } from '../components/sections/Hero'
import { MeetingSection } from '../components/sections/MeetingSection'
import { FamiliaSection } from '../components/sections/FamiliaSection'
import { FeaturedEvents } from '../components/sections/FeaturedEvents'
import { ImpactSection } from '../components/sections/ImpactSection'
import { PastExperiences } from '../components/sections/PastExperiences'
import { JoinSection } from '../components/sections/JoinSection'

export default function Home() {
  useDocumentMeta({
    description:
      'LUCES — Latinx United at Cabrillo in Engineering & Science — is a SHPE collegiate chapter at Cabrillo College. Community. Innovation. Opportunity.',
  })

  return (
    <>
      <Hero />
      <MeetingSection />
      <FamiliaSection />
      <WaveDivider top="var(--luces-white)" bottom="var(--luces-blue)" variant="b" accent="var(--luces-orange)" />
      <FeaturedEvents />
      <WaveDivider top="var(--luces-blue)" bottom="var(--luces-orange)" variant="c" flip />
      <ImpactSection />
      <WaveDivider top="var(--luces-orange)" bottom="var(--luces-white)" variant="a" />
      <PastExperiences />
      <WaveDivider top="var(--luces-white)" bottom="var(--luces-teal)" variant="b" flip accent="var(--luces-teal)" />
      <JoinSection />
    </>
  )
}
