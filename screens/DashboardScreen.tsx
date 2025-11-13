import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { TabKey } from '../components/BottomTabs';
import { useInsurance } from '../contexts/InsuranceContext';
import { lightTheme } from '../theme/palette';
import { formatCurrency, formatDate } from '../utils/formatters';

const quickActions = [
  { label: 'Reportar siniestro', icon: 'alert-triangle', tab: 'claims' },
  { label: 'Asistencia inmediata', icon: 'phone-call', tab: 'assist' },
  { label: 'Agregar póliza', icon: 'plus-circle', tab: undefined },
] as const;

type DashboardScreenProps = {
  onNavigate: (tab: TabKey) => void;
};

export const DashboardScreen = ({ onNavigate }: DashboardScreenProps) => {
  const { policies, assistanceTickets, activePolicy } = useInsurance();
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const activeAssistances = useMemo(() => assistanceTickets.slice(0, 3), [assistanceTickets]);

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 140, paddingHorizontal: 20, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
            backgroundColor: lightTheme.heroGradient[0],
            marginHorizontal: -20,
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 32,
            overflow: 'hidden',
          }}>
          <View
            style={{
              position: 'absolute',
              right: -60,
              top: -40,
              height: 180,
              width: 180,
              backgroundColor: lightTheme.heroGradient[1],
              borderRadius: 90,
              opacity: 0.6,
            }}
          />
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="h-12 w-12 items-center justify-center rounded-full border border-white bg-white/80 shadow">
                <Text className="text-base font-semibold text-[#0f4c75]">CA</Text>
              </View>
              <View>
                <Text className="text-[11px] uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
                  Aegis Seguros
                </Text>
                <Text className="text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                  Carla Andrade
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setShowSearch((prev) => !prev)}
              className="h-11 w-11 items-center justify-center rounded-full bg-white shadow">
              <Feather name="search" size={18} color={lightTheme.textPrimary} />
            </TouchableOpacity>
          </View>

          {showSearch && (
            <View className="mt-5 flex-row items-center rounded-3xl border border-white/70 bg-white/90 px-4 py-3">
              <Feather name="file-text" size={16} color="#94a3b8" />
              <TextInput
                value={searchValue}
                onChangeText={setSearchValue}
                placeholder="Buscar pólizas, asistencias o siniestros"
                placeholderTextColor="#94a3b8"
                className="ml-3 flex-1 text-sm text-[#0f172a]"
              />
              {searchValue.length > 0 && (
                <TouchableOpacity onPress={() => setSearchValue('')}>
                  <Feather name="x-circle" size={16} color="#94a3b8" />
                </TouchableOpacity>
              )}
            </View>
          )}

          <Text className="mt-8 text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
            Cobertura central
          </Text>
          <Text className="mt-1 text-4xl font-semibold" style={{ color: lightTheme.textPrimary }}>
            {activePolicy.alias}
          </Text>
          <View className="mt-6 rounded-[32px] bg-white/90 p-4 shadow-sm">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-sm text-slate-500">Suma asegurada</Text>
                <Text className="mt-1 text-2xl font-semibold text-[#0f4c75]">
                  {formatCurrency(activePolicy.sumAssured)}
                </Text>
              </View>
              <View>
                <Text className="text-sm text-slate-500">Próximo pago</Text>
                <Text className="mt-1 text-lg font-semibold text-[#1b4965]">
                  {formatDate(activePolicy.nextPayment)}
                </Text>
              </View>
            </View>
            <View className="mt-4 flex-row items-center justify-between">
              <Text className="text-sm text-slate-600">Riesgo monitoreado</Text>
              <View className="flex-row items-center gap-2">
                <Text className="text-lg font-semibold text-[#1b4965]">{activePolicy.riskScore}/100</Text>
                <View className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                  <View
                    className="h-full rounded-full"
                    style={{ width: `${activePolicy.riskScore}%`, backgroundColor: lightTheme.accent }}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={{ gap: 32 }}>
          <View>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Acciones rápidas
            </Text>
            <View className="mt-4 flex-row" style={{ columnGap: 12 }}>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.label}
                  onPress={() => {
                    if (action.tab) {
                      onNavigate(action.tab);
                      return;
                    }
                    Alert.alert(action.label, 'Pronto podrás agregar nuevas pólizas desde la app.');
                  }}
                  className="flex-1 rounded-[28px] px-4 py-5"
                  style={{ backgroundColor: lightTheme.surface, borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-[#f2fbff]">
                    <Feather name={action.icon} size={20} color={lightTheme.accent} />
                  </View>
                  <Text className="mt-3 text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {action.label}
                  </Text>
                  <Text className="mt-1 text-xs" style={{ color: lightTheme.textSecondary }}>
                    Bajo estándares Open Insurance
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View>
            <View className="flex-row items-center justify-between">
              <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
                Pólizas
              </Text>
              <TouchableOpacity onPress={() => onNavigate('claims')}>
                <Text className="text-xs font-semibold text-[#0f4c75]">Ver siniestros</Text>
              </TouchableOpacity>
            </View>
            <View className="mt-4" style={{ gap: 16 }}>
              {policies.map((policy) => (
                <View
                  key={policy.id}
                  className="rounded-[32px] border bg-white p-5 shadow-sm"
                  style={{ borderColor: lightTheme.borderSoft }}>
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
                        {policy.type}
                      </Text>
                      <Text className="mt-1 text-lg font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {policy.alias}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text
                        className="rounded-full px-3 py-1 text-[11px] font-semibold"
                        style={{
                          backgroundColor: policy.status === 'active' ? lightTheme.accentSoft : '#fff1e6',
                          color: policy.status === 'active' ? lightTheme.accentContrast : lightTheme.warning,
                        }}>
                        {policy.status === 'active' ? 'Activa' : policy.status === 'pending' ? 'Pendiente' : 'Expirada'}
                      </Text>
                      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
                        {policy.coveragePlan}
                      </Text>
                    </View>
                  </View>
                  <View className="mt-4 flex-row justify-between">
                    <View>
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        Prima mensual
                      </Text>
                      <Text className="mt-1 text-xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {formatCurrency(policy.premium)}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        Próxima fecha
                      </Text>
                      <Text className="mt-1 text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {formatDate(policy.nextPayment)}
                      </Text>
                    </View>
                  </View>
                  <View className="mt-4 flex-row flex-wrap gap-2">
                    {policy.coverageHighlights.map((item) => (
                      <View
                        key={`${policy.id}-${item}`}
                        className="rounded-full px-3 py-1"
                        style={{ backgroundColor: '#f1f5f9' }}>
                        <Text className="text-[11px] font-semibold" style={{ color: lightTheme.textSecondary }}>
                          {item}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Asistencias en curso
            </Text>
            <View className="mt-4" style={{ gap: 12 }}>
              {activeAssistances.map((ticket) => (
                <View
                  key={ticket.id}
                  className="rounded-[28px] border bg-white p-4 shadow-sm"
                  style={{ borderColor: lightTheme.borderSoft }}>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {ticket.title}
                    </Text>
                    <Text className="text-sm font-semibold text-[#0f4c75]">{ticket.etaMinutes} min</Text>
                  </View>
                  <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
                    {ticket.detail}
                  </Text>
                  <View className="mt-3 flex-row items-center justify-between">
                    <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                      {ticket.status}
                    </Text>
                    <View className="flex-row items-center gap-1">
                      <Feather
                        name={
                          ticket.contactChannel === 'tel'
                            ? 'phone'
                            : ticket.contactChannel === 'chat'
                              ? 'message-circle'
                              : 'video'
                        }
                        size={16}
                        color={lightTheme.accent}
                      />
                      <Text className="text-xs font-semibold" style={{ color: lightTheme.accent }}>
                        Canal directo
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
