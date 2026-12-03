declare global {
  namespace NodeJS {
    interface ProcessEnv {
      STRIPE_SECRET_KEY: string;
      STRIPE_PUBLISHABLE_KEY: string;
      APP_NAME: string;
      PORT: number;
      SECRET: string;
      MONGO_URI: string;
      NEXT_PUBLIC_OWEB_SATELLITE?: string;
      NEXT_PUBLIC_SUPABASE_URL?: string;
      NEXT_PUBLIC_SUPABASE_ANON_KEY?: string;
      NEXT_PUBLIC_OWEB_APP_URL?: string;
      NEXT_PUBLIC_FUREVER_PUBLIC_URL?: string;
      NEXT_PUBLIC_SITE_URL?: string;
    }
  }
}

export {};
