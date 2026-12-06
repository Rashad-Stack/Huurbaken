import Link from 'next/link'
import type { ReactNode } from 'react'

type StatusPageProps = {
  status: string
  title: string
  description: string
  homeHref: string
  homeLabel: string
  children?: ReactNode
}

export function StatusPage({
  status,
  title,
  description,
  homeHref,
  homeLabel,
  children,
}: StatusPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F3F7] px-4 py-12 md:px-8">
      <section className="flex w-full max-w-xl flex-col items-center gap-6 rounded-2xl border border-[#C4C6CF] bg-white p-8 text-center shadow-sm md:p-12">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#B8960C]">{status}</p>
        <header className="flex flex-col gap-2">
          <h1 className="text-balance text-[28px] font-bold leading-[34px] text-[#1A1C1E] md:text-[36px] md:leading-[44px]">
            {title}
          </h1>
          <p className="text-pretty text-base leading-6 text-[#43474E]">{description}</p>
        </header>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
          {children}
          <Link
            href={homeHref}
            className="inline-flex items-center justify-center rounded-lg border border-[#C4C6CF] bg-white px-6 py-3 text-sm font-semibold leading-5 text-[#1E3A5F] transition-colors hover:bg-[#F4F3F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
          >
            {homeLabel}
          </Link>
        </div>
      </section>
    </main>
  )
}
