import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FaGithub } from "react-icons/fa";
import { CopyField, Scrollbar, Tag } from "@whereq/react";
import { ENGINE_VERSION } from "@luca-game/engine";
import { GAMES, PLATFORM_VERSION, PLAYABLE_GAMES } from "@luca-game/platform";

import { SectionType } from "@/features/luca/models/LucaEnum";
import { useLucaStore } from "@/features/luca/store/lucaStore";
import { SECTION_META } from "@/features/luca/utils/sections";
import {
    CATOBIGATO_URL,
    ENGINE_NPM,
    ENGINE_PACKAGE,
    LUCA_DOCS,
    LUCA_REPO,
    PLATFORM_NPM,
    PLATFORM_PACKAGE,
} from "@/features/luca/utils/constants";
import { INSTALL_COPY_THEME } from "@/features/react/utils/theme";

/**
 * The documentation panel of the demo.
 *
 * It introduces the Luca engine, links out to its source, and lists the
 * child pages — one per API — the same way the @whereq/react demo does.
 */
export const LucaReact = () => {
    const { activeSection, setActiveSection, isWorkspaceVisible, toggleWorkspace } = useLucaStore();
    const meta = SECTION_META[activeSection];

    /** Open the workspace on an API. */
    const openSection = (section: SectionType) => {
        setActiveSection(section);
        if (!isWorkspaceVisible) {
            toggleWorkspace();
        }
    };

    return (
        <main className="wq-react__main">
            <p className="wq-react__kicker">Open source · game engine</p>
            <h1 className="wq-react__title">Luca React</h1>
            <p className="wq-react__lede">
                Luca is the game engine behind the games on{" "}
                <a className="wq-luca__inline-link" href={CATOBIGATO_URL} target="_blank" rel="noreferrer">
                    CatoBigato.com
                </a>
                : a React state machine any puzzle or strategy game plugs into, plus a
                collection of {GAMES.length} games that use it
                {PLAYABLE_GAMES.length < GAMES.length && ` (${PLAYABLE_GAMES.length} playable today)`}.
                This page is the live playground — every child page on the left runs the
                published packages, not a recording of them.
            </p>

            <CopyField
                className="wq-react__install"
                label="Install"
                labelPlacement="stacked"
                value={`yarn add ${ENGINE_PACKAGE} ${PLATFORM_PACKAGE} react-i18next i18next`}
                theme={INSTALL_COPY_THEME}
            />

            <div className="wq-luca__versions">
                <Tag variant="dot" dotColor="#f5a623">{`${ENGINE_PACKAGE} ${ENGINE_VERSION}`}</Tag>
                <Tag variant="dot" dotColor="#4da8f0">{`${PLATFORM_PACKAGE} ${PLATFORM_VERSION}`}</Tag>
            </div>

            <div className="wq-react__links">
                <a className="wq-react__link" href={LUCA_REPO} target="_blank" rel="noreferrer">
                    <FaGithub /> Source
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
                <a className="wq-react__link" href={LUCA_DOCS} target="_blank" rel="noreferrer">
                    Docs
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
                <a className="wq-react__link" href={ENGINE_NPM} target="_blank" rel="noreferrer">
                    npm · engine
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
                <a className="wq-react__link" href={PLATFORM_NPM} target="_blank" rel="noreferrer">
                    npm · platform
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
            </div>

            <div className="wq-react__index">
                <Scrollbar theme="neutral" size={5} radius={3} autoHide style={{ maxHeight: 520, overflowY: "auto" }}>
                    <div className="wq-react__index-grid">
                        {Object.values(SectionType).map((section) => {
                            const item = SECTION_META[section];
                            return (
                                <button
                                    key={section}
                                    type="button"
                                    className="wq-react__primitive"
                                    title={item.blurb}
                                    onClick={() => openSection(section)}
                                >
                                    <span className="wq-react__primitive-icon">
                                        <FontAwesomeIcon icon={item.icon} />
                                    </span>
                                    <span>
                                        <span className="wq-react__primitive-name">
                                            {item.title} <span className="wq-luca__pkg">{item.pkg}</span>
                                        </span>
                                        <span className="wq-react__primitive-blurb">{item.blurb}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Scrollbar>
            </div>

            <section className="wq-react__child">
                <h2 className="wq-react__child-title">
                    <FontAwesomeIcon icon={meta.icon} />
                    {meta.title}
                </h2>
                <p className="wq-react__child-blurb">{meta.blurb}</p>
            </section>
        </main>
    );
};

export default LucaReact;
