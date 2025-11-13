import React, { createContext, useContext, useMemo, useState } from 'react';

export type Policy = {
  id: string;
  alias: string;
  type: 'Auto' | 'Hogar' | 'Vida' | 'Gastos médicos';
  coveragePlan: string;
  sumAssured: number;
  premium: number;
  currency: string;
  status: 'active' | 'pending' | 'expired';
  nextPayment: string;
  riskScore: number;
  coverageHighlights: string[];
};

export type ClaimStatus = 'borrador' | 'enviado' | 'ajustando' | 'peritaje' | 'indemnizado';

export type Claim = {
  id: string;
  policyId: string;
  title: string;
  description: string;
  type: string;
  amount: number;
  incidentDate: string;
  status: ClaimStatus;
  channel: 'app' | 'open-finance' | 'broker';
  reference: string;
  adjuster: string;
  progress: number;
};

export type AssistanceTicket = {
  id: string;
  title: string;
  etaMinutes: number;
  detail: string;
  status: 'en-progreso' | 'listo' | 'agendado';
  contactChannel: 'tel' | 'chat' | 'video';
};

type SettingsState = {
  biometricAccess: boolean;
  proactiveAlerts: boolean;
  shareDrivingScore: boolean;
};

export type NewClaimInput = {
  policyId: string;
  title: string;
  description: string;
  type: string;
  amount: number;
  incidentDate: string;
};

type InsuranceContextValue = {
  policies: Policy[];
  claims: Claim[];
  assistanceTickets: AssistanceTicket[];
  settings: SettingsState;
  activePolicy: Policy;
  fileClaim: (payload: NewClaimInput) => void;
  toggleSetting: (key: keyof SettingsState) => void;
  scheduleAssistance: (title: string, detail: string) => AssistanceTicket;
};

const InsuranceContext = createContext<InsuranceContextValue | undefined>(undefined);

const initialPolicies: Policy[] = [
  {
    id: 'auto-executive',
    alias: 'Auto Ejecutivo 2025',
    type: 'Auto',
    coveragePlan: 'Integral + Bluelink',
    sumAssured: 950000,
    premium: 1850,
    currency: 'MXN',
    status: 'active',
    nextPayment: '2024-12-12T10:00:00Z',
    riskScore: 82,
    coverageHighlights: ['Auto de sustitución', 'Reparación en red certificada', 'Telemetría en vivo'],
  },
  {
    id: 'home-loft',
    alias: 'Hogar Loft CDMX',
    type: 'Hogar',
    coveragePlan: 'Premium + contenidos',
    sumAssured: 3400000,
    premium: 1230,
    currency: 'MXN',
    status: 'active',
    nextPayment: '2025-01-03T10:00:00Z',
    riskScore: 76,
    coverageHighlights: ['Reparación express', 'Cobertura gadgets', 'Asistencias 24/7'],
  },
  {
    id: 'health-flex',
    alias: 'Vida y Salud Flex',
    type: 'Gastos médicos',
    coveragePlan: 'Millennial Health',
    sumAssured: 15000000,
    premium: 980,
    currency: 'MXN',
    status: 'pending',
    nextPayment: '2024-12-20T10:00:00Z',
    riskScore: 64,
    coverageHighlights: ['Telemedicina', 'Reembolso digital', 'Wellness scoring'],
  },
];

const initialClaims: Claim[] = [
  {
    id: 'claim-402',
    policyId: 'auto-executive',
    title: 'Impacto lateral en Insurgentes',
    description: 'Colisión menor con daño en puerta trasera del conductor.',
    type: 'Daños materiales',
    amount: 32500,
    incidentDate: '2024-11-18T14:10:00Z',
    status: 'peritaje',
    channel: 'app',
    reference: 'AUTO-2211',
    adjuster: 'Adriana R.',
    progress: 0.72,
  },
  {
    id: 'claim-403',
    policyId: 'home-loft',
    title: 'Filtro de agua averiado',
    description: 'Daño por fuga en cocina que afectó gabinete y piso laminado.',
    type: 'Daño por agua',
    amount: 18200,
    incidentDate: '2024-11-26T09:42:00Z',
    status: 'ajustando',
    channel: 'open-finance',
    reference: 'HOME-8821',
    adjuster: 'SecureHome MX',
    progress: 0.54,
  },
  {
    id: 'claim-404',
    policyId: 'health-flex',
    title: 'Consulta especialista digital',
    description: 'Reembolso por videoconsulta de seguimiento.',
    type: 'Gastos médicos',
    amount: 1850,
    incidentDate: '2024-11-28T18:00:00Z',
    status: 'enviado',
    channel: 'broker',
    reference: 'HEALTH-2390',
    adjuster: 'Telemed MX',
    progress: 0.32,
  },
];

const initialTickets: AssistanceTicket[] = [
  {
    id: 'assist-001',
    title: 'Asistencia vial en curso',
    etaMinutes: 18,
    detail: 'Grua liviana asignada · Ruta periférico',
    status: 'en-progreso',
    contactChannel: 'tel',
  },
  {
    id: 'assist-002',
    title: 'Revisión inteligente del hogar',
    etaMinutes: 1440,
    detail: 'Técnico asignado para inspección de sensores',
    status: 'agendado',
    contactChannel: 'chat',
  },
  {
    id: 'assist-003',
    title: 'Telemedicina preventiva',
    etaMinutes: 5,
    detail: 'Coach de salud disponible en video',
    status: 'listo',
    contactChannel: 'video',
  },
];

const initialSettings: SettingsState = {
  biometricAccess: true,
  proactiveAlerts: true,
  shareDrivingScore: false,
};

export const InsuranceProvider = ({ children }: { children: React.ReactNode }) => {
  const [claims, setClaims] = useState(initialClaims);
  const [assistanceTickets, setAssistanceTickets] = useState(initialTickets);
  const [settings, setSettings] = useState(initialSettings);

  const fileClaim = (payload: NewClaimInput) => {
    const timestamp = new Date().toISOString();
    const newClaim: Claim = {
      id: `claim-${timestamp}`,
      reference: `SIM-${Math.floor(Math.random() * 9000)}`,
      status: 'enviado',
      channel: 'app',
      adjuster: 'Equipo digital',
      progress: 0.18,
      ...payload,
    };
    setClaims((prev) => [newClaim, ...prev]);
    return newClaim;
  };

  const toggleSetting = (key: keyof SettingsState) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scheduleAssistance = (title: string, detail: string) => {
    const ticket: AssistanceTicket = {
      id: `assist-${Date.now()}`,
      title,
      detail,
      etaMinutes: 30,
      status: 'agendado',
      contactChannel: 'chat',
    };
    setAssistanceTickets((prev) => [ticket, ...prev]);
    return ticket;
  };

  const value = useMemo(
    () => ({
      policies: initialPolicies,
      claims,
      assistanceTickets,
      settings,
      activePolicy: initialPolicies[0],
      fileClaim,
      toggleSetting,
      scheduleAssistance,
    }),
    [claims, assistanceTickets, settings]
  );

  return <InsuranceContext.Provider value={value}>{children}</InsuranceContext.Provider>;
};

export const useInsurance = () => {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error('useInsurance debe usarse dentro de InsuranceProvider');
  }
  return context;
};
