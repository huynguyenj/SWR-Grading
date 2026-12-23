import Badge from '@/components/ui/badge'

interface FailingRubricStatusBadgeProps {
  isCurrent: boolean
}

export default function FailingRubricStatusBadge({ isCurrent }: FailingRubricStatusBadgeProps) {
  return isCurrent
    ? <Badge content="Đang áp dụng" variant="success" />
    : <Badge content="Phiên bản cũ" variant="default" />
}
