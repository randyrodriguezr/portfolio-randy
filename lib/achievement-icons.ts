import {
  BookOpen,
  BriefcaseBusiness,
  Bike,
  GraduationCap,
  HeartHandshake,
  Medal,
  Mountain,
  Plane,
  PlaneTakeoff,
  Star,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

export const achievementIcons = {
  medalla: { label: "Medalla", icon: Medal },
  trofeo: { label: "Trofeo", icon: Trophy },
  montana: { label: "Montaña", icon: Mountain },
  bicicleta: { label: "Bicicleta", icon: Bike },
  avion: { label: "Avión", icon: Plane },
  "avion-despegando": { label: "Avión despegando", icon: PlaneTakeoff },
  voluntariado: { label: "Manos y corazón", icon: HeartHandshake },
  comunidad: { label: "Personas", icon: Users },
  graduacion: { label: "Graduación", icon: GraduationCap },
  libro: { label: "Libro", icon: BookOpen },
  trabajo: { label: "Maletín", icon: BriefcaseBusiness },
  estrella: { label: "Estrella", icon: Star },
} satisfies Record<string, { label: string; icon: LucideIcon }>;

export type AchievementIconName = keyof typeof achievementIcons;
