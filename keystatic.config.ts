import { collection, config, fields, singleton } from "@keystatic/core";

import { achievementIcons, type AchievementIconName } from "@/lib/achievement-icons";

// En desarrollo el panel guarda directamente en los archivos locales. En el
// sitio publicado guarda en GitHub. NEXT_PUBLIC_KEYSTATIC_STORAGE=github activa
// el modo GitHub en local, necesario solo para crear la GitHub App.
export const usesGitHub =
  process.env.NODE_ENV !== "development" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";

const NOT_SHOWN = "Se guarda, pero no se muestra en el sitio.";

const YEAR = { regex: /^\d{4}$/, message: "Escribe un año, por ejemplo 2026" };

const order = () =>
  fields.integer({
    label: "Orden",
    description: "Los números menores aparecen primero. Vacío va al final.",
  });

const requiredText = (label: string, description?: string) =>
  fields.text({ label, description, validation: { isRequired: true } });

const longText = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true });

const slug = (label: string) =>
  fields.slug({
    name: { label, validation: { isRequired: true } },
    slug: {
      label: "Identificador",
      description: "Nombre interno del archivo. Debe ser único.",
    },
  });

const textList = (label: string, description?: string) =>
  fields.array(fields.text({ label: "Texto", validation: { isRequired: true } }), {
    label,
    description,
    itemLabel: (props) => props.value,
  });

// Cada sección guarda sus imágenes en public/images/<sección>/<identificador>/
const image = (section: string, label: string) =>
  fields.image({
    label,
    directory: `public/images/${section}`,
    publicPath: `/images/${section}/`,
    validation: { isRequired: true },
  });

const gallery = (section: string) =>
  fields.array(image(section, "Imagen"), {
    label: "Galería",
    itemLabel: (props) => props.value?.filename ?? "Imagen",
  });

