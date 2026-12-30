import {
  Apple, Baby, BookOpen, Blocks, GraduationCap, HeartHandshake, MessageCircle, Moon, Music,
  Paintbrush, Palette, Pencil, Puzzle, ShieldCheck, Sunrise, TreePine, Users,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "../data/schoolData";

const map = {
  Apple, Baby, BookOpen, Blocks, GraduationCap, HeartHandshake, MessageCircle, Moon, Music,
  Paintbrush, Palette, Pencil, Puzzle, ShieldCheck, Sunrise, TreePine, Users,
} satisfies Record<IconName, unknown>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden="true" {...props} />;
}
