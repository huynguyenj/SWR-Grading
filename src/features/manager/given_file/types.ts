import type { ExaminationKind, ExaminationStatus } from '@/features/admin/management/examination/types/examination.type'

export interface GivenFile {
  givenFileId: string
  displayName: string
  version: number
  isCurrent: boolean
  createdDate: string
  uploadedById: string
  uploadedByName: string
}

export interface GivenFileExamination {
  examinationId: string
  name: string
  examinationType: ExaminationKind
  startDate: string
  endDate: string
  givenFileLocksOn: string
  status: ExaminationStatus
  semesterId: string
  givenFileId: string | null
}

export interface SemesterOption {
  semesterId: string
  semesterCode: string
}
