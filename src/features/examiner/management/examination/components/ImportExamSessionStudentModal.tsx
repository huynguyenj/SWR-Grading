import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import useImportExamSessionStudents from '../hooks/useImportExamSessionStudents'
import type { ImportExamSessionStudentType } from '../hooks/useImportExamSessionStudents'
import ExamSessionStudentFileField from './ExamSessionStudentFileField'
import ImportExamSessionStudentErrorTable from './ImportExamSessionStudentErrorTable'

interface ImportExamSessionStudentModalProps {
  open: boolean
  onClose: () => void
  onRefresh?: () => void
  examinationSessionId?: string
}

export default function ImportExamSessionStudentModal({
  open,
  onClose,
  onRefresh,
  examinationSessionId,
}: ImportExamSessionStudentModalProps) {
  const { handleSubmit, watch, reset, errors, loading, onSubmit, setFile, importResult } =
    useImportExamSessionStudents({ examinationSessionId, onRefresh })

  const selectedFile = watch('File')

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleFormSubmit = async (values: ImportExamSessionStudentType) => {
    const success = await onSubmit(values)
    if (success) handleClose()
  }

  if (!open) return null

  return (
    <Modal open={open} onClose={handleClose} title="Upload danh sách sinh viên" maxWidth="2xl">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="space-y-4 px-5 py-4">
          <ExamSessionStudentFileField
            selectedFile={selectedFile}
            onFileChange={setFile}
            error={errors.File?.message}
          />

          {/* Lỗi theo từng dòng do backend trả về */}
          {importResult && importResult.errors.length > 0 && (
            <ImportExamSessionStudentErrorTable result={importResult} />
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-border-default px-5 py-4">
          <Button variant="basic" onClick={handleClose} disabled={loading}>
            Hủy
          </Button>
          <Button type="submit" disabled={loading || !selectedFile}>
            {loading ? 'Đang upload...' : 'Upload'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
