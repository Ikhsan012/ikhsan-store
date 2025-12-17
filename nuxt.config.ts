// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@vueuse/motion/nuxt'],
  app: {
    head: {
      title: 'NullDigitalStore | Jasa Digital & Web Dev',
      meta: [
        { name: 'description', content: 'Jasa Pembuatan Website, Undangan Digital, dan Solusi IT.' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap' }
      ]
    }
  }
})