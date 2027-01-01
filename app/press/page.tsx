import React from "react";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import Section from "@/components/Section";
import PageHeader from "@/components/PageHeader";
import CopyButton from "@/components/CopyButton";
import Portrait from "@/components/Portrait";
import { Ae } from "@/components/Ae";
import Link from "next/link";
import press from "@/content/press.json";
import { campaignLive } from "@/content/campaign";
import { buildPageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Press",
  description:
    "Press and media information for Ryan J. Pyles — bios, book information, and contact for interviews, reviews, and speaking inquiries.",
  path: "/press",
});

const PHOTOS = [
  { file: "ryan-pyles-headshot.jpg", aspect: "2 / 3", caption: "Headshot. Retouched.", size: "1024 × 1536", alt: "Ryan J. Pyles in a dark jacket and open white shirt against a charcoal backdrop." },
  { file: "ryan-pyles-black-and-white.jpg", aspect: "1199 / 1312", caption: "Author photo, black and white. Retouched.", size: "1199 × 1312", alt: "Black and white portrait of Ryan J. Pyles in a dark knit sweater." },
  { file: "ryan-pyles-casual.jpg", aspect: "2 / 3", caption: "Casual, outdoors. Retouched.", size: "1024 × 1536", alt: "Ryan J. Pyles seated outdoors in a cream sweater." },
];

const LONG_BIO = press.longBio.join("\n\n");

export default function PressPage() {
  return (
    <SiteLayout>
      <Section narrow>
        <PageHeader
          kicker="Media & press kit"
          title="Press"
          intro="For interviews, reviews, author features, and speaking inquiries."
        />

        <div className={styles.body}>
          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>Downloads</h2>
            <a className={styles.download} href="/press/ryan-pyles-media-kit.pdf" download>
              Media kit — PDF ↓
            </a>
            <a className={styles.download} href="/press/ryan-pyles-media-kit.zip" download>
              Media kit with photos, covers and logo — ZIP ↓
            </a>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionLabel}>Short Bio</h2>
              <CopyButton text={press.shortBio} label="Copy bio" />
            </div>
            <p>{press.shortBio}</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionLabel}>Long Bio</h2>
              <CopyButton text={LONG_BIO} label="Copy bio" />
            </div>
            {press.longBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          {campaignLive && (
            <section className={styles.section}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionLabel}>Campaign Bio</h2>
                <CopyButton text={press.campaignBio} label="Copy bio" />
              </div>
              <p>{press.campaignBio}</p>
              <Link className={styles.download} href="/unstoppable">
                The Unstoppable Project →
              </Link>
            </section>
          )}

          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>One person, three names</h2>
            <ul className={styles.availableList}>
              {press.names.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}</strong>: {n.role}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>Interview topics</h2>
            <ul className={styles.availableList}>
              {press.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>Press Photos</h2>
            <p className={styles.photoNote}>Cleared for editorial use with credit.</p>
            {PHOTOS.map((p) => (
              <div className={styles.photo} key={p.file}>
                <Portrait
                  src={`/images/portraits/${p.file}`}
                  alt={p.alt}
                  caption={p.caption}
                  aspect={p.aspect}
                  sizes="(max-width: 760px) 100vw, 340px"
                />
                <a className={styles.download} href={`/images/portraits/${p.file}`} download={p.file}>
                  Download — JPG, {p.size} px ↓
                </a>
              </div>
            ))}
            <p className={styles.credit}>
              Credit line: <span>Courtesy of Ryan J. Pyles / FORM<Ae />TRIX.</span>
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>Books</h2>
            <ul className={styles.bookList}>
              {press.books.map((b) => (
                <li key={b.slug}>
                  <a className={styles.bookTitle} href={b.url} target="_blank" rel="noopener noreferrer">
                    {b.title}
                  </a>
                  <span className={styles.bookMeta}>
                    Elian Voigt · FORM<Ae />TRIX{b.isbn ? ` · ISBN ${b.isbn}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              <em>Liminal 18:17</em> is forthcoming, with advance reader copies available.
            </p>
            <a className={styles.download} href="mailto:me@ryanpyles.com?subject=Advance%20copy%20request%3A%20Liminal%2018%3A17">
              Request an advance copy →
            </a>
            <a className={styles.download} href={press.authorPage} target="_blank" rel="noopener noreferrer">
              Elian Voigt on Amazon →
            </a>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionLabel}>Available for</h2>
            <ul className={styles.availableList}>
              <li>Interviews — print, podcast, radio</li>
              <li>Reviews and advance reader copies</li>
              <li>Author events and readings</li>
              <li>Speaking: experimental fiction, constraint-based writing, language and systems, AI and narrative</li>
              <li>Guest essays and contributed writing</li>
            </ul>
          </section>

          <section className={styles.contact}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionLabel}>Press Contact</h2>
              <CopyButton text="me@ryanpyles.com" label="Copy email" />
            </div>
            <a href="mailto:me@ryanpyles.com?subject=Press inquiry" className={styles.email}>
              me@ryanpyles.com
            </a>
            <p className={styles.contactNote}>
              Include &ldquo;Press&rdquo; in the subject line. Response time is
              typically two business days.
            </p>
          </section>
        </div>
      </Section>
    </SiteLayout>
  );
}
