// FILE: prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Memulai proses seeding database untuk Arofahajj...\n');

  // Bersihkan data lama (aman untuk dev)
  await prisma.post.deleteMany({});
  await prisma.user.deleteMany({});
  console.log('🧹 Semua data lama dibersihkan.');

  // Buat user dummy
  const users = await prisma.user.createMany({
    data: [
      { email: 'admin@arofahajj.com', name: 'Admin Arofahajj' },
      { email: 'operator@arofahajj.com', name: 'Operator Sistem' },
      { email: 'jamaah@arofahajj.com', name: 'Jamaah Contoh' }
    ]
  });
  console.log(`👤 ${users.count} user berhasil dibuat.`);

  // Ambil admin sebagai author
  const admin = await prisma.user.findUnique({
    where: { email: 'admin@arofahajj.com' }
  });

  if (!admin) {
    throw new Error('Admin tidak ditemukan setelah createMany.');
  }

  // Buat post awal
  const posts = [
    {
      title: '🌙 Selamat Datang di Sistem Arofahajj',
      content:
        'Bismillah, ini adalah sistem manajemen resmi Arofahajj yang terus berkembang menuju platform ziarah digital terbaik.',
      published: true,
      authorId: admin.id
    },
    {
      title: '🕋 Pengumuman Penting',
      content:
        'Pendaftaran haji dan umrah musim ini dibuka. Pastikan semua dokumen sudah lengkap sebelum registrasi.',
      published: true,
      authorId: admin.id
    },
    {
      title: '✈️ Tips Perjalanan Aman & Nyaman',
      content:
        'Selalu pastikan paspor, visa, dan tiket tersimpan aman. Gunakan aplikasi Arofahajj untuk pantau jadwal & status visa.',
      published: true,
      authorId: admin.id
    }
  ];

  await prisma.post.createMany({ data: posts });
  console.log(`📝 ${posts.length} postingan awal berhasil dibuat.`);

  console.log('\n✅ Seeding selesai dengan sukses! Alhamdulillah 🌸');
}

main()
  .catch((e) => {
    console.error('❌ Error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
