import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "np.com.sarojbaral.vanshavali",
  appName: "हाम्रो वंशावली",
  webDir: "capacitor-web",
  backgroundColor: "#f5f0e6",
  server: {
    url: "https://vanshavali.sarojbaral.com.np/app",
    cleartext: false,
    androidScheme: "https",
    allowNavigation: [
      "vanshavali.sarojbaral.com.np",
      "*.supabase.co",
    ],
    errorPath: "index.html",
  },
  android: {
    backgroundColor: "#f5f0e6",
    allowMixedContent: false,
    captureInput: false,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
