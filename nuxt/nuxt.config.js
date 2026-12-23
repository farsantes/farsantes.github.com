import fs from 'fs'
import path from 'path'

function getPostRoutes() {
  const src = fs.readFileSync(path.resolve(__dirname, 'src/store/posts.ts'), 'utf8')
  const cleaned = src
    .split('\n')
    .filter((line) => !line.trim().startsWith('//'))
    .join('\n')
  const routes = []
  const slugify = (postName = '') =>
    postName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\?/g, '')
      .replace(/ +/g, '-')
  for (const group of ['explicaciones', 'fuentes']) {
    const m = cleaned.match(new RegExp(`const\\s+${group}\\s*=\\s*\\[([\\s\\S]*?)\\n\\]`))
    if (!m) continue
    const block = m[1]
    const entryRegex = /\{([\s\S]*?)\}/g
    let entry
    while ((entry = entryRegex.exec(block))) {
      const idMatch = entry[1].match(/id:\s*"([^"]+)"/)
      const nameMatch = entry[1].match(/name:\s*"([^"]+)"/)
      if (idMatch && nameMatch) {
        routes.push(`/${group}/${idMatch[1]}/${slugify(nameMatch[1])}`)
      }
    }
  }
  return routes
}

export default {
  srcDir: "./src",
  target: 'static',
  head: {
    htmlAttrs: {
      lang: 'es'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' }
    ]
  },
  generate: {
    dir: '../blog',
    routes: getPostRoutes
  },
  router: {
    base: "/blog"
  },
  store: false,
  css: [
    '@mdi/font/css/materialdesignicons.min.css',
    "@/assets/css/style.css"
  ],
  modules: [
    [
      "nuxt-i18n",
      {
        locales: [{ code: "es", file: "es.js" }],
        strategy: "no_prefix",
        defaultLocale: "es",
        lazy: true,
        langDir: "lang/",
        vueI18n: {
          // silentTranslationWarn: true,
          fallbackLocale: "es"
        },
        detectBrowserLanguage: false,
      }
    ]
  ],
  buildModules: [
    "@nuxt/typescript-build",
    "@nuxtjs/vuetify",
    '@/modules/generator',
    '@nuxtjs/sitemap',
    '@nuxtjs/google-analytics',
  ],
  googleAnalytics: { id: 'UA-55973471-7' },
  vuetify: {
    defaultAssets: false,
    icons: {
      iconfont: "mdi"
    },
    theme: {
      themes: {
        light: {
          //
        },
        dark: false
      },
      options: { variations: false }
    },
    // treeShake: isProduction || isHotfix || isBeta
    treeShake: true
  },
  sitemap: {
    hostname: 'https://farsantes.github.io',
    path: '../sitemap.xml',
    gzip: true,
  },
  build: {
    extend(config, ctx) {
      config.resolve.alias["vue"] = "vue/dist/vue.common";
      config.stats = "minimal";
      if (ctx.isDev) {
        config.devtool = "#source-map";
      }
      config.node = { fs: "empty" };
    },
  },
}