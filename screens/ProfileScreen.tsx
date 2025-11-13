import React from 'react';
import { Switch, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useInsurance } from '../contexts/InsuranceContext';
import { lightTheme } from '../theme/palette';
import { formatDateTime } from '../utils/formatters';

const integrations = [
  { label: 'Open Insurance MX', status: 'Sincronizado', icon: 'cloud' },
  { label: 'Telematics DriveScore', status: 'Compartiendo datos', icon: 'activity' },
  { label: 'Expediente clínico', status: 'Conectado', icon: 'heart' },
] as const;

export const ProfileScreen = () => {
  const { settings, toggleSetting } = useInsurance();

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <View className="flex-1 px-5 pt-8">
        <View className="rounded-[32px] border bg-white p-6 shadow-sm" style={{ borderColor: lightTheme.borderSoft }}>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
                Perfil asegurado
              </Text>
              <Text className="mt-1 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                Carla Andrade
              </Text>
              <Text className="mt-1 text-sm" style={{ color: lightTheme.textSecondary }}>
                ID AF-9927 · Último acceso {formatDateTime(new Date().toISOString())}
              </Text>
            </View>
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5ff]">
              <Feather name="shield" size={26} color={lightTheme.accent} />
            </View>
          </View>
        </View>

        <View className="mt-6 rounded-[32px] border bg-white p-6 shadow-sm" style={{ borderColor: lightTheme.borderSoft }}>
          <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
            Seguridad y alertas
          </Text>
          <View className="mt-4" style={{ gap: 20 }}>
            {(
              [
                {
                  key: 'biometricAccess',
                  label: 'Exigir biometría',
                  description: 'Face ID / Huella para validar siniestros y asistencias.',
                },
                {
                  key: 'proactiveAlerts',
                  label: 'Alertas proactivas',
                  description: 'Notificaciones push ante variaciones de riesgo.',
                },
                {
                  key: 'shareDrivingScore',
                  label: 'Compartir driving score',
                  description: 'Envío seguro de telemetría a instituciones conectadas.',
                },
              ] satisfies { key: keyof typeof settings; label: string; description: string }[]
            ).map((option) => (
              <View key={option.key} className="flex-row items-center justify-between">
                <View className="flex-1 pr-4">
                  <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {option.label}
                  </Text>
                  <Text className="mt-1 text-xs" style={{ color: lightTheme.textSecondary }}>
                    {option.description}
                  </Text>
                </View>
                <Switch
                  value={settings[option.key]}
                  onValueChange={() => toggleSetting(option.key)}
                  trackColor={{ true: lightTheme.accentSoft, false: '#cbd5f5' }}
                  thumbColor={settings[option.key] ? lightTheme.accent : '#f8fafc'}
                />
              </View>
            ))}
          </View>
        </View>

        <View className="mt-6 rounded-[32px] border bg-white p-6 shadow-sm" style={{ borderColor: lightTheme.borderSoft }}>
          <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
            Integraciones abiertas
          </Text>
          <View className="mt-4" style={{ gap: 16 }}>
            {integrations.map((integration) => (
              <View key={integration.label} className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-[#f1f5f9]">
                    <Feather name={integration.icon} size={18} color={lightTheme.accent} />
                  </View>
                  <View>
                    <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {integration.label}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {integration.status}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity className="rounded-full border px-4 py-2" style={{ borderColor: lightTheme.borderSoft }}>
                  <Text className="text-xs font-semibold" style={{ color: lightTheme.textPrimary }}>
                    Configurar
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};
