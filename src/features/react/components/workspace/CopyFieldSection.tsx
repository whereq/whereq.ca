import { useState } from "react";
import { CopyField, toast } from "@whereq/react";

import { useReactStore } from "@/features/react/store/reactStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";
import { DEMO_COPY_THEME, INSTALL_COPY_THEME } from "@/features/react/utils/theme";

const ADDRESS = "0x1EC9b4dE7f2A6c3B5d8E0F1a2B3c4D5e6F794CAb";

/** Child page 7 — a value with a copy button. */
export const CopyFieldSection = () => {
    const { showCode } = useReactStore();
    const [draft, setDraft] = useState("");

    // The field's own feedback is the check mark; the toast shows that the
    // `onCopy` callback is there for an app that wants more.
    const onCopy = (value: string) =>
        toast.success("Copied", { description: value.length > 48 ? `${value.slice(0, 48)}…` : value });

    return (
        <div>
            <span className="wq-react__label">Inline label</span>
            <div className="wq-react__demo wq-react__stack">
                <CopyField label="Contract" value={ADDRESS} theme={DEMO_COPY_THEME} onCopy={onCopy} />
                <CopyField
                    label="Contract"
                    value={ADDRESS}
                    displayValue="0x1EC…94CAb"
                    theme={DEMO_COPY_THEME}
                    onCopy={onCopy}
                />
                <p className="wq-react__note">
                    The second field shows a shortened address and still copies all of it.
                </p>
            </div>

            <span className="wq-react__label mt-4">Stacked label · overflow</span>
            <div className="wq-react__demo wq-react__stack">
                <CopyField
                    label="Install · truncate (default)"
                    labelPlacement="stacked"
                    className="wq-react__narrow"
                    value="yarn add @luca-game/engine @luca-game/platform react-i18next i18next three @react-three/fiber"
                    theme={INSTALL_COPY_THEME}
                    onCopy={onCopy}
                />
                <CopyField
                    label="Install · wrap"
                    labelPlacement="stacked"
                    overflow="wrap"
                    className="wq-react__narrow"
                    value="yarn add @luca-game/engine @luca-game/platform react-i18next i18next three @react-three/fiber"
                    theme={INSTALL_COPY_THEME}
                    onCopy={onCopy}
                />
                <p className="wq-react__note">
                    Both fields are held to a narrow column. A long value never pushes a
                    scrollbar onto the page: it is cut with an ellipsis (hover it for the full
                    text — the copy is always all of it), or wraps when you ask it to.
                </p>
            </div>

            <span className="wq-react__label mt-4">Editable</span>
            <div className="wq-react__demo">
                <CopyField
                    label="Address"
                    editable
                    value={draft}
                    onValueChange={setDraft}
                    placeholder="0x??"
                    theme={DEMO_COPY_THEME}
                    onCopy={onCopy}
                />
                <p className="wq-react__note">The button stays disabled until there is something to copy.</p>
            </div>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { CopyField } from '@whereq/react'

<CopyField label="Contract" value={address} displayValue="0x1EC…94CAb" />
<CopyField label="Install" labelPlacement="stacked" value="yarn add @whereq/react" />
<CopyField label="Address" editable value={value} onValueChange={setValue} placeholder="0x??" />`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default CopyFieldSection;
