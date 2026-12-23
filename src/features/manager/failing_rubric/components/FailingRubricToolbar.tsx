import { FiSearch, FiUpload } from 'react-icons/fi'
import Input from '@/components/ui/input'
import Button from '@/components/ui/button'

interface FailingRubricToolbarProps {
  /** Không truyền onSearchChange => ẩn ô tìm kiếm (API chưa hỗ trợ Search) */
  search?: string
  onSearchChange?: (value: string) => void
  onCreateClick: () => void
}

export default function FailingRubricToolbar({
  search = '',
  onSearchChange,
  onCreateClick,
}: FailingRubricToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {onSearchChange ? (
        <div className="relative w-full sm:w-72">
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên file, mô tả, người tải lên..."
            icon={FiSearch}
          />
        </div>
      ) : (
        <div />
      )}

      <Button onClick={onCreateClick}>
        <FiUpload className="w-4 h-4" />
        Tải lên tiêu chí
      </Button>
    </div>
  )
}
