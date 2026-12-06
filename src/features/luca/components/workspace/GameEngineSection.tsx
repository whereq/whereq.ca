import { useState, type ComponentType } from "react";
import { getGame } from "@luca-game/platform";
import { Component as Game2048 } from "@luca-game/platform/games/games2048";
import { Component as LightsOut } from "@luca-game/platform/games/lights";
import { Component as Sudoku } from "@luca-game/platform/games/sudoku";
import { Component as TowersOfHanoi } from "@luca-game/platform/games/towers_of_hanoi";
import { Component as SlidingBlocks } from "@luca-game/platform/games/sliding_blocks";
import { Component as Mastermind } from "@luca-game/platform/games/mastermind";
import { Component as Nim } from "@luca-game/platform/games/nim";
import { Component as Floodfill } from "@luca-game/platform/games/floodfill";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

/**
 * The games a visitor can drop into the engine here. Each one is imported
 * from its own subpath (`@luca-game/platform/games/<slug>`), which is how a
 * host embeds one game without the gallery.
 */
const DROP_IN_GAMES: Array<{ slug: string; module: string; name: string; Component: ComponentType }> = [
    { slug: "2048", module: "games2048", name: "Game2048", Component: Game2048 },
    { slug: "lights", module: "lights", name: "LightsOut", Component: LightsOut },
    { slug: "sudoku", module: "sudoku", name: "Sudoku", Component: Sudoku },
    { slug: "towers_of_hanoi", module: "towers_of_hanoi", name: "TowersOfHanoi", Component: TowersOfHanoi },
    { slug: "sliding_blocks", module: "sliding_blocks", name: "SlidingBlocks", Component: SlidingBlocks },
    { slug: "mastermind", module: "mastermind", name: "Mastermind", Component: Mastermind },
    { slug: "nim", module: "nim", name: "Nim", Component: Nim },
    { slug: "floodfill", module: "floodfill", name: "Floodfill", Component: Floodfill },
];

/** Child page 1 — a bundled game, running in `<GameEngine>`. */
export const GameEngineSection = () => {
    const { showCode } = useLucaStore();
    const [slug, setSlug] = useState(DROP_IN_GAMES[0].slug);
    const picked = DROP_IN_GAMES.find((game) => game.slug === slug) ?? DROP_IN_GAMES[0];
    const meta = getGame(picked.slug);

    return (
        <div>
            <span className="wq-react__label">Pick a game</span>
            <div className="wq-luca__chips" role="tablist" aria-label="Bundled games">
                {DROP_IN_GAMES.map((game) => {
                    const gameMeta = getGame(game.slug);
                    return (
                        <button
                            key={game.slug}
                            type="button"
                            role="tab"
                            aria-selected={game.slug === slug}
                            className={`wq-luca__chip${game.slug === slug ? " is-active" : ""}`}
                            onClick={() => setSlug(game.slug)}
                        >
                            <span aria-hidden="true">{gameMeta?.icon}</span> {gameMeta?.title ?? game.slug}
                        </button>
                    );
                })}
            </div>

            <span className="wq-react__label mt-4">Live</span>
            <div className="wq-react__demo wq-luca__stage">
                {/* A fresh key per game: each one starts a clean session. */}
                <picked.Component key={picked.slug} />
            </div>
            {meta && <p className="wq-react__note">{meta.description}</p>}
            <p className="wq-react__note">
                The score row, the Restart and help buttons, the keyboard map and the
                win and loss banners all come from the engine — the game only draws its
                board. Press <kbd>?</kbd> for the game&apos;s own help.
            </p>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { Component as ${picked.name} } from '@luca-game/platform/games/${picked.module}'

// The game's component is <GameEngine definition={…} /> with its board renderer
<${picked.name} />`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default GameEngineSection;
