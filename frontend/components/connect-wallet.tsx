"use client"

import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi"
import { injected } from "wagmi/connectors"
import { sepolia } from "wagmi/chains"
import { Button } from "@/components/ui/button"
import { shortenAddress } from "@/lib/format"
import { Wallet, LogOut, AlertTriangle } from "lucide-react"

export function ConnectWallet() {
  const { address, isConnected, chainId } = useAccount()
  const { connect, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChain, isPending: isSwitching } = useSwitchChain()

  if (isConnected) {
    const wrongNetwork = chainId !== sepolia.id

    return (
      <div className="flex items-center gap-2">
        {wrongNetwork && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => switchChain({ chainId: sepolia.id })}
            disabled={isSwitching}
          >
            <AlertTriangle className="size-4" />
            {isSwitching ? "전환 중..." : "Sepolia로 전환"}
          </Button>
        )}
        <span className="rounded-md border border-border bg-muted px-3 py-1.5 font-mono text-sm text-foreground">
          {shortenAddress(address)}
        </span>
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          <LogOut className="size-4" />
          연결 해제
        </Button>
      </div>
    )
  }

  return (
    <Button size="sm" onClick={() => connect({ connector: injected() })} disabled={isPending}>
      <Wallet className="size-4" />
      {isPending ? "연결 중..." : "지갑 연결"}
    </Button>
  )
}
