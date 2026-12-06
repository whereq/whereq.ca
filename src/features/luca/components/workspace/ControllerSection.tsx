import { useMemo } from "react";
import { InMemoryAdapter, useGameController } from "@luca-game/engine";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { TARGET, twentyOneDefinition, type Step } from "@/features/luca/games/twentyOne";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

/**
 * Child page 3 — the engine without its shell.
 *
 * `useGameController` is the state machine `<GameEngine>` is built on. Used
 * on its own, the host draws every pixel and the controller still owns the
 * state, the status, the stats and the score. This one keeps its scores in
 * memory (`InMemoryAdapter`), so they are gone when the page is left.
 */
export const ControllerSection = () => {
    const { showCode } = useLucaStore();
    // One adapter for the life of the page section — a new one on every
    // render would reload an empty score each time.
    const storage = useMemo(() => new InMemoryAdapter(), []);
    const game = useGameController({ definition: twentyOneDefinition, storage });

    const finished = game.status === "won" || game.status === "lost";

    return (
        <div>
            <span className="wq-react__label">Live — your own UI, the engine&apos;s state</span>
            <div className="wq-react__demo">
                <div className="wq-luca__row">
                    {([1, 2, 3] as Step[]).map((step) => (
                        <button
                            key={step}
                            type="button"
                            className="wq-react__button"
                            disabled={finished || game.status === "paused" || game.state.total + step > TARGET}
                            onClick={() => game.dispatch({ type: "ADD", payload: step, source: "mouse" })}
                        >
                            dispatch(+{step})
                        </button>
                    ))}
                    <span className="wq-luca__spacer" />
                    <button
                        type="button"
                        className="wq-react__button"
                        disabled={game.status !== "playing" && game.status !== "paused"}
                        onClick={game.status === "paused" ? game.resume : game.pause}
                    >
                        {game.status === "paused" ? "resume()" : "pause()"}
                    </button>
                    <button type="button" className="wq-react__button" onClick={game.restart}>
                        restart()
                    </button>
                </div>

                <dl className="wq-luca__readout">
                    <dt>status</dt>
                    <dd><span className={`wq-luca__status is-${game.status}`}>{game.status}</span></dd>
                    <dt>interactive</dt>
                    <dd>{String(game.interactive)}</dd>
                    <dt>state.total</dt>
                    <dd>{game.state.total}</dd>
                    <dt>state.history</dt>
                    <dd>
                        {game.state.history.length
                            ? game.state.history.map((h) => `${h.by}+${h.step}`).join(" ")
                            : "[]"}
                    </dd>
                    <dt>stats</dt>
                    <dd>{JSON.stringify(game.stats)}</dd>
                    <dt>persistedScore</dt>
                    <dd>{JSON.stringify(game.persistedScore)}</dd>
                </dl>
            </div>
            <p className="wq-react__note">
                Nothing here is the engine&apos;s UI: no score row, no banner, no keyboard
                map. The first <code>dispatch</code> moves the status from <code>idle</code>{" "}
                to <code>playing</code>; a win or a loss writes the score through the
                storage adapter and fires <code>onComplete</code>.
            </p>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { useGameController, InMemoryAdapter } from '@luca-game/engine'

const storage = useMemo(() => new InMemoryAdapter(), [])
const game = useGameController({ definition: raceTo21, storage, onComplete: (info) => {…} })

game.dispatch({ type: 'ADD', payload: 2 })   // runs applyAction, isWin, isLoss
game.status                                  // 'idle' | 'playing' | 'paused' | 'won' | 'lost'
game.pause(); game.resume(); game.restart()`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default ControllerSection;
