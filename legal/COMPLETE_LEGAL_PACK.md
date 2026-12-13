# K210209 Studios — Complete Legal Pack

**Prepared:** 13 December 2026

This single-file pack combines the current website legal notes and security disclosure policy, the consolidated project legal archive, and the collected third-party licence texts. The visitor-facing page is published at https://k210209-website.k210209-studios.workers.dev/legal.html.

**Limitations:** This is a documentation collection, not legal advice, a complete software bill of materials, or proof that all code, media, music, images, fonts, and other assets are rights-cleared. Unverified rights remain unresolved. Keep original per-project documents and upstream sources as the authoritative records.

---

# Current Website Legal Notes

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


---

# Current Security Disclosure Policy

# Security Policy

K210209 Studios welcomes responsible, good-faith reports of security vulnerabilities affecting this website and its associated services.

## Report privately

Email **k210209.studios@gmail.com** with the subject **Private security report**. Include:
- the affected page, feature, or endpoint;
- a concise description of the suspected issue;
- safe, minimal reproduction steps;
- the potential impact, without accessing or retaining other people's data.

Do not send passwords, session cookies, access tokens, or other secrets in a report.

## Testing boundaries

Only test systems you own or have explicit permission to assess. Do not:
- access, alter, download, or disclose another person's information;
- attempt account takeover, credential theft, phishing, or social engineering;
- perform denial-of-service, spam, destructive, or high-volume tests;
- persist access, install malware, or disrupt service;
- publicly disclose exploit details before a reasonable opportunity to investigate and remediate.

If testing unexpectedly exposes personal data or credentials, stop immediately and report the issue privately.

## Handling

Reports will be reviewed in good faith and handled confidentially where reasonably possible. This policy does not promise a bug bounty, response deadline, or legal safe harbour. Do not assume permission to test is granted merely because a repository or website is public.

## Scope

This policy covers the K210209 Studios website and services operated by the project. Third-party services (including hosting, authentication, databases, CDNs, and external libraries) remain subject to their operators' policies. Report vulnerabilities in third-party services to their respective owners as well.


---

# K210209 Studios — Consolidated Project Legal Archive

**Prepared:** 13 December 2026  
**Purpose:** A convenience archive of the legal notices collected from the 14 project repositories listed on the public Legal & Policies page. This archive preserves source text; it does not replace the source repositories or guarantee legal compliance.

**Important:** Each project document is specific to its project. The accompanying custom proprietary licence applies only to original materials the relevant rights holder owns or is authorised to license. Third-party software, media, fonts, icons, trademarks, and assets remain governed by their own licences. No blanket rights clearance is implied.

## Included source repositories

