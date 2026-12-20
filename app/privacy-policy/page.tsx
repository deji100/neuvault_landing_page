"use client";

import Link from "next/link";
import {
  Activity,
  Bell,
  Bot,
  CalendarDays,
  Clock,
  Cloud,
  CreditCard,
  FileText,
  KeyRound,
  Plug,
  Lock,
  Mail,
  Mic,
  Server,
  Share2,
  Shield,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";

import { Bullets, Callout, Chip, Chips, LegalPage, MetaPill, Section, type TocItem } from "@/components/specific/legal/Legal";

const EFFECTIVE_DATE = "December 20, 2026";
const PRIVACY_EMAIL = "support@neuvault.app";

const toc: TocItem[] = [
  { id: "summary", label: "The short version" },
  { id: "on-device", label: "What stays on your device" },
  { id: "processing", label: "How processing works" },
  { id: "server-data", label: "What we keep on our servers" },
  { id: "reminders", label: "Reminders & notifications" },
  { id: "email-integrations", label: "Email accounts & Google user data" },
  { id: "imports", label: "Imports, recordings & other people" },
  { id: "ai-apps", label: "AI apps you connect" },
  { id: "providers", label: "Service providers" },
  { id: "backup", label: "Encrypted backup" },
  { id: "sign-in", label: "Sign-in & device security" },
  { id: "payments", label: "Subscriptions & payments" },
  { id: "communications", label: "Emails we send" },
  { id: "feedback-board", label: "Feedback board" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "website-analytics", label: "Optional website analytics" },
  { id: "staff-access", label: "Staff access" },
  { id: "retention", label: "How long we keep data" },
  { id: "account-deletion", label: "Deleting your account" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "security", label: "Security" },
  { id: "changes", label: "Changes & contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      action={{ href: "/privacy-and-backups", label: "Privacy, backups and imports, in plain words" }}
      lede={
        <>
          NeuVault keeps your documents, notes and recordings on your device. This policy explains exactly
          what is sent to our servers to process them, what we keep, for how long, and who helps us run the
          service. NeuVault is provided by NeuVault Technologies Limited.
        </>
      }
      meta={
        <>
          <MetaPill icon={CalendarDays}>Effective: {EFFECTIVE_DATE}</MetaPill>
          <MetaPill icon={Mail} href={`mailto:${PRIVACY_EMAIL}`}>
            {PRIVACY_EMAIL}
          </MetaPill>
          <MetaPill icon={Shield}>No ads • No tracking</MetaPill>
        </>
      }
      highlights={[
        { icon: FileText, label: "Your vault lives on your device" },
        { icon: Clock, label: "We don't keep your files: processed, then deleted automatically" },
        { icon: KeyRound, label: "Backups are sealed with a key only you hold" },
        { icon: Shield, label: "No advertising, no tracking, never sold" },
      ]}
      toc={toc}
      footnote="NeuVault — Your data. Your device. Your control."
    >
      <Section id="summary" title="1. The short version" icon={Shield}>
        <Bullets>
          <li>
            <strong>Your vault is stored on your device.</strong> Your documents, notes, recordings and the
            details NeuVault adds to them live in the app on your phone or computer.
          </li>
          <li>
            <strong>Some features need our servers.</strong> Reading a scan, writing a summary, transcribing a
            recording and answering Nova questions happen on our servers and with our service providers.
            NeuVault doesn&apos;t keep your files: the file is processed and then deleted automatically.
          </li>
          <li>
            <strong>We keep a small amount of account data</strong> so you can sign in, receive reminders and
            manage your subscription. Section 4 lists all of it.
          </li>
          <li>
            <strong>Backups are yours.</strong> They are sealed on your device with your Recovery Key, which we
            never receive, and saved wherever you choose. Our servers play no part in backing up or restoring.
          </li>
          <li>
            <strong>No ads, no tracking, no selling.</strong> We do not sell your data, use it for advertising,
            or use your content to train AI models.
          </li>
        </Bullets>
      </Section>

      <Section id="on-device" title="2. What stays on your device" icon={FileText}>
        <p>
          Your vault is stored locally in the NeuVault app: PDFs, Office files, scans, images, notes, voice notes
          and meeting recordings, along with their titles, summaries, tags, groups, links and reminders. Search runs
          on your device and works offline.
        </p>
        <Callout>
          <p>
            <strong>Important:</strong> because your vault lives on your device, removing the app or losing the
            device without a backup can permanently lose your vault. We cannot restore it for you.
          </p>
        </Callout>
      </Section>

      <Section id="processing" title="3. How processing works" icon={Bot}>
        <p>
          When you add something to NeuVault, it is sent securely to our servers so it can be understood and
          organized. Depending on what you add and the features you use, this can include:
        </p>
        <Bullets>
          <li>
            <strong>Organizing a document, scan, image or note:</strong> the file, or the text read from it, is processed to
            produce a title, summary, tags, a group, key details such as names, amounts and dates, and any
            dates that may need a reminder. If the text cannot be read well, the whole file or page images may
            be processed.
          </li>
          <li>
            <strong>Transcribing a recording:</strong> the audio is processed into a structured note with an
            overview, key points and a transcript. In Meeting mode, speakers are labeled. A playable copy of the
            audio is prepared for your device.
          </li>
          <li>
            <strong>Nova, Vault Map suggestions and note writing:</strong> your question, the recent conversation
            and the details of the items you include are processed to answer. Deeper modes may include the full
            text of those items. Items you have marked as protected are shared only as basic details, not their
            contents.
          </li>
          <li>
            <strong>Web research:</strong> when you ask Nova to search the web, a search query based on your
            question is sent to a web search provider. Saving a web page fetches that page for you.
          </li>
          <li>
            <strong>Converting files:</strong> the content of a note or file you convert to PDF, Word or CSV is
            processed to create the new file.
          </li>
          <li>
            <strong>Password-protected PDFs:</strong> the password you enter is used only to open that file for
            processing. It is not stored.
          </li>
        </Bullets>

        <h3>Processed, then deleted</h3>
        <p>
          NeuVault doesn&apos;t keep your files. When a feature needs our servers, the file is processed, the
          result is sent back to your device and stored there, and the file and its result are then deleted from
          our servers automatically.
        </p>
        <p>
          If processing fails, or your device goes offline before it receives the result, we keep it for up to an
          hour so you can retry, then delete it. A password-protected PDF waits the same hour for its password.
        </p>
        <p>
          Adding content while offline is queued on your device and sent when you are back online.
        </p>
      </Section>

      <Section id="server-data" title="4. What we keep on our servers" icon={Server}>
        <p>To run your account and deliver reminders, our servers keep:</p>
        <Bullets>
          <li>
            <strong>Account details:</strong> your email address and optional username.
          </li>
          <li>
            <strong>Sign-in and devices:</strong> active sessions with the device name, platform and the IP
            address used to sign in; push notification tokens, an app-generated device identifier and app version
            for each device; your time zone and when you were last active.
          </li>
          <li>
            <strong>Reminders:</strong> for each date NeuVault finds or you set, the document&apos;s title, a short
            description, the date, the suggested action and its status. See section 5.
          </li>
          <li>
            <strong>Your organization settings:</strong> the areas of life you chose during setup and the names of
            your groups, so new items can be filed consistently across devices.
          </li>
          <li>
            <strong>Notification history and settings:</strong> the notifications we sent and your preferences.
          </li>
          <li>
            <strong>Subscription and credits:</strong> your plan, purchase status and a record of credit use per
            feature, such as pages read or minutes transcribed.
          </li>
          <li>
            <strong>AI apps you connect:</strong> for each AI app you let into your vault from the web, its name and
            address, the permissions you gave it, when you connected it and last used it, and the IP address you
            approved it from. See section 8.
          </li>
          <li>
            <strong>Feedback and support messages</strong> you send us, with the app details you include.
          </li>
          <li>
            <strong>Server logs:</strong> IP address, device and browser type, the request made and when, used
            for security and to fix problems.
          </li>
        </Bullets>
        <p>
          We do not keep copies of your documents, recordings, notes, summaries or transcripts beyond the
          processing window described in section 3.
        </p>
      </Section>

      <Section id="reminders" title="5. Reminders & notifications" icon={Bell}>
        <Bullets>
          <li>
            When you organize a document, scan, note or recording with AI, NeuVault looks for dates that may
            need your attention, such as expiration, renewal or due dates, and adds them to Reminders automatically.
            Items saved without AI are not read for dates. You can also add your own reminders and set items to
            resurface weekly, monthly or yearly.
          </li>
          <li>
            Reminder details are kept on our servers so we can notify you even when the app is closed. They are
            removed when you delete the reminder, when you delete the document on desktop, or when you delete
            your account.
          </li>
          <li>
            Push notifications and reminder emails can include the document&apos;s title, the date and a short
            suggested action. They never include the document itself or its full text.
          </li>
          <li>
            Push notifications are delivered through Apple and Google notification services. You can turn
            reminders off in the app&apos;s notification settings.
          </li>
          <li>
            Backup reminders are push notifications on the schedule you choose. They are based only on that
            schedule: we never know when or where you back up.
          </li>
          <li>
            Notification history is kept for 30 days, or up to 180 days for notifications you have not opened.
          </li>
        </Bullets>
      </Section>

      <Section id="email-integrations" title="6. Email accounts & Google user data" icon={Mail}>
        <p>
          You can choose to connect an email account so NeuVault can find and import document attachments.
          Connecting is optional, and NeuVault supports Gmail and Microsoft accounts (Outlook and Microsoft 365).
        </p>

        <h3>What NeuVault accesses</h3>
        <Bullets>
          <li>
            <strong>Gmail:</strong> read-only access (<code>gmail.readonly</code>) and your basic Google account
            identity.
          </li>
          <li>
            <strong>Microsoft:</strong> read-only mail access (<code>Mail.Read</code>) and basic profile
            information (<code>User.Read</code>).
          </li>
          <li>
            Message identifiers, sender, subject, received date, labels, and attachment names, types and sizes;
            and the content of attachments you choose to import or that match automatic import rules you set.
          </li>
        </Bullets>
        <p>
          NeuVault never sends, edits, moves or deletes your email, and does not import email bodies as
          documents.
        </p>

        <h3>How it is used and stored</h3>
        <Bullets>
          <li>To find messages with supported attachments and show them so you can decide what to import.</li>
          <li>
            Imported attachments are processed like any other document (section 3) and stored in your vault on
            your device.
          </li>
          <li>
            Sign-in tokens for connected accounts are stored on your device, in the system&apos;s secure storage
            where it is available, or otherwise in NeuVault&apos;s local app data.
          </li>
          <li>
            Google user data is not sold, used for advertising, used to determine creditworthiness, or used to
            train or improve generalized AI or machine-learning models.
          </li>
          <li>
            NeuVault staff do not read your email data except with your explicit permission for a support
            request, when needed for security, or when required by law.
          </li>
        </Bullets>

        <h3>Disconnecting</h3>
        <p>
          You can disconnect an account in NeuVault&apos;s email settings. NeuVault asks the provider to revoke
          access and removes the stored sign-in from your device. You can also revoke access from your Google or
          Microsoft account settings. Documents you already imported stay in your vault until you delete them.
        </p>
        <Callout>
          <p>
            NeuVault&apos;s use and transfer of information received from Google APIs adheres to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </Callout>
      </Section>

      <Section id="imports" title="7. Imports, recordings & other people" icon={Users}>
        <Bullets>
          <li>
            <strong>Watched folders</strong> (Mac and Windows) and <strong>folder imports</strong> on mobile bring
            in new files from folders you choose, and those files are processed automatically.
          </li>
          <li>
            <strong>Shared and WhatsApp imports:</strong> when you share a chat export or files into NeuVault, the
            content can include other people&apos;s names, messages and files. It is processed like any other
            content.
          </li>
          <li>
            <strong>Save to NeuVault browser extension and bookmark:</strong> when you click the extension, use its
            right-click menu or press its shortcut, it passes the address and title of that page to the NeuVault app
            on your computer. Nothing is saved yet: NeuVault asks you what to do with the page. If you choose Save to
            Inbox, the page is stored on your device only. If you choose Organize with AI, our service reads the page
            to work out its title, summary and category, returns the result to your app, and does not keep the page
            or the result; they are stored on your devices. The extension itself keeps nothing, has no account, and
            sends nothing anywhere except to the NeuVault app on your computer.
          </li>
          <li>
            <strong>Sharing a link from your phone or from Safari:</strong> choosing NeuVault in the Share menu works
            the same way. The link waits on your device until you open NeuVault, which then asks whether to save it
            to your Inbox or organize it with AI.
          </li>
          <li>
            <strong>Recordings:</strong> if you record a meeting or call, please tell the people involved and get
            their permission where the law requires it.
          </li>
          <li>
            You are responsible for having the right to add other people&apos;s information or content to your
            vault.
          </li>
        </Bullets>
      </Section>

      <Section id="ai-apps" title="8. AI apps you connect" icon={Plug}>
        <p>
          You can let AI apps such as Claude and ChatGPT search your vault, read what&apos;s inside your items and
          save new items into it. This is off until you turn it on in NeuVault&apos;s Connectors page, and you choose
          what each app may do.
        </p>
        <Bullets>
          <li>
            <strong>Apps on your computer</strong> (for example Claude Desktop) talk to the NeuVault app directly on
            your computer. Nothing goes through our servers.
          </li>
          <li>
            <strong>Apps on the web</strong> (for example claude.ai, chatgpt.com and their phone apps) reach the NeuVault app on your
            computer through our secure connection service. Requests and answers pass through it while NeuVault is
            open on your computer; we do not store what an app searches for, reads or saves. Our logs record only
            which action ran, for which account, whether it worked and how long it took.
          </li>
          <li>
            <strong>What an AI app receives</strong> is governed by that app&apos;s own privacy policy. Anything it reads
            from your vault is shared with the company that runs it, so connect only apps you trust.
          </li>
          <li>
            <strong>Protected items</strong> are never shared with AI apps. NeuVault AI organizes items an app saves,
            as described in section 3, using your credits; without credits they wait in your Inbox as written.
          </li>
          <li>
            <strong>Your control:</strong> you can change what apps may do, see recent activity on your computer, or
            disconnect an app at any time in the Connectors page. A web app&apos;s sign-in ends when you disconnect it,
            or after 30 days without use.
          </li>
        </Bullets>
      </Section>

      <Section id="providers" title="9. Service providers" icon={Share2}>
        <p>
          We use trusted providers to run NeuVault. They receive only what is needed for their part of the
          service, and may not use it for their own purposes.
        </p>
        <Bullets>
          <li>
            <strong>AI model providers</strong> to organize documents, transcribe recordings and answer Nova
            questions. Content sent to them is not used to train their models. They may keep processing logs
            for up to 30 days for safety monitoring, then delete them.
          </li>
          <li>
            <strong>Text recognition</strong> to read text in scans and images.
          </li>
          <li>
            <strong>Web and research search providers</strong> for Nova&apos;s web research, which receive search
            queries only.
          </li>
          <li>
            <strong>Apple and Google</strong> for push notifications, app downloads and in-app purchases, and{" "}
            <strong>RevenueCat</strong> to manage subscriptions.
          </li>
          <li>
            <strong>Google and Microsoft</strong> when you connect an email account.
          </li>
          <li>
            <strong>Email delivery, cloud hosting and network security providers</strong> that send our emails,
            run our servers and protect them from attacks.
          </li>
        </Bullets>
        <p>
          These providers may process data in countries other than your own. Where the law requires it, we rely
          on appropriate safeguards for those transfers. You can ask us for more detail at any time.
        </p>
      </Section>

      <Section id="backup" title="10. Encrypted backup" icon={Cloud}>
        <p>NeuVault does not charge you for cloud storage of your vault files. You control where encrypted backups are saved and where you secure your recovery information. Optional third-party storage providers may charge their own fees.</p>
        <Bullets>
          <li>
            A backup is made of two files, both encrypted on your device before they are saved anywhere: a vault
            backup with your documents, notes and their details, and a media backup with your original recordings
            and videos. To restore, open the vault backup first, then the media backup.
          </li>
          <li>
            It is sealed with your <strong>Recovery Key</strong>, which is created and kept on your device and is
            never sent to NeuVault. We cannot open your backups. Anyone who has both a backup file and your Recovery
            Key can open that backup, so keep the key separate from your backup files.
          </li>
          <li>
            You choose where to save them: any folder or synced cloud folder on desktop, the Files app on iPhone, or
            Files or Google Drive on Android. The storage provider cannot read them.
          </li>
          <li>
            Backing up and restoring happen entirely in the NeuVault app on your device. Our servers are not
            involved: we never receive or store your backups, we hold no key that can open them, and nothing is
            checked with us when you restore.
          </li>
          <li>
            A backup can only be restored into the NeuVault account that created it. After the backup is unlocked
            with your Recovery Key, the app checks this on your device before anything is restored.
          </li>
          <li>
            On desktop you can also export a <strong>Vault Map package</strong> to share a single map. Unlike a
            backup, it is not encrypted: anyone who has the file can open the documents in it, so share it only
            with people you trust.
          </li>
        </Bullets>
        <Callout>
          <p>
            <strong>Keep your Recovery Key safe.</strong> If it is lost, backups sealed with it cannot be opened,
            by you or by us.
          </p>
        </Callout>
      </Section>

      <Section id="sign-in" title="11. Sign-in & device security" icon={KeyRound}>
        <Bullets>
          <li>You sign in with your email address and a one-time code. We do not store a password.</li>
          <li>
            An app PIN and Face ID, Touch ID or fingerprint unlock are handled by your device. Your biometric data
            never reaches us.
          </li>
          <li>NeuVault does not collect your location.</li>
        </Bullets>
      </Section>

      <Section id="payments" title="12. Subscriptions & payments" icon={CreditCard}>
        <p>
          Subscriptions and credit packs are bought through the Apple App Store or Google Play. They handle your
          payment details, which we never see. We receive your purchase status, and a subscription identifier
          that may be linked to your account email, so your plan works on every device.
        </p>
      </Section>

      <Section id="communications" title="13. Emails we send" icon={Mail}>
        <Bullets>
          <li>Sign-in codes and important account, security and billing messages.</li>
          <li>Reminder emails for your dates, if reminders are turned on.</li>
          <li>
            Occasional requests for feedback if you have not used NeuVault for a while, which you can unsubscribe
            from.
          </li>
        </Bullets>
      </Section>

      <Section id="feedback-board" title="14. Feedback board" icon={Users}>
        <p>
          The feedback board at <Link href="/feedback">neuvault.app/feedback</Link> is public: anyone can read it.
          Posting, voting and commenting need a NeuVault account.
        </p>
        <Bullets>
          <li>
            What you post, your comments and your votes are stored on our servers and shown publicly. Your name
            appears as your first name and last initial. Your email address is never shown.
          </li>
          <li>
            Don&apos;t include document contents, ID numbers or other personal details in posts or comments. We hide
            anything that does.
          </li>
          <li>
            You sign in on the website with a code sent to your email. The sign-in is kept in your browser&apos;s
            storage, works only on the board, cannot reach your vault, backups or account settings, and ends after
            30 days, when you sign out, or when you sign out of all devices in the app.
          </li>
          <li>
            When you remove a post or comment, or we hide one, it leaves the board straight away. We keep the text,
            hidden, until your account is deleted, so we can deal with abuse.
          </li>
          <li>
            When the NeuVault team replies to your post or changes its status, we email you. The board uses no
            cookies for tracking and no analytics.
          </li>
        </Bullets>
      </Section>

      <Section id="diagnostics" title="15. Diagnostics" icon={Shield}>
        <Bullets>
          <li>
            NeuVault&apos;s desktop and mobile apps contain no advertising or third-party analytics tools, and do not track you across other
            apps or websites. Optional analytics on the public marketing website is described below.
          </li>
          <li>
            We use server logs and error reports to keep the service reliable and secure. They are designed not
            to contain your vault content.
          </li>
          <li>
            The mobile apps check for app updates with our app update provider, which receives basic device and
            app version information.
          </li>
          <li>
            If you open the website through a referral link (one ending in <code>?ref=</code> and a code), your
            browser keeps that code and a random visitor number for 30 days, and tells us about that visit and any
            app-store button you press, so we can see how many people the link brought. We do not record your IP
            address or connect this to an account, and visits without a referral link are not recorded.
          </li>
        </Bullets>
      </Section>

      <Section id="website-analytics" title="Optional website analytics" icon={Activity}>
        <p>
          If you allow analytics, our public marketing website uses Google Analytics 4 to understand page visits,
          selected workflows, explored steps, completed example walkthroughs, platform choices and app-store clicks.
          Completing a website example does not mean you completed a task in the NeuVault app.
        </p>
        <Bullets>
          <li>The Google tag loads only after you allow analytics. Rejecting analytics keeps it off. We also respect your browser&apos;s Do Not Track and Global Privacy Control signals.</li>
          <li>Events include public workflow names, step numbers and operating-system choices. We do not send your name, email address, account ID, private documents, notes or vault content. Page URLs exclude query strings and fragments, and we do not send referrers.</li>
          <li>Google receives analytics cookies and standard browser and connection information when analytics is enabled. Advertising storage, Google signals and advertising personalization are disabled in our tag configuration.</li>
          <li>We exclude feedback, sign-in, account-deletion and contact pages from this analytics integration. The desktop and mobile apps are not part of this website measurement.</li>
          <li>Your consent preference is stored in your browser for up to 180 days. The tag configures analytics cookies to expire after 180 days. You can change your choice using Analytics preferences in the footer; withdrawing consent stops collection and removes the website&apos;s accessible Google Analytics cookies.</li>
        </Bullets>
        <p>Google&apos;s processing is described in its <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</p>
      </Section>

      <Section id="staff-access" title="16. Staff access" icon={UserCheck}>
        <p>
          A small number of authorized staff can use internal tools to run the service, answer support requests,
          keep it secure and fix billing problems. They can see account details, sessions, subscription and credit
          records, notifications and, while a file is being processed, its name and status. They cannot see your
          vault, which is on your device.
        </p>
        <Bullets>
          <li>Access is limited by role and used only for those purposes.</li>
          <li>Sensitive actions, such as changing credits or deleting an account, require a reason and are logged.</li>
          <li>We never use staff access for advertising or profiling.</li>
        </Bullets>
      </Section>

      <Section id="retention" title="17. How long we keep data" icon={Lock}>
        <Bullets>
          <li>
            Files sent for processing and their results: deleted automatically once processed; kept up to an hour
            only for a retry if processing fails or your device goes offline (section 3).
          </li>
          <li>Reminders: until you delete them or your account.</li>
          <li>Connected AI apps on the web: until you disconnect them, or 30 days after their last use.</li>
          <li>Feedback board posts, comments and votes: until your account is deleted (section 14).</li>
          <li>Notification history: 30 days, or up to 180 days if unopened.</li>
          <li>Account, device, subscription and credit records: while your account is open.</li>
          <li>Server logs: for a limited period, for security and troubleshooting.</li>
          <li>Your vault and backups: on your device and in the places you save them, under your control.</li>
        </Bullets>
      </Section>

      <Section id="account-deletion" title="18. Deleting your account" icon={Trash2}>
        <p>
          You can delete your account in the app (Settings &gt; Delete Account) or from{" "}
          <Link href="/account-deletion">neuvault.app/account-deletion</Link>.
        </p>
        <Bullets>
          <li>
            Deleting your account removes your account, sessions, devices, reminders, notifications, organization
            settings, feedback (including your feedback board posts, comments and votes) and subscription and credit
            records from our servers.
          </li>
          <li>
            We keep a minimal record that an account was deleted, including its email address, in our internal
            security logs for 30 days, to protect against fraud and abuse. After 30 days, the email address and
            account identifiers are removed from that record.
          </li>
          <li>
            If you delete your account, you can tell us why. We use your answer only to improve NeuVault, and we
            don&apos;t save your name or email with it.
          </li>
          <li>Purchase records held by Apple, Google and RevenueCat are kept under their own policies.</li>
          <li>
            Your vault stays on your device until you delete it in the app or remove the app. Backups you saved
            stay where you saved them.
          </li>
        </Bullets>
      </Section>

      <Section id="rights" title="19. Your rights" icon={UserCheck}>
        <p>
          Depending on where you live, you may have the right to access, correct, export or delete your personal
          data, to object to or restrict certain processing, and to withdraw consent. You can also complain to your
          local data protection authority. To make a request, email{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
        </p>
      </Section>

      <Section id="children" title="20. Children" icon={Mic}>
        <p>
          NeuVault is not intended for children under 13, and we do not knowingly collect their personal data. If
          you believe a child has given us personal data, contact us and we will delete it.
        </p>
      </Section>

      <Section id="security" title="21. Security" icon={Lock}>
        <p>
          We protect data in transit with encryption (TLS), limit access to our systems, and encrypt backups on
          your device. No system is perfectly secure, so please keep your device, email account and Recovery Key
          safe.
        </p>
      </Section>

      <Section id="changes" title="22. Changes & contact" icon={FileText}>
        <p>
          We will update this policy when NeuVault changes, change the effective date above, and tell you in the
          app or by email about significant changes. For any privacy question or request, contact:
        </p>
        <Callout>
          <p>
            NeuVault Technologies Limited — <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
          </p>
        </Callout>
        <Chips>
          <Chip icon={Clock} label="Your files are processed, then deleted" />
          <Chip icon={KeyRound} label="Recovery Key never leaves your device" />
        </Chips>
      </Section>
    </LegalPage>
  );
}
