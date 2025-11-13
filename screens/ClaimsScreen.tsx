import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useInsurance } from '../contexts/InsuranceContext';
import { lightTheme } from '../theme/palette';
import { formatCurrency, formatDateTime } from '../utils/formatters';

const filters = [
  { key: 'all', label: 'Todos' },
  { key: 'enviado', label: 'Enviados' },
  { key: 'ajustando', label: 'En ajuste' },
  { key: 'peritaje', label: 'Peritaje' },
  { key: 'indemnizado', label: 'Indemnizados' },
] as const;

type FilterKey = (typeof filters)[number]['key'];

export const ClaimsScreen = () => {
  const { claims } = useInsurance();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredClaims = useMemo(() => {
    if (activeFilter === 'all') return claims;
    return claims.filter((claim) => claim.status === activeFilter);
  }, [claims, activeFilter]);

  const totalExposure = useMemo(
    () => filteredClaims.reduce((acc, claim) => acc + claim.amount, 0),
    [filteredClaims]
  );

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 28 }}>
          <View>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Siniestros
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              Seguimiento inteligente
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              Consulta cada fase, documentos y referencias vinculadas con tu API de finanzas abiertas.
            </Text>
          </View>

          <View className="flex-row" style={{ gap: 8 }}>
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <TouchableOpacity
                  key={filter.key}
                  onPress={() => setActiveFilter(filter.key)}
                  className="flex-1 rounded-2xl border px-3 py-3"
                  style={{
                    borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                    backgroundColor: isActive ? lightTheme.accentSoft : lightTheme.surface,
                  }}>
                  <Text
                    className="text-center text-xs font-semibold"
                    style={{ color: isActive ? lightTheme.accentContrast : lightTheme.textSecondary }}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View className="rounded-[32px] border bg-white p-5 shadow-sm" style={{ borderColor: lightTheme.borderSoft }}>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Exposición estimada
            </Text>
            <Text className="mt-2 text-3xl font-semibold" style={{ color: lightTheme.accentContrast }}>
              {formatCurrency(totalExposure)}
            </Text>
            <Text className="mt-1 text-xs" style={{ color: lightTheme.textSecondary }}>
              {filteredClaims.length} casos · Actualizado en tiempo real
            </Text>
          </View>

          <View style={{ gap: 18 }}>
            {filteredClaims.map((claim) => (
              <View
                key={claim.id}
                className="rounded-[32px] border bg-white p-5 shadow-sm"
                style={{ borderColor: lightTheme.borderSoft }}>
                <View className="flex-row items-start justify-between">
                  <View style={{ flex: 1, paddingRight: 16 }}>
                    <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
                      {claim.type}
                    </Text>
                    <Text className="mt-1 text-lg font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {claim.title}
                    </Text>
                    <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
                      {claim.description}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {formatCurrency(claim.amount)}
                    </Text>
                    <Text className="mt-1 text-xs" style={{ color: lightTheme.textSecondary }}>
                      {formatDateTime(claim.incidentDate)}
                    </Text>
                  </View>
                </View>

                <View className="mt-4 rounded-3xl bg-[#f5f9fc] p-4">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        Estatus
                      </Text>
                      <Text className="mt-1 text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {claim.status}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        Ajustador
                      </Text>
                      <Text className="mt-1 text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {claim.adjuster}
                      </Text>
                    </View>
                  </View>
                  <View className="mt-3">
                    <View className="flex-row items-center justify-between">
                      <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                        Progreso
                      </Text>
                      <Text className="text-xs font-semibold" style={{ color: lightTheme.textSecondary }}>
                        {Math.round(claim.progress * 100)}%
                      </Text>
                    </View>
                    <View className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                      <View
                        className="h-full rounded-full"
                        style={{ width: `${claim.progress * 100}%`, backgroundColor: lightTheme.accent }}
                      />
                    </View>
                  </View>
                </View>

                <View className="mt-4 flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <Feather name="link" size={16} color={lightTheme.textSecondary} />
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      Ref: {claim.reference}
                    </Text>
                  </View>
                  <TouchableOpacity
                    className="rounded-full border px-4 py-2"
                    style={{ borderColor: lightTheme.borderSoft }}
                    onPress={() => {
                      // Solo mostramos mensaje mock
                      Alert.alert('Detalle del siniestro', 'Simulación lista para demo de open insurance.');
                    }}>
                    <Text className="text-xs font-semibold" style={{ color: lightTheme.textPrimary }}>
                      Ver detalle
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
