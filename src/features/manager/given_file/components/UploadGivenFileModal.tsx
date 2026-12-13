import { useState, type ReactNode } from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import useCreateGivenFile, {
  type CreateGivenFileType,
} from '@/features/manager/given_file/hooks/useCreateGivenFile'
import DocxView from './DocxView'

interface UploadGivenFileModalProps {
  onClose: () => void
  onCreated: () => void
  notice: ReactNode
}

export default function UploadGivenFileModal({
  onClose,
  onCreated,
  notice,
}: UploadGivenFileModalProps) {
  const { register, handleSubmit, watch, setFile, errors, loading, onSubmit } =
    useCreateGivenFile({ onRefresh: onCreated })

  const [previewed, setPreviewed] = useState<File>()

  const selectedFile = watch('File')
  // File sai định dạng / quá lớn vẫn nằm trong form (để hiện lỗi) nhưng không được xem trước
  const validFile = selectedFile && !errors.File ? selectedFile : undefined

  const handleCreate = async (values: CreateGivenFileType) => {
    const success = await onSubmit(values)

    if (success) {
      onClose()
    }
  }

  return (
    <Modal open={true} onClose={onClose} title="Tải phiên bản mới" maxWidth={validFile ? '2xl' : undefined}>
      <form onSubmit={handleSubmit(handleCreate)} className="space-y-4 px-5 py-4">
        {/* File upload */}
        <div>
          <label
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              const file = event.dataTransfer.files[0]
              if (file) setFile(file)
            }}
            className={`flex cursor-pointer flex-col items-center gap-1 rounded-md border-2 border-dashed ${
              errors.File ? 'border-danger' : 'border-border-default'
            } px-4 py-6 text-center text-sm text-text-muted transition-colors focus-within:border-brand-orange hover:border-brand-orange/60 hover:bg-bg-muted/40`}
          >
            <FiUploadCloud className="h-5 w-5" />

            <span>{selectedFile ? selectedFile.name : 'Kéo file vào đây hoặc bấm để chọn'}</span>

            <span className="text-xs">Chỉ .docx, tối đa 10 MB</span>

            <input
              type="file"
              accept=".docx"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) setFile(file)

                // Cho phép chọn lại cùng một file
                event.target.value = ''
              }}
            />
          </label>

          {errors.File && (
            <p className="mt-1 text-xs text-danger">{errors.File.message}</p>
          )}
        </div>

        {/* Nothing is sent until "Tải lên": a wrong pick can still be swapped here. */}
        {validFile && (
          <DocxView
            key={`${validFile.name}-${validFile.size}-${validFile.lastModified}`}
            load={async () => validFile}
            className="h-[35vh]"
            checkQuestions
            onSettled={() => setPreviewed(validFile)}
          />
        )}

        {/* Display name */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-primary">
            Tên hiển thị
          </label>

          <input
            type="text"
            maxLength={255}
            {...register('DisplayName')}
            placeholder="Để trống sẽ lấy tên file"
            className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
          />

          {errors.DisplayName && (
            <p className="mt-1 text-xs text-danger">{errors.DisplayName.message}</p>
          )}
        </div>

        {notice}

        {/* Actions */}
        <div className="flex justify-end gap-2 border-t border-border-default pt-4">
          <Button type="button" variant="basic" onClick={onClose} disabled={loading}>
            Hủy
          </Button>

          <Button type="submit" disabled={!validFile || previewed !== validFile || loading}>
            {loading ? 'Đang tải...' : 'Tải lên'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}