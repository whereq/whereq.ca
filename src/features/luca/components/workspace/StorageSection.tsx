import { useEffect, useMemo, useState } from "react";
import {
    DEFAULT_KEY_PREFIX,
    InMemoryAdapter,
    defaultStorage,
    type GameScore,
} from "@luca-game/engine";
import { getGame } from "@luca-game/platform";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

/** The slugs the engine has written a score for, on this browser. */
const storedSlugs = (): string[] => {
    const slugs: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key?.startsWith(DEFAULT_KEY_PREFIX)) slugs.push(key.slice(DEFAULT_KEY_PREFIX.length));
    }
    return slugs.sort();
};

type StoredScore = { slug: string; score: GameScore | null };

/** Every stored score, read back through the engine's own adapter. */
const loadScores = (): Promise<StoredScore[]> =>
    Promise.all(storedSlugs().map(async (slug) => ({ slug, score: await defaultStorage.getScore(slug) })));

/**
 * Child page 7 — where the engine keeps scores.
 *
 * `GameStorage` is a three-method interface; the engine ships a
 * localStorage adapter (the default) and an in-memory one. The top panel
 * reads the real scores the other child pages wrote; the bottom one
 * shows the merge rule on a scratch adapter.
 */
export const StorageSection = () => {
    const { showCode } = useLucaStore();
    const [scores, setScores] = useState<StoredScore[]>([]);

    const reload = async () => setScores(await loadScores());

    useEffect(() => {
        let cancelled = false;
        void loadScores().then((loaded) => {
            if (!cancelled) setScores(loaded);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    const clear = async (slug: string) => {
        await defaultStorage.clearScore(slug);
        await reload();
    };

    // The scratch adapter: same interface, nothing persisted.
    const scratch = useMemo(() => new InMemoryAdapter(), []);
    const [value, setValue] = useState(40);
    const [scratchScore, setScratchScore] = useState<GameScore | null>(null);

    const record = async () => {
        setScratchScore(await scratch.setScore("scratch", { best: value, plays: 1, lastPlayedAt: "" }));
    };

    const forget = async () => {
        await scratch.clearScore("scratch");
        setScratchScore(await scratch.getScore("scratch"));
    };

    return (
        <div>
            <span className="wq-react__label">defaultStorage — localStorage, prefix “{DEFAULT_KEY_PREFIX}”</span>
            <div className="wq-react__demo wq-luca__table-wrap">
                {scores.length === 0 ? (
                    <p className="wq-luca__empty">
                        No scores on this browser yet. Finish a game on another child page and
                        come back.
                    </p>
                ) : (
                    <table className="wq-luca__table">
                        <thead>
                            <tr>
                                <th scope="col">slug</th>
                                <th scope="col">best</th>
                                <th scope="col">plays</th>
                                <th scope="col">lastPlayedAt</th>
                                <th scope="col" />
                            </tr>
                        </thead>
                        <tbody>
                            {scores.map(({ slug, score }) => (
                                <tr key={slug}>
                                    <td>
                                        {getGame(slug)?.icon} {slug}
                                    </td>
                                    <td>{score?.best ?? "—"}</td>
                                    <td>{score?.plays ?? "—"}</td>
                                    <td>{score?.lastPlayedAt ? new Date(score.lastPlayedAt).toLocaleString() : "—"}</td>
                                    <td>
                                        <button type="button" className="wq-luca__link-button" onClick={() => clear(slug)}>
                                            clearScore
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                <div className="wq-luca__row mt-3">
                    <button type="button" className="wq-react__button" onClick={() => void reload()}>
                        Reload
                    </button>
                </div>
            </div>

            <span className="wq-react__label mt-4">InMemoryAdapter — the merge rule</span>
            <div className="wq-react__demo">
                <div className="wq-luca__row">
                    <label className="wq-luca__field">
                        best
                        <input
                            type="number"
                            value={value}
                            onChange={(event) => setValue(Number(event.target.value) || 0)}
                        />
                    </label>
                    <button type="button" className="wq-react__button" onClick={record}>
                        setScore(&apos;scratch&apos;)
                    </button>
                    <button type="button" className="wq-react__button" onClick={forget}>
                        clearScore
                    </button>
                </div>
                <p className="wq-luca__trail">{JSON.stringify(scratchScore)}</p>
                <p className="wq-react__note">
                    <code>setScore</code> keeps the higher <code>best</code> and adds one to{" "}
                    <code>plays</code>. Record 40, then 25, then 90.
                </p>
            </div>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { LocalStorageAdapter, InMemoryAdapter, type GameStorage } from '@luca-game/engine'

const storage: GameStorage = new LocalStorageAdapter('myapp:scores:')   // a prefix per app on a shared origin
await storage.setScore('2048', { best: 2048, plays: 1, lastPlayedAt: '' })
await storage.getScore('2048')   // { best, plays, lastPlayedAt } | null

useGameController({ definition, storage })   // or new InMemoryAdapter() for tests and SSR`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default StorageSection;
