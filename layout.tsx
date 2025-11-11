
import type { Metadata } from 'next'
import './globals.css'
import { site } from '../site.config'
import Link from 'next/link'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: site.title,
  description: site.logline,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-white">
        <header className="sticky top-0 z-40 border-b border-line backdrop-blur supports-[backdrop-filter]:bg-background/70">
          <div className="container h-16 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-wide text-white hover:opacity-90">
              {site.title}
            </Link>
            <Nav pressKitUrl={site.pressKitUrl} />
          </div>
        </header>
        {children}
        <footer className="border-t border-line">
          <div className="container py-10 text-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="text-textsubtle">© {new Date().getFullYear()} {site.title}</div>
            <div className="flex flex-wrap items-center gap-2">
              {site.laurels.map((l, i) => (
                <span key={i} className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border"
                      style={{ background: '#141416', color: 'var(--accent)', borderColor: '#F2C20033' }}>
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
