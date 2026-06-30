"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { shortenAddress, formatTimestamp } from "@/lib/format"
import type { GuestbookEntry } from "@/lib/contract"
import { Loader2, MessageSquare } from "lucide-react"

type EntriesListProps = {
  entries: readonly GuestbookEntry[]
  isLoading: boolean
  isError: boolean
}

export function EntriesList({ entries, isLoading, isError }: EntriesListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
        <Loader2 className="size-4 animate-spin" />
        <span>방명록을 불러오는 중...</span>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="py-12 text-center text-sm text-destructive">
        방명록을 불러오지 못했습니다. 컨트랙트 주소와 네트워크(Sepolia)를 확인하세요.
      </div>
    )
  }

  if (!entries.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-12 text-muted-foreground">
        <MessageSquare className="size-6" />
        <span>아직 남겨진 메시지가 없습니다. 첫 방명록을 남겨보세요!</span>
      </div>
    )
  }

  // 최신순 정렬 (원본 배열 변형 방지)
  const sorted = [...entries].sort((a, b) => Number(b.timestamp - a.timestamp))

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((entry, i) => (
        <Card key={`${entry.author}-${entry.timestamp.toString()}-${i}`}>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <span className="font-mono text-sm font-medium text-foreground">
              {shortenAddress(entry.author)}
            </span>
            <time className="text-xs text-muted-foreground">
              {formatTimestamp(entry.timestamp)}
            </time>
          </CardHeader>
          <CardContent>
            <p className="text-pretty leading-relaxed text-foreground">{entry.message}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
