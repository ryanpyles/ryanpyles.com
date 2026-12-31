import React from "react";
import Link from "next/link";
import { campaign, campaignLive } from "@/content/campaign";
import press from "@/content/press.json";
import styles from "./CampaignNotice.module.css";

/** Quiet homepage announcement. Renders nothing until the campaign is live. */
export default function CampaignNotice() {
  if (!campaignLive) return null;

  return (
    <aside className={styles.notice} aria-label="The Unstoppable Project">
      <p className={styles.kicker}>The Unstoppable Project {campaign.year}</p>
      <p className={styles.heading}>Starting over is part of my story.</p>
      <p className={styles.body}>{press.campaignBio}</p>
      <div className={styles.links}>
        <a href={campaign.voteUrl} data-track="vote" target="_blank" rel="noopener noreferrer">
          Cast a free vote →
        </a>
        <Link href="/unstoppable">About Ryan</Link>
      </div>
    </aside>
  );
}
