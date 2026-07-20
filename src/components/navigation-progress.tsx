"use client"

import Link, { type LinkProps } from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"

type ProgressStatus = "idle" | "loading" | "completing"

type ProgressContextValue = {
  start: () => void
}

type ProgressLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href">

const NavigationProgressContext =
  React.createContext<ProgressContextValue | null>(null)

export function NavigationProgressProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [status, setStatus] = React.useState<ProgressStatus>("idle")
  const pathnameRef = React.useRef(pathname)
  const timeoutRef = React.useRef<number | null>(null)

  const clearProgressTimeout = React.useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const start = React.useCallback(() => {
    clearProgressTimeout()
    setStatus("loading")
    timeoutRef.current = window.setTimeout(() => {
      setStatus("idle")
      timeoutRef.current = null
    }, 8000)
  }, [clearProgressTimeout])

  React.useEffect(() => {
    if (pathnameRef.current === pathname) return

    pathnameRef.current = pathname
    if (status !== "loading") return

    clearProgressTimeout()
    setStatus("completing")
    timeoutRef.current = window.setTimeout(() => {
      setStatus("idle")
      timeoutRef.current = null
    }, 300)
  }, [clearProgressTimeout, pathname, status])

  React.useEffect(() => {
    return clearProgressTimeout
  }, [clearProgressTimeout])

  const progressStyle =
    status === "loading"
      ? { opacity: 1, transform: "scaleX(0.72)" }
      : status === "completing"
        ? { opacity: 0, transform: "scaleX(1)" }
        : { opacity: 0, transform: "scaleX(0)" }

  return (
    <NavigationProgressContext.Provider value={{ start }}>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden"
      >
        <div
          className="h-full origin-left bg-primary transition-[opacity,transform] duration-300 ease-out"
          style={progressStyle}
        />
      </div>
      {children}
    </NavigationProgressContext.Provider>
  )
}

export const ProgressLink = React.forwardRef<
  HTMLAnchorElement,
  ProgressLinkProps
>(function ProgressLink({ href, onClick, target, ...props }, ref) {
  const pathname = usePathname()
  const progress = React.useContext(NavigationProgressContext)

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      (target && target !== "_self")
    ) {
      return
    }

    const hrefValue = typeof href === "string" ? href : href.pathname
    if (!hrefValue || hrefValue.startsWith("#")) return

    const nextUrl = new URL(hrefValue, window.location.href)
    if (
      nextUrl.origin !== window.location.origin ||
      nextUrl.pathname === pathname
    ) {
      return
    }

    progress?.start()
  }

  return (
    <Link
      ref={ref}
      href={href}
      target={target}
      onClick={handleClick}
      {...props}
    />
  )
})
