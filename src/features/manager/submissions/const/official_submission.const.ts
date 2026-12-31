import type { OfficialEvaluationType, OfficialHistoryStatus } from '../types/official_submission'

export const EVALUATION_TYPE_LABEL: Record<OfficialEvaluationType, string> = {
  0: 'AI',
  1: 'Giảng viên',
}

export const EVALUATION_TYPE_CLASS: Record<OfficialEvaluationType, string> = {
  0: 'bg-brand-orange/10 text-brand-orange',
  1: 'bg-brand-wine/10 text-brand-wine',
}

export const HISTORY_STATUS_LABEL: Record<OfficialHistoryStatus, string> = {
  0: 'Bản nháp',
  1: 'Chính thức',
}

export const HISTORY_STATUS_CLASS: Record<OfficialHistoryStatus, string> = {
  0: 'bg-bg-muted text-text-secondary',
  1: 'bg-success/10 text-success',
}
