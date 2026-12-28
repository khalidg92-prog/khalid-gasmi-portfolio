export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://gasmi-ai.com").replace(/\/+$/, "");

export const CONTACT = {
  email: "khalid@gasmi-ai.com",
  whatsappDisplay: "+974 51509966",
  whatsappNumber: "97451509966",
} as const;

export const LANG_STORAGE_KEY = "kg_portfolio_lang";
