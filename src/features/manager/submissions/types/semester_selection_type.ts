export interface ExaminationSessionOption {
  examinationSessionId: string
  examinationCode: string
  startDate: string
  startTime: string
}

export interface ExaminationOption {
  examinationId: string
  name: string
  startDate: string
  endDate: string
  sessions: ExaminationSessionOption[]
}

export interface SemesterWithExaminations {
  semesterId: string
  semesterCode: string
  name: string
  startDate: string
  endDate: string
  examinations: ExaminationOption[]
}

export interface SemesterWithExaminationsResponse {
  items: SemesterWithExaminations[]
  totalCount: number
  totalPages: number
  hasPrevious: boolean
  hasNext: boolean
}