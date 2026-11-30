// The current Apache StreamPipes release, used by the download page, the homepage and the use-case pages.
// On a new release also update: softwareVersion and the docs version labels in docusaurus.config.js,
// the commands in docs/02_quick-start-guide.md, the note in docs/01_overview.md and the archetype
// versions in docs/05_how-to-custom-*.md.
export const RELEASE = {version: '0.99.0', date: '30 November 2026'};

// Banner at the top of the homepage. Set to null to remove it.
export const ANNOUNCEMENT: {label: string; text: string; link: string; to: string} | null = {
  label: 'New release',
  text: `Apache StreamPipes ${RELEASE.version} is out, with a harmonized UI, datasets as a first-class view, a NATS transport mode for extension services and a one-container demo.`,
  link: 'Read the announcement',
  to: '/blog/2026/11/30/release-099/',
};
