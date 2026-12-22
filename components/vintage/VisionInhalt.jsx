'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Titel from './Titel';
import YouTubeFilm from './YouTubeFilm';
import { momente, seiteVision as s } from '@/content/texte';

/* Vision. Board: "Vielleicht Platzhalter fuer ein Video, das da
   reinkommt, und unten beim Moodboard Bilder, die wir schon haben. Ich
   gebe dir dann nochmal genau welche." Vorbild: Emma & Liam mit
   Moodboard-Collage.

   Oben: Video-Platz im Passepartout auf Oliv (klar als Platzhalter
   markiert). Unten: Collage aus sich ueberlappenden, leicht gedrehten
   Fotos, die beim Scrollen leicht gegeneinander wandern. Die Auswahl ist
   vorlaeufig, bis Danilo die Bilder nennt. */

const COLLAGE = [
  { l: 4, o: 8, b: 26, d: -5, t: -40 },
  { l: 26, o: 30, b: 22, d: 4, t: 50 },
  { l: 45, o: 2, b: 24, d: -2, t: -60 },
  { l: 64, o: 26, b: 22, d: 6, t: 40 },
  { l: 80, o: 6, b: 17, d: -4, t: -30 },
];

function CollageFoto({ bild, lage, p }) {
  const y = useTransform(p, [0, 1], [lage.t, -lage.t]);
  return (
    <motion.figure className="moodboard-foto" style={{ left: `${lage.l}%`, top: `${lage.o}%`, width: `${lage.b}%`, rotate: lage.d, y }}>
      <div className="moodboard-abzug" style={{ aspectRatio: '2 / 3' }}>
        <Image src={bild.src} alt={bild.alt} width={bild.b} height={bild.h} sizes="(max-width: 760px) 45vw, 26vw" quality={80} />
      </div>
    </motion.figure>
  );
}

/* Der Trichter braucht eine Hoehe, bei der der Text genau unten an der
   Gegenlichtblende endet. Die Hoehe veraendert die Schraege und damit den
   Umbruch, deshalb per Binaersuche die kleinste passende Hoehe suchen. */
function useTrichter(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const passen = () => {
      if (getComputedStyle(el.querySelector('.trichter-l')).display === 'none') { el.style.height = ''; return; }
      const letzter = el.querySelector('p:last-of-type');
      let lo = 120, hi = 1400;
      while (hi - lo > 2) {
        const mitte = (lo + hi) >> 1;
        el.style.height = `${mitte}px`;
        const ende = letzter.getBoundingClientRect().bottom - el.getBoundingClientRect().top;
        if (ende <= mitte) hi = mitte; else lo = mitte;
      }
      el.style.height = `${hi}px`;
    };
    passen();
    document.fonts?.ready.then(passen);
    window.addEventListener('resize', passen);
    return () => window.removeEventListener('resize', passen);
  }, [ref]);
}

