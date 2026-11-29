export type ExamSessionStatusType = 0 | 1 | 2 | 3

export interface ExamSessionStudentType {
  studentId: string
  studentCode: string
  fullName: string
  email: string
}

export interface ExamSessionSemesterType {
  semesterId: string
  semesterCode: string
  name: string
  startDate: string
  endDate: string
}

export interface ExamSessionExaminationType {
  examinationId: string
  name: string
  startDate: string
  endDate: string
}

export interface ExamSessionType {
  examinationSessionId: string
  examinationId: string
  examinationCode: string
  startDate: string
  startTime: string
  status: ExamSessionStatusType
  semesterId: string
  paperSetId: string

  createdDay: string
  updatedDay: string

  totalSubmission: number
  students: ExamSessionStudentType[]

  semester: ExamSessionSemesterType
  examination: ExamSessionExaminationType
}
