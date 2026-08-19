import {
  INITIAL_METRICS,
  INITIAL_RESOURCE_PRESSURE,
  FORECAST_24H,
  FORECAST_7D,
  FORECAST_30D,
  INITIAL_DEPARTMENTS,
  INITIAL_RECOMMENDATIONS,
  PROTECTED_CAPACITY,
  RESOURCE_ALLOCATIONS,
  INITIAL_APPOINTMENTS,
  INITIAL_BEDS,
  INITIAL_DOCTORS,
  INITIAL_DIAGNOSTICS,
  INITIAL_ALERTS,
  INITIAL_FEEDBACK_METRICS,
  INITIAL_AUDIT_LOGS,
} from '../data/mockData';
import {
  MetricCardData,
  ResourcePressureItem,
  ForecastDataPoint,
  DepartmentDemandItem,
  AIRecommendation,
  ProtectedCapacityItem,
  ResourceAllocationItem,
  AppointmentItem,
  BedItem,
  DoctorItem,
  DiagnosticUnitItem,
  AlertItem,
  FeedbackMetric,
  AuditLogItem,
  SimulationParams,
  SimulationResult,
} from '../types';

/**
 * CareSetu REST API Service Layer
 * Structured for seamless drop-in replacement with Flask REST APIs.
 */

