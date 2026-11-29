import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { RootShell } from '@/components/layout/RootShell'
import { rootMetadata, rootViewport } from '@/lib/root-metadata'

export const metadata: Metadata = rootMetadata('en')
export const viewport: Viewport = rootViewport

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootShell locale="en">{children}</RootShell>
}
