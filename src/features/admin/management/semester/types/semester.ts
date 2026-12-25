import type { PaperSetType } from "@/features/lecturer/examination_materials/types/exam_material.type"
import type { ExaminationType } from "../../examination/types/examination.type"

export type SemesterStatus = 0 | 1 | 2
// export const SemesterTranslate: Record<number, SemesterStatus> = {
//   0: 'Sắp diễn ra',
//   1: 'Đang hoạt động',
//   2: 'Đã đóng'
// } 
export interface SemesterType {
  semesterId: string
  name: string
  semesterCode: string
  startDate: string // ISO date
  endDate: string // ISO date
  status: SemesterStatus
  examCount: number
}

export interface SemesterDetailType extends SemesterType {
  paperSets: PaperSetType[]
  examinations: ExaminationType[]
}

/** Sinh viên thuộc học kỳ (GET semesters/{id}/students) */
export interface SemesterStudentType {
  studentId: string
  semesterId: string
  studentCode: string
  fullName: string
  lecturerName: string | null
  lecturerCode: string | null
}

export interface ImportStudentErrorRow {
  rowIndex: number
  studentCode: string | null
  staffCode: string | null
  reason: string
}

export interface ImportStudentResultType {
  isPreview: boolean
  totalRows: number
  successCount: number
  failureCount: number
  errors: ImportStudentErrorRow[]
  importedStudents: unknown[]
}