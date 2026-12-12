import { FiAlertCircle } from 'react-icons/fi'

// Errors stay next to the action that caused them, inside the open dialog or page.
export default function ErrorBox({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="flex items-start gap-2 rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
      <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      {message}
    </p>
  )
}
