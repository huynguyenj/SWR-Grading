import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { apiPrivate } from '@/config/axiox.config'
import type { ApiResponseType } from '@/types/api.type'
import type { PaginationType } from '@/types/pagination.type'
import type { GivenFile, GivenFileExamination, SemesterOption } from '../types'

// The axios interceptor already unwraps the HTTP response to the API envelope.
const getData = async <T,>(url: string) => ((await apiPrivate.get(url)) as unknown as ApiResponseType<T>).data

async function getAllPages<T>(url: string) {
  const items: T[] = []
  for (let page = 1; ; page++) {
    const data = await getData<PaginationType<T>>(`${url}?Page=${page}&PageSize=100`)
    items.push(...data.items)
    if (!data.hasNext) return items
  }
}

// The API envelope carries `code` and `message`; no envelope means the server was never reached.
function describe(error: unknown, fallback: string) {
  const { code, message } = (error ?? {}) as { code?: number; message?: string }
  if (code === 401) return 'Phiên đăng nhập đã hết hạn, hãy đăng nhập lại.'
  if (code === 403) return 'Bạn không có quyền thực hiện thao tác này.'
  if (error === undefined) return 'Không kết nối được máy chủ, hãy kiểm tra mạng rồi thử lại.'
  return message || fallback
}

export const fetchGivenFileBlob = async (id: string) =>
  (await apiPrivate.get(`given-files/${id}/download`, { responseType: 'blob' })) as unknown as Blob

export async function downloadGivenFile(file: GivenFile) {
  try {
    const url = URL.createObjectURL(await fetchGivenFileBlob(file.givenFileId))
    const link = document.createElement('a')
    link.href = url
    link.download = file.displayName.toLowerCase().endsWith('.docx') ? file.displayName : `${file.displayName}.docx`
    link.click()
    URL.revokeObjectURL(url)
  } catch {
    toast.error('Không tải được file')
  }
}

export default function useGivenFiles() {
  const [files, setFiles] = useState<GivenFile[]>([])
  const [examinations, setExaminations] = useState<GivenFileExamination[]>([])
  const [semesters, setSemesters] = useState<SemesterOption[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const refresh = useCallback(async () => {
    try {
      const [fileList, examList, semesterList] = await Promise.all([
        getData<GivenFile[]>('given-files'),
        getAllPages<GivenFileExamination>('examinations'),
        getAllPages<SemesterOption>('semesters'),
      ])
      setFiles(fileList)
      setExaminations(examList)
      setSemesters(semesterList)
      setLoadError('')
    } catch (error) {
      setLoadError(describe(error, 'Không tải được dữ liệu given file.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh()
  }, [refresh])

  // Runs a change and reloads. Returns '' on success, otherwise the message for the dialog to show.
  const run = async (request: () => Promise<unknown>, success: string) => {
    try {
      await request()
      toast.success(success)
      await refresh()
      return ''
    } catch (error) {
      // The data may be why it was refused (someone else changed it, the exam day arrived).
      await refresh()
      return describe(error, 'Thao tác không thành công, hãy thử lại.')
    }
  }

  const upload = (file: File, displayName: string) => {
    const form = new FormData()
    form.append('file', file)
    if (displayName.trim()) form.append('displayName', displayName.trim())
    return run(() => apiPrivate.post('given-files', form), 'Đã tải lên phiên bản mới')
  }
  const setCurrent = (id: string) =>
    run(() => apiPrivate.put(`given-files/${id}/current`), 'Đã đổi bản hiện hành')
  const setExaminationFile = (examinationId: string, givenFileId: string) =>
    run(() => apiPrivate.put(`examinations/${examinationId}/given-file`, { givenFileId }), 'Đã đổi given file cho kỳ thi')

  return { files, examinations, semesters, loading, loadError, refresh, upload, setCurrent, setExaminationFile }
}
