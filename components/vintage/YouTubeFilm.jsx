'use client';

import Image from 'next/image';
import { useState } from 'react';

/* YouTube-Film mit Zwei-Klick-Loesung (Nevio 22.12.2026). Bis zum Klick
   zeigt die Seite nur unser eigenes Vorschaubild, YouTube wird erst danach
   geladen (youtube-nocookie, stumm). So bleibt die Seite ohne Verbindung zu
   Dritten, wie es in der Datenschutzerklaerung steht. */

export default function YouTubeFilm({ id, titel, poster }) {
  const [an, setAn] = useState(false);

  return (
    <div className="ytf">
      {an ? (
        <iframe
          className="ytf-rahmen"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&rel=0&playsinline=1&modestbranding=1`}
          title={titel}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="ytf-start" onClick={() => setAn(true)} aria-label={`${titel} abspielen`}>
          <Image src={poster} alt="" fill sizes="(max-width: 1100px) 92vw, 1040px" quality={80} className="ytf-bild" />
          <span className="ytf-knopf" aria-hidden="true" />
          <span className="ytf-hinweis">Beim Abspielen wird YouTube geladen</span>
        </button>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .ytf { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #0d0b07; }
        .ytf-rahmen { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .ytf-start { position: absolute; inset: 0; padding: 0; border: 0; cursor: pointer; background: none; color: #fff; }
        .ytf-bild { object-fit: cover; transition: transform 1.2s cubic-bezier(.22, 1, .36, 1), filter .6s ease; }
        .ytf-start::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(0, 0, 0, .05), rgba(0, 0, 0, .45)); pointer-events: none; }
        /* Runder Knopf mit Doppelrand wie die Anfrage-Knoepfe, darin ein Dreieck */
        .ytf-knopf {
          position: absolute; left: 50%; top: 50%; z-index: 1; width: clamp(64px, 7vw, 92px); aspect-ratio: 1; translate: -50% -50%;
          border-radius: 50%; border: 1px solid rgba(255, 255, 255, .85); box-shadow: inset 0 0 0 4px transparent, inset 0 0 0 5px rgba(255, 255, 255, .45);
          background: rgba(20, 16, 10, .28); backdrop-filter: blur(2px); transition: transform .5s cubic-bezier(.22, 1, .36, 1), background-color .4s ease;
        }
        .ytf-knopf::before {
          content: ''; position: absolute; left: 54%; top: 50%; translate: -50% -50%;
          border-style: solid; border-width: 11px 0 11px 18px; border-color: transparent transparent transparent #fff;
        }
        .ytf-hinweis {
          position: absolute; left: 0; right: 0; bottom: 14px; z-index: 1; text-align: center;
          font-family: var(--font-text), system-ui, sans-serif; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: rgba(255, 255, 255, .7);
          text-shadow: 0 1px 3px rgba(0, 0, 0, .6);
        }
        @media (hover: hover) {
          .ytf-start:hover .ytf-bild { transform: scale(1.03); }
          .ytf-start:hover .ytf-knopf { transform: scale(1.08); background-color: rgba(20, 16, 10, .45); }
        }
        .ytf-start:focus-visible { outline: 2px solid #fff; outline-offset: -6px; }
        @media (prefers-reduced-motion: reduce) { .ytf-bild, .ytf-knopf { transition: none; } }
      ` }} />
    </div>
  );
}
