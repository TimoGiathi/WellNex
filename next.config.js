const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/qwqldvkwpzhcyusyurua.supabase.co\/.*$/,
      handler: "NetworkFirst",
      options: {
        cacheName: "supabase-api",
        expiration: { maxEntries: 50, maxAgeSeconds: 86400 },
      },
    },
    {
      urlPattern: /^\/dashboard|\/questionnaire$/,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "app-pages",
        expiration: { maxEntries: 10, maxAgeSeconds: 86400 },
      },
    },
  ],
});

module.exports = withPWA({
  reactStrictMode: true,
  // Custom dev server port for npm run dev
  devServer: {
    port: 3300,
  },
});
