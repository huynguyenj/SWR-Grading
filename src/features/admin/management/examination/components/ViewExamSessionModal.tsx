
import { useState } from 'react'
import { FiCalendar, FiDownload, FiFileText, FiLoader, FiLock, FiPaperclip } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import { formatDate } from '@/utils/format'

import ExamSessionStatusBadge from './ExaminationBadge'

import {
  EXAMINATION_KIND_LABEL,
  type ExaminationPaperSetType,
  type ExaminationType,
} from '../types/examination.type'

import useGetExaminationDetail from '../hooks/useGetExaminationDetail'
import useDownloadExaminationGivenFile from '../hooks/useDownloadExaminationGivenFile'

import ExaminationPaperSetCard from '@/features/examiner/management/examination/components/ExaminationPaperSetCard'
import ConfirmDeletePaperSetModal from '@/features/lecturer/examination_materials/components/ConfirmDeletePaperSetModal'

import { useAuthStore } from '@/features/authentication/store/auth-store'

import useGetPaperSetQuestions from '@/features/lecturer/examination_materials/hooks/useGetPaperSetQuestions'
import ViewPaperSetQuestionsModal from '@/features/lecturer/examination_materials/components/ViewPaperSetQuestionsModal'


interface ViewExamSessionModalProps {
  session: ExaminationType | null
  onClose: () => void
}

