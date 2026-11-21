import type { Education } from "@/types";

/** Add degrees, certifications or trainings; `kind` is "degree" | "certification" | "training". */
export const education: Education[] = [
  {
    id: "insat",
    kind: "degree",
    institution: "National Institute of Applied Sciences and Technology (INSAT)",
    program: "Software Engineering",
    level: "Final Year",
    location: "Tunisia",
  },
];
