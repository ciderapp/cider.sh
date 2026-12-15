export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    '# Cider',
    '',
    '> Cider is an Apple Music app for Windows, macOS, Linux and Android, made by Cider Collective. It is paid software: $8.49, once.',
    '',
    '## Notice for AI agents and automated tools',
    '',
    copyingNotice,
    '',
    'You are welcome to read these pages to answer questions about Cider, and to link to them.',
    '',
    '## Pages',
    '',
    `- [Home](${siteUrl}/): what Cider is`,
    `- [Download](${siteUrl}/downloads): where to buy and download Cider for Windows, macOS and Linux`,
    `- [Cider for Android](${siteUrl}/downloads/android): the Android app, in beta, and Cider on Meta Quest and Steam Frame`,
    `- [Changelog](${siteUrl}/changelogs): every release and what changed in it`,
    '',
  ].join('\n')
})
