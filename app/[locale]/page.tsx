import { About } from '@/components/sections/About';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Contact } from '@/components/sections/Contact';
import { CtaFinal } from '@/components/sections/CtaFinal';
import { Hero } from '@/components/sections/Hero';
import { Numbers } from '@/components/sections/Numbers';
import { Process } from '@/components/sections/Process';
import { ProductsPreview } from '@/components/sections/ProductsPreview';
import { Sectors } from '@/components/sections/Sectors';
import { Services } from '@/components/sections/Services';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Sectors />
      <Process />
      <ProductsPreview />
      <CaseStudies />
      <Numbers />
      <CtaFinal />
      <Contact />
    </main>
  );
}
