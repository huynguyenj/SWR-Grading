import { useEffect, useState } from 'react'
import { FiDownload } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import { downloadGivenFile, fetchGivenFileBlob } from '../hooks/useGivenFiles'
import type { GivenFile } from '../types'

const PAGE_STYLE =
  '<style>body{font-family:serif;line-height:1.6;margin:24px}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 8px}img{max-width:100%}</style>'

export default function GivenFilePreviewModal({ file, onClose }: { file: GivenFile; onClose: () => void }) {
  const [html, setHtml] = useState<string>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    fetchGivenFileBlob(file.givenFileId)
      .then(async (blob) => (await import('mammoth')).default.convertToHtml({ arrayBuffer: await blob.arrayBuffer() }))
      .then((result) => active && setHtml(result.value))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [file.givenFileId])

  return (
    <Modal open onClose={onClose} title={`${file.displayName} · v${file.version}`} maxWidth="2xl">
      <div className="space-y-3 px-5 py-4">
        {failed ? (
          <p className="text-sm text-danger">Không xem trước được file này, hãy tải về để mở.</p>
        ) : html === undefined ? (
          <p className="text-sm text-text-secondary">Đang tải...</p>
        ) : (
          // sandbox="" blocks scripts and links that a crafted document could carry.
          <iframe title="Xem trước" sandbox="" srcDoc={PAGE_STYLE + html} className="h-[60vh] w-full rounded-md border border-border-default bg-white" />
        )}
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
