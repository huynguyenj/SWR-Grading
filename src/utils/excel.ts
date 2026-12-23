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

/** Đổi chỉ số cột (0, 1, 2...) sang tên cột Excel (A, B, C... AA) */
export function toExcelColumnName(index: number) {
  return XLSX.utils.encode_col(index)
}
