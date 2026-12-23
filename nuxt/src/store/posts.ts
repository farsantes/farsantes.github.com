import Vue from "@/libraries/vue";
import postsStore from "@/store/posts";

const explicaciones = [
  {
    id: "mlxm5k",
    name: "Bill Gates y el autismo en Vietnam",
    image: "/blog/images/mokfk17hdpr61.jpg",
    tags: ["vacunas-autismo"]
  },
  {
    id: "kztr30",
    name: "Chemtrails",
    image: "/blog/images/b8gvrcvemac61.jpg",
    tags: ["chemtrails"]
  },
  {
    id: "l0mknu",
    name: "Llegó el hombre a la luna?",
    image: "/blog/images/rf4oqugx9bc61.jpg",
    tags: ["conspiracion-alunizaje"]
  },
  {
    id: "l0mcbu",
    name: "covid-19, un arma biológica?",
    image: "/blog/images/ywedvd6n7bc61.png",
    tags: ["covid-arma-biologica"]
  },
  {
    id: "l0kdaz",
    name: "Bitcoin, invento de la élite?",
    image: "/blog/images/4iqgwi10pac61.jpg",
    tags: ["control-del-bitcoin"]
  },
  {
    id: "mlyvwm",
    name: "Mercurio en Vacunas",
    image: "/blog/images/fb6lf3208qr61.png",
    tags: ["vacunas-autismo"]
  },
  {
    id: "l0kebv",
    name: "MMS",
    image: "/blog/images/0kmwd86eqac61.jpg",
    tags: ["mms"]
  },
  {
    id: "mmjz55",
    name: "Mosquito dron",
    image: "/blog/images/oc7073tbhvr61.jpg",
    tags: ["bichos-dron"]
  },
  {
    id: "l0khgi",
    name: "Nieve de plástico?",
    image: "/blog/images/p6oc7vekqac61.jpg",
    tags: ["nieve-plastico"]
  },
  {
    id: "l0kjyv",
    name: "PCR, dice el creador que no sirven?",
    image: "/blog/images/q2c41wd7rac61.jpg",
    tags: ["pcr-no-sirve"]
  },
  {
    id: "l0klfx",
    name: "Es la tierra plana?",
    image: "/blog/images/ki8882dnrac61.jpg",
    tags: ["terraplanismo"]
  },
  {
    id: "mm1e94",
    name: "Vacunas del covid-19 han provocado decenas de enfermedades?",
    // image: "",
    tags: ["vacuna-covid-enfermedades"]
  },
  // https://chequeado.com/el-explicador/son-falsas-varias-afirmaciones-del-medico-luis-martinez-que-circulan-en-videos-virales/
  // https://chequeado.com/verificacionfb/es-falso-que-la-nueva-vacuna-contra-el-coronavirus-tiene-arn-digitalizable-que-se-activa-mediante-el-5g-y-puede-reactivar-el-virus/
  // https://www.reuters.com/article/uk-factcheck-espanol-vacuna-ogm/declaracin-falsa-una-vacuna-contra-la-enfermedad-covid-19-modificar-genticamente-a-los-humanos-idUSKBN22Y2UJ
  // { name: "Las vacunas pueden cambiar el ADN?" },
  {
    id: "l0knnj",
    name: "Vacunas se hacen con fetos?",
    image: "/blog/images/h63jdlqwrac61.jpg",
    tags: ["vacunas-con-fetos"]
  },
  {
    id: "mlxfhu",
    name: "Vacunas y Autismo",
    image: "/blog/images/9lca09gkkpr61.png",
    tags: ["vacunas-autismo"]
  },
];

