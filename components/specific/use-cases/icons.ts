import { BookOpen, Briefcase, Car, GraduationCap, IdCard, MessagesSquare, Mic, ScanLine, type LucideIcon } from "lucide-react";

import type { WorkflowIcon } from "@/lib/workflows";

export const useCaseIcons: Record<WorkflowIcon, LucideIcon> = {
  passport: IdCard,
  car: Car,
  paper: ScanLine,
  business: Briefcase,
  meeting: Mic,
  study: GraduationCap,
  ai: MessagesSquare,
  research: BookOpen,
};
