import { Stack } from 'expo-router';
import { GastosProvider } from '../context/GastosContext';

export default function Layout() {
  return (
    <GastosProvider>
      <Stack />
    </GastosProvider>
  );
}