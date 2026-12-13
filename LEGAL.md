# K210209 Studios Website — Legal and Policy Notes

**Website repository:** K-21O2O9/K210209-website  
**Brand:** K210209 Studios (a publishing brand/project name, not a claim of registered-company status or a separate legal person)  
**Last updated:** 13 December 2026

See [legal.html](legal.html) for the visitor-facing Terms of Use, Privacy Notice, Copyright & Licensing statement, Third-party Notices, Disclaimer, and links to the legal documents for the 14 associated projects.

## Copyright and licence scope

The repository's `LICENSE` applies only to original website materials that the project author owns or is authorised to license. It does not apply to third-party code, fonts, icons, images, audio, or other assets. Public GitHub access does not place original materials in the public domain, and GitHub's platform terms continue to apply.

## Ownership, copying and unauthorised use

Unless the relevant rights holder gives prior written permission or applicable law expressly allows it, no licence is granted to copy, reproduce, republish, mirror, extract, adapt, modify, translate, create derivative works from, distribute, sell, sublicense, or commercially exploit original K210209 Studios website or project materials. Public availability on GitHub, or permission to view or play a hosted demonstration, is not permission to reuse or redistribute original work. Do not claim authorship of another person's work or remove copyright notices.

This restriction applies only to material the relevant rights holder owns or is authorised to license. It does not override third-party licences, GitHub's platform terms, statutory exceptions, or rights that cannot lawfully be restricted. Permission requests should be made in writing through the contact route on the website.

## Current website data features identified in source

The website source includes:
- Supabase authentication flows for account registration, sign-in, sign-out, and session handling;
- account identifiers and email addresses, plus account metadata such as the terms acceptance flag;
- a game-idea submission feature that stores the submitting name, idea text, user ID where available, and approval status;
- forum/customer-care/community functionality that may store and display user messages and related account information;
- a browser-local `termsAccepted_<user-id>` flag;
- external resources including Supabase JS, Google Fonts, jsDelivr libraries, and an EmailJS browser script.

The public-facing privacy notice describes these features at a high level. Exact retention, access controls, database policies, backups, and provider settings must be checked in the Supabase project and hosting configuration; this repository alone cannot verify them.

## Third-party and media rights review

The source includes external libraries and media assets. In particular, the repository contains `What's That Sound- Sir Music.mp3`, whose creator, source, and licence have not been verified during this documentation update. Do not represent it as owned by K210209 Studios or redistribute it unless the required rights and attribution can be documented. If permission cannot be established, remove or replace it.

The Mirror-Verse and Scoundrel repositories also contain audio files whose rights status is flagged in their respective `LEGAL.md` files. These recordings are not covered by the custom proprietary licence.

## Security and privacy follow-up

Before representing the site as fully compliant or secure, review:
1. Supabase Row Level Security policies for every table and storage bucket;
2. account deletion, data export, moderation and retention procedures;
3. whether community posts are public and how they are moderated;
4. whether EmailJS is actually configured and what data it sends;
5. all third-party CDN dependencies and media licences;
6. hosting logs, analytics, cookies, and any other data processors.

Do not place service-role keys or private credentials in client-side code. The Supabase publishable/anon key is designed for browser use only when backend Row Level Security and policies are correctly configured.

## Legal status

These documents are practical notices, not legal advice or a guarantee of compliance. They should be reviewed by a qualified Mauritius lawyer, especially before accepting user accounts, publishing community features, or relying on terms as a contract. Mandatory consumer, privacy, copyright, and other legal rights remain unaffected.


## Consolidated public legal archive

The public Legal & Policies page links to:
- `legal/PROJECT_LEGAL_ARCHIVE.md`: collected project-specific `LEGAL.md` and `THIRD_PARTY_NOTICES.md` documents for the 14 projects listed on the site, plus the shared proprietary licence and Forge 3D notices;
- `legal/THIRD_PARTY_LICENSES.md`: collected upstream licence texts for identified software/font dependencies;
- `beta/THIRD_PARTY_NOTICES.md` and `beta/LICENSES/`: Forge 3D-specific notices and licence files.

These are documentation collections, not a complete software bill of materials or proof of rights clearance. The website source references Supabase JS, EmailJS Browser v3, and Google Fonts Pixelify Sans. The EmailJS script currently uses placeholder configuration values. The main website source and associated project notices also identify audio files whose rights are not verified. Do not claim those assets are owned or redistribute them without evidence of permission.

## Mauritius data protection action items

The website processes account and community-related personal data through Supabase. The Data Protection Office issued a communiqué on 29 June 2026 concerning mandatory registration of controllers and processors. Section 14 of the Data Protection Act 2017 states that, subject to section 44, a person must not act as a controller or processor unless registered. The responsible operator must confirm the correct category, any applicable exemption, the required legal/registration documents, and any DPO/responsible-officer duties directly with the Office before continuing personal-data processing. The Office currently lists registration fees of Rs 1,000 for applicants with 0–5 employees, Rs 1,500 for 6–25, and Rs 2,500 for more than 25; supporting-document and payment requirements apply. Do not claim registration until a certificate has actually been issued. Official references: [Data Protection Act 2017](https://dataprotection.govmu.org/Pages/The%20Law/Data-Protection-Act-2017.aspx), [registration information](https://dataprotection.govmu.org/Pages/Home%20-%20Pages/Take%20Action/RegistrationRenewal-of-ControllersProcessors.aspx), and [DPO communiqués](https://dataprotection.govmu.org/SitePages/ViewCommunique.aspx).

Privacy and rights contact: k210209.studios@gmail.com. The responsible operator's full legal identity and postal address should be confirmed and published where required; K210209 Studios is a publishing brand, not a claim of incorporation.
