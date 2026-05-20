import { CaseStudies } from '@/components/sections/CaseStudies';
import { CtaFinal } from '@/components/sections/CtaFinal';
import { Sectors } from '@/components/sections/Sectors';

export default function SectorsPage() {
  return (
    <main className="pt-20">
      <Sectors />
      <CaseStudies />
      <CtaFinal />
    </main>
  );
}
