import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* index.js 會自動成為首頁 */}
      <Stack.Screen name="index" />
      {/* [id].js 會處理詳情頁 */}
      <Stack.Screen name="[id]" />
    </Stack>
  );
}