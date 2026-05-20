import { About } from '@/components/sections/About';
import { CtaFinal } from '@/components/sections/CtaFinal';
import { Numbers } from '@/components/sections/Numbers';

export default function AboutPage() {
  return (
    <main className="pt-20">
      <About />
      <Numbers />
      <CtaFinal />
    </main>
  );
}