- [Computer-logic-gates](https://github.com/K-21O2O9/Computer-logic-gates)
- [Integration-addmaths](https://github.com/K-21O2O9/Integration-addmaths)
- [Electricity-magnetism-physics](https://github.com/K-21O2O9/Electricity-magnetism-physics)
- [Maths-explorer-olevel](https://github.com/K-21O2O9/Maths-explorer-olevel)
- [Rate-equilibrium](https://github.com/K-21O2O9/Rate-equilibrium)
- [Vectors-addmaths](https://github.com/K-21O2O9/Vectors-addmaths)
- [Physics-olevel-lens](https://github.com/K-21O2O9/Physics-olevel-lens)
- [Olevel-physics-moment](https://github.com/K-21O2O9/Olevel-physics-moment)
- [Olevel-biology-enzyme](https://github.com/K-21O2O9/Olevel-biology-enzyme)
- [addmaths-olevel-graph](https://github.com/K-21O2O9/addmaths-olevel-graph)
- [mirror-verse](https://github.com/K-21O2O9/mirror-verse)
- [K2-0209-Pulse](https://github.com/K-21O2O9/K2-0209-Pulse)
- [Physics-Electricity](https://github.com/K-21O2O9/Physics-Electricity)
- [Scoundrel](https://github.com/K-21O2O9/Scoundrel)

## Consolidated project terms, privacy notices and disclaimers



---

# SOURCE DOCUMENT: Computer-logic-gates/LEGAL.md

Original repository: https://github.com/K-21O2O9/Computer-logic-gates

# Computer-logic-gates — Legal information

**Project:** logic-gate learning simulator  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS (CDN) and Google Fonts (Inter). Review the exact upstream versions and their licence notices before bundling or redistributing.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Integration-addmaths/LEGAL.md

Original repository: https://github.com/K-21O2O9/Integration-addmaths

# Integration-addmaths — Legal information

**Project:** O Level Additional Mathematics integration learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS (CDN), MathJax 3, Google Fonts (Inter and Merriweather). Each remains under its upstream licence/terms.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Electricity-magnetism-physics/LEGAL.md

Original repository: https://github.com/K-21O2O9/Electricity-magnetism-physics

# Electricity-magnetism-physics — Legal information

**Project:** Electricity and magnetism physics learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS, KaTeX 0.16.8, Three.js r128 and OrbitControls, Google Fonts. Their licences and notices remain applicable; check the Three.js examples/OrbitControls notice.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Maths-explorer-olevel/LEGAL.md

Original repository: https://github.com/K-21O2O9/Maths-explorer-olevel

# Maths-explorer-olevel — Legal information

**Project:** O Level mathematics exploration tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS, Chart.js, KaTeX 0.16.8, Font Awesome 6.4.0. Their licences and trademark rules remain applicable.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Rate-equilibrium/LEGAL.md

Original repository: https://github.com/K-21O2O9/Rate-equilibrium

# Rate-equilibrium — Legal information

**Project:** Rates and equilibrium chemistry learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS, Chart.js, Font Awesome 6.4.0 and Google Fonts. Their licences and terms remain applicable.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Vectors-addmaths/LEGAL.md

Original repository: https://github.com/K-21O2O9/Vectors-addmaths

# Vectors-addmaths — Legal information

**Project:** O Level Additional Mathematics vectors learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS, Font Awesome 6.4.0, MathJax 3, Google Fonts and polyfill.io. Verify the exact upstream licence/terms and current security status of each external service before relying on it.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Physics-olevel-lens/LEGAL.md

Original repository: https://github.com/K-21O2O9/Physics-olevel-lens

# Physics-olevel-lens — Legal information

**Project:** O Level physics lens learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, calculations, simulations, and educational explanations may contain errors and should be checked against authoritative course materials.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based educational project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from the external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies identified in the current project source:
Tailwind CSS (CDN). Review the exact upstream version and its licence notice.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Educational and accuracy disclaimer

This is an independent educational resource. It is not affiliated with, endorsed by, or approved by Cambridge International, any examination board, school, university, or textbook publisher. Syllabuses and examination requirements can change. Check official specifications and teacher guidance.

Calculations, diagrams, simulations, worked examples, and explanations are provided for learning and may be incomplete or incorrect. Verify important answers independently. Do not rely on the project for safety-critical engineering, laboratory, electrical, medical, or other professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Olevel-physics-moment/LEGAL.md

Original repository: https://github.com/K-21O2O9/Olevel-physics-moment

# Olevel-physics-moment — Legal information

**Project:** O Level physics moments learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
MathJax 3 (CDN). Check the upstream version and licence notice before bundling or redistributing.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Olevel-biology-enzyme/LEGAL.md

Original repository: https://github.com/K-21O2O9/Olevel-biology-enzyme

# Olevel-biology-enzyme — Legal information

**Project:** O Level biology enzymes learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
Tailwind CSS, Font Awesome 6.4.0 and Google Fonts. Their licences and trademark rules remain applicable.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: addmaths-olevel-graph/LEGAL.md

Original repository: https://github.com/K-21O2O9/addmaths-olevel-graph

# addmaths-olevel-graph — Legal information

**Project:** O Level Additional Mathematics graphing tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
Tailwind CSS, MathJax 3 and Google Fonts. Their licences and terms remain applicable.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: mirror-verse/LEGAL.md

Original repository: https://github.com/K-21O2O9/mirror-verse

# mirror-verse — Legal information

**Project:** spatial puzzle-platform game  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
Google Fonts (Orbitron and Inter). The repository also contains audio files named “Eric Skiff - A Night Of Dizzy Spells.mp3” and “William Rosati - Floating Also.mp3”. The filenames suggest third-party music; the applicable licence/permission has not been verified. Do not claim ownership or redistribute those recordings unless you can document permission and required attribution. If permission cannot be established, remove or replace the audio.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: K2-0209-Pulse/LEGAL.md

Original repository: https://github.com/K-21O2O9/K2-0209-Pulse

# K2-0209-Pulse — Legal information

**Project:** Pulse project / interactive web application  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
Tailwind CSS and Lucide (unpkg CDN). Check the exact versions, upstream licence files, attribution and trademark rules.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Physics-Electricity/LEGAL.md

Original repository: https://github.com/K-21O2O9/Physics-Electricity

# Physics-Electricity — Legal information

**Project:** physics electricity learning tool  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
Google Fonts and Lucide (unpkg CDN). Check the exact versions and upstream licence notices.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



---

# SOURCE DOCUMENT: Scoundrel/LEGAL.md

Original repository: https://github.com/K-21O2O9/Scoundrel

# Scoundrel — Legal information

**Project:** Scoundrel game  
**Publisher/brand:** K210209 Studios  
**Copyright notice:** © 2026 K210209 Studios, for original project materials only.  
**Contact:** Use the Contact Info route on the K210209 Studios website.

> This file is a practical project notice, not legal advice and not a guarantee that every component or asset has been rights-cleared. The project is publicly accessible on GitHub; public access does not place original materials in the public domain.

## 1. Copyright and licence

The accompanying `LICENSE` applies only to original source code, original text, original diagrams, original interface design and other materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not override third-party licences, statutory exceptions, platform terms, or rights belonging to other people.

You may access the hosted demonstration and view the repository through GitHub. Unless the relevant rights holder gives written permission, you may not reproduce, modify, republish, redistribute, sublicense, sell, commercially exploit, or create a competing distribution of the Original Materials. Rights that cannot lawfully be restricted remain unaffected.

No ownership is claimed over third-party libraries, fonts, icons, music, sound recordings, trademarks, content, or assets. A contributor or other rights holder retains any rights they own unless a valid written agreement says otherwise.

## 2. Terms of use

By using the project or its hosted demonstration, you agree to:
- use it lawfully and not interfere with its security, availability, or other users;
- not misrepresent authorship, endorsement, affiliation, accuracy, or exam-board approval;
- respect the `LICENSE`, third-party licences, and applicable platform terms;
- not upload confidential, sensitive, or personal information unless the feature expressly requires it and you are comfortable with its handling;
- understand that demonstrations, game mechanics, content, calculations, and educational explanations may contain errors and should be checked where accuracy matters.

No paid service, service-level guarantee, or continuing support is promised unless separately agreed in writing. The project author may change, suspend, or discontinue a hosted demo where lawful.

## 3. Privacy notice

This repository is primarily a browser-based project. The project author does not promise that every browser, host, CDN, or third-party dependency operates without collecting technical data.

When you load the project, your browser may request files from external services listed below. Those providers may receive ordinary connection data such as IP address, browser/device information, request time, and the requested resource under their own privacy terms. Browser features may also store preferences or progress locally where implemented.

Do not enter passwords, health information, financial information, or other sensitive personal data into the project. If a future version adds an account, analytics, feedback form, or backend, the relevant data handling must be disclosed before use and this notice updated.

For privacy questions or deletion requests concerning data controlled by the project author, use the Contact Info route on the K210209 Studios website and identify the project and data concerned. Data held by third-party providers may need to be requested from those providers directly.

## 4. Third-party notices

Known external dependencies and assets identified in the current project source:
The repository contains “False_Sympathy_(No_Mercy).mp3”. The recording's creator, source and licence have not been verified. Do not claim ownership or redistribute it unless you can document permission and required attribution. If permission cannot be established, remove or replace the audio.

This list is a starting inventory, not a certification or exhaustive software bill of materials. Versions can change. Before copying, bundling, modifying, or redistributing any dependency or asset, check its upstream licence, copyright notice, attribution requirements, and any applicable trademark terms. CDN availability does not itself grant a redistribution licence.

## 5. Game and educational disclaimer

This is an independent project and is not affiliated with or endorsed by any third-party game publisher, artist, musician, school, university, examination board, or textbook publisher. Any names or marks belonging to others remain their owners' property.

Game content and educational explanations are provided for entertainment or learning and may be incomplete or incorrect. Verify important facts independently. Do not rely on this project for safety-critical or professional decisions.

## 6. Warranty and liability

To the maximum extent permitted by applicable law, the project and Original Materials are provided "AS IS" and "AS AVAILABLE", without warranties of accuracy, merchantability, fitness for a particular purpose, availability, or non-infringement. To the maximum extent permitted by law, the project author is not liable for indirect or consequential loss arising from use of the project. Nothing here excludes liability or consumer rights that cannot legally be excluded or limited.

## 7. Rights concerns and updates

If you believe material in this repository infringes your rights, provide the project URL, exact file/path, a description of the material, evidence of your rights, and a way to contact you through the website's Contact Info route. Do not submit passwords or unnecessary sensitive information.

This notice may be updated when the project, dependencies, hosting, or applicable law changes. The date of the latest repository commit is the practical version marker.



# Appendix A — Shared proprietary licence text

The following identical licence text was found in the main website repository and the 14 associated repositories. It applies only to original materials that the project author owns or is authorised to license.

```text
K210209 STUDIOS — LIMITED PROPRIETARY LICENSE
Copyright (c) 2026 the respective original author(s) and lawful rights holder(s). Published under the K210209 Studios brand.

IMPORTANT: This notice applies only to original materials in this repository that the project author owns or is authorised to license ("Original Materials"). It does not apply to third-party software, fonts, libraries, media, trademarks, datasets, or other materials, which remain subject to their respective owners' terms and licences.

1. Limited permission
You may access and run the publicly hosted demonstration and view this repository through GitHub. No broader licence to reproduce, modify, publish, redistribute, sublicense, sell, commercially exploit, or create derivative distributions of the Original Materials is granted without prior written permission from the relevant rights holder.

2. No transfer of ownership
All rights in the Original Materials are reserved to their respective rights holder(s). This notice does not claim ownership of third-party materials or of contributions whose rights have not been assigned or licensed to the project author.

3. Third-party materials
Third-party components are governed exclusively by their own licences and notices. Where those licences grant rights that cannot be restricted by this notice, those rights remain unaffected. See LEGAL.md and any upstream notices.

4. No warranty
To the maximum extent permitted by applicable law, the Original Materials are provided "AS IS", without warranties or conditions of any kind. Nothing in this notice excludes a right or remedy that cannot lawfully be excluded.

5. Contact and governing law
For permission requests or rights concerns, use the contact route published on the K210209 Studios website. Applicable mandatory laws remain unaffected; this notice is not a substitute for a signed agreement.

This is a custom, limited proprietary notice, not an OSI-approved open-source licence. Public availability on GitHub does not mean the Original Materials are public domain. GitHub's platform terms and any applicable third-party licence continue to apply.

```

# Appendix B — Forge 3D third-party licence texts

## Three.js MIT
```text
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

```

## Inter SIL Open Font License 1.1
```text
Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```

## JetBrains Mono SIL Open Font License 1.1
```text
Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```

# Appendix C — Project third-party dependency inventories

The following inventories are copied from each project's own `THIRD_PARTY_NOTICES.md`. They are source-maintained inventories, not complete SBOMs; CDN versions may be unpinned and require fresh verification.



---

# SOURCE DOCUMENT: Computer-logic-gates/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Computer-logic-gates

# Third-Party Notices — Computer-logic-gates

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Google Fonts / Inter | https://fonts.google.com/ | Typeface-specific licence; verify the exact font licence (commonly SIL OFL 1.1) |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Integration-addmaths/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Integration-addmaths

# Third-Party Notices — Integration-addmaths

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| MathJax 3 | https://github.com/mathjax/MathJax | Apache-2.0 |
| Google Fonts (Inter, Merriweather) | https://fonts.google.com/ | Typeface-specific licences; verify each exact font (commonly SIL OFL 1.1) |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Electricity-magnetism-physics/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Electricity-magnetism-physics

# Third-Party Notices — Electricity-magnetism-physics

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| KaTeX 0.16.8 | https://github.com/KaTeX/KaTeX | MIT |
| Three.js r128 | https://github.com/mrdoob/three.js | MIT |
| OrbitControls (Three.js examples) | https://github.com/mrdoob/three.js | Included in Three.js project; preserve applicable notices |
| Google Fonts / Inter | https://fonts.google.com/ | Typeface-specific licence; verify exact font |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Maths-explorer-olevel/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Maths-explorer-olevel

# Third-Party Notices — Maths-explorer-olevel

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Chart.js (CDN, unpinned) | https://github.com/chartjs/Chart.js | MIT; verify the delivered version |
| KaTeX 0.16.8 | https://github.com/KaTeX/KaTeX | MIT |
| Font Awesome Free 6.4.0 | https://fontawesome.com/license/free | Code: MIT; icons: CC BY 4.0; webfonts: SIL OFL 1.1; check the asset type used |


## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Rate-equilibrium/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Rate-equilibrium

# Third-Party Notices — Rate-equilibrium

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Chart.js (CDN, unpinned) | https://github.com/chartjs/Chart.js | MIT; verify the delivered version |
| Font Awesome Free 6.4.0 | https://fontawesome.com/license/free | Code: MIT; icons: CC BY 4.0; webfonts: SIL OFL 1.1; check the asset type used |
| Google Fonts / Inter | https://fonts.google.com/ | Typeface-specific licence; verify exact font |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Vectors-addmaths/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Vectors-addmaths

# Third-Party Notices — Vectors-addmaths

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Font Awesome Free 6.4.0 | https://fontawesome.com/license/free | Code: MIT; icons: CC BY 4.0; webfonts: SIL OFL 1.1; check the asset type used |
| MathJax 3 | https://github.com/mathjax/MathJax | Apache-2.0 |
| Google Fonts | https://fonts.google.com/ | Typeface-specific licences; verify exact fonts |
| polyfill.io | https://polyfill.io/ | External service, not a project-owned dependency; review current operator, terms, and security posture before use. Prefer removing/replacing if unnecessary. |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Physics-olevel-lens/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Physics-olevel-lens

# Third-Party Notices — Physics-olevel-lens

This file records known third-party resources detected in the repository source. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely from CDNs rather than copied into this repository.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- This repository's `LICENSE` does not relicense any third-party component.
- If a dependency is removed or replaced, update this inventory.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, educational disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Olevel-physics-moment/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Olevel-physics-moment

# Third-Party Notices — Olevel-physics-moment

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component | Source | Licence / notice |
|---|---|---|
| MathJax 3 | https://github.com/mathjax/MathJax | Apache-2.0 |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Olevel-biology-enzyme/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Olevel-biology-enzyme

# Third-Party Notices — Olevel-biology-enzyme

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Font Awesome Free 6.4.0 | https://fontawesome.com/license/free | Code: MIT; icons: CC BY 4.0; webfonts: SIL OFL 1.1; check the asset type used |
| Google Fonts | https://fonts.google.com/ | Typeface-specific licences; verify exact fonts |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: addmaths-olevel-graph/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/addmaths-olevel-graph

# Third-Party Notices — addmaths-olevel-graph

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| MathJax 3 | https://github.com/mathjax/MathJax | Apache-2.0 |
| Google Fonts / Inter | https://fonts.google.com/ | Typeface-specific licence; verify exact font |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: mirror-verse/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/mirror-verse

# Third-Party Notices — mirror-verse

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component / asset | Source | Licence / notice |
|---|---|---|
| Google Fonts (Orbitron, Inter) | https://fonts.google.com/ | Typeface-specific licences; verify exact fonts |
| “Eric Skiff - A Night Of Dizzy Spells.mp3” | Attribution appears in filename only | Rights and applicable licence not verified. Do not redistribute until permission and attribution requirements are documented. |
| “William Rosati - Floating Also.mp3” | Attribution appears in filename only | Rights and applicable licence not verified. Do not redistribute until permission and attribution requirements are documented. |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: K2-0209-Pulse/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/K2-0209-Pulse

# Third-Party Notices — K2-0209-Pulse

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component | Source | Licence / notice |
|---|---|---|
| Tailwind CSS (CDN, unpinned) | https://github.com/tailwindlabs/tailwindcss | MIT; verify the delivered version |
| Lucide (unpkg, unpinned) | https://github.com/lucide-icons/lucide | ISC; preserve upstream notices |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Physics-Electricity/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Physics-Electricity

# Third-Party Notices — Physics-Electricity

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component | Source | Licence / notice |
|---|---|---|
| Google Fonts / Inter | https://fonts.google.com/ | Typeface-specific licence; verify exact font |
| Lucide (unpkg, unpinned) | https://github.com/lucide-icons/lucide | ISC; preserve upstream notices |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: Scoundrel/THIRD_PARTY_NOTICES.md

Original repository: https://github.com/K-21O2O9/Scoundrel

# Third-Party Notices — Scoundrel

This file records known third-party resources detected in the repository source or file list. It is an inventory, not a complete software bill of materials or a legal certification. Some resources are loaded remotely; media files may be bundled directly.

| Component / asset | Source | Licence / notice |
|---|---|---|
| “False_Sympathy_(No_Mercy).mp3” | No reliable creator/source record verified from the repository | Rights and applicable licence not verified. Do not redistribute until permission and attribution requirements are documented. |

## Important conditions

- The listed licences apply only to the relevant third-party component and do not grant rights to K210209 Studios' original project materials.
- Preserve copyright notices, licence texts, attribution, and source notices required by each licence when copying, bundling, modifying, or redistributing a component.
- CDN URLs that do not pin a version can change over time. Recheck the exact version delivered at deployment and update this inventory.
- Google Fonts licences are font-specific. Verify each actual font file's licence before self-hosting or redistributing it.
- Unverified music or sound recordings must not be represented as owned by the project author. Retain them only if you can document the rights and required attribution; otherwise remove or replace them.
- This repository's `LICENSE` does not relicense any third-party component or media asset.

See [LEGAL.md](LEGAL.md) for project terms, privacy information, disclaimers, and rights-reporting guidance.



---

# SOURCE DOCUMENT: K210209-website/LEGAL.md

Original repository: https://github.com/K-21O2O9/K210209-website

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


---

# SOURCE DOCUMENT: K210209-website/SECURITY.md

Original repository: https://github.com/K-21O2O9/K210209-website

# Security Policy

K210209 Studios welcomes responsible, good-faith reports of security vulnerabilities affecting this website and its associated services.

## Report privately

Email **k210209.studios@gmail.com** with the subject **Private security report**. Include:
- the affected page, feature, or endpoint;
- a concise description of the suspected issue;
- safe, minimal reproduction steps;
- the potential impact, without accessing or retaining other people's data.

Do not send passwords, session cookies, access tokens, or other secrets in a report.

## Testing boundaries

Only test systems you own or have explicit permission to assess. Do not:
- access, alter, download, or disclose another person's information;
- attempt account takeover, credential theft, phishing, or social engineering;
- perform denial-of-service, spam, destructive, or high-volume tests;
- persist access, install malware, or disrupt service;
- publicly disclose exploit details before a reasonable opportunity to investigate and remediate.

If testing unexpectedly exposes personal data or credentials, stop immediately and report the issue privately.

## Handling

Reports will be reviewed in good faith and handled confidentially where reasonably possible. This policy does not promise a bug bounty, response deadline, or legal safe harbour. Do not assume permission to test is granted merely because a repository or website is public.

## Scope

This policy covers the K210209 Studios website and services operated by the project. Third-party services (including hosting, authentication, databases, CDNs, and external libraries) remain subject to their operators' policies. Report vulnerabilities in third-party services to their respective owners as well.


---

## CC BY 4.0 full legal text

Font Awesome Free's icons are identified as CC BY 4.0. The official full legal code is available for reading and download from Creative Commons:
https://creativecommons.org/licenses/by/4.0/legalcode.txt

This official legal code is linked rather than reissued here. The applicable Font Awesome package's copyright and attribution notices must also be preserved.


---

# K210209 Studios — Third-Party Licence Text Collection

**Prepared:** 13 December 2026

This file collects upstream licence texts for third-party dependencies identified in the website source, Forge 3D, and the associated project repositories' third-party inventories. It is a convenience copy for attribution and review. It does not grant rights to K210209 Studios original materials, and it is not a complete software bill of materials.

**Important scope limits**
- Some associated projects load CDN dependencies without pinning exact versions. A package's current upstream licence may not establish which exact version a live deployment delivered.
- This is not a verification of every dependency, asset, media file, or font in every project.
- EmailJS Browser is referenced by the main website, but its exact package licence text was not included here; verify its upstream package and current licence before bundling or redistributing it.
- Font Awesome has distinct terms for code, icons and font files; see its complete notice below and identify which asset type is actually used.
- The audio files separately flagged in project notices remain rights-unverified. Licence text for a software library does not clear music or other media.
- Keep the copyright and licence notices with the corresponding component. Do not apply these licences to K210209 Studios' own code or brand.



---

# Tailwind CSS — MIT

Upstream: https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE

```text
MIT License

Copyright (c) Tailwind Labs, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```


---

# MathJax — Apache-2.0

Upstream: https://github.com/mathjax/MathJax/blob/main/LICENSE

```text

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

```


---

# KaTeX — MIT

Upstream: https://github.com/KaTeX/KaTeX/blob/main/LICENSE

```text
The MIT License (MIT)

Copyright (c) 2013-2020 Khan Academy and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```


---

# Chart.js — MIT

Upstream: https://github.com/chartjs/Chart.js/blob/main/LICENSE.md

```text
The MIT License (MIT)

Copyright (c) 2014-2024 Chart.js Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```


---

# Font Awesome Free — MIT / CC BY 4.0 / SIL OFL 1.1

Upstream: https://github.com/FortAwesome/Font-Awesome/blob/main/LICENSE.txt

```text
Fonticons, Inc. (https://fontawesome.com)

--------------------------------------------------------------------------------

Font Awesome Free License

Font Awesome Free is free, open source, and GPL friendly. You can use it for
commercial projects, open source projects, or really almost whatever you want.
Full Font Awesome Free license: https://fontawesome.com/license/free.

--------------------------------------------------------------------------------

# Icons: CC BY 4.0 License (https://creativecommons.org/licenses/by/4.0/)

The Font Awesome Free download is licensed under a Creative Commons
Attribution 4.0 International License and applies to all icons packaged
as SVG and JS file types.

--------------------------------------------------------------------------------

# Fonts: SIL OFL 1.1 License

In the Font Awesome Free download, the SIL OFL license applies to all icons
packaged as web and desktop font files.

Copyright (c) 2026 Fonticons, Inc. (https://fontawesome.com)
with Reserved Font Name: "Font Awesome".

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL

SIL OPEN FONT LICENSE
Version 1.1 - 26 February 2007

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting — in part or in whole — any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

--------------------------------------------------------------------------------

# Code: MIT License (https://opensource.org/licenses/MIT)

In the Font Awesome Free download, the MIT license applies to all non-font and
non-icon files.

Copyright 2026 Fonticons, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in the
Software without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the Software,
and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

--------------------------------------------------------------------------------

# Attribution

Attribution is required by MIT, SIL OFL, and CC BY licenses. Downloaded Font
Awesome Free files already contain embedded comments with sufficient
attribution, so you shouldn't need to do anything additional when using these
files normally.

We've kept attribution comments terse, so we ask that you do not actively work
to remove them from files, especially code. They're a great way for folks to
learn about Font Awesome.

--------------------------------------------------------------------------------

# Brand Icons

All brand icons are trademarks of their respective owners. The use of these
trademarks does not indicate endorsement of the trademark holder by Font
Awesome, nor vice versa. **Please do not use brand logos for any purpose except
to represent the company, product, or service to which they refer.**

```


---

# Lucide — ISC (with Feather-derived icon MIT notice)

Upstream: https://github.com/lucide-icons/lucide/blob/main/LICENSE

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```


---

# Supabase JavaScript client — MIT

Upstream: https://github.com/supabase/supabase-js/blob/main/LICENSE

```text
MIT License

Copyright (c) 2020 Supabase

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```


---

# Pixelify Sans — SIL OFL 1.1

Upstream: https://github.com/google/fonts/blob/main/ofl/pixelifysans/OFL.txt

```text
Copyright 2021 The Pixelify Sans Project Authors (https://github.com/eifetx/Pixelify-Sans)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```


---

# Merriweather — SIL OFL 1.1

Upstream: https://github.com/google/fonts/blob/main/ofl/merriweather/OFL.txt

```text
Copyright 2020 The Merriweather Project Authors (https://github.com/EbenSorkin/Merriweather4) with Reserved Font Name "Merriweather".

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```


---

# Orbitron — SIL OFL 1.1

Upstream: https://github.com/google/fonts/blob/main/ofl/orbitron/OFL.txt

```text
Copyright 2018 The Orbitron Project Authors (https://github.com/theleagueof/orbitron), with Reserved Font Name: "Orbitron"

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```

---

# Three.js — MIT

Upstream: https://github.com/mrdoob/three.js/tree/r160

```text
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

```


---

# Inter — SIL OFL 1.1

Upstream: https://github.com/rsms/inter

```text
Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```


---

# JetBrains Mono — SIL OFL 1.1

Upstream: https://github.com/JetBrains/JetBrainsMono

```text
Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

```

## Additional references
- Google Fonts licence information: https://fonts.google.com/knowledge
- SIL Open Font License: https://openfontlicense.org/
- Creative Commons Attribution 4.0: https://creativecommons.org/licenses/by/4.0/
- Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0


---

# EmailJS Browser SDK — BSD 3-Clause License

Upstream: https://github.com/emailjs-com/emailjs-sdk/blob/main/LICENSE

The main website references the version 3 CDN URL. The npm package metadata for @emailjs/browser 3.x identifies BSD-3-Clause; this official SDK licence text is included for attribution. Confirm the exact deployed package version if the dependency changes.

```text
BSD 3-Clause License

Copyright (c) 2021 EmailJS. https://www.emailjs.com
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

```

