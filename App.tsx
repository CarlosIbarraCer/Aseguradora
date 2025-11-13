import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './global.css';
import { InsuranceApp } from './components/InsuranceApp';
import { ShieldSplash } from './components/ShieldSplash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {showSplash ? <ShieldSplash /> : <InsuranceApp />}
    </SafeAreaProvider>
  );
}
