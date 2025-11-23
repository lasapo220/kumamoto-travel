import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kumamotogo.app',
  appName: 'KumamotoGo',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;