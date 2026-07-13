const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

// Configure the mobile API base URL in one place via EXPO_PUBLIC_API_BASE_URL.
// Physical Android phones should use your PC's LAN IP, for example:
// http://192.168.1.50/api/v1/mobile
// Android emulators can use 10.0.2.2 to reach the host machine:
// http://10.0.2.2/api/v1/mobile
// Do not use localhost on a physical phone because localhost points to the phone itself.
export const API_BASE_URL = (configuredApiBaseUrl || 'http://YOUR_LOCAL_IP/api/v1/mobile').replace(
  /\/+$/,
  '',
);
