import { Contact } from '@/components/sections/Contact';
import { Process } from '@/components/sections/Process';
import { Services } from '@/components/sections/Services';

export default function ServicesPage() {
  return (
    <main className="pt-20">
      <Services />
      <Process />
      <Contact />
    </main>
  );
}
