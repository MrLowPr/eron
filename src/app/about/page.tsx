import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang Eron",
  description: `Kenalan dengan ${SITE.name}: ruang diskusi komunitas untuk berbagi cerita, pertanyaan, dan ide.`,
};

export default function AboutPage() {
  return (
    <div className="container max-w-2xl space-y-6 py-10 text-sm leading-relaxed">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Tentang {SITE.name}</h1>
        <p className="text-muted-foreground">
          Tempat obrolan komunitas berjalan: pertanyaan dijawab, ide dibahas, cerita dikumpulkan.
        </p>
      </header>

      <p>
        {SITE.name} adalah ruang diskusi komunitas. Di sini siapa saja bisa membaca percakapan,
        mengikuti topik yang diminati, dan ikut berbicara lewat postingan serta komentar. Kami
        percaya obrolan yang rapi dan ramah bisa dimulai dari siapa pun — tidak perlu jadi orang
        terkenal dulu untuk punya sesuatu yang menarik untuk dibagikan.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">1. Yang bisa kamu lakukan</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Membaca feed, memilih kategori, dan mengikuti tag yang kamu suka.</li>
          <li>Menulis postingan dan komentar, termasuk membalas percakapan orang lain.</li>
          <li>Memberi suka, menyimpan postingan, dan menandai orang lewat sebutan username.</li>
          <li>Mengatur profil serta melihat notifikasi saat ada yang merespons.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">2. Siapa yang mengisi {SITE.name}</h2>
        <p>
          Komunitas ini diisi oleh pembaca, penulis, dan pencetus topik dari berbagai latar
          belakang. Pembaca yang belum punya akun tetap boleh ikut berpartisipasi dalam
          percakapan. Admin dan moderator membantu menjaga agar ruang tetap nyaman, misalnya
          dengan menolak konten yang melanggar aturan.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">3. Cara kami menjaga obrolan</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Hormati orang lain; kritik ide, bukan pribadinya.</li>
          <li>Gunakan judul dan tag yang jelas supaya orang mudah menemukan topikmu.</li>
          <li>Hindari spam, promosi berlebihan, dan konten yang menyerang pihak tertentu.</li>
          <li>Lapor konten yang bermasalah agar moderator bisa meninjaunya.</li>
        </ul>
        <p>
          Aturan lengkap ada di <Link className="underline underline-offset-4" href="/syarat">Syarat &amp; Ketentuan</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">4. Proyek terbuka</h2>
        <p>
          {SITE.name} dibangun sebagai proyek perangkat lunak terbuka. Kamu bisa melihat kode
          sumbernya di <a className="underline underline-offset-4" href="https://github.com/MrLowPr/eron" rel="noreferrer">GitHub</a>,
          memberi masukan, atau ikut memperbaikinya.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">5. Tetap terhubung</h2>
        <p>
          Butuh tahu bagaimana data dipakai? Baca <Link className="underline underline-offset-4" href="/privasi">Kebijakan Privasi</Link>.
          Ada pertanyaan lain? Ajukan di feed komunitas, siapa tahu ada yang sudah pernah mengalaminya.
        </p>
      </section>
    </div>
  );
}
