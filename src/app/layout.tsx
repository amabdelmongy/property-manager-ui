import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { ToastContainer } from 'react-toastify'
import NextTopLoader from 'nextjs-toploader'
import 'react-toastify/dist/ReactToastify.css'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Caller UI - Home',
  description: 'Welcome to Caller UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MantineProvider>
          <Notifications position="top-right" />
          <NextTopLoader color="#0ea5e9" showSpinner={false} />
          <ToastContainer position="top-right" autoClose={3000} />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MantineProvider>
      </body>
    </html>
  )
}
