export interface GradingSessionType {
      gradingSessionId: string
      examinationSessionId: string
      title: string
      createdDate: string
      updatedDate: string
      deadline: string
      numberSubmissions: number
      type: 0 | 1
      unassignedSubmissions: number
}