import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bon.spaceexplorer',
  appName: 'Space Explorer',
  webDir: 'dist/app',
  server: {
    androidScheme: 'https'
  }
};

export default config;
