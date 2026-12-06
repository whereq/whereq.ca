import { useMemo, useState } from "react";
import { GAMES, PLAYABLE_GAMES, getGameFuzzy, type GameMeta } from "@luca-game/platform";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

type Filter = "all" | GameMeta["status"];

const FILTERS: Array<{ key: Filter; label: string }> = [
    { key: "all", label: `All (${GAMES.length})` },
    { key: "playable", label: `Playable (${PLAYABLE_GAMES.length})` },
    { key: "coming_soon", label: `Coming soon (${GAMES.length - PLAYABLE_GAMES.length})` },
];

/**
 * Child page 8 — the platform's catalogue.
 *
 * `GAMES` is the whole collection as data (slug, title, icon, status,
 * difficulty), so a host can build its own gallery. `getGameFuzzy`
 * accepts the slug the way a URL spells it.
 */
export const RegistrySection = () => {
    const { showCode } = useLucaStore();
    const [filter, setFilter] = useState<Filter>("all");
    const [query, setQuery] = useState("");
    const [lookup, setLookup] = useState("Towers-Of-Hanoi");

    const rows = useMemo(() => {
        const q = query.trim().toLowerCase();
        return GAMES.filter((game) => filter === "all" || game.status === filter).filter(
            (game) => !q || `${game.slug} ${game.title} ${game.description}`.toLowerCase().includes(q)
        );
    }, [filter, query]);

    const found = getGameFuzzy(lookup.trim());

    return (
        <div>
            <span className="wq-react__label">getGameFuzzy</span>
            <div className="wq-react__demo">
                <label className="wq-luca__field">
                    slug
                    <input value={lookup} onChange={(event) => setLookup(event.target.value)} spellCheck={false} />
                </label>
                <p className="wq-luca__trail">
                    {found ? `→ ${found.icon} ${found.title} · ${found.status} · ${found.difficulty}` : "→ undefined"}
                </p>
            </div>

            <span className="wq-react__label mt-4">GAMES</span>
            <div className="wq-react__demo wq-luca__table-wrap">
                <div className="wq-luca__row">
                    {FILTERS.filter(({ key }) => key === "all" || GAMES.some((game) => game.status === key)).map(({ key, label }) => (
                        <button
                            key={key}
                            type="button"
                            className={`wq-luca__chip${filter === key ? " is-active" : ""}`}
                            onClick={() => setFilter(key)}
                        >
                            {label}
                        </button>
                    ))}
                    <input
                        className="wq-luca__search"
                        placeholder="Filter…"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        aria-label="Filter games"
                    />
                </div>
                <table className="wq-luca__table mt-3">
                    <thead>
                        <tr>
                            <th scope="col">game</th>
                            <th scope="col">slug</th>
                            <th scope="col">status</th>
                            <th scope="col">difficulty</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((game) => (
                            <tr key={game.slug} title={game.description}>
                                <td>
                                    {game.icon} {game.title}
                                </td>
                                <td><code>{game.slug}</code></td>
                                <td>
                                    <span className={`wq-luca__pill${game.status === "playable" ? " is-on" : ""}`}>
                                        {game.status}
                                    </span>
                                </td>
                                <td>{game.difficulty}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {rows.length === 0 && <p className="wq-luca__empty">No game matches.</p>}
            </div>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { GAMES, PLAYABLE_GAMES, getGame, getGameFuzzy } from '@luca-game/platform'

GAMES.filter((g) => g.difficulty === 'easy')
getGame('sudoku')                  // exact slug
getGameFuzzy('Towers-Of-Hanoi')    // case- and dash-insensitive → towers_of_hanoi`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default RegistrySection;
