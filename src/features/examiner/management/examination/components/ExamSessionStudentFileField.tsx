import { FiUpload, FiX } from 'react-icons/fi'
import ExcelPreview from '@/components/ui/ExcelPreview'

interface ExamSessionStudentFileFieldProps {
  selectedFile?: File | null
  onFileChange: (file: File | null) => void
  error?: string
}

/** Ô upload file Excel danh sách sinh viên của đợt thi + xem trước nội dung */
export default function ExamSessionStudentFileField({
  selectedFile,
  onFileChange,
  error,
}: ExamSessionStudentFileFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-text-primary">
        File sinh viên tham gia đợt thi <span className="text-danger">*</span>
      </label>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border-default bg-bg-muted/30 px-4 py-6 transition-colors hover:border-brand-orange">
        {selectedFile ? (
          <>
            <FiUpload className="h-6 w-6 text-brand-orange" />
            <span className="mt-2 text-sm font-medium text-text-primary">
              {selectedFile.name}
            </span>

            <span className="mt-1 text-xs text-text-muted">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </>
        ) : (
          <>
            <FiUpload className="h-6 w-6 text-text-muted" />

            <span className="mt-2 text-sm text-text-secondary">
              Nhấn để chọn file
            </span>

            <span className="mt-1 text-xs text-text-muted">
              Chọn file theo định dạng được hỗ trợ
            </span>
          </>
        )}

        <input
          type="file"
          className="hidden"
          accept=".xlsx"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null
            onFileChange(file)

            // Cho phép chọn lại cùng một file
            event.target.value = ''
          }}
        />
      </label>

      {error && <p className="mt-1 text-xs text-danger">{error}</p>}

      {selectedFile && (
        <button
          type="button"
          onClick={() => onFileChange(null)}
          className="mt-2 flex items-center gap-1 text-xs text-danger hover:underline"
        >
          <FiX className="h-3.5 w-3.5" />
          Xóa file đã chọn
        </button>
      )}

      {/* Xem trước nội dung file Excel (chỉ khi file hợp lệ) */}
      {selectedFile && !error && (
        <div className="mt-3">
          <ExcelPreview file={selectedFile} />
        </div>
      )}
    </div>
  )
}
