import * as XLSX from 'xlsx'

export interface ExcelSheetData {
  name: string
  /** Mỗi phần tử là 1 dòng, mỗi dòng là mảng giá trị ô (đã đổi sang chuỗi) */
  rows: string[][]
}

export const EXCEL_FILE_PATTERN = /\.(xlsx|xls|csv)$/i

/** Kiểm tra file có phải Excel (theo đuôi file) */
export function isExcelFile(file: File) {
  return EXCEL_FILE_PATTERN.test(file.name)
}

/**
 * Đọc file Excel (File hoặc Blob tải từ API) và trả về dữ liệu từng sheet.
 * Dòng trống ở cuối bị bỏ; các dòng được làm đều số cột để render bảng không lệch.
 */
export async function readExcelFile(file: File | Blob): Promise<ExcelSheetData[]> {
  const buffer = await file.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: true })

  return workbook.SheetNames.map((name) => {
    const sheet = workbook.Sheets[name]
    const rawRows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1, // trả về mảng 2 chiều thay vì object
      defval: '', // ô trống vẫn giữ chỗ
      raw: false, // lấy giá trị đã format (ngày, số) như trong Excel
      blankrows: false,
    })

    const columnCount = rawRows.reduce((max, row) => Math.max(max, row.length), 0)
    const rows = rawRows.map((row) =>
      Array.from({ length: columnCount }, (_, index) => formatExcelCell(row[index])),
    )

    return { name, rows }
  })
}

function formatExcelCell(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return value.toLocaleDateString('vi-VN')
  return String(value)
}

/**
 * Tạo và tải file Excel mẫu ngay ở client (không cần API).
 * rows[0] là dòng tiêu đề, các dòng sau là dữ liệu ví dụ.
 */
export function downloadExcelTemplate(rows: (string | number)[][], fileName: string, sheetName = 'Sheet1') {
  const worksheet = XLSX.utils.aoa_to_sheet(rows)
  // Độ rộng cột theo nội dung dài nhất
  worksheet['!cols'] = (rows[0] ?? []).map((_, columnIndex) => ({
    wch: Math.max(...rows.map((row) => String(row[columnIndex] ?? '').length), 10) + 2,
  }))

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)
  XLSX.writeFile(workbook, fileName.endsWith('.xlsx') ? fileName : `${fileName}.xlsx`)
}

/** Đổi chỉ số cột (0, 1, 2...) sang tên cột Excel (A, B, C... AA) */
export function toExcelColumnName(index: number) {
  return XLSX.utils.encode_col(index)
}
