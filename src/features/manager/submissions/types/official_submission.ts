export interface OfficialSubmissionDetail {
  detailId: string
  parsedAnswerId: string
  questionId: string
  questionTitle: string
  maxScore: number
  score: number
  comment: string | null
}

/** 0 = AI, 1 = Giảng viên */
export type OfficialEvaluationType = 0 | 1

/** 0 = DRAFT, 1 = OFFICIAL */
export type OfficialHistoryStatus = 0 | 1

/** Một lần chấm của bài thi */
export interface OfficialSubmissionHistory {
  historyId: string
  evaluationType: OfficialEvaluationType
  evaluationTypeName: string
  gradingRound: number
  totalScore: number
  status: OfficialHistoryStatus
  statusName: string
  createdBy: string
  createdById: string | null
  createdAt: string
  /** Điểm từng câu của lần chấm này */
  details: OfficialSubmissionDetail[]
}

export interface OfficialSubmission {
  submissionId: string
  studentId: string
  studentCode: string
  studentName: string
  examinationName: string
  examinationCode: string
  paperSetCode: string
  semesterName: string
  semesterCode: string
  officialScore: number
  gradedBy: string
  gradedById: string | null
  /** historyId của lần chấm chính thức */
  historyId: string
  gradedAt: string
  details: OfficialSubmissionDetail[]
  histories: OfficialSubmissionHistory[]
}
