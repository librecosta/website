import type { ServiceCopy } from './index';

export const en = {
  accounts: [
    [
      "Sign in and stay in control",
      "Sign in with your email and password. Where supported, you can link Google or GitHub and use it to sign in. Review devices and active sessions, end sessions you don’t recognize and manage your security settings.",
    ],
    [
      "Choose which products can connect",
      "Review a product’s request before granting access. You can see connected products and revoke access later. Each product can keep its own profile, content and preferences. Sharing a sign-in doesn’t sync them.",
    ],
    [
      "Sign out or revoke access",
      "Signing out ends the current session. Revoking access withdraws a product’s permission to use your account. Neither action deletes your data in that product.",
    ],
    [
      "Delete a product account or your LibreCosta Account",
      "Deleting a product account affects that product alone. Deleting your LibreCosta Account can cut off access to several products. You have 30 days to restore it after requesting deletion. Check each product’s policy for what happens to its data.",
    ],
  ],
  privacy: [
    [
      "Who handles your data",
      "The operator named on this page is responsible for the processing described here. Individual products may publish a separate or supplementary policy for their own features.",
    ],
    [
      "Registration and account recovery",
      "We use your email address, account identifier, password hash, verification and recovery information to create and secure your account, check credentials and restore access. We use your email to send transactional messages such as verification codes and security notices.",
    ],
    [
      "Google and GitHub sign-in",
      "When you link an account or sign in, we receive a stable identifier from the provider and may receive an email address, its verification status and basic profile details as shown during authorization. We use the identifier to recognize the link. Matching email addresses never trigger an automatic merge.",
      "After authentication we do not retain the provider’s access token, raw profile or ID token. We keep the identifier to support linked sign-in. You can unlink the provider or email us to request deletion of the link and associated Google data. Account deletion follows the process below.",
    ],
    [
      "Product access and sharing",
      "We record which products you connect and what you authorize or revoke. Products receive only the information needed for sign-in and the permissions you grant. Linking Google does not itself grant products access to your Google profile. Product profiles, content and settings do not sync automatically.",
      "Infrastructure providers may process Google sign-in data as needed to run the service. We may disclose information when required by law. Google and GitHub process sign-in requests under their own policies.",
    ],
    [
      "Sessions, cookies and website statistics",
      "Device and session identifiers, IP addresses, request times and security events help us maintain sessions, investigate abuse and diagnose errors. Account cookies can keep you signed in and protect requests. Blocking them may prevent sign-in.",
      "On the website, the URL sets the language and your browser handles preferences such as sound locally. On the international site, Cloudflare Web Analytics measures visits, page views and loading performance where enabled.",
    ],
    [
      "Feedback and legal bases",
      "We use your message and contact details to respond and resolve issues. Where applicable, we rely on performance of our agreement for account features, authorizations and necessary emails, and on legitimate interests in security, support and site performance where the law allows. We seek consent where required and process information as needed to meet legal obligations.",
    ],
    [
      "Where data is processed",
      "Cloudflare helps deliver and protect the international site. Hosting and email infrastructure providers process data needed to run the services and deliver messages. We use servers in the United States. Data may also be processed in other countries, where privacy laws may differ from yours.",
    ],
    [
      "Retention and deletion",
      "We keep data for as long as needed for the purposes above, including security and legal obligations. You can restore your LibreCosta Account within 30 days of requesting deletion. After that, data is cleared in background tasks. Backup copies may remain until they rotate out.",
      "Signing out or revoking a product’s access does not erase its records. For product data, use that product’s deletion process or contact us.",
    ],
    [
      "Your choices, minors and changes",
      "Depending on applicable law, you can request access, correction, deletion, restriction or a portable copy, object to processing, withdraw consent or complain to a regulator. Email us at the address on this page. We may need to verify your identity.",
      "Minors need a parent’s or guardian’s permission where required. Guardians can contact us about a child’s data. We publish changes here and provide further notice or seek consent when required.",
    ],
  ],
  terms: [
    [
      "Eligibility and registration",
      "You must be able to accept these terms under applicable law. Obtain a parent’s or guardian’s permission if required. Provide accurate registration details and keep your recovery email accessible.",
    ],
    [
      "Account security",
      "Protect your password, verification codes, linked sign-ins and devices. Do not share credentials. If you suspect unauthorized use, end unfamiliar sessions and contact us promptly.",
    ],
    [
      "Connected products",
      "Review each product’s permissions and any additional terms. You can revoke access. Signing out ends your current session. Neither action deletes a product account or its content.",
    ],
    [
      "Acceptable use",
      "Use the services lawfully. Do not impersonate others, infringe their rights, bypass access controls, spread malicious software or disrupt the services.",
    ],
    [
      "Content and licenses",
      "You retain your lawful rights to your content. Share only material you have the right to use. LibreCosta and its licensors retain their rights in the services and brand. Open-source components remain subject to their own licenses.",
    ],
    [
      "Changes, suspension and deletion",
      "We may change features or limit or suspend access for maintenance, security, legal requirements or violations of these terms. We will give notice where required.",
      "You can delete an individual product account separately. Deleting your LibreCosta Account may affect access to multiple products. You have 30 days after your request to restore it. Product data is handled under the relevant product’s rules.",
    ],
    [
      "Liability, updates and contact",
      "Each party is responsible as provided by applicable law. These terms preserve mandatory consumer rights and any liability that cannot lawfully be excluded or limited.",
      "We publish changes here and will notify you or seek agreement when required. For questions or account issues, email the operator listed on this page.",
    ],
  ],
} satisfies ServiceCopy;
