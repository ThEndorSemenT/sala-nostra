# Product

**Sala Nostra** ("our room") is an online meetings service built around getting everyone involved. It competes with Zoom, Microsoft Teams, Google Meet and tl;dv.

## Who does what

- **This repository:** the landing page and taking payments. No database.
- **Meeting platform:** built and run by a colleague. We don't control it.
- **After a sale:** we tell the colleague, who sets the client up.

## Website

The landing page is a static site: `docs/index.html` in English and `docs/pt.html` in European Portuguese, linked by an EN/PT toggle in the navbar. Any change to one page must be made to the other. Both load `docs/motion.css` and `docs/motion.js` for the scroll reveals and small animations (speaker moving round the hero meeting, vote bars filling, topic words cycling, the left-out line in the minutes being struck through). They are switched off for visitors who ask their system for reduced motion, and the page still reads fully without JavaScript. It is served by GitHub Pages from the `docs/` folder (the same setup as `service-radar-pages`). The notes in `docs/` are excluded from the Pages build by `docs/_config.yml`. The Rails app stays in the repository for payments later, but the landing page no longer needs it.

## Features

Confirm each with the colleague before advertising it. Everything below is on the landing page.

1. **Online meetings** with video and audio.
2. **[Introduction rounds](introduction-rounds.md):** large groups split into small ones and rotate until everyone has met. Scheduling the groups is the "social golfer problem".
3. **Topic prompts:** a word on screen helps people who don't know what to say.
4. **Voting:** any participant, not only the host, can propose something to vote on during the meeting, and everyone votes.
5. **Custom backgrounds**, including animated ones, chosen by the client.
6. **Recordings with [minutes](meeting-minutes.md)** that keep only what is useful to the team.

## Pricing

- Plans **start at €20 a month**. The page says "from €20" and gives no other prices yet.
- The first plan is capped at **100 meeting hours per client per month**. The cap is there so one paid account isn't shared between several people or teams.
- Larger plans: "talk to us" until prices are set.

To confirm: whether an hour is counted per meeting (clock time, however many join) or per participant, and what happens at the cap (blocked, warned or billed). The page assumes clock time and a warning, see [open questions](open-questions.md).

## Q&A on the landing page

The Q&A answers what a buyer asks before paying: what it is, whether guests must install anything, how rounds, prompts and voting work, how minutes treat sensitive talk, what the hour cap means, account sharing, payment, cancelling and data protection. Answers we can't confirm yet are worded cautiously and listed in [open questions](open-questions.md).
