'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Shield, 
  Calendar,
  Building,
  FileText,
  AlertCircle,
  Loader2,
  QrCode,
  Download
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface CertificateData {
  serial: string
  holder_name: string
  certificate_type: string
  status: 'valid' | 'expired' | 'revoked'
  issued_at: string
  expires_at: string
  issued_by: string
  description?: string
}

export default function VerifyPage() {
  const params = useParams()
  const serial = params.serial as string
  
  const [certificate, setCertificate] = useState<CertificateData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const verifyCertificate = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/verify?serial=${encodeURIComponent(serial)}`)
        
        if (!response.ok) {
          throw new Error('Certificate not found')
        }
        
        const data = await response.json()
        setCertificate(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        toast.error('Certificate not found or invalid')
      } finally {
        setLoading(false)
      }
    }

    if (serial) {
      verifyCertificate()
    }
  }, [serial])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return 'text-green-600 bg-green-100'
      case 'expired':
        return 'text-yellow-600 bg-yellow-100'
      case 'revoked':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-5 w-5" />
      case 'expired':
        return <Clock className="h-5 w-5" />
      case 'revoked':
        return <XCircle className="h-5 w-5" />
      default:
        return <AlertCircle className="h-5 w-5" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'valid':
        return 'Valid'
      case 'expired':
        return 'Expired'
      case 'revoked':
        return 'Revoked'
      default:
        return 'Unknown'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-arofahajj-500 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Memverifikasi sertifikat...</p>
        </div>
      </div>
    )
  }

  if (error || !certificate) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <div className="bg-red-100 rounded-full p-4 w-16 h-16 mx-auto mb-6">
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sertifikat Tidak Ditemukan</h1>
            <p className="text-gray-600 mb-6">
              Sertifikat dengan nomor <span className="font-mono bg-gray-100 px-2 py-1 rounded">{serial}</span> tidak ditemukan atau tidak valid.
            </p>
            <div className="space-y-3">
              <Link href="/verify">
                <Button className="w-full btn-primary">
                  <QrCode className="mr-2 h-4 w-4" />
                  Verifikasi Sertifikat Lain
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full">
                  Kembali ke Beranda
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-gradient">
              Arofahajj Certify
            </Link>
            <Link href="/verify">
              <Button variant="outline" className="border-arofahajj-500 text-arofahajj-500 hover:bg-arofahajj-500 hover:text-white">
                <QrCode className="mr-2 h-4 w-4" />
                Verifikasi Lain
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Verification Result */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Status Header */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${getStatusColor(certificate.status)}`}>
                  {getStatusIcon(certificate.status)}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Hasil Verifikasi</h1>
                  <p className="text-gray-600">Nomor Sertifikat: {certificate.serial}</p>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(certificate.status)}`}>
                {getStatusText(certificate.status)}
              </div>
            </div>

            {/* Certificate Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Building className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Pemegang Sertifikat</p>
                    <p className="font-semibold text-gray-900">{certificate.holder_name}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Jenis Sertifikat</p>
                    <p className="font-semibold text-gray-900">{certificate.certificate_type}</p>
                  </div>
                </div>

                {certificate.description && (
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Deskripsi</p>
                      <p className="text-gray-900">{certificate.description}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Tanggal Diterbitkan</p>
                    <p className="font-semibold text-gray-900">{formatDate(certificate.issued_at)}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Berlaku Hingga</p>
                    <p className="font-semibold text-gray-900">{formatDate(certificate.expires_at)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Diterbitkan Oleh</p>
                    <p className="font-semibold text-gray-900">{certificate.issued_by}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Keamanan & Keabsahan</h3>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Sertifikat ini telah diverifikasi secara digital dan tercatat dalam sistem kami. 
                  Anda dapat mempercayai keabsahan dokumen ini karena dilengkapi dengan QR code 
                  yang terhubung langsung ke database verifikasi kami.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-primary">
              <Download className="mr-2 h-4 w-4" />
              Unduh PDF Sertifikat
            </Button>
            <Button variant="outline" className="btn-outline">
              <QrCode className="mr-2 h-4 w-4" />
              Bagikan Hasil Verifikasi
            </Button>
            <Link href="/">
              <Button variant="outline">
                Kembali ke Beranda
              </Button>
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Butuh Bantuan?</h3>
            <p className="text-gray-600 mb-6">
              Jika Anda memiliki pertanyaan tentang sertifikat ini atau menemukan ketidaksesuaian, 
              silakan hubungi tim verifikasi kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline">
                📧 info@arofahajj.com
              </Button>
              <Button variant="outline">
                📞 +62 21 1234 5678
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}