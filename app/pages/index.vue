<script setup>
import { 
  Code, Heart, Youtube, ShoppingBag, ArrowRight, 
  CheckCircle2, Zap, Layout, Star, MessageSquare 
} from 'lucide-vue-next';

const services = [
  {
    title: 'Web Development',
    desc: 'Website UMKM, Landing Page, & Company Profile yang cepat dan SEO Friendly.',
    icon: Code,
    color: 'text-blue-400'
  },
  {
    title: 'Undangan Digital',
    desc: 'Undangan Pernikahan & Aqiqah online. Hemat, modern, dan mudah disebar.',
    icon: Heart,
    color: 'text-pink-400'
  },
]

const features = [
  {
    title: 'Performa Ngebut',
    desc: 'Dibangun pakai teknologi modern (Nuxt.js) bukan sekadar template berat. Load time dijamin kencang.',
    icon: Zap
  },
  {
    title: 'Desain Responsif',
    desc: 'Tampilan website dan undangan otomatis menyesuaikan layar HP, Tablet, maupun Laptop.',
    icon: Layout
  },
  {
    title: 'Clean Code',
    desc: 'Struktur kodingan rapi standar industri, mudah di-maintenance dan SEO friendly buat Google.',
    icon: Code
  }
]

const testimonials = [
  {
    name: 'Andi Saputra',
    role: 'Owner Kopi Senja',
    text: 'Websitenya bantu banget buat branding cafe saya. Desainnya clean dan pengunjung naik drastis!',
    rating: 5
  },
  {
    name: 'Siti & Rahmat',
    role: 'Pengantin',
    text: 'Undangan digitalnya keren, fiturnya lengkap ada kirim ucapan juga. Teman-teman pada muji desainnya.',
    rating: 5
  },
  {
    name: 'Budi Santoso',
    role: 'UMKM Makanan',
    text: 'Pelayanan ramah, revisi dilayani dengan sabar sampai sesuai keinginan. Recommended banget!',
    rating: 5
  }
]
</script>