export default function ViewExaminationModal({
  session,
  onClose,
}: ViewExamSessionModalProps) {
  const userId = useAuthStore((state) => state.userId)

  // Refresh Examination Detail sau khi xóa Paper Set

  const { examinationDetail, loading, refresh } = useGetExaminationDetail({
    examinationId: session?.examinationId ?? '',
  })

  const detail = examinationDetail

  const { handleDownload: handleDownloadGivenFile, downloading: downloadingGivenFile } =
    useDownloadExaminationGivenFile()

  // Hook lấy câu hỏi Paper Set
  const {
    questions,
    loading: loadingQuestions,
    fetchQuestions,
    clearQuestions,
  } = useGetPaperSetQuestions()

  // Paper Set đang được xem câu hỏi
  const [selectedPaperSet, setSelectedPaperSet] =
    useState<ExaminationPaperSetType | null>(null)

  const [selectedPaperSetCode, setSelectedPaperSetCode] =
    useState<string | undefined>()

  // Paper Set đang được xác nhận xóa
  const [selectedDeletePaperSet, setSelectedDeletePaperSet] =
    useState<ExaminationPaperSetType | null>(null)

  // Mở modal xem câu hỏi
  const handleViewQuestions = async (
    paperSet: ExaminationPaperSetType,
    paperSetCode: string,
  ) => {
    setSelectedPaperSet(paperSet)
    setSelectedPaperSetCode(paperSetCode)

    await fetchQuestions(paperSet.paperSetId)
  }

  // Đóng modal xem câu hỏi
  const handleCloseQuestionsModal = () => {
    setSelectedPaperSet(null)
    setSelectedPaperSetCode(undefined)
    clearQuestions()
  }

  // Đóng modal xác nhận xóa
  const handleCloseDeleteModal = () => {
    setSelectedDeletePaperSet(null)
  }


  // Đóng modal chi tiết Examination
  const handleClose = () => {
    handleCloseQuestionsModal()
    handleCloseDeleteModal()
    onClose()
  }

  return (
    <>
      <Modal
        open={session !== null}
        onClose={handleClose}
        title={detail?.name ?? session?.name ?? 'Chi tiết đợt thi'}
        maxWidth="xl"
      >
        {session && (
          <div className="max-h-[75vh] space-y-5 overflow-y-auto px-5 py-4">
            {/* Loading */}
            {loading && !detail && (
              <div className="py-12 text-center">
                <p className="text-sm text-text-muted">
                  Đang tải thông tin đợt thi...
                </p>
              </div>
            )}

            {/* Nội dung chi tiết */}
            {detail && (
              <>
                {/* Thông tin chung */}
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-text-primary">
                    Thông tin chung
                  </h3>

                  <div className="space-y-3 rounded-lg border border-border-default bg-bg-surface p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <ExamSessionStatusBadge status={detail.status} />

                      <span className="text-sm text-text-secondary">
                        {EXAMINATION_KIND_LABEL[detail.examinationType] ?? '—'}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted">Tên kì thi</p>
                      <p className="mt-1 font-medium text-text-primary">
                        {detail.name}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Thời gian tổ chức */}
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-text-primary">
                    Thời gian tổ chức
                  </h3>

                  <div className="grid grid-cols-1 gap-3 rounded-lg bg-bg-muted/50 p-4 sm:grid-cols-2">
                    <div className="flex items-center gap-2">
                      <FiCalendar className="h-4 w-4 shrink-0 text-text-muted" />

                      <div>
                        <p className="text-xs text-text-muted">
                          Ngày bắt đầu
                        </p>
                        <p className="text-sm font-medium text-text-primary">
                          {formatDate(detail.startDate)}
                        </p>
                      </div>
                    </div>

                    {detail.endDate && (
                      <div className="flex items-center gap-2">
                        <FiCalendar className="h-4 w-4 shrink-0 text-text-muted" />

                        <div>
                          <p className="text-xs text-text-muted">
                            Ngày kết thúc
                          </p>
                          <p className="text-sm font-medium text-text-primary">
                            {formatDate(detail.endDate)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Given file */}
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-text-primary">
                    Given file
                  </h3>

                  {detail.givenFileId ? (
                    <div className="flex items-center gap-3 rounded-lg border border-border-default bg-bg-surface p-4">
                    <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <FiPaperclip className="h-4 w-4 shrink-0 text-text-muted" />

                        <div className="min-w-0">
                          <p className="text-xs text-text-muted">Tên file</p>
                          <p className="truncate text-sm font-medium text-text-primary">
                            {detail.givenFileName || '—'}
                            {detail.givenFileVersion != null && (
                              <span className="ml-1.5 rounded-full bg-brand-orange/10 px-2 py-0.5 text-xs font-semibold text-brand-orange">
                                v{detail.givenFileVersion}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <FiLock className="h-4 w-4 shrink-0 text-text-muted" />

                        <div>
                          <p className="text-xs text-text-muted">Khoá given file</p>
                          <p className="text-sm font-medium text-text-primary">
                            {detail.givenFileLocksOn ? formatDate(detail.givenFileLocksOn) : '—'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="brand"
                      className="shrink-0 p-1.5"
                      aria-label={downloadingGivenFile ? 'Đang tải given file' : 'Tải given file'}
                      title={downloadingGivenFile ? 'Đang tải...' : 'Tải xuống'}
                      aria-busy={downloadingGivenFile}
                      // Không dùng disabled để nút giữ màu, chỉ chặn bấm lặp khi đang tải
                      onClick={() => {
                        if (detail.givenFileId) {
                          handleDownloadGivenFile(detail.givenFileId, detail.givenFileName)
                        }
                      }}
                    >
                      {downloadingGivenFile
                        ? <FiLoader className="h-4 w-4 animate-spin" />
                        : <FiDownload className="h-4 w-4" />}
                    </Button>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed border-border-strong py-6 text-center">
                      <p className="text-sm text-text-muted">
                        Kỳ thi này chưa được gán given file.
                      </p>
                    </div>
                  )}
                </section>

                {/* Danh sách bộ đề thi */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-text-primary">
                      Danh sách bộ đề thi
                    </h3>

                    <span className="rounded-full bg-brand-orange/10 px-2.5 py-1 text-xs font-semibold text-brand-orange">
                      {detail.paperSets?.length ?? 0} bộ đề
                    </span>
                  </div>

                  {detail.paperSets && detail.paperSets.length > 0 ? (
                    <div className="space-y-4">
                      {detail.paperSets.map((paperSet) => {
                        const isOwner =
                          !!userId && paperSet.createById === userId

                        return (
                          <div
                            key={paperSet.paperSetId}
                            className="space-y-2"
                          >
                            <ExaminationPaperSetCard
                              paperSet={paperSet}
                              canDelete={isOwner}
                              onDelete={setSelectedDeletePaperSet}
                              isOwner={isOwner}
                              onViewQuestion={handleViewQuestions}
                            />

                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed border-border-strong py-10 text-center">
                      <FiFileText className="mx-auto h-8 w-8 text-text-muted" />

                      <p className="mt-2 text-sm font-medium text-text-secondary">
                        Chưa có bộ đề thi
                      </p>

                      <p className="mt-1 text-xs text-text-muted">
                        Đợt thi này chưa được gán bộ đề nào.
                      </p>
                    </div>
                  )}
                </section>
              </>
            )}

            {/* Lỗi hoặc không tải được dữ liệu */}
            {!loading && !detail && (
              <div className="py-10 text-center">
                <p className="text-sm text-danger">
                  Không thể tải thông tin chi tiết đợt thi.
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="flex justify-end border-t border-border-default pt-4">
              <Button variant="basic" onClick={handleClose}>
                Đóng
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal xác nhận xóa Paper Set */}
      <ConfirmDeletePaperSetModal
        paperSet={selectedDeletePaperSet}
        onClose={handleCloseDeleteModal}
        onRefresh={refresh}
      />

      {/* Modal xem câu hỏi Paper Set */}
      <ViewPaperSetQuestionsModal
        open={selectedPaperSet !== null}
        loading={loadingQuestions}
        questions={questions}
        description={selectedPaperSet?.description}
        paperSetCode={selectedPaperSetCode}
        onClose={handleCloseQuestionsModal}
      />
    </>
  )
}
