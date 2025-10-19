import './globals.css'
import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'react-hot-toast'
import { NextSeo } from 'next-seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins' 
})

export const metadata: Metadata = {
  title: 'Sertifikasi Haji Umrah Digital - Portal Resmi MUHDIN',
  description: 'Portal sertifikasi online PPIU/PIHK, pembimbing manasik, dan KBIHU terverifikasi Kemenag. Proses mudah, transparan, dan terintegrasi ekosistem Arofahajj.',
  keywords: [
    'sertifikasi umrah haji indonesia',
    'sertifikasi ppiu pihk online',
    'sertifikasi pembimbing manasik',
    'verifikasi sertifikat haji',
    'sertifikasi travel haji resmi',
    'muhdin sertifikasi digital',
    'kementerian agama sertifikasi',
    'sertifikasi biro umrah'
  ],
  authors: [{ name: 'Arofahajj' }],
  creator: 'Arofahajj',
  publisher: 'Arofahajj',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: 'Sertifikasi Haji Umrah Digital - Portal Resmi MUHDIN',
    description: 'Portal sertifikasi online PPIU/PIHK, pembimbing manasik, dan KBIHU terverifikasi Kemenag.',
    siteName: 'Arofahajj Certify',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Arofahajj Certify - Portal Sertifikasi Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sertifikasi Haji Umrah Digital - Portal Resmi MUHDIN',
    description: 'Portal sertifikasi online PPIU/PIHK, pembimbing manasik, dan KBIHU terverifikasi Kemenag.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <NextSeo
            title={metadata.title}
            description={metadata.description}
            canonical={metadata.alternates?.canonical}
            openGraph={{
              type: 'website',
              locale: 'id_ID',
              url: metadata.metadataBase?.toString(),
              title: metadata.openGraph?.title,
              description: metadata.openGraph?.description,
              siteName: metadata.openGraph?.siteName,
              images: metadata.openGraph?.images,
            }}
            twitter={{
              handle: '@arofahajj',
              site: '@arofahajj',
              cardType: 'summary_large_image',
            }}
            additionalMetaTags={[
              {
                name: 'keywords',
                content: metadata.keywords?.join(', '),
              },
              {
                name: 'author',
                content: 'Arofahajj',
              },
            ]}
          />
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#ed6e1b',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}