# Using the Gold Rank Games CMS

## Roles

**Administrator**: manages editors, content and configuration. **Editor**: manages content and media without admin account privileges. **Player**: signs up using `/account/register` and **never** receives CMS access.

The first admin is created by the one-time command `npm run cms:bootstrap` with bootstrap environment credentials. No default admin password is shipped in Git.

## Create a game

1. Sign in at `/admin` with staff credentials.
2. Open **Games → Create New**.
3. Supply title, unique slug, summary, genre and development status.
4. Add official artwork, screenshot gallery, platforms and optional official/download/community links.
5. Save a draft until approved; publish when the page is ready.
6. Open `/games/[slug]` to check public presentation.

## Publish news

1. Open **News & updates**.
2. Add title, excerpt, cover, body and category.
3. Review `publishedAt` and SEO description.
4. Publish. Drafts are not publicly indexed.

## Pages, careers, social

- **Site pages:** CMS-controlled `about`, `privacy`, and `terms` pages when published. This allows legal copy to be updated without code changes.
- **Careers:** publish real roles; don't advertise openings unless approved.
- **Site settings:** update official social URLs and studio contact details. Blank URLs won't appear in the public community list.
- **Contact inquiries:** private CMS collection for staff follow-up.

## Media

Production uploads must use persistent Blob storage. If Blob configuration is absent, do not rely on temporary hosting filesystem. Use alt text. Keep published imagery optimized and properly licensed.

## Editorial review

Review preview, mobile layout, accessibility, alt text, correctness, spelling, links, and final approval before changing a draft to published. Don't invent release dates, player stats, staff identities or platform availability.

## Gold Rank IDs

Visitors can request accounts under `/account/register`, once the environment has been configured and registration is approved. Verified emails are required. Members are separate from staff accounts.


## 2026 game-publisher redesign: publishing workflow

The public site now puts the **game collection first**. As soon as approved games are published with artwork, the full-width showcase and /games library populate automatically.

1. Open **Games** in the Payload admin.
2. Add the approved title, truthful development status, genre, summary, platform list and official game artwork.
3. Mark `featured` for titles to lead the homepage carousel.
4. Publish only after the studio approves names, artwork and release claims.
5. Repeat for other games. Posters display as real game artwork; the site never pulls private repository assets automatically.

To update **mission and vision**, open **Site settings → Studio mission & vision**. Both sections appear prominently on the homepage and the Studio page. Starting wording is proposed editorial copy and should be approved or replaced by the company.

To update the **newsroom**, publish real News & updates records with a suitable official image. The newest story leads the homepage and the /news listing. Do not create imaginary launch announcements.

**Publishing boundary:** some owner-authored game repositories are private. The studio's public website will not expose their source assets, artwork, or game announcements until content is deliberately approved for publication.
