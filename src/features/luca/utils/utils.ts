import { SectionType } from "@/features/luca/models/LucaEnum";

/** The breadcrumb segment for each child page — the API's own name. */
export const Sub_Module_Path: Record<SectionType, string> = Object.fromEntries(
    Object.values(SectionType).map((section) => [section, section])
) as Record<SectionType, string>;
