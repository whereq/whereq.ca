import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCog } from "@fortawesome/free-solid-svg-icons";

import { SectionType } from "@/features/luca/models/LucaEnum";
import { useLucaStore } from "@/features/luca/store/lucaStore";
import { useNavigationStore } from "@/store/store";
import { Sub_Module_Path } from "@/features/luca/utils/utils";
import { SECTION_META } from "@/features/luca/utils/sections";

/**
 * The API rail — one button per child page.
 *
 * Clicking a button opens the workspace on that API and pushes the child
 * page onto the breadcrumb in the app header, like the other Lab features.
 */
export const Sidebar = ({ openSettings }: { openSettings: () => void }) => {
    const { activeSection, setActiveSection, isWorkspaceVisible, toggleWorkspace } = useLucaStore();
    const { setPath } = useNavigationStore();

    const handleSectionToggle = (section: SectionType) => {
        if (isWorkspaceVisible && activeSection === section) {
            toggleWorkspace(); // Close the workspace if the same section is clicked again
        } else {
            setActiveSection(section);
            if (!isWorkspaceVisible) {
                toggleWorkspace();
            }
        }
        setPath([Sub_Module_Path[section]]);
    };

    return (
        <nav className="wq-react__rail" aria-label="Luca APIs">
            {Object.values(SectionType).map((section) => (
                <button
                    key={section}
                    className={`wq-react__rail-button${activeSection === section ? " is-active" : ""}`}
                    onClick={() => handleSectionToggle(section)}
                    title={SECTION_META[section].title}
                >
                    <FontAwesomeIcon icon={SECTION_META[section].icon} />
                </button>
            ))}

            <span className="wq-react__rail-separator" aria-hidden="true" />

            <button className="wq-react__rail-button" onClick={openSettings} title="Settings">
                <FontAwesomeIcon icon={faCog} />
            </button>
        </nav>
    );
};

export default Sidebar;