<template>
  <div class="relative overflow-hidden min-h-screen">
    
    <NetworkBg />

    <nav 
      v-motion 
      :initial="{ opacity: 0, y: -50 }" 
      :enter="{ opacity: 1, y: 0, transition: { duration: 800 } }"
      class="container mx-auto px-6 py-6 flex justify-between items-center z-50 relative"
    >
      <div class="font-bold text-2xl tracking-wider">
        IKHSAN<span class="text-brand-orange">&lt;/&gt;</span>
      </div>
      <a href="#contact" class="text-gray-400 hover:text-white transition text-sm font-semibold">
        Hubungi Saya
      </a>
    </nav>

    <header class="container mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
      <div 
        class="md:w-1/2 z-10"
        v-motion
        :initial="{ opacity: 0, x: -100 }"
        :enter="{ opacity: 1, x: 0, transition: { duration: 800, ease: 'easeOut' } }"
      >
        <div class="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-brand-orange uppercase bg-brand-orange/10 rounded-full border border-brand-orange/20">
          Hello World
        </div>
        <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Solusi Digital <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-purple">
            Untuk Bisnis Anda
          </span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
          Jasa pembuatan Website UMKM dan Undangan Digital
        </p>
        
        <div class="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          <a href="https://wa.me/6281234567890?text=Halo%20Ikhsan,%20saya%20tertarik%20buat%20website" 
             target="_blank"
             class="bg-gradient-to-r from-brand-orange to-brand-purple px-8 py-3 rounded-lg font-bold hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/20">
            Konsultasi Gratis <ArrowRight size="18" />
          </a>
          <NuxtLink to="/product" class="border border-gray-600 px-8 py-3 rounded-lg font-bold hover:bg-white/5 transition flex items-center justify-center">
            Lihat Produk
          </NuxtLink>
        </div>
      </div>
      
      <div class="md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
        <div class="absolute w-72 h-72 bg-brand-purple/20 rounded-full blur-[100px] -z-10"></div>
        
        <div 
          v-motion
          :initial="{ opacity: 0, scale: 0.5 }"
          :enter="{ opacity: 1, scale: 1, transition: { duration: 800, type: 'spring' } }"
          class="w-64 h-64 md:w-80 md:h-80 bg-brand-dark/80 backdrop-blur-sm border border-white/10 rounded-3xl flex items-center justify-center shadow-2xl animate-[float_6s_ease-in-out_infinite]"
        >
           <img 
             src="/logo.png" 
             alt="Null Digital Store Logo" 
             class="w-40 h-40 md:w-56 md:h-56 object-contain drop-shadow-2xl"
           />
        </div>
      </div>
    </header>

    <div class="container mx-auto px-6 py-10">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-white/5 py-8 backdrop-blur-sm bg-brand-surface/20 rounded-xl">
        <div class="text-center">
          <h3 class="text-3xl font-bold text-white">0</h3>
          <p class="text-gray-500 text-sm mt-1">Proyek Selesai</p>
        </div>
        <div class="text-center">
          <h3 class="text-3xl font-bold text-white">0%</h3>
          <p class="text-gray-500 text-sm mt-1">Klien Puas</p>
        </div>
        <div class="text-center">
          <h3 class="text-3xl font-bold text-white">24/7</h3>
          <p class="text-gray-500 text-sm mt-1">Support Sistem</p>
        </div>
        <div class="text-center">
          <h3 class="text-3xl font-bold text-white">3.5 Th</h3>
          <p class="text-gray-500 text-sm mt-1">Pengalaman Coding</p>
        </div>
      </div>
    </div>

    <section class="container mx-auto px-6 py-20">
      <div class="text-center mb-16">
        <h2 v-motion-slide-visible-bottom class="text-3xl font-bold mb-4">Kenapa Memilih Saya?</h2>
        <p class="text-gray-400 max-w-xl mx-auto">Bukan sekadar buat, saya memastikan hasil yang optimal dari segi performa, desain, dan struktur kode.</p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8">
        <div 
          v-for="(feat, i) in features" :key="i"
          v-motion-slide-visible-bottom
          :delay="i * 100"
          class="bg-brand-surface/80 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-brand-purple/50 transition duration-300"
        >
          <div class="w-12 h-12 bg-brand-surface border border-white/10 rounded-lg flex items-center justify-center mb-6 text-brand-purple">
            <component :is="feat.icon" size="24" />
          </div>
          <h3 class="text-xl font-bold mb-3">{{ feat.title }}</h3>
          <p class="text-gray-400 leading-relaxed text-sm">{{ feat.desc }}</p>
        </div>
      </div>
    </section>

    <section class="bg-brand-surface/30 py-20 border-y border-white/5 backdrop-blur-sm">
      <div class="container mx-auto px-6">
        <div class="flex justify-between items-end mb-12">
          <div>
            <h2 v-motion-slide-visible-bottom class="text-3xl font-bold mb-2">Layanan Utama</h2>
            <p class="text-gray-400">Apa yang bisa saya bantu?</p>
          </div>
          <NuxtLink to="/product" class="hidden md:flex items-center gap-2 text-brand-orange font-bold hover:translate-x-1 transition">
            Lihat Semua <ArrowRight size="16" />
          </NuxtLink>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(item, index) in services" 
            :key="index"
            v-motion-slide-visible-bottom
            :delay="index * 100"
            class="bg-brand-dark p-6 rounded-xl border border-white/5 hover:border-brand-orange/50 transition group hover:-translate-y-2 duration-300"
          >
            <component :is="item.icon" :class="`w-10 h-10 mb-4 ${item.color}`" />
            <h3 class="text-xl font-bold mb-2 group-hover:text-brand-orange transition">{{ item.title }}</h3>
            <p class="text-gray-400 text-sm mb-4">{{ item.desc }}</p>
          </div>
        </div>
         <div class="mt-8 text-center md:hidden">
            <NuxtLink to="/product" class="text-brand-orange font-bold">Lihat Semua Layanan &rarr;</NuxtLink>
         </div>
      </div>
    </section>

    <section class="container mx-auto px-6 py-20">
      <h2 v-motion-slide-visible-bottom class="text-3xl font-bold text-center mb-16">Apa Kata Mereka?</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <div 
          v-for="(testi, i) in testimonials" :key="i"
          v-motion-slide-visible-bottom
          :delay="i * 100"
          class="bg-gradient-to-b from-brand-surface/80 to-transparent p-6 rounded-2xl border border-white/5 relative backdrop-blur-sm"
        >
          <div class="flex gap-1 text-yellow-500 mb-4">
            <Star v-for="n in 5" :key="n" size="16" fill="currentColor" />
          </div>
          <p class="text-gray-300 italic mb-6">"{{ testi.text }}"</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-white">
              {{ testi.name.charAt(0) }}
            </div>
            <div>
              <h4 class="font-bold text-sm">{{ testi.name }}</h4>
              <p class="text-xs text-gray-500">{{ testi.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="container mx-auto px-6 py-10 mb-10">
      <div 
        v-motion-slide-visible-bottom
        class="bg-gradient-to-r from-brand-orange/20 to-brand-purple/20 border border-white/10 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden backdrop-blur-md"
      >
        <div class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Punya Ide Proyek?</h2>
        <p class="text-gray-300 max-w-2xl mx-auto mb-8">
          Jangan ragu untuk sekadar tanya-tanya atau konsultasi. Gratis kok! Yuk ngobrol santai seputar kebutuhan digitalmu.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/6281234567890" target="_blank" 
             class="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold transition flex items-center justify-center gap-2">
            <MessageSquare size="20" /> Chat WhatsApp
          </a>
          <a href="mailto:ikhsan@example.com" 
             class="bg-white text-brand-dark hover:bg-gray-200 px-8 py-3 rounded-full font-bold transition">
            Kirim Email
          </a>
        </div>
      </div>
    </section>

    <footer class="border-t border-white/10 py-8 bg-brand-surface/20 backdrop-blur-sm">
      <div class="container mx-auto px-6 text-center">
        <p class="text-gray-500 text-sm mb-4">&copy; 2025 NullDigitalStore / Ikhsan. All rights reserved.</p>
        <div class="flex justify-center gap-6">
          <a href="#" class="text-gray-400 hover:text-white transition">Instagram</a>
          <a href="#" class="text-gray-400 hover:text-white transition">GitHub</a>
          <a href="#" class="text-gray-400 hover:text-white transition">LinkedIn</a>
        </div>
      </div>
    </footer>

  </div>
</template>

<style>
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}
</style>
