// Site-wide contact details and links. Edit here and every section picks up the change.
export const OFFICIAL_EMAIL = "csr@afrojcharitabletrust.org";
export const PHONE = { href: "tel:+919771740140", label: "+91 97717 40140" };
export const DONATE_URL = "https://razorpay.com/payment-button/pl_Qs6afCMOpSGgFo/view";

// Web3Forms access key for OFFICIAL_EMAIL (see .env.example). Enquiries are emailed to that address.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

// Social media accounts – paste each profile URL. Icons without a URL stay visible but inactive.
export const SOCIAL_LINKS = [
  { id: "facebook", name: "Facebook", url: "" },
  { id: "instagram", name: "Instagram", url: "" },
  { id: "x", name: "X (Twitter)", url: "" },
  { id: "youtube", name: "YouTube", url: "" },
  { id: "linkedin", name: "LinkedIn", url: "" },
];
