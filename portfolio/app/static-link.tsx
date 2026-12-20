import type {ComponentProps} from "react"
export default function StaticLink({href,...props}:ComponentProps<"a">) {
  return <a {...props} href={href?.replace(/^(\/(?:tr|en)(?:\/[\w-]+)?)(?=#|$)/,"$1/")} />
}