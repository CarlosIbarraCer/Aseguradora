import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { lightTheme } from '../theme/palette';

export type TabKey = 'dashboard' | 'claims' | 'assist' | 'profile';

const tabs: { key: TabKey; label: string; icon: keyof typeof Feather.glyphMap }[] = [
  { key: 'dashboard', label: 'Inicio', icon: 'shield' },
  { key: 'claims', label: 'Siniestros', icon: 'file-text' },
  { key: 'assist', label: 'Asistencias', icon: 'life-buoy' },
  { key: 'profile', label: 'Perfil', icon: 'user' },
];

type BottomTabsProps = {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
};

export const BottomTabs = ({ activeTab, onChange }: BottomTabsProps) => {
  return (
    <View
      className="flex-row items-center justify-between rounded-[32px] bg-white px-4 py-4 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className="flex-1 items-center"
            activeOpacity={0.85}>
            <View
              className="h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: isActive ? lightTheme.accentSoft : '#f1f5f9' }}>
              <Feather
                name={tab.icon}
                size={20}
                color={isActive ? lightTheme.accentContrast : lightTheme.textSecondary}
              />
            </View>
            <Text
              className="mt-2 text-[11px] font-semibold"
              style={{ color: isActive ? lightTheme.textPrimary : lightTheme.textSecondary }}>
              {tab.label}
            </Text>
            <View
              className="mt-2 h-1 w-8 rounded-full"
              style={{ backgroundColor: isActive ? lightTheme.accent : 'transparent' }}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
