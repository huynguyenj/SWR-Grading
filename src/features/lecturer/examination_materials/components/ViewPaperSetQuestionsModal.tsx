
import { FiFileText } from 'react-icons/fi'

import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import type { PaperSetQuestionType } from '../types/exam_material.type'


interface ViewPaperSetQuestionsModalProps {
    open: boolean
    loading: boolean
    questions: PaperSetQuestionType[]
    description?: string
    paperSetCode?: string
    onClose: () => void
}

export default function ViewPaperSetQuestionsModal({
    open,
    loading,
    questions,
    paperSetCode,
    description,
    onClose,
}: ViewPaperSetQuestionsModalProps) {
    console.log(description);
    
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={`Danh sách câu hỏi ${paperSetCode ? `- ${paperSetCode}` : ''}`}
            maxWidth="xl"
        >
            <div className="max-h-[75vh] space-y-4 overflow-y-auto px-5 py-4">
                {/* Loading */}
                {loading && (
                    <div className="py-12 text-center">
                        <p className="text-sm text-text-muted">
                            Đang tải danh sách câu hỏi...
                        </p>
                    </div>
                )}
                 { description && (
                  <div>
                        <p className='text-xl'>Nội dung:</p>
                        <p className='text-sm'>
                              {description}
                        </p>
                  </div>
                 )}
                {/* Question list */}
                {!loading && questions.length > 0 && (
                    <div className="space-y-3">
                        {questions.map((question, index) => (
                            <div
                                key={question.questionId}
                                className="rounded-lg border border-border-default bg-bg-surface p-4"
                            >
                                <div className="flex items-start gap-3">

                                    <div className="min-w-0 flex-1 space-y-2">
                                        <h3 className="text-sm font-semibold text-text-primary">
                                            {question.title || `Câu hỏi ${index + 1}`}
                                        </h3>

                                        {question.content && (
                                            <div className="whitespace-pre-line rounded-md bg-bg-muted/50 p-3 text-sm text-text-secondary">
                                                {question.content}
                                            </div>
                                        )}

                                        {typeof question.point === 'number' && (
                                            <p className="text-xs text-text-muted">
                                                Điểm tối đa:{' '}
                                                <span className="font-medium text-text-primary">
                                                    {question.point}
                                                </span>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!loading && questions.length === 0 && (
                    <div className="rounded-lg border border-dashed border-border-default py-10 text-center">
                        <FiFileText className="mx-auto h-8 w-8 text-text-muted" />

                        <p className="mt-2 text-sm font-medium text-text-secondary">
                            Không có câu hỏi
                        </p>

                        <p className="mt-1 text-xs text-text-muted">
                            Bộ đề thi này chưa có dữ liệu câu hỏi.
                        </p>
                    </div>
                )}

                {/* Footer */}
                <div className="flex justify-end border-t border-border-default pt-4">
                    <Button variant="basic" onClick={onClose}>
                        Đóng
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
