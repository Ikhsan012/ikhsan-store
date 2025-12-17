<script setup>
import { MessageCircle, Instagram, ExternalLink, ArrowLeft, Filter } from 'lucide-vue-next';

const products = [
  {
    id: 1,
    category: 'Jasa',
    title: 'Pembuatan Website UMKN/Usaha Kecil',
    price: 'Start IDR 100-350K',
    desc: 'Website responsif, SEO friendly',
    image: 'https://placehold.co/600x400/0B1120/FFF?text=Web+Dev',
    linkType: 'wa',
    linkValue: 'Halo, saya mau tanya detail jasa pembuatan website.'
  },
  {
    id: 2,
    category: 'Jasa',
    title: 'Pembuatan Undangan Online',
    price: 'IDR 50K',
    desc: 'Desain elegan, fitur RSVP, peta lokasi, dan galeri foto.',
    image: 'https://placehold.co/600x400/1E293B/F97316?text=Undangan',
    linkType: 'wa',
    linkValue: 'Halo, saya tertarik dengan jasa undangan digital.'
  },
  {
    id: 3,
    category: 'Jasa',
    title: 'Jasa Instalasi Server Game Minecraft',
    price: 'IDR 10K',
    desc: 'Instalasi Server Game Minecraft Ke Server VPS (Virtual Private Server)',
    image: 'https://placehold.co/600x400/333/FFF?text=Game-Server',
    linkType: 'ig',
    linkValue: 'https://instagram.com/'
  },
  // {
  //   id: 4,
  //   category: 'Affiliate',
  //   title: 'Monitor Xiaomi 27" 165Hz',
  //   price: 'IDR 2.500K',
  //   desc: 'Monitor budget terbaik buat coding & gaming tipis-tipis.',
  //   image: 'https://placehold.co/600x400/333/FFF?text=Monitor',
  //   linkType: 'url',
  //   linkValue: 'https://shopee.co.id/'
  // }
];

const getWaLink = (msg) => {
  const phone = '6281234567890'; 
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};
</script>

<template>
  <div class="min-h-screen bg-brand-dark pb-20">
    
    <div 
      v-motion-fade 
      class="bg-brand-surface border-b border-white/5 pt-10 pb-10 px-6"
    >
      <div class="container mx-auto">
        <NuxtLink to="/" class="inline-flex items-center text-gray-400 hover:text-white mb-6 transition gap-2">
          <ArrowLeft size="18" /> Kembali ke Home
        </NuxtLink>
        <h1 class="text-3xl font-bold">Katalog Produk & Jasa</h1>
        <p class="text-gray-400 mt-2">Solusi digital dan rekomendasi gear terbaik.</p>
      </div>
    </div>

    <div 
      class="container mx-auto px-6 mt-8 mb-8"
      v-motion
      :initial="{ opacity: 0, x: -20 }"
      :enter="{ opacity: 1, x: 0, transition: { duration: 500, delay: 200 } }"
    >
      <!-- <div class="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <button class="px-4 py-2 bg-brand-orange text-white rounded-full text-sm font-bold whitespace-nowrap shadow-lg shadow-brand-orange/20">
          Semua
        </button>
        <button class="px-4 py-2 border border-white/10 hover:bg-white/5 rounded-full text-sm text-gray-300 whitespace-nowrap transition">
          Development
        </button>
        <button class="px-4 py-2 border border-white/10 hover:bg-white/5 rounded-full text-sm text-gray-300 whitespace-nowrap transition">
          Undangan
        </button>
        <button class="px-4 py-2 border border-white/10 hover:bg-white/5 rounded-full text-sm text-gray-300 whitespace-nowrap transition">
          Gear Setup
        </button>
      </div> -->
    </div>

    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        <div 
          v-for="(item, index) in products" 
          :key="item.id" 
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: index * 100, duration: 400, type: 'spring' } }"
          class="bg-brand-surface rounded-xl overflow-hidden border border-white/5 hover:border-brand-orange/30 transition group flex flex-col hover:-translate-y-1 duration-300 shadow-lg"
        >
          <div class="aspect-video bg-gray-800 relative overflow-hidden">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
            <div class="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10">
              {{ item.category }}
            </div>
          </div>

          <div class="p-5 flex-1 flex flex-col">
            <h3 class="font-bold text-lg mb-1 leading-snug">{{ item.title }}</h3>
            <p class="text-brand-orange font-mono text-sm mb-3">{{ item.price }}</p>
            <p class="text-gray-400 text-sm mb-6 line-clamp-2 flex-1">{{ item.desc }}</p>

            <a v-if="item.linkType === 'wa'" 
               :href="getWaLink(item.linkValue)" 
               target="_blank"
               class="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center gap-2 font-bold transition text-sm">
               <MessageCircle size="18" /> Order via WA
            </a>

            <a v-else-if="item.linkType === 'ig'" 
               :href="item.linkValue" 
               target="_blank"
               class="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 rounded-lg flex items-center justify-center gap-2 font-bold transition text-sm">
               <Instagram size="18" /> Cek Instagram
            </a>

            <a v-else 
               :href="item.linkValue" 
               target="_blank"
               class="w-full py-3 bg-white text-black hover:bg-gray-200 rounded-lg flex items-center justify-center gap-2 font-bold transition text-sm">
               <ExternalLink size="18" /> Beli Sekarang
            </a>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>