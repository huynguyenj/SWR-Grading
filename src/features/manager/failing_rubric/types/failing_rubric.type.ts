export interface FailingCriteriaType {
  failingCriteriaId: string
  code: string
  area: string
  failingDescription: string
  consequence: string
  createdDate: string // ISO date
}

export interface FailingRubricType {
  failingRubricId: string
  fileName: string
  fileDescription: string | null
  version: number
  isCurrent: boolean
  createdDate: string // ISO date
  uploadedById: string
  uploadedByName: string
  examinationId: string | null
  criteriaCount: number
  criteria: FailingCriteriaType[]
}
