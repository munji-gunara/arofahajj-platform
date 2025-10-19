'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Building, 
  Award, 
  Globe, 
  Shield, 
  CreditCard, 
  BookOpen, 
  ShoppingBag,
  CheckCircle,
  ArrowRight,
  Star,
  Plane,
  Calendar,
  MapPin
} from 'lucide-react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Arofahajj</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#marketplace" className="text-gray-600 hover:text-emerald-600 transition">Marketplace</a>
              <a href="#certification" className="text-gray-600 hover:text-emerald-600 transition">Sertifikasi</a>
              <a href="#membership" className="text-gray-600 hover:text-emerald-600 transition">Keanggotaan</a>
              <a href="#addons" className="text-gray-600 hover:text-emerald-600 transition">Marketplace+</a>
            </nav>
            <Button variant="outline" className="text-emerald-600 border-emerald-600 hover:bg-emerald-50">
              Masuk
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-emerald-100 text-emerald-800">
            🕋 Digital Hajj & Umrah Ecosystem
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Arofahajj: Platform Digital
            <span className="text-emerald-600"> Haji & Umrah</span>
            <br />Terintegrasi
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ekosistem digital terpadu untuk perjalanan ibadah Haji dan Umrah. 
            Menghubungkan Jamaah, Penyelenggara, dan Layanan Terkait dalam satu platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              Cari Paket Umrah
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              Daftar Agen Travel
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">100+</div>
              <div className="text-gray-600">Agen Travel Terpercaya</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">10,000+</div>
              <div className="text-gray-600">Jamaah Terlayani</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
              <div className="text-gray-600">Paket Perjalanan</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="platform" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Empat Pilar Ekosistem Arofahajj
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platform lengkap yang mendukung seluruh kebutuhan ekosistem Haji dan Umrah digital
            </p>
          </div>

          <Tabs defaultValue="marketplace" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="certification">Sertifikasi</TabsTrigger>
              <TabsTrigger value="membership">Keanggotaan</TabsTrigger>
              <TabsTrigger value="addons">Marketplace+</TabsTrigger>
            </TabsList>

            <TabsContent value="marketplace" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Building className="w-6 h-6 text-emerald-600" />
                    <CardTitle>Arofahajj.com - Marketplace Travel</CardTitle>
                  </div>
                  <CardDescription>
                    Portal utama untuk mencari dan memesan paket perjalanan Umrah/Haji
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Fitur Utama:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Katalog paket lengkap dengan filter</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Pembayaran multi-mata uang (IDR/SAR)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Sistem escrow untuk keamanan transaksi</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Tracking real-time status perjalanan</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Integrasi:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-blue-600" />
                          <span>EraHajj (Kemenag RI)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-blue-600" />
                          <span>Nusuk/Masar (Saudi Arabia)</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-blue-600" />
                          <span>Payment Gateway (Midtrans/Xendit)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certification" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Award className="w-6 h-6 text-emerald-600" />
                    <CardTitle>Sertifikasi.arofahajj.com</CardTitle>
                  </div>
                  <CardDescription>
                    Portal sertifikasi online untuk penyelenggara Umrah/Haji
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Layanan Sertifikasi:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Sertifikasi PPIU/PIHK</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Akreditasi KBIHU</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Sertifikasi Pembimbing Manasik</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>e-Sertifikat dengan QR Code</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Proses Digital:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>Pengajuan online</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>Verifikasi dokumen digital</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>Penjadwalan audit online</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>Verifikasi publik sertifikat</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="membership" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Users className="w-6 h-6 text-emerald-600" />
                    <CardTitle>MUHDIN.id - Portal Keanggotaan</CardTitle>
                  </div>
                  <CardDescription>
                    Asosiasi digital Masyarakat Umrah Haji Digital Indonesia
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Benefit Keanggotaan:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>SSO ke seluruh ekosistem Arofahajj</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Diskon khusus untuk layanan</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Akses Resource Center eksklusif</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Program networking dan event</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Fitur Portal:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span>Manajemen profil organisasi</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span>Pembayaran iuran online</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span>E-voting untuk pemilihan pengurus</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span>Direktori anggota terverifikasi</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="addons" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="w-6 h-6 text-emerald-600" />
                    <CardTitle>Marketplace.arofahajj.id</CardTitle>
                  </div>
                  <CardDescription>
                    Marketplace add-ons dan souvenir untuk jamaah
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Produk & Layanan:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Air Zamzam dan kurma</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Perlengkapan ibadah</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Layanan kurban di Makkah</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          <span>Asuransi perjalanan syariah</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Fitur Unggulan:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <span>Click & Pickup di Arab Saudi</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <span>Pengiriman konsolidasi ke Indonesia</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <span>Bundling dengan paket perjalanan</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <span>Unified loyalty program</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Arofahajj?
            </h2>
            <p className="text-xl text-gray-600">
              Platform terpercaya dengan kepatuhan dan keamanan terjamin
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Shield className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle>Compliance Guardrails</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sistem dirancang compliant-by-design terhadap regulasi Kemenag RI 
                  dan kebijakan digital Saudi Arabia.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Globe className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle>Multi-Bahasa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Dukungan penuh bahasa Indonesia, Inggris, dan Arab untuk 
                  melayani jamaah dari berbagai negara.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CreditCard className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle>Escrow System</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Dana jamaah diamankan dalam escrow dan hanya dilepaskan 
                  setelah layanan terpenuhi sepenuhnya.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Ibadah Anda?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Bergabunglah dengan ribuan jamaah yang telah mempercayakan perjalanan 
            ibadah mereka melalui platform Arofahajj.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-100">
              Cari Paket Sekarang
              <Plane className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600">
              Daftar Agen Travel
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Arofahajj</span>
              </div>
              <p className="text-gray-400">
                Platform digital terpadu untuk ekosistem Haji dan Umrah Indonesia.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Marketplace Travel</a></li>
                <li><a href="#" className="hover:text-white">Sertifikasi</a></li>
                <li><a href="#" className="hover:text-white">Keanggotaan MUHDIN</a></li>
                <li><a href="#" className="hover:text-white">Marketplace+</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Paket Umrah</a></li>
                <li><a href="#" className="hover:text-white">Paket Haji</a></li>
                <li><a href="#" className="hover:text-white">Sertifikasi Agen</a></li>
                <li><a href="#" className="hover:text-white">Souvenir</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@arofahajj.com</li>
                <li>+62 21 1234 5678</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Arofahajj. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}