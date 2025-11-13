import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useInsurance } from '../contexts/InsuranceContext';
import { lightTheme } from '../theme/palette';

const assistanceCatalog = [
  {
    key: 'roadside',
    title: 'Asistencia vial premium',
    description: 'Grua, paso de corriente y monitoreo de trayecto en vivo.',
  },
  {
    key: 'home',
    title: 'Reparaciones del hogar',
    description: 'Fontanería, electricidad y sensores conectados a la nube.',
  },
  {
    key: 'health',
    title: 'Telemedicina + wellness',
    description: 'Consulta por video, recetas digitales y coach preventivo.',
  },
] as const;

export const AssistScreen = () => {
  const { assistanceTickets, scheduleAssistance } = useInsurance();
  const [selectedService, setSelectedService] = useState<(typeof assistanceCatalog)[number]['key']>('roadside');
  const [notes, setNotes] = useState('');

  const handleSchedule = () => {
    const catalog = assistanceCatalog.find((item) => item.key === selectedService);
    if (!catalog) return;
    const ticket = scheduleAssistance(catalog.title, notes || catalog.description);
    Alert.alert('Asistencia agendada', `Ticket ${ticket.id} listo. Te contactaremos por chat.`);
    setNotes('');
  };

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 28 }}>
          <View>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Asistencias 24/7
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              Servicios conectados
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              Orquesta servicios en campo, telemedicina o mantenimientos conectados a tus pólizas.
            </Text>
          </View>

          <View className="rounded-[32px] border bg-white p-5 shadow-sm" style={{ borderColor: lightTheme.borderSoft }}>
            <Text className="text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
              Solicitar asistencia
            </Text>
            <View className="mt-4 flex-row" style={{ gap: 12 }}>
              {assistanceCatalog.map((service) => {
                const isActive = service.key === selectedService;
                return (
                  <TouchableOpacity
                    key={service.key}
                    onPress={() => setSelectedService(service.key)}
                    className="flex-1 rounded-[24px] border px-4 py-4"
                    style={{
                      borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                      backgroundColor: isActive ? lightTheme.accentSoft : '#f8fafc',
                    }}>
                    <Text
                      className="text-sm font-semibold"
                      style={{ color: isActive ? lightTheme.accentContrast : lightTheme.textPrimary }}>
                      {service.title}
                    </Text>
                    <Text className="mt-2 text-xs" style={{ color: lightTheme.textSecondary }}>
                      {service.description}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Describe lo que necesitas"
              multiline
              placeholderTextColor="#94a3b8"
              className="mt-4 rounded-3xl border px-4 py-4"
              style={{ borderColor: lightTheme.borderSoft, backgroundColor: '#f8fafc', minHeight: 110 }}
            />
            <TouchableOpacity
              onPress={handleSchedule}
              className="mt-4 rounded-[28px] bg-[#0f4c75] px-4 py-4"
              activeOpacity={0.85}>
              <Text className="text-center text-base font-semibold text-white">Agendar asistencia</Text>
            </TouchableOpacity>
          </View>

          <View>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Tickets recientes
            </Text>
            <View className="mt-4" style={{ gap: 14 }}>
              {assistanceTickets.map((ticket) => (
                <View
                  key={ticket.id}
                  className="rounded-[28px] border bg-white p-4 shadow-sm"
                  style={{ borderColor: lightTheme.borderSoft }}>
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {ticket.title}
                      </Text>
                      <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                        ETA {ticket.etaMinutes} min
                      </Text>
                    </View>
                    <View className="rounded-full px-3 py-1" style={{ backgroundColor: lightTheme.accentSoft }}>
                      <Text className="text-[11px] font-semibold" style={{ color: lightTheme.accentContrast }}>
                        {ticket.status}
                      </Text>
                    </View>
                  </View>
                  <Text className="mt-3 text-sm" style={{ color: lightTheme.textSecondary }}>
                    {ticket.detail}
                  </Text>
                  <View className="mt-3 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <Feather
                        name={
                          ticket.contactChannel === 'tel'
                            ? 'phone-call'
                            : ticket.contactChannel === 'chat'
                              ? 'message-circle'
                              : 'video'
                        }
                        size={16}
                        color={lightTheme.accent}
                      />
                      <Text className="text-xs font-semibold" style={{ color: lightTheme.accent }}>
                        Canal preferido
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => Alert.alert('Seguimiento', 'Conecta directo con el proveedor.')}>
                      <Text className="text-xs font-semibold text-[#0f4c75]">Contactar</Text>
                    </TouchableOpacity>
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