// Simulated network latency for realism
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const CareSetuAPI = {
  // GET /api/dashboard
  async getDashboardOverview(): Promise<{
    metrics: MetricCardData[];
    resourcePressure: ResourcePressureItem[];
    departments: DepartmentDemandItem[];
    protectedCapacity: ProtectedCapacityItem[];
    activeAlertsCount: number;
    systemStatus: 'Operational' | 'High Pressure' | 'Surge Protocol';
  }> {
    await delay(60);
    return {
      metrics: INITIAL_METRICS,
      resourcePressure: INITIAL_RESOURCE_PRESSURE,
      departments: INITIAL_DEPARTMENTS,
      protectedCapacity: PROTECTED_CAPACITY,
      activeAlertsCount: 3,
      systemStatus: 'Operational',
    };
  },

  // GET /api/demand/forecast?horizon=24H|7D|30D
  async getDemandForecast(horizon: '24H' | '7D' | '30D' = '24H'): Promise<{
    horizon: string;
    data: ForecastDataPoint[];
    confidenceInterval: string;
    modelType: string;
    surgeWindow?: string;
  }> {
    await delay(80);
    if (horizon === '7D') {
      return {
        horizon: '7D',
        data: FORECAST_7D,
        confidenceInterval: '95%',
        modelType: 'Temporal Convolutional Net + ARIMA Ensemble',
        surgeWindow: 'Friday 16:00 - 23:00',
      };
    }
    if (horizon === '30D') {
      return {
        horizon: '30D',
        data: FORECAST_30D,
        confidenceInterval: '90%',
        modelType: 'Multi-Horizon Transformer Forecaster',
        surgeWindow: 'Week 4 Monsoon Wave',
      };
    }
    return {
      horizon: '24H',
      data: FORECAST_24H,
      confidenceInterval: '98%',
      modelType: 'DeepAR Probabilistic Recurrent Engine',
      surgeWindow: '18:00 - 22:00 (Evening Trauma & Acute)',
    };
  },

  // GET /api/resources/pressure
  async getResourcePressure(): Promise<ResourcePressureItem[]> {
    await delay(50);
    return INITIAL_RESOURCE_PRESSURE;
  },

  // GET /api/optimization/recommendations
  async getRecommendations(): Promise<AIRecommendation[]> {
    await delay(70);
    return INITIAL_RECOMMENDATIONS;
  },

  // POST /api/optimization/recommendations/:id/action
  async executeRecommendationAction(
    recId: string,
    action: 'APPROVE' | 'MODIFY' | 'REJECT',
    actorName: string,
    modifiedParams?: Partial<AIRecommendation>
  ): Promise<{ success: boolean; updatedRecommendation: AIRecommendation; auditLog: AuditLogItem }> {
    await delay(120);
    const target = INITIAL_RECOMMENDATIONS.find((r) => r.id === recId) || INITIAL_RECOMMENDATIONS[0];
    const updated: AIRecommendation = {
      ...target,
      ...modifiedParams,
      status: action === 'APPROVE' ? 'APPROVED' : action === 'MODIFY' ? 'MODIFIED' : 'REJECTED',
      approvedAt: action === 'APPROVE' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined,
      approvedBy: action === 'APPROVE' ? actorName : undefined,
    };

    const audit: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      user: actorName,
      action: `${action}_RECOMMENDATION`,
      category: 'Optimization Engine',
      details: `${action} decision on recommendation "${target.title}" (${target.id}).`,
    };

    return { success: true, updatedRecommendation: updated, auditLog: audit };
  },

  // GET /api/optimization/allocations
  async getAllocations(): Promise<{
    currentSituation: { predictedDemand: string; availableCapacity: string; resourcePressure: string };
    allocations: ResourceAllocationItem[];
    reasoningSteps: string[];
    expectedOutcomes: { waitingTime: string; resourceUtilization: string; emergencyReserve: string };
  }> {
    await delay(80);
    return {
      currentSituation: {
        predictedDemand: '+18% Peak Ingress',
        availableCapacity: '82% Total Ready',
        resourcePressure: 'HIGH (ICU 92%)',
      },
      allocations: RESOURCE_ALLOCATIONS,
      reasoningSteps: [
        'Emergency demand is forecast to increase by 28% between 18:00 and 22:00.',
        'Current ICU utilization has reached 92% with only 3 non-reserved beds open.',
        'Five ICU beds must remain strictly reserved for polytrauma and code blue arrivals.',
        'Two emergency physicians are currently finishing elective shifts and available for acute rotation.',
        'Optimization model recommends reallocating beds and staff from lower-demand elective departments.',
      ],
      expectedOutcomes: {
        waitingTime: '42 min → 34 min (-19%)',
        resourceUtilization: '82% → 89% (Optimal load)',
        emergencyReserve: '100% Protected (5 ICU Beds, 3 Trauma Docs)',
      },
    };
  },

  // POST /api/scenarios/run
  async runScenarioSimulation(params: SimulationParams): Promise<SimulationResult> {
    await delay(150);

    // Dynamic mathematical simulation model
    const demandMultiplier = params.patientDemandPercent / 100;
    const emergencyFactor = params.emergencyAdmissions / 20;
    const doctorFactor = 50 / Math.max(params.availableDoctors, 15);
    const bedFactor = 300 / Math.max(params.availableBeds, 100);
    const massCasualtyPenalty = params.massCasualtyActive ? 1.45 : 1.0;
    const fluSurgePenalty = params.fluSurgeActive ? 1.2 : 1.0;
    const absenceFactor = 1 + params.staffAbsencePercent / 100;

    // Calculate simulated waiting time (Base: 38 min)
    const rawWait = Math.round(
      38 * demandMultiplier * emergencyFactor * doctorFactor * massCasualtyPenalty * fluSurgePenalty * absenceFactor
    );
    const simulatedWait = Math.max(12, Math.min(180, rawWait));

    // Calculate simulated bed utilization (Base: 85%)
    const rawBedUtil = Math.round(85 * demandMultiplier * (1 / (params.availableBeds / 340)) * fluSurgePenalty);
    const simulatedBedUtil = Math.max(45, Math.min(100, rawBedUtil));

    // Doctor workload (Base: 78%)
    const rawDocWorkload = Math.round(78 * demandMultiplier * doctorFactor * massCasualtyPenalty * absenceFactor);
    const simulatedDocWorkload = Math.max(40, Math.min(100, rawDocWorkload));

    // Diagnostic utilization (Base: 76%)
    const rawDiagUtil = Math.round(76 * demandMultiplier * (params.massCasualtyActive ? 1.35 : 1.05));
    const simulatedDiagUtil = Math.max(40, Math.min(100, rawDiagUtil));

    // Emergency capacity status
    let emgStatus: 'NORMAL' | 'WARNING' | 'CRITICAL' = 'NORMAL';
    let emgText = 'Protected (5 Beds / 3 Docs)';
    if (simulatedBedUtil > 94 || simulatedWait > 65 || params.massCasualtyActive) {
      emgStatus = 'CRITICAL';
      emgText = 'Compromised (Surge Protocol Required)';
    } else if (simulatedBedUtil > 88 || simulatedWait > 45) {
      emgStatus = 'WARNING';
      emgText = 'Strained (Buffer Depleting)';
    }

    const bottlenecks: string[] = [];
    if (simulatedBedUtil > 90) bottlenecks.push('ICU & HDU Bed Occupancy Critical (>90%)');
    if (simulatedDocWorkload > 88) bottlenecks.push('Emergency Physician Fatigue Index High');
    if (simulatedWait > 50) bottlenecks.push('Triage Door-to-Doctor Wait Exceeds Standard Threshold');
    if (simulatedDiagUtil > 90) bottlenecks.push('CT Scanner Imaging Queue Backlog Expected');
    if (bottlenecks.length === 0) bottlenecks.push('All hospital resource buffers within nominal tolerances');

    const mitigations: string[] = [];
    if (simulatedBedUtil > 90) mitigations.push('Fast-track step-down HDU transfers & pause non-urgent elective admissions');
    if (simulatedDocWorkload > 85) mitigations.push('Mobilize on-call reserve physician pool & reassign OPD specialists');
    if (simulatedDiagUtil > 85) mitigations.push('Reserve CT-2 exclusively for trauma stroke protocol and defer outpatient scans');
    if (mitigations.length === 0) mitigations.push('Maintain active continuous monitoring. No immediate override necessary.');

    return {
      waitingTime: { current: 38, simulated: simulatedWait, unit: 'min' },
      bedUtilization: { current: 85, simulated: simulatedBedUtil, unit: '%' },
      doctorWorkload: { current: 78, simulated: simulatedDocWorkload, unit: '%' },
      diagnosticUtilization: { current: 76, simulated: simulatedDiagUtil, unit: '%' },
      emergencyCapacity: { current: 'Protected (5 Beds)', simulated: emgText, status: emgStatus },
      triageBottlenecks: bottlenecks,
      recommendedMitigations: mitigations,
    };
  },

  // GET /api/resources/beds
  async getBeds(): Promise<BedItem[]> {
    await delay(50);
    return INITIAL_BEDS;
  },

  // GET /api/resources/doctors
  async getDoctors(): Promise<DoctorItem[]> {
    await delay(50);
    return INITIAL_DOCTORS;
  },

  // GET /api/resources/diagnostics
  async getDiagnostics(): Promise<DiagnosticUnitItem[]> {
    await delay(50);
    return INITIAL_DIAGNOSTICS;
  },

  // GET /api/appointments
  async getAppointments(): Promise<AppointmentItem[]> {
    await delay(50);
    return INITIAL_APPOINTMENTS;
  },

  // GET /api/alerts
  async getAlerts(): Promise<AlertItem[]> {
    await delay(50);
    return INITIAL_ALERTS;
  },

  // GET /api/feedback
  async getFeedbackMetrics(): Promise<{
    historical: FeedbackMetric[];
    overallMape: number;
    acceptanceRate: number;
    avgWaitReduction: string;
    totalDecisionsApproved: number;
  }> {
    await delay(60);
    return {
      historical: INITIAL_FEEDBACK_METRICS,
      overallMape: 3.4,
      acceptanceRate: 94.7,
      avgWaitReduction: '↓ 22.8%',
      totalDecisionsApproved: 342,
    };
  },

  // GET /api/audit-logs
  async getAuditLogs(): Promise<AuditLogItem[]> {
    await delay(40);
    return INITIAL_AUDIT_LOGS;
  },
};
