/**
 * Unstoppable Project campaign switch.
 *
 * Everything campaign-related stays hidden until `voteUrl` is set: the
 * homepage announcement, /unstoppable (404), the sitemap entry and the
 * campaign bio on /press. Paste the profile URL from unstoppable-project.org
 * to go live; clear it to take the campaign down.
 */
export const campaign = {
  voteUrl: process.env.NEXT_PUBLIC_UNSTOPPABLE_VOTE_URL ?? "",
  year: 2026,
};

export const campaignLive = campaign.voteUrl.length > 0;
