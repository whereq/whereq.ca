import {
    faGamepad,
    faPuzzlePiece,
    faSliders,
    faFlagCheckered,
    faCircleCheck,
    faDiagramProject,
    faFloppyDisk,
    faListUl,
    faBolt,
    type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { SectionType } from "@/features/luca/models/LucaEnum";

/** Which package an API comes from — shown as a tag on each card. */
export type LucaPackage = "engine" | "engine/action" | "platform";

/** The copy, the icon and the package of every child page of the demo. */
export const SECTION_META: Record<SectionType, { title: string; blurb: string; icon: IconDefinition; pkg: LucaPackage }> = {
    [SectionType.GAME_ENGINE]: {
        title: "GameEngine",
        blurb: "The React shell every turn-based game runs in — score row, keyboard and touch input, help overlay, win and loss banners. Eight bundled games to drop in.",
        icon: faGamepad,
        pkg: "engine",
    },
    [SectionType.GAME_DEFINITION]: {
        title: "GameDefinition",
        blurb: "The contract a game implements: initialState, a pure applyAction, isWin / isLoss, controls, help and render. A game written for this page, live.",
        icon: faPuzzlePiece,
        pkg: "engine",
    },
    [SectionType.CONTROLLER]: {
        title: "useGameController",
        blurb: "The engine without its shell — a hook that owns state, status, stats and the stored score while the host draws every pixel.",
        icon: faSliders,
        pkg: "engine",
    },
    [SectionType.LIFECYCLE]: {
        title: "GameLifecycle",
        blurb: "One callback, fired once when a game is won or lost — how a host saves results without the engine knowing.",
        icon: faFlagCheckered,
        pkg: "engine",
    },
    [SectionType.COMPLETION]: {
        title: "Completion API",
        blurb: "CompletionProvider and a CompletionClient: check() validates a win, resolve() suggests the next move. Shown with a client that logs its calls.",
        icon: faCircleCheck,
        pkg: "platform",
    },
    [SectionType.STATE_MACHINE]: {
        title: "GameState",
        blurb: "The status machine every game shares — idle, playing, paused, won, lost, loading — and the helpers that guard it.",
        icon: faDiagramProject,
        pkg: "engine",
    },
    [SectionType.STORAGE]: {
        title: "GameStorage",
        blurb: "Pluggable score storage: the localStorage adapter the engine uses by default, and an in-memory one for tests and SSR.",
        icon: faFloppyDisk,
        pkg: "engine",
    },
    [SectionType.REGISTRY]: {
        title: "Registry",
        blurb: "The Luca collection as data — GAMES, PLAYABLE_GAMES, getGame and getGameFuzzy — for a host that builds its own gallery.",
        icon: faListUl,
        pkg: "platform",
    },
    [SectionType.ACTION_ENGINE]: {
        title: "GameHost",
        blurb: "The real-time action engine: a fixed-timestep loop, gesture input and a canvas or three.js stage. Toss, live.",
        icon: faBolt,
        pkg: "engine/action",
    },
};
