"use client"

import { useReadContract } from "wagmi"
import { sepolia } from "wagmi/chains"
import { ConnectWallet } from "@/components/connect-wallet"
import { SignForm } from "@/components/sign-form"
import { EntriesList } from "@/components/entries-list"
import { GUESTBOOK_ADDRESS, GUESTBOOK_ABI, type GuestbookEntry } from "@/lib/contract"
import { BookOpen } from "lucide-react"

export function Guestbook() {
  const { data, isLoading, isError, refetch } = useReadContract({
    address: GUESTBOOK_ADDRESS,
    abi: GUESTBOOK_ABI,
    functionName: "getEntries",
    chainId: sepolia.id,
  })

  const entries = (data ?? []) as readonly GuestbookEntry[]

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="size-6 text-primary" />
          <div>
            <h1 className="text-xl font-semibold text-foreground">온체인 방명록</h1>
            <p className="text-sm text-muted-foreground">Sepolia 테스트넷</p>
          </div>
        </div>
        <ConnectWallet />
      </header>

      <SignForm onConfirmed={() => refetch()} />

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          남겨진 메시지 {entries.length > 0 ? `(${entries.length})` : ""}
        </h2>
        <EntriesList entries={entries} isLoading={isLoading} isError={isError} />
      </section>
    </main>
  )
}