const fuentes = [
  // { name: "Alberto Zangrillo" }, //el médico de Berlusconi
  {
    id: "mdqotv",
    name: "Andreas Kalcker",
    description: "Medicina Alternativa y Biofísica Natural",
    image: "/blog/images/xr965y6h1ep61.jpg",
    // audience: "5.259 (lbry.tv)"",
    // audience: "5.885 (twitter)"",
    audience: "515.400 (youtube Misión Vida)",
    tags: ["mms"]
  },
  {
    id: "mlxukg",
    name: "Anthony Phan",
    image: "/blog/images/cba1a9cmqpr61.jpg",
    audience: "300.000 (video youtube)",
    tags: ["vacunas-autismo"]
  },
  // { name: "Bartomeu Payeras" }, //covid-5g
  // {
  //   id: "l0l5ql",
  //   name: "Cardenal Cañizares",
  //   image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Card._Canizares_%2830279529724%29.jpg/245px-Card._Canizares_%2830279529724%29.jpg",
  //   audience: "200.000 (firmas contra la reprobación)",
  //   tags: ["vacunas-con-fetos"]
  // },
  // { name: "Carrie Madej" }, //osteopata/vaccine modfifies DNA
  {
    id: "l0l8z8",
    name: "Chinda Brandolino",
    image: "/blog/images/QCRlA606_400x400.jpg",
    audience: "1.300.000 (youtube GQ Radio)",
    tags: ["vacunas-con-fetos"]
  },
  {
    id: "l0kpeb",
    name: "Daniel Estulín",
    image: "/blog/images/d0d347gltac61.jpg",
    audience: "73.000 (youtube video)",
    tags: ["control-del-bitcoin", "covid-arma-biologica"]
  },
  // { name: "Dietrich Klinghardt" },
  // { name: "Eladio Fernandez" }, //https://eladiofernandez.wordpress.com
  // { name: "Fernando Lopez Mirones" }, //nosotros mismos seamos un ser transgénico
  // { name: "Fox News" },
  {
    id: "l0ktb0",
    name: "Guardacielos.org",
    image: "/blog/images/ajc1ardttac61.png",
    audience: "24.000 (youtube entrevista)",
    tags: ["chemtrails"]
  },
  {
    id: "l0ku8k",
    name: "Javier Villamor",
    image: "/blog/images/ktec38v2uac61.jpg",
    audience: "17.300 (youtube canal)",
    tags: ["covid-arma-biologica"]
  },
  {
    id: "l0kv3c",
    name: "Jim Humble",
    image: "/blog/images/58oq1nb9uac61.jpg",
    audience: "6.000 (pacientes)",
    tags: ["mms"]
  },
  // { name: "Jose Antonio Campoy" },Director de la revista científica Discovery Salud / Estudios: Ciencias de la información (sección periodismo)
  {
    id: "l0kvzz",
    name: "Li Meng Yan",
    image: "/blog/images/sn7nymuiuac61.jpg",
    audience: "2.907.000 (TV)",
    tags: ["covid-arma-biologica"]
  },
  // { name: "Miguel Bose" },
  {
    id: "m4t9ru",
    name: "John Magufuli (Presidente de Tanzania)",
    image: "/blog/images/618vzjxp7zm61.jpg",
    audience: "55.966.030 (Población Tanzania)",
    tags: ["pcr-no-sirve"]
  },
  {
    id: "l0kxsx",
    name: "Josep Pàmies",
    image: "/blog/images/71d327ryuac61.jpg",
    audience: "330.000 (facebook)", //https://www.facebook.com/aleixpamies/posts/728149144206603/
    tags: ["mms", "vacunas-con-fetos"]
  },
  {
    id: "mj60g0",
    name: "Marije Berkelaar",
    audience: "380.000 (video facebook)", //https://www.facebook.com/marije.berkelaar/videos/2660544030643541/
    tags: []
  },
  // {
  //   id: "mhxqxb",
  //   name: "mentealternativa.com",
  //   audience: "17.511 (facebook)", //https://www.facebook.com/mentealt
  //   tags: []
  // },
  // { name: "Pilar Baselga" }, //nomoriridiota.blogspot.com
  {
    id: "l0kybl",
    name: "Rashid Buttar",
    image: "/blog/images/kbri2315vac61.jpg",
    audience: "500.000 (youtube canal)",
    tags: ["covid-arma-biologica"]
  },
  {
    id: "l0kz4x",
    name: "Ricardo Delgado Martin (La Quinta Columna TV5)",
    image: "/blog/images/lth3k5lbvac61.png",
    audience: "137.000 (La Quinta Columna youtube video)",
    tags: ["covid-arma-biologica"] //5G-covid
  },
  {
    id: "mm4q0g",
    name: "Steven Hotze",
    // image: "",
    // audience: "",
    tags: []
  },
  {
    id: "mhvqzr",
    name: "Vernon Coleman",
    image: "/blog/images/nze2xgy27kq61.jpg",
    audience: "195.000 (suscritos canal youtube)",
    tags: ["vacuna-covid-reducir-poblacion"]
  },
]

const posts = { explicaciones, fuentes }

const confirmsStore = new Vue({
  name: "PostsStore",
  data() {
    return {
      posts
    }
  },
  computed: {
    tags(): string[] {
      const tags: string[] = [];

      for (const group in postsStore.posts) {
        for (const post of postsStore.posts[group]) {
          if (!post.id) continue;
          tags.push(...post.tags);
        }
      }

      return [...new Set(tags)];
    },
  },
  methods: {
    postLink(post: { id, name }, group: string): string {
      const postName: string = post.name || "";
      const name = postName
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        // .replace(/\?/g, "")
        .replace(/ +/g, "-");
      return `/${group}/${post.id}/${name}`;
    },
  }
});

export default confirmsStore;