
import { useState } from 'react'
import useApiCall from '@/hooks/useApiCall'
import type { PaperSetQuestionType } from '../types/exam_material.type'

export default function useGetPaperSetQuestions() {
    const { execute, loading } = useApiCall<PaperSetQuestionType[]>()
    const [questions, setQuestions] = useState<PaperSetQuestionType[]>([])

    const fetchQuestions = async (paperSetId: string): Promise<boolean> => {
        const response = await execute({
            apiUrl: `paper-sets/${paperSetId}/questions`,
            method: 'get',
            type: 'private',
        })

        if (response.error) {
            setQuestions([])
            return false
        }

        setQuestions(response.data ?? [])
        return true
    }

    const clearQuestions = () => {
        setQuestions([])
    }

    return {
        questions,
        loading,
        fetchQuestions,
        clearQuestions,
    }
}
