import { Resizable } from "re-resizable";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { SectionType } from "@/features/luca/models/LucaEnum";
import { GameEngineSection } from "@/features/luca/components/workspace/GameEngineSection";
import { GameDefinitionSection } from "@/features/luca/components/workspace/GameDefinitionSection";
import { ControllerSection } from "@/features/luca/components/workspace/ControllerSection";
import { LifecycleSection } from "@/features/luca/components/workspace/LifecycleSection";
import { CompletionSection } from "@/features/luca/components/workspace/CompletionSection";
import { StateMachineSection } from "@/features/luca/components/workspace/StateMachineSection";
import { StorageSection } from "@/features/luca/components/workspace/StorageSection";
import { RegistrySection } from "@/features/luca/components/workspace/RegistrySection";
import { ActionEngineSection } from "@/features/luca/components/workspace/ActionEngineSection";

/**
 * The live workspace — the child page of the selected API.
 *
 * The same resizable panel as the @whereq/react demo, starting at 58% of
 * the page: the game and its code are what the visitor came for.
 *
 * Only one section is mounted at a time on purpose. `<GameEngine>` binds
 * its keyboard map on `window`, so two engines on screen would both take
 * every key press.
 */
export const Workspace = () => {
    const { activeSection } = useLucaStore();

    return (
        <Resizable
            defaultSize={{ width: "58%", height: "100%" }}
            minWidth={420}
            maxWidth="74%"
            enable={{ right: true }}
            className="wq-react__workspace"
            handleStyles={{
                right: {
                    cursor: "ew-resize",
                    width: "3px",
                },
            }}
            handleClasses={{ right: "bg-blue-500 hover:bg-blue-700" }}
        >
            {activeSection === SectionType.GAME_ENGINE && <GameEngineSection />}
            {activeSection === SectionType.GAME_DEFINITION && <GameDefinitionSection />}
            {activeSection === SectionType.CONTROLLER && <ControllerSection />}
            {activeSection === SectionType.LIFECYCLE && <LifecycleSection />}
            {activeSection === SectionType.COMPLETION && <CompletionSection />}
            {activeSection === SectionType.STATE_MACHINE && <StateMachineSection />}
            {activeSection === SectionType.STORAGE && <StorageSection />}
            {activeSection === SectionType.REGISTRY && <RegistrySection />}
            {activeSection === SectionType.ACTION_ENGINE && <ActionEngineSection />}
        </Resizable>
    );
};

export default Workspace;
