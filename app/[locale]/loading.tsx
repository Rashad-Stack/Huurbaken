import { useTranslations } from 'next-intl'

export default function Loading() {
  const t = useTranslations('feedback.loading')

  return (
    <main aria-busy="true" className="min-h-screen bg-white px-4 py-12 md:px-8 md:py-20">
      <p role="status" className="sr-only">{t('label')}</p>
      <div aria-hidden="true" className="mx-auto max-w-7xl animate-pulse">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <div className="h-7 w-48 rounded-full bg-[#E5E7EB]" />
            <div className="h-12 w-full max-w-xl rounded bg-[#E5E7EB]" />
            <div className="h-12 w-4/5 max-w-lg rounded bg-[#E5E7EB]" />
            <div className="h-5 w-full max-w-xl rounded bg-[#F4F3F7]" />
            <div className="h-5 w-4/5 max-w-lg rounded bg-[#F4F3F7]" />
            <div className="mt-2 h-11 w-40 rounded-lg bg-[#E5E7EB]" />
          </div>
          <div className="aspect-[4/3] rounded-xl bg-[#F4F3F7]" />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-44 rounded-xl border border-[#E5E7EB] bg-white" />
          ))}
        </div>
      </div>
    </main>
  )
}
