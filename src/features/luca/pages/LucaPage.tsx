import { useState } from "react";
import { I18nextProvider } from "react-i18next";

import { Sidebar } from "@/features/luca/components/sidebar/Sidebar";
import { SettingPanel } from "@/features/luca/components/sidebar/settings-panel/SettingsPanel";
import { Workspace } from "@/features/luca/components/workspace/Workspace";
import { LucaReact } from "@/features/luca/components/LucaReact";
import { useLucaStore } from "@/features/luca/store/lucaStore";
import { lucaI18n } from "@/features/luca/utils/i18n";
// The page wears the @whereq/react demo's layout (rail, workspace, docs
// panel) — the same classes, so the two demos stay one design.
import "@/features/react/react.css";
import "@/features/luca/luca.css";

/**
 * The Luca React playground — the APIs of the Luca game engine
 * (@luca-game/engine + @luca-game/platform), the engine behind the games
 * on CatoBigato.com.
 *
 * The rail on the left holds one button per API (the child pages), the
 * workspace runs a live demo of the selected one and the panel on the
 * right documents it.
 */
const LucaPage = () => {
    const { isWorkspaceVisible } = useLucaStore();
    const [isSettingPanelVisible, setIsSettingPanelVisible] = useState(false);

    const toggleSettingPanel = () => setIsSettingPanelVisible(!isSettingPanelVisible);

    return (
        <I18nextProvider i18n={lucaI18n}>
            {/* data-theme="dark" switches the games that ship a dark variant
                (Sudoku, Hanoi, …) to it — their CSS keys on that attribute. */}
            <div className="wq-react wq-luca" data-theme="dark">
                <Sidebar openSettings={toggleSettingPanel} />
                {isWorkspaceVisible && <Workspace />}
                <LucaReact />
                {isSettingPanelVisible && <SettingPanel onClose={toggleSettingPanel} />}
            </div>
        </I18nextProvider>
    );
};

export default LucaPage;
