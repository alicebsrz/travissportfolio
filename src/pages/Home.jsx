import Hero from '../components/Hero'
import ProcessesSection from '../components/ProcessesSection'
import HowWeWork from '../components/HowWeWork'
import MSAFeature from '../components/MSAFeature'
import AreasOfExpertise from '../components/AreasOfExpertise'
import CTASection from '../components/CTASection'

export default function Home() {
  return (
    <div className="bg-gray-50">
      <Hero />
      <ProcessesSection />
      {/* 2. Adicionar aqui, entre Processos e Como Atuamos */}
      <MSAFeature />
      <HowWeWork />
      <AreasOfExpertise />
      <CTASection />
      
      {/* Footer vem aqui no próximo passo */}
    </div>
  )
}