import { useLucaStore } from "@/features/luca/store/lucaStore";

/**
 * The demo's settings panel — whether the code snippets stay visible
 * under each live demo.
 */
export const SettingPanel = ({ onClose }: { onClose: () => void }) => {
    const { showCode, toggleShowCode } = useLucaStore();

    return (
        <aside className="wq-react__settings" aria-label="Demo settings">
            <h3>Settings</h3>
            <p className="wq-react__note">Tune the demo itself — the engine is unchanged.</p>

            <label className="wq-react__toggle">
                <input type="checkbox" checked={showCode} onChange={toggleShowCode} />
                Show code snippets
            </label>

            <div className="mt-6">
                <button type="button" className="wq-react__button" onClick={onClose}>
                    Close
                </button>
            </div>
        </aside>
    );
};

export default SettingPanel;