export default function VisionInhalt() {
  const ref = useRef(null);
  const trichter = useRef(null);
  useTrichter(trichter);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Moodboard: drei Bilder wie auf der Startseite, dazu zwei eigene statt
  // Schleier am Fluegel und Perlenschleier (Nevio 24.11.2026)
  const bilder = [
    ...momente.bilder.slice(1, 4),
    { src: '/images/braut-strauss-oben.jpg', alt: 'Braut blickt lachend über ihren Brautstrauß nach oben', b: 1333, h: 2000 },
    { src: '/images/braeutigam-anstecker.jpg', alt: 'Bräutigam mit Stehkragen und Blumenanstecker', b: 1333, h: 2000 },
  ];

  return (
    <>
      {/* Kopf und Team liegen auf EINER dunklen Flaeche, keine Naht dazwischen (Nevio 26.10.2026) */}
      <div className="v-nacht vision-flaeche">
      <section className="vision-kopf" data-dunkler-kopf="flaeche">
        <div className="v-bahn">
          <p className="v-label vision-label">{s.label}</p>
          <Titel text={s.titel} als="h1" className="v-titel vision-titel" />
          <div className="vision-film">
            <div className="v-rahmen vision-video">
              <YouTubeFilm id={s.video.id} titel={s.video.titel} poster={s.video.poster} />
            </div>
            <p className="vision-notiz">{s.video.notiz} <Link href="/anfrage" className="vision-notiz-link">Anfrage</Link></p>
          </div>
          <p className="vision-video-unter">{s.video.unter}</p>
        </div>
      </section>

      {/* Vision als Anzeige: schmale Spalte im Blocksatz, die aus dem Objektiv einer
          Vintage-Kamera kommt (Nevio 26.10.2026, Vorbild alte Leica-Anzeige
          "a shade of difference"). Kamera: Figma-KI, ohne Marke, Magenta freigestellt. */}
      <section className="v-abschnitt vision-team-flaeche">
        <div className="vision-anzeige">
          <div className="vision-spalte">
            <p className="v-zeile">{s.spalteZeile}</p>
            <Titel text={s.spalteTitel} className="v-titel vision-spalte-titel" />
            {/* Trichter: zwei schraege Floats (shape-outside) lassen den Text nach unten
                bis auf die Breite der Gegenlichtblende zulaufen, wie ein Lichtkegel */}
            <div ref={trichter} className="vision-trichter">
              <span className="trichter-l" aria-hidden="true" />
              <span className="trichter-r" aria-hidden="true" />
              {s.absaetze.map((x) => <p key={x.slice(0, 20)} className="vision-spalte-text">{x}</p>)}
            </div>
          </div>
          <div className="vision-kamera">
            <Image src="/images/vintage/kamera.png" alt="" width={1024} height={1024} sizes="(max-width: 760px) 84vw, 480px" quality={85} />
          </div>
        </div>
      </section>
      </div>

      <section ref={ref} className="v-abschnitt v-papier moodboard">
        <span className="v-riss" aria-hidden="true" />
        <div className="v-bahn">
          <p className="moodboard-schrift v-schrift">{s.moodboardZeile}</p>
          <div className="moodboard-buehne">
            {bilder.map((b, i) => <CollageFoto key={b.src} bild={b} lage={COLLAGE[i]} p={scrollYProgress} />)}
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .vision-kopf { padding: calc(var(--v-kopf) + clamp(48px, 7vw, 100px)) 0 clamp(120px, 14vw, 200px); text-align: center; }
        .vision-label { margin: 0 0 20px; color: color-mix(in srgb, var(--ton) 75%, transparent); }
        .vision-titel { font-size: var(--v-titel); margin-bottom: clamp(40px, 5vw, 72px); }
        .vision-film { position: relative; max-width: 1040px; margin-inline: auto; }
        .vision-video { max-width: 1040px; margin-inline: auto; }
        .vision-video .ytf { box-shadow: 0 30px 60px -28px rgba(0, 0, 0, .8); }
        /* Notizzettel mit Klebestreifen, unten rechts ueber den Rahmen geklebt
           (wie die Karteikarte auf der Startseite) */
        .vision-notiz {
          position: absolute; right: clamp(-28px, -2vw, -12px); bottom: clamp(-48px, -4vw, -28px); z-index: 3; margin: 0;
          width: clamp(220px, 21vw, 270px); padding: 22px 20px 16px; rotate: 2.5deg; text-align: left;
          background: #FBF8F1; box-shadow: 0 16px 28px -12px rgba(0, 0, 0, .55), 0 2px 5px rgba(0, 0, 0, .2);
          font-family: var(--font-maschine), ui-monospace, monospace; font-size: 13.5px; line-height: 1.55; color: var(--tinte);
        }
        .vision-notiz::before {
          content: ''; position: absolute; left: 50%; top: -11px; width: 78px; height: 22px; translate: -50% 0; rotate: -4deg;
          background: rgba(222, 210, 182, .8); box-shadow: 0 1px 2px rgba(46, 43, 34, .15);
        }
        .vision-notiz-link { display: inline-block; margin-top: 6px; font-family: var(--font-text), system-ui, sans-serif; font-size: 11.5px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--tinte); text-decoration: underline; text-underline-offset: 3px; }
        @media (max-width: 760px) {
          .vision-notiz { position: relative; right: auto; bottom: auto; width: auto; max-width: 330px; margin: 22px auto 0; rotate: 1deg; text-align: center; }
        }
        .vision-video-unter { margin: clamp(30px, 3vw, 42px) 0 0; font-family: var(--font-text), system-ui, sans-serif; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; color: color-mix(in srgb, var(--ton) 65%, transparent); }
        /* Anzeige: Spaltenbreite = Breite der Gegenlichtblende, die Spalte sitzt auf dem Objektiv */
        .vision-team-flaeche.v-abschnitt { padding-bottom: clamp(40px, 5vw, 72px); }
        .vision-anzeige { --kamera: min(84vw, 480px); display: flex; flex-direction: column; align-items: center; }
        .vision-spalte { position: relative; z-index: 1; width: min(92vw, 580px); text-align: center; }
        .vision-trichter { --unten: calc(var(--kamera) * .5); height: 420px; }
        .trichter-l, .trichter-r { width: calc((100% - var(--unten)) / 2); height: 100%; }
        .trichter-l { float: left; shape-outside: polygon(0 0, 0 100%, 100% 100%); }
        .trichter-r { float: right; shape-outside: polygon(100% 0, 100% 100%, 0 100%); }
        .vision-spalte .v-zeile { margin-bottom: 10px; }
        .vision-spalte-titel { font-size: var(--v-h2); line-height: 1.12; margin-bottom: 14px; text-wrap: balance; }
        .vision-spalte-text { margin: 0; font-family: var(--font-text), system-ui, sans-serif; font-size: 15.5px; line-height: 1.55; text-align: justify; text-align-last: center; hyphens: auto; -webkit-hyphens: auto; color: color-mix(in srgb, var(--ton) 88%, transparent); }
        .vision-spalte-text + .vision-spalte-text { margin-top: 10px; }
        .vision-kamera { width: var(--kamera); margin-top: calc(var(--kamera) * -.145); }
        .vision-kamera img { width: 100%; height: auto; display: block; filter: drop-shadow(0 24px 30px rgba(10, 8, 4, .5)); }
        .moodboard-abzug { overflow: hidden; box-shadow: 0 14px 30px -10px rgba(20, 21, 23, .45), 0 2px 6px rgba(20, 21, 23, .18); }
        .moodboard-schrift { text-align: center; margin: 0 0 clamp(16px, 2vw, 28px); padding-top: .15em; font-size: clamp(42px, 4.6vw, 72px); line-height: 1; color: var(--ton); }
        .moodboard-buehne { position: relative; height: clamp(300px, 30vw, 440px); max-width: 980px; margin-inline: auto; }
        .moodboard-foto { position: absolute; margin: 0; will-change: transform; }
        .moodboard-foto img { width: 100%; height: 100%; object-fit: cover; }
        @media (max-width: 760px) {
          .vision-trichter { height: auto; }
          .trichter-l, .trichter-r { display: none; }
          .moodboard-buehne { height: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .moodboard-foto { position: relative; left: auto !important; top: auto !important; width: auto !important; }
        }
      ` }} />
    </>
  );
}
