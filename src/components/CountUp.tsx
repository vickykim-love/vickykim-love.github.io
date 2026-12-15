import { useCallback, useEffect, useRef } from "react"
import { useInView, useMotionValue, useSpring } from "motion/react"

interface CountUpProps {
  to: number
  from?: number
  direction?: "up" | "down"
  delay?: number
  duration?: number
  decimals?: number
  separator?: string
  className?: string
  startWhen?: boolean
}

/**
 * Spring-physics scroll-triggered CountUp (React Bits pattern, built on motion/react).
 * Triggers slightly before entering the viewport (`margin: "120px 0px"`).
 */
export function CountUp({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 1.6,
  decimals,
  separator = ",",
  className = "",
  startWhen = true,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(direction === "down" ? to : from)

  const damping = 20 + 40 * (1 / duration)
  const stiffness = 100 * (1 / duration)

  const springValue = useSpring(motionValue, { damping, stiffness })
  const isInView = useInView(ref, { once: true, margin: "120px 0px" })

  const maxDecimals =
    decimals ??
    Math.max(
      (String(from).split(".")[1] ?? "").length,
      (String(to).split(".")[1] ?? "").length,
    )

  const formatValue = useCallback(
    (latest: number) => {
      const formatted = Intl.NumberFormat("en-US", {
        useGrouping: !!separator,
        minimumFractionDigits: maxDecimals,
        maximumFractionDigits: maxDecimals,
      }).format(latest)
      return separator ? formatted.replace(/,/g, separator) : formatted
    },
    [maxDecimals, separator],
  )

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (ref.current) {
      ref.current.textContent = formatValue(reduce ? to : direction === "down" ? to : from)
    }
  }, [from, to, direction, formatValue])

  useEffect(() => {
    if (!isInView || !startWhen) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (ref.current) ref.current.textContent = formatValue(to)
      return
    }
    const timeoutId = window.setTimeout(() => {
      motionValue.set(direction === "down" ? from : to)
    }, delay * 1000)

    return () => window.clearTimeout(timeoutId)
  }, [isInView, startWhen, motionValue, direction, from, to, delay, formatValue])

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest)
      }
    })
  }, [springValue, formatValue])

  return (
    <span ref={ref} className={className}>
      {formatValue(direction === "down" ? to : from)}
    </span>
  )
}
