import { useState } from 'react'
import Pagination from '@/components/ui/pagination'
import FailingRubricToolbar from '@/features/manager/failing_rubric/components/FailingRubricToolbar'
import FailingRubricTable from '@/features/manager/failing_rubric/components/FailingRubricTable'
import CreateFailingRubricModal from '@/features/manager/failing_rubric/components/CreateFailingRubricModal'
import UpdateFailingRubricModal from '@/features/manager/failing_rubric/components/UpdateFailingRubricModal'
import ConfirmDeleteFailingRubricModal from '@/features/manager/failing_rubric/components/ConfirmDeleteFailingRubricModal'
import FailingRubricDetailModal from '@/features/manager/failing_rubric/components/FailingRubricDetailModal'
import AssignExaminationModal from '@/features/manager/failing_rubric/components/AssignExaminationModal'
import useGetFailingRubricList from '@/features/manager/failing_rubric/hooks/useGetFailingRubricList'
import useDownloadFailingRubric from '@/features/manager/failing_rubric/hooks/useDownloadFailingRubric'
import type { FailingRubricType } from '@/features/manager/failing_rubric/types/failing_rubric.type'

export default function ManagerFailingRubricPage() {
  const {
    failingRubricDataList,
    loading,
    currentFailingRubricPage,
    pageFailingRubricSize,
    setCurrentFailingRubricPage,
    setPageFailingRubricSize,
    // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
    // search,
    // setSearch,
    refresh,
  } = useGetFailingRubricList()
  const { handleDownload, downloadingId } = useDownloadFailingRubric()
  const failingRubrics = failingRubricDataList?.items

  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [updateModalOpen, setUpdateModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [assignModalOpen, setAssignModalOpen] = useState(false)
  const [selectedFailingRubric, setSelectedFailingRubric] = useState<FailingRubricType>()

  // Lấy bản mới nhất theo id sau khi refresh để modal chi tiết hiển thị tiêu chí vừa sửa
  const latestSelectedFailingRubric =
    failingRubrics?.find((item) => item.failingRubricId === selectedFailingRubric?.failingRubricId) ??
    selectedFailingRubric

  const handleOpenUpdateModal = (failingRubric: FailingRubricType) => {
    setSelectedFailingRubric(failingRubric)
    setUpdateModalOpen(true)
  }

  const handleOpenDeleteModal = (failingRubric: FailingRubricType) => {
    setSelectedFailingRubric(failingRubric)
    setDeleteModalOpen(true)
  }

  const handleOpenDetailModal = (failingRubric: FailingRubricType) => {
    setSelectedFailingRubric(failingRubric)
    setDetailModalOpen(true)
  }

  const handleOpenAssignModal = (failingRubric: FailingRubricType) => {
    setSelectedFailingRubric(failingRubric)
    setAssignModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Quản lý tiêu chí</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Tải lên, cập nhật và theo dõi các phiên bản file tiêu chí đánh trượt.
        </p>
      </div>

      <FailingRubricToolbar
        // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
        // search={search}
        // onSearchChange={setSearch}
        onCreateClick={() => setCreateModalOpen(true)}
      />

      <FailingRubricTable
        failingRubrics={failingRubrics}
        loading={loading}
        onViewDetail={handleOpenDetailModal}
        onAssignExamination={handleOpenAssignModal}
        onUpdate={handleOpenUpdateModal}
        onDelete={handleOpenDeleteModal}
      />

      {failingRubricDataList && failingRubricDataList.totalPages > 0 && (
        <Pagination
          currentPage={currentFailingRubricPage}
          onPageChange={setCurrentFailingRubricPage}
          totalPages={failingRubricDataList.totalPages}
          pageSize={pageFailingRubricSize}
          onPageSizeChange={setPageFailingRubricSize}
          totalItems={failingRubricDataList.totalCount}
        />
      )}

      <CreateFailingRubricModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onRefresh={refresh}
      />
      <UpdateFailingRubricModal
        open={updateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
        onRefresh={refresh}
        failingRubric={selectedFailingRubric}
      />
      <FailingRubricDetailModal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onRefresh={refresh}
        failingRubric={latestSelectedFailingRubric}
        downloading={
          !!latestSelectedFailingRubric &&
          downloadingId === latestSelectedFailingRubric.failingRubricId
        }
        onDownload={handleDownload}
      />
      <AssignExaminationModal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        onRefresh={refresh}
        failingRubric={latestSelectedFailingRubric}
      />
      <ConfirmDeleteFailingRubricModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onRefresh={refresh}
        failingRubric={selectedFailingRubric}
      />
    </div>
  )
}
