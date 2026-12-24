import type { ExamSessionStatusType } from '@/features/manager/examination_session/types/exam_session_type'

export interface ExaminationSessionStudentType {
  studentId: string
  studentCode: string
  fullName: string
  email: string
}

export interface ExaminationSessionSemesterType {
  semesterId: string
  semesterCode: string
  name: string
  startDate: string
  endDate: string
}

export interface ExaminationSessionExaminationType {
  examinationId: string
  name: string
  startDate: string
  endDate: string
}

export interface ExaminationSessionType {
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
  students: ExaminationSessionStudentType[]

  semester: ExaminationSessionSemesterType
  examination: ExaminationSessionExaminationType
}

/** Một dòng lỗi khi import danh sách sinh viên vào đợt thi */
export interface ImportExamSessionStudentErrorRow {
  row: number
  studentCode: string | null
  message: string
}

/** Kết quả import Excel sinh viên vào đợt thi (data của response, kể cả khi IMPORT_COMPLETED_WITH_ERRORS) */
export interface ImportExamSessionStudentResultType {
  examinationSessionId: string
  totalRows: number
  importedCount: number
  skippedCount: number
  errorCount: number
  importedStudents: unknown[]
  errors: ImportExamSessionStudentErrorRow[]
}

/** Sinh viên trong thống kê nộp bài của đợt thi (submissionId null = chưa nộp) */
export interface ExamSessionSubmissionStudentType {
  studentId: string
  studentCode: string
  fullName: string
  email: string
  submissionId: string | null
}

/** Data của GET examination-sessions/{id}/missing-submissions */
export interface ExamSessionSubmissionStatusType {
  examinationSessionId: string
  examinationCode: string
  totalStudents: number
  submittedCount: number
  missingCount: number
  missingStudents: ExamSessionSubmissionStudentType[]
  submittedStudents: ExamSessionSubmissionStudentType[]
}

/** Một phần tử trong `errors` khi upload bài nộp thất bại (UPLOAD_FAILED) */
export interface SubmissionUploadErrorType {
  submissionId: string
  fileSubmissions: string
  submissionFile: string
  studentId: string
  studentExaminationId: string
  status: string
  isSuccess: boolean
  errorMessage: string
  errorCode: string
  isReplaced: boolean
  studentCode: string | null
  folderName: string | null
}

// export const SESSION_STATUS_LABEL: Record<
//   ExaminationSessionType['status'],
//   string
// > = {
//   0: 'Nháp',
//   1: 'Đang diễn ra',
//   2: 'Đã đóng',
//   3: 'Đã hoàn thành',
//   4: 'Đã hủy',
// }

// export const SESSION_STATUS_CLASS: Record<
//   ExaminationSessionType['status'],
//   string
// > = {
//   0: 'bg-bg-muted text-text-secondary',
//   1: 'bg-blue-100 text-blue-700',
//   2: 'bg-orange-100 text-orange-700',
//   3: 'bg-green-100 text-green-700',
//   4: 'bg-red-100 text-red-700',
// }