// 주소 축약: 0x1234...abcd
export function shortenAddress(address?: string) {
  if (!address) return ""
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

// uint256 timestamp(초) -> 로컬 시간 문자열
export function formatTimestamp(timestamp: bigint) {
  const ms = Number(timestamp) * 1000
  if (!Number.isFinite(ms) || ms <= 0) return ""
  return new Date(ms).toLocaleString()
}
