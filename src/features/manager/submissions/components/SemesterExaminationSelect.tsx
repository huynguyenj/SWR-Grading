import { useEffect, useRef, useState } from 'react'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiBookOpen,
} from 'react-icons/fi'

import useGetSemestersWithExaminations from '../hooks/useGetSemestersWithExaminations'
import type {
  ExaminationOption,
  SemesterWithExaminations,
} from '../types/semester_selection_type'

interface SemesterExaminationSelectProps {
  semesterId: string
  examinationId: string
  onSemesterChange: (semesterId: string) => void
  onExaminationChange: (examinationId: string) => void
}

export default function SemesterExaminationSelect({
  semesterId,
  examinationId,
  onSemesterChange,
  onExaminationChange,
}: SemesterExaminationSelectProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  const [isSemesterOpen, setIsSemesterOpen] = useState(false)
  const [isExaminationOpen, setIsExaminationOpen] = useState(false)

  const [selectedSemester, setSelectedSemester] =
    useState<SemesterWithExaminations | null>(null)

  const [selectedExamination, setSelectedExamination] =
    useState<ExaminationOption | null>(null)

  const {
    semesterDataList,
    loading,
    currentPage,
    setCurrentPage,
  } = useGetSemestersWithExaminations(isSemesterOpen)

  const semesters = semesterDataList?.items ?? []

  // Đồng bộ học kỳ được chọn với dữ liệu API.
  useEffect(() => {
    const asyncSemesterSelect = () => {
      if (!semesterId || semesterId === 'all') {
        setSelectedSemester(null)
        setSelectedExamination(null)
        return
      }
  
      const semester = semesters.find(
        (item) => item.semesterId === semesterId,
      )
  
      if (semester) {
        setSelectedSemester(semester)
      }
    }
    asyncSemesterSelect()
  }, [semesterId, semesters])

  // Đồng bộ kỳ thi được chọn với học kỳ hiện tại.
  useEffect(() => {
    const asyncExaminationSelect = () => {
      if (
        !examinationId ||
        examinationId === 'all' ||
        !selectedSemester
      ) {
        setSelectedExamination(null)
        return
      }
  
      const examination = selectedSemester.examinations.find(
        (item) => item.examinationId === examinationId,
      )
  
      setSelectedExamination(examination ?? null)
    }
    asyncExaminationSelect()
  }, [examinationId, selectedSemester])

  // Đóng dropdown khi click bên ngoài hoặc nhấn Escape.
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsSemesterOpen(false)
        setIsExaminationOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSemesterOpen(false)
        setIsExaminationOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  // Chọn học kỳ hoặc tất cả học kỳ.
  const handleSemesterSelect = (
    semester: SemesterWithExaminations | null,
  ) => {
    setSelectedSemester(semester)
    setSelectedExamination(null)

    onSemesterChange(semester?.semesterId ?? 'all')
    onExaminationChange('')

    setIsSemesterOpen(false)
    setIsExaminationOpen(false)
  }

  // Chọn kỳ thi hoặc tất cả kỳ thi.
  const handleExaminationSelect = (
    examination: ExaminationOption | null,
  ) => {
    setSelectedExamination(examination)

    onExaminationChange(
      examination?.examinationId ?? 'all',
    )

    setIsExaminationOpen(false)
  }

  const hasPrevious = semesterDataList?.hasPrevious ?? false
  const hasNext = semesterDataList?.hasNext ?? false
  const totalPages = semesterDataList?.totalPages ?? 1

  const semesterLabel =
    semesterId === 'all'
      ? 'Tất cả học kỳ'
      : selectedSemester
        ? `${selectedSemester.semesterCode} - ${selectedSemester.name}`
        : 'Chọn học kỳ'

  const examinationLabel =
    examinationId === 'all'
      ? 'Tất cả kỳ thi'
      : selectedExamination?.name ?? 'Chọn kỳ thi'

  return (
    <div
      ref={wrapperRef}
      className="flex w-full flex-col gap-3 sm:flex-row"
    >
      {/* Semester Select */}
      <div className="relative w-full sm:w-64">
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-text-primary">
          <FiCalendar className="text-brand-orange" />
          Học kỳ
        </label>

        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isSemesterOpen}
          onClick={() => {
            setIsSemesterOpen((prev) => !prev)
            setIsExaminationOpen(false)
          }}
          className={[
            'flex w-full items-center justify-between gap-3 rounded-lg border',
            'border-border-default bg-bg-primary px-3 py-2.5 text-sm',
            'text-text-primary transition-colors',
            'hover:border-brand-orange focus:outline-none focus:ring-2',
            'focus:ring-brand-orange/30',
          ].join(' ')}
        >
          <span className="truncate">{semesterLabel}</span>

          <FiChevronDown
            className={`shrink-0 transition-transform ${
              isSemesterOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isSemesterOpen && (
          <div
            role="listbox"
            aria-label="Danh sách học kỳ"
            className={[
              'absolute left-0 right-0 top-full z-50 mt-2',
              'overflow-hidden rounded-lg border border-border-default',
              'bg-bg-primary shadow-lg',
            ].join(' ')}
          >
            <div className="max-h-72 overflow-y-auto">
              {/* All semesters */}
              <button
                type="button"
                role="option"
                aria-selected={semesterId === 'all'}
                onClick={() => handleSemesterSelect(null)}
                className={[
                  'w-full border-b border-border-default px-3 py-3',
                  'text-left text-sm font-medium transition-colors',
                  'hover:bg-bg-muted',
                  semesterId === 'all' ? 'bg-bg-muted text-brand-orange' : 'text-text-primary',
                ].join(' ')}
              >
                Tất cả học kỳ
              </button>

              {loading && semesters.length === 0 ? (
                <div className="px-3 py-6 text-center text-sm text-text-secondary">
                  Đang tải danh sách học kỳ...
                </div>
              ) : semesters.length > 0 ? (
                semesters.map((semester) => {
                  const isSelected =
                    semesterId === semester.semesterId

                  return (
                    <button
                      key={semester.semesterId}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={loading}
                      onClick={() =>
                        handleSemesterSelect(semester)
                      }
                      className={[
                        'w-full border-b border-border-default px-3 py-3',
                        'text-left transition-colors last:border-b-0',
                        'hover:bg-bg-muted disabled:cursor-not-allowed',
                        isSelected ? 'bg-bg-muted' : '',
                      ].join(' ')}
                    >
                      <span className="block text-sm font-medium text-text-primary">
                        {semester.semesterCode}
                      </span>

                      <span className="mt-1 block truncate text-xs text-text-secondary">
                        {semester.name}
                      </span>

                      <span className="mt-1 block text-xs text-text-secondary">
                        {semester.examinations.length} kỳ thi
                      </span>
                    </button>
                  )
                })
              ) : (
                !loading && (
                  <div className="px-3 py-6 text-center text-sm text-text-secondary">
                    Không có học kỳ nào.
                  </div>
                )
              )}

              {loading && semesters.length > 0 && (
                <div className="px-3 py-2 text-center text-xs text-text-secondary">
                  Đang tải...
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-border-default px-3 py-2">
              <button
                type="button"
                aria-label="Trang trước"
                disabled={!hasPrevious || loading}
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
                className="rounded-md p-2 text-text-primary transition-colors hover:bg-bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft />
              </button>

              <span className="text-xs text-text-secondary">
                Trang {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                aria-label="Trang tiếp theo"
                disabled={!hasNext || loading}
                onClick={() =>
                  setCurrentPage((page) => page + 1)
                }
                className="rounded-md p-2 text-text-primary transition-colors hover:bg-bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Examination Select */}
      {selectedSemester && semesterId !== 'all' && (
        <div className="relative w-full sm:w-72">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-text-primary">
            <FiBookOpen className="text-brand-orange" />
            Kỳ thi
          </label>

          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isExaminationOpen}
            onClick={() => {
              setIsExaminationOpen((prev) => !prev)
              setIsSemesterOpen(false)
            }}
            className={[
              'flex w-full items-center justify-between gap-3 rounded-lg border',
              'border-border-default bg-bg-primary px-3 py-2.5 text-sm',
              'text-text-primary transition-colors',
              'hover:border-brand-orange focus:outline-none focus:ring-2',
              'focus:ring-brand-orange/30',
            ].join(' ')}
          >
            <span className="truncate">{examinationLabel}</span>

            <FiChevronDown
              className={`shrink-0 transition-transform ${
                isExaminationOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isExaminationOpen && (
            <div
              role="listbox"
              aria-label="Danh sách kỳ thi"
              className={[
                'absolute left-0 right-0 top-full z-50 mt-2',
                'max-h-72 overflow-y-auto rounded-lg',
                'border border-border-default bg-bg-primary shadow-lg',
              ].join(' ')}
            >
              {/* All examinations */}
              <button
                type="button"
                role="option"
                aria-selected={examinationId === 'all'}
                onClick={() => handleExaminationSelect(null)}
                className={[
                  'w-full border-b border-border-default px-3 py-3',
                  'text-left text-sm font-medium transition-colors',
                  'hover:bg-bg-muted',
                  examinationId === 'all'
                    ? 'bg-bg-muted text-brand-orange'
                    : 'text-text-primary',
                ].join(' ')}
              >
                Tất cả kỳ thi
              </button>

              {selectedSemester.examinations.length > 0 ? (
                selectedSemester.examinations.map(
                  (examination) => {
                    const isSelected =
                      examinationId === examination.examinationId

                    return (
                      <button
                        key={examination.examinationId}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() =>
                          handleExaminationSelect(examination)
                        }
                        className={[
                          'w-full border-b border-border-default px-3 py-3',
                          'text-left transition-colors last:border-b-0',
                          'hover:bg-bg-muted',
                          isSelected ? 'bg-bg-muted' : '',
                        ].join(' ')}
                      >
                        <span className="block text-sm font-medium text-text-primary">
                          {examination.name}
                        </span>

                        <span className="mt-1 block text-xs text-text-secondary">
                          {examination.startDate} - {examination.endDate}
                        </span>

                        <span className="mt-1 block text-xs text-text-secondary">
                          {examination.sessions.length} đợt thi
                        </span>
                      </button>
                    )
                  },
                )
              ) : (
                <div className="px-3 py-6 text-center text-sm text-text-secondary">
                  Học kỳ này chưa có kỳ thi nào.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}