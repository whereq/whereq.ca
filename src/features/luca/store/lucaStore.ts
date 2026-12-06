import { create } from "zustand";
import { SectionType } from "@/features/luca/models/LucaEnum";

interface LucaStore {
    /** Whether the demo workspace is open next to the documentation panel.
     *  It starts open: the demo is about the live engine, so a game should
     *  be on screen the moment the page loads. */
    isWorkspaceVisible: boolean;
    toggleWorkspace: () => void;
    /** The API whose child page is showing. */
    activeSection: SectionType;
    setActiveSection: (section: SectionType) => void;
    /** Whether the code snippets are shown under each demo. */
    showCode: boolean;
    toggleShowCode: () => void;
}

export const useLucaStore = create<LucaStore>((set) => ({
    isWorkspaceVisible: true,
    toggleWorkspace: () => set((state) => ({ isWorkspaceVisible: !state.isWorkspaceVisible })),
    activeSection: SectionType.GAME_ENGINE,
    setActiveSection: (section) => set({ activeSection: section }),
    showCode: true,
    toggleShowCode: () => set((state) => ({ showCode: !state.showCode })),
}));
