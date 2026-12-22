import VisionInhalt from '@/components/vintage/VisionInhalt';
import Fuss from '@/components/vintage/Fuss';
import WhatsApp from '@/components/WhatsApp';
import { seiteVision as s } from '@/content/texte';

/* Vision als eigene Seite (Board). Oben der Film von Celine & Alex
   (YouTube, Zwei-Klick-Loesung in YouTubeFilm.jsx), dazu ein VideoObject
   fuer Google (Nevio 22.12.2026). */

const v = s.video;
const videoLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: v.titel,
  description: v.beschreibung,
  thumbnailUrl: `https://amoriva-films.de${v.poster}`,
  uploadDate: v.hochgeladen,
  duration: v.dauer,
  embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  url: 'https://amoriva-films.de/vision',
  publisher: { '@type': 'Organization', name: 'Amoriva Films', url: 'https://amoriva-films.de' },
};

export const metadata = {
  title: s.meta.titel,
  description: s.meta.text,
  alternates: { canonical: 'https://amoriva-films.de/vision' },
};

export default function Vision() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />
      <main>
        <VisionInhalt />
      </main>
      <Fuss />
      <WhatsApp />
    </>
  );
}