export default config({
  storage: usesGitHub
    ? { kind: "github", repo: "randyrodriguezr/portfolio-randy" }
    : { kind: "local" },
  locale: "es-ES",
  ui: {
    brand: { name: "Portafolio Randy" },
    navigation: [
      "portada",
      "educacion",
      "experiencia",
      "publicaciones",
      "certificaciones",
      "proyectos",
      "tecnologias",
      "camino",
    ],
  },
  singletons: {
    portada: singleton({
      label: "Portada",
      path: "content/portada",
      format: "json",
      schema: {
        photo: fields.image({
          label: "Foto de perfil",
          description:
            "Se ve mejor una foto vertical (4:5) en JPG, PNG o WebP. En celulares se recorta en cuadrado.",
          directory: "public/images/portada",
          publicPath: "/images/portada/",
          validation: { isRequired: true },
        }),
      },
    }),
  },
  collections: {
    educacion: collection({
      label: "Educación",
      path: "content/educacion/*",
      format: "json",
      slugField: "degree",
      columns: ["institution", "start"],
      schema: {
        degree: slug("Título"),
        institution: requiredText("Institución"),
        location: requiredText("Ubicación", NOT_SHOWN),
        start: fields.text({ label: "Año de inicio", validation: { isRequired: true, pattern: YEAR } }),
        end: requiredText("Fin", "Un año o «En curso»."),
        description: longText("Descripción", NOT_SHOWN),
        technologies: textList("Temas y tecnologías", NOT_SHOWN),
        order: order(),
      },
    }),

    experiencia: collection({
      label: "Experiencia",
      path: "content/experiencia/*",
      format: "json",
      slugField: "company",
      columns: ["position", "start"],
      schema: {
        company: slug("Empresa"),
        position: requiredText("Cargo"),
        location: requiredText("Ubicación", NOT_SHOWN),
        start: fields.text({
          label: "Inicio",
          description: "Mes y año, por ejemplo 01/2022.",
          validation: {
            isRequired: true,
            pattern: { regex: /^(0[1-9]|1[0-2])\/\d{4}$/, message: "Usa el formato MM/AAAA" },
          },
        }),
        end: fields.text({
          label: "Fin",
          description: "Mes y año, o «Actualidad» si sigues ahí.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^((0[1-9]|1[0-2])\/\d{4}|Actualidad)$/,
              message: "Usa el formato MM/AAAA o escribe Actualidad",
            },
          },
        }),
        description: longText("Descripción"),
        technologies: textList("Tecnologías", NOT_SHOWN),
        responsibilities: textList("Responsabilidades", NOT_SHOWN),
        url: fields.url({ label: "Enlace", description: NOT_SHOWN }),
        order: order(),
      },
    }),

    publicaciones: collection({
      label: "Publicaciones",
      path: "content/publicaciones/*",
      format: "json",
      slugField: "title",
      columns: ["year", "location"],
      schema: {
        title: slug("Título"),
        year: fields.integer({ label: "Año", validation: { isRequired: true } }),
        location: requiredText("Ubicación", NOT_SHOWN),
        type: fields.text({
          label: "Tipo",
          description: NOT_SHOWN,
          defaultValue: "Artículo Científico",
          validation: { isRequired: true },
        }),
        url: fields.url({ label: "Enlace", validation: { isRequired: true } }),
        order: order(),
      },
    }),

    certificaciones: collection({
      label: "Certificaciones",
      path: "content/certificaciones/*",
      format: "json",
      slugField: "title",
      columns: ["institution", "start"],
      schema: {
        title: slug("Título"),
        institution: requiredText("Institución"),
        type: fields.select({
          label: "Tipo",
          description: NOT_SHOWN,
          options: (
            ["Curso", "Taller", "Licencia", "Certificación", "Certificado de Instructor"] as const
          ).map((value) => ({ label: value, value })),
          defaultValue: "Curso",
        }),
        location: requiredText("Ubicación", NOT_SHOWN),
        start: requiredText("Inicio"),
        end: requiredText("Fin"),
        description: longText("Descripción", NOT_SHOWN),
        technologies: textList("Temas y tecnologías", NOT_SHOWN),
        image: image("certificaciones", "Imagen del certificado"),
        order: order(),
      },
    }),

    proyectos: collection({
      label: "Proyectos",
      path: "content/proyectos/*",
      format: "json",
      slugField: "title",
      columns: ["category", "start"],
      schema: {
        title: slug("Título"),
        subtitle: requiredText("Subtítulo"),
        description: longText("Descripción"),
        category: requiredText("Categoría", "Por ejemplo: Empresarial, Académico o Personal."),
        company: fields.text({ label: "Empresa o institución" }),
        location: fields.text({ label: "Ubicación" }),
        start: requiredText("Inicio"),
        end: requiredText("Fin", "Un año o «Actualidad»."),
        technologies: textList("Tecnologías"),
        image: image("proyectos", "Portada"),
        gallery: gallery("proyectos"),
        website: fields.url({ label: "Sitio web" }),
        github: fields.url({ label: "Repositorio de GitHub" }),
        article: fields.url({ label: "Artículo", description: NOT_SHOWN }),
        responsibilities: textList("Responsabilidades", NOT_SHOWN),
        featured: fields.checkbox({
          label: "Destacado",
          description: "Los destacados van primero. En el inicio se ven cuatro sin pulsar «Ver todos».",
        }),
        order: order(),
      },
    }),

    tecnologias: collection({
      label: "Tecnologías",
      path: "content/tecnologias/*",
      format: "json",
      slugField: "name",
      columns: ["category", "level"],
      schema: {
        name: slug("Nombre"),
        category: fields.select({
          label: "Categoría",
          options: (
            ["Backend", "Frontend", "Frameworks", "Base de Datos", "Herramientas"] as const
          ).map((value) => ({ label: value, value })),
          defaultValue: "Backend",
        }),
        icon: image("tecnologias", "Ícono (no se muestra en el sitio)"),
        level: fields.integer({
          label: "Nivel (1 a 5)",
          description: NOT_SHOWN,
          validation: { isRequired: true, min: 1, max: 5 },
        }),
        years: fields.integer({
          label: "Años de experiencia",
          validation: { isRequired: true, min: 0 },
        }),
        description: longText("Descripción", NOT_SHOWN),
        projects: textList("Proyectos donde la usaste", NOT_SHOWN),
        featured: fields.checkbox({
          label: "Destacada",
          description: "Aparece en grande, con sus años de experiencia.",
        }),
        order: order(),
      },
    }),

    camino: collection({
      label: "Mi camino",
      path: "content/camino/*",
      format: "json",
      slugField: "title",
      columns: ["year", "location"],
      schema: {
        title: slug("Título"),
        subtitle: requiredText("Subtítulo"),
        year: fields.text({
          label: "Año",
          description: "Por ejemplo 2025 o 2022 - Actualidad. Define la posición en la línea.",
          validation: {
            isRequired: true,
            pattern: { regex: /\d{4}/, message: "Incluye un año de cuatro cifras" },
          },
        }),
        date: requiredText("Fecha", "Tal como se mostrará, por ejemplo 31 de mayo de 2026."),
        location: requiredText("Ubicación"),
        category: fields.select({
          label: "Categoría",
          description: NOT_SHOWN,
          options: (
            [
              "Running",
              "Montañismo",
              "Deportes",
              "Viajes",
              "Voluntariado",
              "Educación",
              "Comunidad",
            ] as const
          ).map((value) => ({ label: value, value })),
          defaultValue: "Viajes",
        }),
        icon: fields.select({
          label: "Ícono",
          options: Object.entries(achievementIcons).map(([value, { label }]) => ({
            label,
            value: value as AchievementIconName,
          })),
          defaultValue: "estrella",
        }),
        description: longText("Resumen"),
        details: longText("Historia completa"),
        image: image("camino", "Portada"),
        gallery: gallery("camino"),
        learnings: textList("Aprendizajes"),
        stats: fields.array(
          fields.object({
            label: requiredText("Dato"),
            value: requiredText("Valor"),
          }),
          {
            label: "Datos destacados",
            itemLabel: (props) => `${props.fields.label.value}: ${props.fields.value.value}`,
          },
        ),
        reflection: longText("Reflexión"),
        featured: fields.checkbox({
          label: "Mostrar en el inicio",
          description: "Su portada aparece en la página principal. Se ven mejor cuatro.",
        }),
        focus: fields.select({
          label: "Encuadre de la portada",
          description: "Qué parte de la foto se conserva cuando se recorta.",
          options: [
            { label: "Izquierda", value: "izquierda" },
            { label: "Centro", value: "centro" },
            { label: "Derecha", value: "derecha" },
          ],
          defaultValue: "centro",
        }),
        order: order(),
      },
    }),
  },
});
