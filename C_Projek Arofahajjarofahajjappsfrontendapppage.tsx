'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  CheckCircle, 
  Clock, 
  Users, 
  FileText, 
  Award,
  ArrowRight,
  Star,
  Zap,
  Globe,
  Lock,
  HeadphonesIcon
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: Shield,
      title: 'Terpercaya & Resmi',
      description: 'Bersertifikasi Kemenag RI dan diakui secara nasional untuk penyelenggara ibadah haji dan umrah.'
    },
    {
      icon: Clock,
      title: 'Proses Cepat',
      description: 'Pengajuan online dengan proses screening maksimal 5 hari kerja dan audit terstruktur.'
    },
    {
      icon: FileText,
      title: 'Dokumen Digital',
      description: 'Upload dokumen secara aman, tracking real-time, dan e-sertifikat dengan QR code verifikasi.'
    },
    {
      icon: Users,
      title: 'Tim Profesional',
      description: 'Validator dan auditor berpengalaman dari MUHDIN untuk penilaian yang objektif.'
    },
    {
      icon: Award,
      title: 'Standar Internasional',
      description: 'Mengikuti standar ISO dan best practice industri travel haji umrah global.'
    },
    {
      icon: Globe,
      title: 'Ekosistem Terpadu',
      description: 'Terintegrasi dengan marketplace Arofahajj dan benefit khusus anggota MUHDIN.'
    }
  ]

  const howItWorks = [
    {
      step: '1',
      title: 'Registrasi & Pengajuan',
      description: 'Buat akun dan lengkapi formulir pengajuan sertifikasi sesuai jenis yang dibutuhkan.'
    },
    {
      step: '2',
      title: 'Upload Dokumen',
      description: 'Unggah dokumen persyaratan (SK Kemenag, akta, laporan keuangan, dll).'
    },
    {
      step: '3',
      title: 'Screening & Audit',
      description: 'Tim validator review dokumen, jadwalkan audit (desk/onsite) jika diperlukan.'
    },
    {
      step: '4',
      title: 'Keputusan & Pembayaran',
      description: 'Terima keputusan, lakukan pembayaran biaya sertifikasi via Midtrans.'
    },
    {
      step: '5',
      title: 'Terbit Sertifikat',
      description: 'E-sertifikat dengan QR code diterbitkan dan dapat diverifikasi secara publik.'
    }
  ]

  const testimonials = [
    {
      name: 'PT. Haji Mabrur',
      role: 'PPIU Terpercaya',
      content: 'Proses sertifikasi di Arofahajj sangat mudah dan transparan. Tim profesional membantu kami di setiap tahap.',
      rating: 5
    },
    {
      name: 'Ustadz Ahmad Fauzi',
      role: 'Pembimbing Manasik',
      content: 'Sebagai pembimbing manasik, sertifikasi ini meningkatkan kepercayaan jamaah. Prosesnya cepat dan terstruktur.',
      rating: 5
    },
    {
      name: 'Yayasan Al-Hikmah',
      role: 'KBIHU',
      content: 'Platform digital ini memudahkan pengelolaan dokumen dan tracking status sertifikasi secara real-time.',
      rating: 5
    }
  ]

  const faqs = [
    {
      question: 'Apa saja jenis sertifikasi yang tersedia?',
      answer: 'Kami menyediakan sertifikasi PPIU (Penyelenggara Perjalanan Ibadah Umrah), PIHK (Penyelenggara Perjalanan Ibadah Haji), KBIHU (Kelompok Bimbingan Ibadah Haji Umrah), pembimbing manasik, dan mitra terkait (hotel/transport halal).'
    },
    {
      question: 'Berapa lama proses sertifikasi berlangsung?',
      answer: 'Proses screening maksimal 5 hari kerja setelah dokumen lengkap. Untuk sertifikasi yang memerlukan audit, proses audit maksimal 2 minggu dari jadwal yang ditentukan.'
    },
    {
      question: 'Bagaimana cara verifikasi keabsahan sertifikat?',
      answer: 'Anda dapat memverifikasi sertifikat dengan dua cara: scan QR code pada sertifikat atau masukkan nomor sertifikat di halaman verifikasi publik kami.'
    },
    {
      question: 'Apakah ada diskon untuk anggota MUHDIN?',
      answer: 'Ya, anggota MUHDIN mendapatkan tarif khusus untuk biaya sertifikasi. Diskon otomatis teraplikasi saat login dengan akun anggota MUHDIN.'
    },
    {
      question: 'Dokumen apa saja yang diperlukan untuk pengajuan?',
      answer: 'Dokumen yang diperlukan meliputi: SK Kemenag, akta perusahaan, NPWP, laporan keuangan 2 tahun, struktur organisasi, dan dokumen pendukung lainnya sesuai jenis sertifikasi.'
    },
    {
      question: 'Bagaimana jika ada temuan minor saat audit?',
      answer: 'Jika ada temuan minor, pemohon diberikan kesempatan untuk melakukan CAPA (Corrective Action) melalui dashboard. Tim kami akan memandu proses perbaikan.'
    },
    {
      question: 'Apakah sertifikat berlaku secara nasional?',
      answer: 'Ya, sertifikat yang diterbitkan oleh Arofahajj Certify diakui oleh Kementerian Agama RI dan berlaku secara nasional.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gradient">Arofahajj Certify</h1>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="#features" className="text-gray-700 hover:text-arofahajj-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Fitur
                </Link>
                <Link href="#how-it-works" className="text-gray-700 hover:text-arofahajj-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Cara Kerja
                </Link>
                <Link href="#testimonials" className="text-gray-700 hover:text-arofahajj-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Testimoni
                </Link>
                <Link href="#faq" className="text-gray-700 hover:text-arofahajj-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  FAQ
                </Link>
                <Link href="/verify" className="text-gray-700 hover:text-arofahajj-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Verifikasi
                </Link>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline" className="border-arofahajj-500 text-arofahajj-500 hover:bg-arofahajj-500 hover:text-white">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-arofahajj-500 hover:bg-arofahajj-600 text-white">
                  Ajukan Sertifikasi
                </Button>
              </Link>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-arofahajj-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-arofahajj-500"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <Link href="#features" className="text-gray-700 hover:text-arofahajj-500 block px-3 py-2 rounded-md text-base font-medium">
                Fitur
              </Link>
              <Link href="#how-it-works" className="text-gray-700 hover:text-arofahajj-500 block px-3 py-2 rounded-md text-base font-medium">
                Cara Kerja
              </Link>
              <Link href="#testimonials" className="text-gray-700 hover:text-arofahajj-500 block px-3 py-2 rounded-md text-base font-medium">
                Testimoni
              </Link>
              <Link href="#faq" className="text-gray-700 hover:text-arofahajj-500 block px-3 py-2 rounded-md text-base font-medium">
                FAQ
              </Link>
              <Link href="/verify" className="text-gray-700 hover:text-arofahajj-500 block px-3 py-2 rounded-md text-base font-medium">
                Verifikasi
              </Link>
              <div className="pt-4 pb-3 border-t border-gray-200">
                <Link href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-arofahajj-500">
                  Login
                </Link>
                <Link href="/register" className="block px-3 py-2 rounded-md text-base font-medium text-white bg-arofahajj-500 hover:bg-arofahajj-600 mt-2">
                  Ajukan Sertifikasi
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-20 section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h1 className="text-4xl lg:text-6xl font-bold font-heading text-gray-900 leading-tight mb-6">
                Sertifikasi Digital{' '}
                <span className="text-gradient">Haji & Umrah</span>
                <br />
                Terpercaya & Resmi
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Portal sertifikasi online PPIU/PIHK, pembimbing manasik, dan KBIHU terverifikasi Kemenag. 
                Proses mudah, transparan, dan terintegrasi ekosistem Arofahajj.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/register">
                  <Button className="btn-primary text-lg px-8 py-4">
                    Ajukan Sertifikasi Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/verify">
                  <Button variant="outline" className="btn-outline text-lg px-8 py-4">
                    <Shield className="mr-2 h-5 w-5" />
                    Verifikasi Sertifikat
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Terdaftar Kemenag</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Proses Cepat</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>100% Digital</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl opacity-20 blur-3xl"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl p-8">
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gradient-primary rounded-full p-4">
                      <Award className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-4">Sertifikasi Terpercaya</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">Diakui Kementerian Agama RI</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">Proses Online 100% Digital</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">E-Sertifikat dengan QR Code</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">Verifikasi Publik Real-time</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-heading text-gray-900 mb-4">
              Mengapa Memilih{' '}
              <span className="text-gradient">Arofahajj Certify</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platform sertifikasi digital yang dirancang khusus untuk industri travel haji dan umrah Indonesia
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white border border-gray-200 rounded-xl p-6 card-hover group"
              >
                <div className="bg-gradient-primary rounded-lg p-3 inline-block mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-heading text-gray-900 mb-4">
              Cara Kerja{' '}
              <span className="text-gradient">Sertifikasi</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proses sertifikasi yang transparan dan terstruktur dari awal hingga selesai
            </p>
          </motion.div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-primary hidden lg:block"></div>
            
            <motion.div 
              className="space-y-12"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {howItWorks.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1">
                    <div className="bg-white rounded-xl shadow-lg p-6 card-hover">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-gradient-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg">
                          {step.step}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <div className="bg-gradient-primary rounded-full p-4">
                      <Zap className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-heading text-gray-900 mb-4">
              Apa Kata{' '}
              <span className="text-gradient">Mereka</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Testimoni dari para penyelenggara yang telah tersertifikasi
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white border border-gray-200 rounded-xl p-6 card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-heading text-gray-900 mb-4">
              Pertanyaan yang{' '}
              <span className="text-gradient">Sering Diajukan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Jawaban untuk pertanyaan umum tentang proses sertifikasi
            </p>
          </motion.div>
          
          <motion.div 
            className="max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-heading mb-6">
              Siap Memulai Proses Sertifikasi Anda?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Bergabunglah dengan ratusan penyelenggara haji dan umrah yang telah tersertifikasi 
              dan percaya pada layanan kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button className="bg-white text-arofahajj-500 hover:bg-gray-100 text-lg px-8 py-4">
                  Ajukan Sertifikasi Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-arofahajj-500 text-lg px-8 py-4">
                  <HeadphonesIcon className="mr-2 h-5 w-5" />
                  Konsultasi Gratis
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-4">Arofahajj Certify</h3>
              <p className="text-gray-400 mb-4">
                Portal sertifikasi digital terpercaya untuk industri travel haji dan umrah Indonesia.
              </p>
              <div className="flex gap-4">
                <Lock className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-400">100% Aman & Terpercaya</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/sertifikasi/ppiu" className="hover:text-white transition-colors">Sertifikasi PPIU</Link></li>
                <li><Link href="/sertifikasi/pihk" className="hover:text-white transition-colors">Sertifikasi PIHK</Link></li>
                <li><Link href="/sertifikasi/kbihu" className="hover:text-white transition-colors">Sertifikasi KBIHU</Link></li>
                <li><Link href="/sertifikasi/pembimbing" className="hover:text-white transition-colors">Sertifikasi Pembimbing</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Informasi</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Syarat & Ketentuan</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 info@arofahajj.com</li>
                <li>📞 +62 21 1234 5678</li>
                <li>📍 Jakarta, Indonesia</li>
                <li>🕐 Senin - Jumat: 09:00 - 17:00</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Arofahajj Certify. All rights reserved. | Powered by MUHDIN</p>
          </div>
        </div>
      </footer>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Arofahajj Certify",
            "description": "Portal sertifikasi online PPIU/PIHK, pembimbing manasik, dan KBIHU terverifikasi Kemenag",
            "url": process.env.NEXT_PUBLIC_APP_URL,
            "potentialAction": {
              "@type": "SearchAction",
              "target": `${process.env.NEXT_PUBLIC_APP_URL}/verify?serial={search_term_string}`,
              "query-input": "required name=search_term_string"
            },
            "mainEntity": {
              "@type": "Organization",
              "name": "Arofahajj Certify",
              "url": process.env.NEXT_PUBLIC_APP_URL,
              "logo": `${process.env.NEXT_PUBLIC_APP_URL}/logo.png`,
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+62-21-1234-5678",
                "contactType": "customer service",
                "availableLanguage": ["Indonesian", "English"]
              }
            }
          })
        }}
      />

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
    </div>
  )
}