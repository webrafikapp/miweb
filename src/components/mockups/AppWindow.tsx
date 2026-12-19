import { useId, type ReactNode } from 'react'
import { Tilt } from '../ui/Tilt'

/** Desktop application window chrome. The app inside stays dark, like real software. */
export function AppWindow({
  title,
  caption,
  rest,
  children,
}: {
  title: string
  caption: string
  rest?: { x: number; y: number }
  children: ReactNode
}) {
  const id = useId()
  return (
    <figure aria-labelledby={id} className="min-w-0">
      <Tilt rest={rest}>
      <div className="overflow-hidden rounded-lg bg-[#0b0f1c]">
        <div className="flex h-9 items-center justify-between border-b border-[#d4d5da] bg-[#eef0f3] px-3">
          <span className="text-[11px] text-[#55575e]">{title}</span>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
        </div>
        <div className="relative h-[330px] overflow-hidden text-[#dfe6ff]">{children}</div>
      </div>
      </Tilt>
      <figcaption id={id} className="mt-6 text-[15px]">
        {caption}
      </figcaption>
    </figure>
  )
}
