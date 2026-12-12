import { FiDownload } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import { downloadGivenFile, fetchGivenFileBlob } from '../hooks/useGivenFiles'
import type { GivenFile } from '../types'
import DocxView from './DocxView'

export default function GivenFilePreviewModal({ file, onClose }: { file: GivenFile; onClose: () => void }) {
  return (
    <Modal open onClose={onClose} title={`${file.displayName} · v${file.version}`} maxWidth="2xl">
      <div className="space-y-3 px-5 py-4">
        <DocxView key={file.givenFileId} load={() => fetchGivenFileBlob(file.givenFileId)} className="h-[60vh]" />
        <p className="text-xs text-text-muted">Xem trước chỉ hiện chữ, bảng, ảnh cơ bản; bố cục có thể khác Word.</p>
        <div className="flex justify-end gap-2">
          <Button variant="basic" onClick={onClose}>Đóng</Button>
          <Button onClick={() => downloadGivenFile(file)}>
            <FiDownload className="h-4 w-4" /> Tải về
          </Button>
        </div>
      </div>
    </Modal>
  )
}
