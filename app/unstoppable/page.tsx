import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import Section from "@/components/Section";
import PageHeader from "@/components/PageHeader";
import { buildPageMetadata } from "@/lib/metadata";
import { campaign, campaignLive } from "@/content/campaign";
import press from "@/content/press.json";
import styles from "./page.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "The Unstoppable Project",
  description: press.campaignBio,
  path: "/unstoppable",
  ogImage: "/og/unstoppable.jpg",
});

export default function UnstoppablePage() {
  if (!campaignLive) notFound();

  return (
    <SiteLayout>
      <Section narrow>
        <PageHeader
          kicker={`The Unstoppable Project ${campaign.year}`}
          title="Starting over is part of my story"
          intro={press.campaignBio}
        />
        <div className={styles.body}>
          <a className={styles.vote} href={campaign.voteUrl} data-track="vote" target="_blank" rel="noopener noreferrer">
            Cast a free vote →
          </a>
          <p className={styles.note}>
            Voting happens on the Unstoppable Project website, which sets the rules and dates.
          </p>

          <h2>About me</h2>
          {press.longBio.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <h2>After you vote</h2>
          <ul>
            <li><a href="https://www.elianvoigt.com" data-track="campaign-books">Read the fiction I publish as Elian Voigt</a></li>
            <li><a href={press.authorPage} data-track="retailer">Find the books on Amazon</a></li>
            <li><Link href="/projects">See the software I build</Link></li>
            <li><a href="https://www.formaetrix.com" data-track="campaign-studio">Work with my studio, FORMÆTRIX</a></li>
            <li><Link href="/press">Press and media kit</Link></li>
          </ul>
        </div>
      </Section>
    </SiteLayout>
  );
}
