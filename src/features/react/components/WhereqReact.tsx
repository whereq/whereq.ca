import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FaGithub } from "react-icons/fa";
import { CopyField, Scrollbar } from "@whereq/react";

import { SectionType } from "@/features/react/models/ReactEnum";
import { useReactStore } from "@/features/react/store/reactStore";
import { SECTION_META } from "@/features/react/utils/sections";
import { LIBRARY_PACKAGE, LIBRARY_REPO, LIBRARY_NPM } from "@/features/react/utils/constants";
import { INSTALL_COPY_THEME } from "@/features/react/utils/theme";

/**
 * The documentation panel of the demo.
 *
 * It introduces the library, links out to its source, and then shows
 * the child page of whichever primitive is selected.
 */
export const WhereqReact = () => {
    const { activeSection, setActiveSection, isWorkspaceVisible, toggleWorkspace } = useReactStore();
    const meta = SECTION_META[activeSection];

    /** Open the workspace on a primitive. */
    const openSection = (section: SectionType) => {
        setActiveSection(section);
        if (!isWorkspaceVisible) {
            toggleWorkspace();
        }
    };

    return (
        <main className="wq-react__main">
            <p className="wq-react__kicker">Open source · npm package</p>
            <h1 className="wq-react__title">{LIBRARY_PACKAGE}</h1>
            <p className="wq-react__lede">
                WhereQ&apos;s shared React component library — the accessible,
                themeable primitives every WhereQ app is built from. This page is
                the live demo: every child page on the left renders the real
                component from the published package, not a screenshot of it.
            </p>

            <CopyField
                className="wq-react__install"
                label="Install"
                labelPlacement="stacked"
                value={`yarn add ${LIBRARY_PACKAGE}`}
                theme={INSTALL_COPY_THEME}
            />

            <div className="wq-react__links">
                <a className="wq-react__link" href={LIBRARY_REPO} target="_blank" rel="noreferrer">
                    <FaGithub /> Source
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
                <a className="wq-react__link" href={LIBRARY_NPM} target="_blank" rel="noreferrer">
                    npm
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
                </a>
            </div>

            {/*
                The primitives sit in a panel of their own, as a vertical
                list. When the library grows and there are more of them,
                the panel scrolls — and it scrolls with the library's own
                scrollbar, the one this demo is about.
            */}
            <div className="wq-react__index">
                <Scrollbar
                    theme="neutral"
                    size={5}
                    radius={3}
                    autoHide
                    style={{ maxHeight: 520, overflowY: "auto" }}
                >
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
                                        <span className="wq-react__primitive-name">{item.title}</span>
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

export default WhereqReact;
