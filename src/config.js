// Site-wide contact details and links. Edit here and every section picks up the change.
export const OFFICIAL_EMAIL = "csr@afrojcharitabletrust.org";
export const PHONE = { href: "tel:+919771740140", label: "+91 97717 40140" };
export const DONATE_URL = "https://razorpay.com/payment-button/pl_Qs6afCMOpSGgFo/view";

// Web3Forms access key for OFFICIAL_EMAIL (see .env.example). Enquiries are emailed to that address.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

// Social media accounts shown in the top bar and footer. To add another network (e.g. YouTube), add an entry
// with an icon defined in src/components/SocialLinks.jsx.
export const SOCIAL_LINKS = [
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597515952695" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/afrojcharitabletrust/" },
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/afroj-charitable-trust-india/" },
];
