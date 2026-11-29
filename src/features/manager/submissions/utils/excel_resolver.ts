
import * as XLSX from 'xlsx'
import { formatDate } from '@/utils/format'
import type { OfficialSubmission } from '../types/official_submission'

export function exportOfficialSubmissionsToExcel(
  submissions: OfficialSubmission[],
  fileName = 'bao-cao-diem-chinh-thuc.xlsx',
) {
  const rows = submissions.map((submission, index) => ({
    STT: index + 1,
    'Tên sinh viên': submission.studentName,
    'Mã sinh viên': submission.studentCode,
    'Kì thi': submission.examinationName,
    'Mã thi': submission.examinationCode,
    'Mã đề': submission.paperSetCode,
    'Học kì': submission.semesterName,
    'Điểm chính thức': submission.officialScore,
    'Người chấm': submission.gradedBy,
    'Thời gian chấm': submission.gradedAt
      ? formatDate(submission.gradedAt)
      : '',
    'Chi tiết chấm': submission.details
      .map((detail) => {
        const comment = detail.comment?.trim() || 'Không có nhận xét'

        return [
          `${detail.questionTitle}`,
          `Điểm: ${detail.score}/${detail.maxScore}`,
          `Nhận xét: ${comment}`,
        ].join(' | ')
      })
      .join('\n'),
  }))

  const worksheet = XLSX.utils.json_to_sheet(rows)

  worksheet['!cols'] = [
    { wch: 5 },  // STT
    { wch: 25 }, // Tên sinh viên
    { wch: 15 }, // Mã sinh viên
    { wch: 30 }, // Kì thi
    { wch: 15 }, // Mã thi
    { wch: 15 }, // Mã đề
    { wch: 20 }, // Học kì
    { wch: 18 }, // Điểm chính thức
    { wch: 25 }, // Người chấm
    { wch: 22 }, // Thời gian chấm
    { wch: 70 }, // Chi tiết chấm
  ]

  // Bật chế độ xuống dòng cho cột Chi tiết chấm
  rows.forEach((_, index) => {
    const cellAddress = XLSX.utils.encode_cell({
      r: index + 1,
      c: 10,
    })

    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = {
        alignment: {
          wrapText: true,
          vertical: 'top',
        },
      }
    }
  })

  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    'Điểm chính thức',
  )

  XLSX.writeFile(workbook, fileName)
}
