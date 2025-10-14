import { BookText, CodeSquare, HomeIcon, UserRound, Linkedin, Twitter, Rss, Twitch, Youtube, Crop, Pencil, Computer, Book, Rocket, Speech } from "lucide-react";

export const socialNetworks = [
    {
        id: 1,
        logo: <Youtube size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 2,
        logo: <Linkedin size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 3,
        logo: <Twitter size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 4,
        logo: <Rss size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 5,
        logo: <Twitch size={30} strokeWidth={1} />,
        src: "#!",
    },
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
    {
        id: 5,
        title: "Home",
        icon: <Speech size={25} color="#fff" strokeWidth={1} />,
        link: "/testimonials",
    },
];

export const dataAboutPage = [
    {
        id: 1,
        title: "VyT CONTRATISTAS S.A.C",
        subtitle: "Programador de Flota",
        description: 
        `Encargado de suministrar y controlar el combustible de 40 camionetas PICK UP, 4 Camiones y 4 Camión-grúas (Utilización de Excel y KPI estadísticos para ponderar gastos quincenales).

        Inventariar las compras de repuestos e insumos consumibles para el mantenimiento de las unidades (Utilización de Kardex y utilización de AutoCAD).

        Registrar las actividades diarias de los técnicos y las averías reportadas por nuestros conductores (utilización de Excel).
        `,
        date:"Mar 2021",
    },
    {
        id: 2,
        title: "SERPOST S.A",
        subtitle: "Analista de Distribucion",
        description: `Encargado de Analizar y Reportar, la Acumulada, Ponderación, frecuencia y Nivel de Eficiencia de la distribución a Nivel Nacional.

        Encargado de Realizar los Procesos de Admisión de Envíos y realizar reportes para ver las problemáticas.
        
        Encargado que las Administraciones tengan un certificado de Tasación para poder realizar negocios con Entidades Bancarias.
        
        Recopilar información de Acondicionamiento Interno y Externo en los 116 Puntos de Atención.`,
        date: "Set 2023",
    },
    {
        id: 3,
        title: "BBA PACK E.I.R.L",
        subtitle: "Analista de Compras y Coordinador de Compras del PM",
        description: `Encargado de la compra de suministros para la fabricación de los exhibidores metálicos y plásticos.

        Compra de EPPS y seguridad industrial.

        Abastecimiento al área de Mantenimiento de la Planta e Infraestructura de la empresa

        Registrar las compras y salidas de suministros, además analizar la frecuencia, cantidad y precio que se utilizó por el lote de producción.
        
        Registrar los certificados de suministros y equipos de seguridad.
        Controlar y organizar el almacenamiento de mercancías en el almacén.
        
        Coordinar el transporte y la distribución de productos JUST A TIME.`,
        date: "Mar 2024",
    },
    {
        id: 4,
        title: "Prácticas Grado",
        subtitle: "Apoyo de crecimiento para MYPES",
        description: "Apoyos a micros mediante análisis de mercado. Experiencia práctica en entornos reales de negocio, fomentando la innovación y la sostenibilidad en el sector emprendedor.",
        date: "Mar 2025",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 4,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 4,
        text: "Empresas Trabajando",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 4,
        text: "Proyectos finalizados",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 3,
        endCounter: 10,
        text: "Herramientas de Sotware",
        lineRight: false,
        lineRightMobile: false,
    },
];

export const serviceData = [
    {
        icon: <Crop />,
        title: "Branding",
        description: "Desarrollo de una identidad de marca sólida ,coherente y expresiva con un toque de paleta de colores",
    },
    {
        icon: <Pencil />,
        title: "Diseño web",
        description: "Diseño creativo y profesional de interfaces web intuitivas y atractivas, centradas en la experiencia del usuario",
    },
    {
        icon: <Computer />,
        title: "Desarrollo web",
        description: "Diseño y desarrollo de sitios web a medida, adaptados a tus necesidades",
    },
    {
        icon: <Book />,
        title: "Copywriting",
        description: "Creación de contenido persuasivo y atractivo que capta la atención de tu audiencia",
    },
    {
        icon: <Rocket />,
        title: "SEO",
        description: "Optimización de tu presencia en línea mediante estrategias de SEO avanzadas, ",
    },
];

export const dataPortfolio = [
    {
        id: 1,
        title: "Excel Empresarial",
        image: "/excel.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "Power BI",
        image: "/powerbi.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "Autocad-3D",
        image: "/autocad.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 4,
        title: "ORM",
        image: "/odoo.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 5,
        title: "Base Datos",
        image: "/basedatos.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 6,
        title: "JavaScript",
        image: "/javascript.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 7,
        title: "React ",
        image: "/react.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 8,
        title: "NextJs",
        image: "/nextjs.png",
        urlGithub: "#!",
        urlDemo: "#!",
    }
];

export const dataTestimonials = [
    {
        id: 1,
        name: "Romulo Gaspar Pardo",
        description:
            "Cargo: Jefe de Flota de VyT Contratistas S.A.C Teléfono: 946- 526-682 ",
        imageUrl: "/profile4.png",
    },
    {
        id: 2,
        name: "Luis Traverso Bracamonte",
        description:
            "Cargo: Gerente de Administración de Canales de SERPOST Teléfono: 939-356-734",
        imageUrl: "/profile4.png",
    },
    {
        id: 3,
        name: "Wigner Carbajal",
        description:
            "Cargo: Administrador de la empresa de BBA PACK E.I.R.L Teléfono: 987-962-261",
        imageUrl: "/profile3.png",
    },
    {
        id: 4,
        name: "Frank Mendoza",
        description:
            "Cofundador de la empresa SAN MARTIN S.A.C telefono: 998-524-019",
        imageUrl: "/profile4.png",
    },
    {
        id: 5,
        name: "Carlos Sánchez",
        description:
            "Una joya en la web. Los testimonios son fáciles de encontrar y están bien organizados. ¡Definitivamente mi destino número uno cuando necesito referencias confiables!",
        imageUrl: "/profile5.png",
    },
    {
        id: 6,
        name: "Antonio Martínez",
        description:
            "¡Fantástico recurso para aquellos que buscan validación antes de tomar decisiones importantes! Los testimonios aquí son veraces y realmente útiles. ¡Gracias por simplificar mi proceso de toma de decisiones!",
        imageUrl: "/profile6.png",
    },
];

export const contactoPersonal = [
    {
        id:1,
        name: "Helar Maguiñas",
        facultad: "Ingeneria de Gestion Empresarial",
        universidad: "San Ignacio Loyola",
        wassap: "999-239-277",
        correo: "helarmaguina@gmail.com"
    }
]