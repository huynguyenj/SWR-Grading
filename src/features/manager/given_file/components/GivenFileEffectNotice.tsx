interface GivenFileEffectNoticeProps {
  runningNames: string[]
  upcomingCount: number
}

// What making another version current does and does not change.
export default function GivenFileEffectNotice({
  runningNames,
  upcomingCount,
}: GivenFileEffectNoticeProps) {
  return (
    <div className="space-y-1 rounded-md border border-warning/40 bg-warning/10 px-3 py-2 text-sm">
      {runningNames.length > 0 && (
        <p>
          Kỳ thi <b>{runningNames.join(', ')}</b> hiện đang diễn ra và vẫn giữ given file cũ.
        </p>
      )}

      <p>Bản hiện hành mới chỉ có hiệu lực với kỳ thi tạo từ bây giờ.</p>

      {upcomingCount > 0 && (
        <p>
          {upcomingCount} kỳ thi chưa tới ngày thi cũng giữ given file đang gắn; muốn đổi thì vào
          tab "Given file theo kỳ thi".
        </p>
      )}
    </div>
  )
}