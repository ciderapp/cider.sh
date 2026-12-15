<script setup lang="ts">
const description = 'How Cider Collective handles personal data.'

useSeoMeta({
  title: 'Cider Privacy Policy',
  description,
  ogTitle: 'Cider Privacy Policy',
  ogDescription: description,
})
</script>

<template>
  <LegalPage title="Privacy Policy" updated="6 December 2026">
    <p>
      Cider Collective ("Cider", "we", "us") operates cider.sh, our store, our apps, and related services. This page explains what personal data we collect and why.
    </p>
    <p>
      Music services you connect in the app (such as Apple Music) have their own privacy policies. This page does not cover what those companies collect.
    </p>
    <p>
      For Saki and other Cider Discord bots, see the <TextLink href="/legal/bot-privacy">Discord Bot Privacy Policy</TextLink>.
    </p>
    <h2 id="who-we-are">Who we are</h2>
    <p><strong>Controller:</strong> Cider Collective</p>
    <p>
      <strong>Contact:</strong> <TextLink href="mailto:support@cider.sh">support@cider.sh</TextLink>
    </p>
    <p>
      <strong>Website:</strong> <TextLink href="https://cider.sh" external>https://cider.sh</TextLink>
    </p>
    <h2 id="what-we-collect-and-why">What we collect and why</h2>
    <p>Depending on how you use Cider, we collect:</p>
    <ul>
      <li>
        <strong>Account information.</strong> Your email address and linked logins (email, Discord, itch.io, or Patreon) so you can sign in, keep your purchases, and download or activate Cider.
      </li>
      <li>
        <strong>Purchases and billing.</strong> Order details we need to complete a sale. Card numbers and billing details are handled by Stripe. We do not store full card numbers.
      </li>
      <li>
        <strong>Licenses and device activation.</strong> Information needed to issue a license, activate Cider on your devices, and deliver downloads and updates.
      </li>
      <li>
        <strong>Request data.</strong> IP address and country, used to serve the site, set regional pricing, and help prevent fraud.
      </li>
    </ul>
    <p>
      We use this data to provide the service, take payment, issue licenses, send transactional email, prevent abuse, and respond to you. We do not sell your data and we do not use it for advertising.
    </p>
    <h2 id="how-long-we-keep-it">How long we keep it</h2>
    <p>
      We keep account and purchase records while your account exists, or longer if the law requires it. Sign-in codes, checkout links, sessions, and similar short-lived data expire within minutes to a few months.
    </p>
    <h2 id="cookies">Cookies</h2>
    <p>
      This website uses a small number of cookies and similar storage to remember your language and theme. Our store uses cookies to keep you signed in and to check that checkout is started by a person. We do not use advertising cookies.
    </p>
    <h2 id="processors">Processors</h2>
    <p>We use these companies to run the service:</p>
    <ul>
      <li>
        <strong>Stripe:</strong> payments, billing, and tax.
      </li>
      <li>
        <strong>Cloudflare:</strong> hosting, bot checks at checkout, and request routing.
      </li>
      <li>
        <strong>Resend:</strong> transactional email (sign-in, purchases, gifts).
      </li>
      <li>
        <strong>Discord:</strong> optional sign-in and our community.
      </li>
      <li>
        <strong>itch.io:</strong> optional sign-in and some purchases.
      </li>
      <li>
        <strong>Patreon:</strong> optional sign-in and supporter checks.
      </li>
      <li>
        <strong>Google Cloud:</strong> hosting, file storage, and delivery of downloads and updates.
      </li>
      <li>
        <strong>GitHub:</strong> staff bug reports.
      </li>
      <li>
        <strong>Microsoft:</strong> Microsoft Store licenses.
      </li>
      <li>
        <strong>Apple:</strong> tokens the app needs to talk to Apple Music. Apple's own privacy policy applies to playback.
      </li>
    </ul>
    <h2 id="your-rights">Your rights</h2>
    <p>
      You can ask to see, correct, or delete personal data we hold, subject to law, including GDPR, CCPA (California), and LGPD (Brazil).
    </p>
    <p>
      Email <TextLink href="mailto:support@cider.sh">support@cider.sh</TextLink>. Include the email on your account, or your Discord user ID for bot data.
    </p>
    <p>
      We will need enough information to match the request to an account. We may refuse a request the law allows us to refuse (for example records we must keep for a paid license, fraud, or a legal duty). We do not charge a fee unless a request is excessive.
    </p>
    <p>
      California residents can ask what we collected in the last 12 months and ask for deletion, using the same contact.
    </p>
    <h2 id="changes">Changes</h2>
    <p>
      We will change the "Last updated" date when this page changes. Check this page for the current text. Where the law requires a new consent, we will ask for it.
    </p>
    <h2 id="related-documents">Related documents</h2>
    <ul>
      <li><TextLink href="/legal/bot-privacy">Discord Bot Privacy Policy</TextLink></li>
      <li><TextLink href="/legal/conduct">Code of Conduct</TextLink></li>
    </ul>
  </LegalPage>
</template>
