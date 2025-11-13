import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InsuranceProvider } from '../contexts/InsuranceContext';
import { AssistScreen } from '../screens/AssistScreen';
import { ClaimsScreen } from '../screens/ClaimsScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { lightTheme } from '../theme/palette';

import { BottomTabs, TabKey } from './BottomTabs';

const InsuranceLayout = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const insets = useSafeAreaInsets();
  const topOffset = Math.max(insets.top, 24);

  const content = useMemo(() => {
    switch (activeTab) {
      case 'claims':
        return <ClaimsScreen />;
      case 'assist':
        return <AssistScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'dashboard':
      default:
        return <DashboardScreen onNavigate={setActiveTab} />;
    }
  }, [activeTab]);

  return (
    <View className="flex-1" style={{ paddingTop: topOffset, backgroundColor: lightTheme.background }}>
      {content}
      <View className="px-5 pb-5 pt-4">
        <BottomTabs activeTab={activeTab} onChange={setActiveTab} />
      </View>
    </View>
  );
};

export const InsuranceApp = () => {
  return (
    <InsuranceProvider>
      <InsuranceLayout />
    </InsuranceProvider>
  );
};
