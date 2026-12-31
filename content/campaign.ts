/**
 * Unstoppable Project campaign switch.
 *
 * `voteUrl` drives the homepage announcement, /unstoppable, its sitemap entry
 * and the campaign bio on /press. To take the campaign down, set the fallback
 * below to "" and redeploy.
 */
export const campaign = {
  voteUrl: process.env.NEXT_PUBLIC_UNSTOPPABLE_VOTE_URL ?? "https://unstoppable-project.org/2026/ryan-6db0",
  year: 2026,
};

export const campaignLive = campaign.voteUrl.length > 0;
