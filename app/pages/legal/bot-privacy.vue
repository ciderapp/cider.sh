<script setup lang="ts">
const description = 'How Saki, Cider’s Discord support bot, handles your data.'

useSeoMeta({
  title: 'Cider Discord Bot Privacy Policy',
  description,
  ogTitle: 'Cider Discord Bot Privacy Policy',
  ogDescription: description,
})
</script>

<template>
  <LegalPage title="Discord Bot Privacy Policy" updated="6 December 2026">
    <p>
      This policy applies to Saki and related Cider Discord bots ("the Bot"), operated by Cider Collective (<TextLink href="https://cider.sh" external>cider.sh</TextLink>).
    </p>
    <p>
      Saki helps with Cider questions in our Discord servers and runs a few server tools (starboard, sticky roles, and basic safety checks).
    </p>
    <h2 id="what-we-collect-and-why">What we collect and why</h2>
    <ul>
      <li>
        <strong>Support questions.</strong> If you mention Saki, use <code>/ask</code>, or reply in a Saki support thread, we process your question, any images you attach, and related Discord IDs so we can answer you. Answers are written by a language model hosted on computers Cider controls. That model is used only to answer your question. We do not use your messages to train models, and we do not send support questions to outside AI companies.
      </li>
      <li>
        <strong>Server tools.</strong> For starboard, sticky roles, and safety checks, we may store Discord IDs, role IDs, and server settings. Starred message text is copied into a Discord channel. We do not keep a general archive of chat.
      </li>
      <li>
        <strong>Command logs.</strong> We may log the command name and your Discord user ID when you use a bot command.
      </li>
    </ul>
    <p>We do not sell, rent, or trade your data.</p>
    <h2 id="how-long-we-keep-it">How long we keep it</h2>
    <p>
      Support conversations are deleted 30 days after last activity. Sticky-role copies for people who have left are deleted after 30 days. You can clear some bot records with <code>/deleteactivity</code>. That command does not delete support conversations.
    </p>
    <h2 id="who-we-share-data-with">Who we share data with</h2>
    <ul>
      <li><strong>Discord:</strong> the platform the bot runs on.</li>
      <li><strong>GitHub:</strong> if staff file a bug report from a support thread.</li>
    </ul>
    <h2 id="your-rights">Your rights</h2>
    <p>
      Under privacy laws such as GDPR and CCPA, and under Discord's rules, you can ask to see, correct, or delete personal data tied to your Discord account.
    </p>
    <p>
      Email <TextLink href="mailto:support@cider.sh">support@cider.sh</TextLink> with the subject <code>Discord Data Deletion Request - [Your Discord User ID]</code>, or open a ticket in the <TextLink href="https://discord.gg/applemusic" external>Cider Collective Discord</TextLink>.
    </p>
    <h2 id="changes">Changes</h2>
    <p>
      We will change the "Last updated" date when this page changes. Check this page for the current text.
    </p>
    <h2 id="contact">Contact</h2>
    <ul>
      <li>
        <strong>Support:</strong> <TextLink href="mailto:support@cider.sh">support@cider.sh</TextLink>
      </li>
      <li>
        <strong>This policy:</strong> <TextLink href="https://cider.sh/legal/bot-privacy" external>https://cider.sh/legal/bot-privacy</TextLink>
      </li>
      <li>
        <strong>Community Discord:</strong> <TextLink href="https://discord.gg/applemusic" external>https://discord.gg/applemusic</TextLink>
      </li>
    </ul>
  </LegalPage>
</template>
