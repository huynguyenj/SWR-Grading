import { toast } from 'react-toastify'
import { apiPrivate } from '@/config/axiox.config'
import type { GivenFile, GivenFileExamination, SemesterOption } from '@/features/manager/given_file/types'
import useGetGivenFileList from '@/features/manager/given_file/hooks/useGetGivenFileList'
import useSetCurrentGivenFile from '@/features/manager/given_file/hooks/useSetCurrentGivenFile'
import useUpdateExaminationGivenFile from '@/features/manager/given_file/hooks/useUpdateExaminationGivenFile'
import useGetAllGiveFilePages from './useGetAllGivenFilePage'

// Blob download đi thẳng qua axios (useApiCall không dành cho responseType blob).
// Giữ export tại đây để GivenFilePreviewModal / DocxView import cũ vẫn dùng được.
export const fetchGivenFileBlob = async (id: string) =>
  (await apiPrivate.get(`given-files/${id}/download`, { responseType: 'blob' })) as unknown as Blob

export async function downloadGivenFile(file: GivenFile) {
  try {
    const url = URL.createObjectURL(await fetchGivenFileBlob(file.givenFileId))
    const link = document.createElement('a')
    link.href = url
    link.download = file.displayName.toLowerCase().endsWith('.docx')
      ? file.displayName
      : `${file.displayName}.docx`
    link.click()
    URL.revokeObjectURL(url)
  } catch {
    toast.error('Không tải được file')
  }
}

/** Gom dữ liệu + thao tác cho trang quản lý given file của manager. */
export default function useGivenFiles() {
  const filesQuery = useGetGivenFileList()
  const examinationsQuery = useGetAllGiveFilePages<GivenFileExamination>('examinations')
  const semestersQuery = useGetAllGiveFilePages<SemesterOption>('semesters')

  const refresh = () => {
    filesQuery.refresh()
    examinationsQuery.refresh()
    semestersQuery.refresh()
  }

  const { setCurrent, loading: settingCurrent } = useSetCurrentGivenFile({
    onRefresh: refresh,
  })
  const { updateExaminationFile, loading: updatingExamination } =
    useUpdateExaminationGivenFile({ onRefresh: refresh })

  return {
    files: filesQuery.files,
    examinations: examinationsQuery.items,
    semesters: semestersQuery.items,
    loading: filesQuery.loading || examinationsQuery.loading || semestersQuery.loading,
    loadError: filesQuery.error || examinationsQuery.error || semestersQuery.error,
    saving: settingCurrent || updatingExamination,
    refresh,
    setCurrent,
    setExaminationFile: updateExaminationFile,
  }
}