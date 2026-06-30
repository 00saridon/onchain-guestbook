"use client"

import { useEffect, useState } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { sepolia } from "wagmi/chains"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { GUESTBOOK_ADDRESS, GUESTBOOK_ABI } from "@/lib/contract"
import { Loader2, PenLine } from "lucide-react"

export function SignForm({ onConfirmed }: { onConfirmed?: () => void }) {
  const { isConnected } = useAccount()
  const [message, setMessage] = useState("")

  const { data: hash, writeContract, isPending, error, reset } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  // 트랜잭션 확정 시 입력 초기화 + 목록 새로고침 콜백
  useEffect(() => {
    if (isConfirmed) {
      setMessage("")
      onConfirmed?.()
      reset()
    }
  }, [isConfirmed, onConfirmed, reset])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed) return
    writeContract({
      address: GUESTBOOK_ADDRESS,
      abi: GUESTBOOK_ABI,
      functionName: "sign",
      args: [trimmed],
      chainId: sepolia.id,
    })
  }

  const busy = isPending || isConfirming

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={isConnected ? "방명록에 남길 메시지를 입력하세요" : "먼저 지갑을 연결하세요"}
            disabled={!isConnected || busy}
            maxLength={280}
            className="flex-1"
          />
          <Button type="submit" disabled={!isConnected || busy || !message.trim()}>
            {busy ? <Loader2 className="size-4 animate-spin" /> : <PenLine className="size-4" />}
            {isPending ? "서명 대기 중..." : isConfirming ? "확정 대기 중..." : "남기기"}
          </Button>
        </form>

        {error && (
          <p className="mt-2 text-sm text-destructive">
            {error.message.split("\n")[0]}
          </p>
        )}
        {isConfirming && (
          <p className="mt-2 text-sm text-muted-foreground">
            트랜잭션이 블록에 확정되기를 기다리는 중입니다...
          </p>
        )}
      </CardContent>
    </Card>
  )
}
