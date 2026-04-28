export type ConformanceStatus = 'conforme' | 'nao_conforme' | 'atencao' | 'nao_aplicavel'

export type Priority = 'alta' | 'media' | 'baixa'

export interface NRItem {
  id: string
  nr: string
  nrNumber: number
  item: string
  subitem?: string
  description: string
  auditQuestion: string
  conformanceCriteria: string
  practicalGuidance: string
  category: string
}

export interface AuditFinding {
  id: string
  nrItemId: string
  nrItem: NRItem
  status: ConformanceStatus
  evidence?: string
  notes?: string
  imageUrl?: string
  createdAt: Date
}

export interface ActionItem {
  id: string
  findingId: string
  nrReference: string
  problem: string
  recommendedAction: string
  suggestedDeadline: string
  responsible?: string
  priority: Priority
  status: 'pendente' | 'em_andamento' | 'concluido'
  createdAt: Date
}

export interface Audit {
  id: string
  companyName: string
  cnpj?: string
  address?: string
  auditor: string
  date: Date
  nrs: string[]
  findings: AuditFinding[]
  actionPlan: ActionItem[]
  status: 'em_andamento' | 'concluida' | 'revisao'
  conformancePercentage: number
}

export interface ImageAnalysisResult {
  status: ConformanceStatus
  nrReferences: Array<{ nr: string; item: string; description: string }>
  findings: string[]
  recommendations: string[]
  summary: string
  riskLevel: 'critico' | 'alto' | 'medio' | 'baixo'
}

export interface DocumentAnalysisResult {
  documentType: string
  nrReferences: Array<{ nr: string; item: string; compliance: ConformanceStatus; observation: string }>
  gaps: string[]
  compliantItems: string[]
  summary: string
  overallCompliance: ConformanceStatus
  recommendations: string[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface DashboardMetrics {
  totalAudits: number
  conformanceRate: number
  criticalFindings: number
  openActionItems: number
  auditsByNR: Array<{ nr: string; count: number; conformance: number }>
  recentAudits: Audit[]
  findingsByStatus: Array<{ status: string; count: number; color: string }>
  trendData: Array<{ month: string; conformance: number; audits: number }>
}
