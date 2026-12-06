import { useCallback, useState } from "react";
import { GameEngine, GameLifecycleProvider, type GameCompletionInfo } from "@luca-game/engine";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { twentyOneDefinition } from "@/features/luca/games/twentyOne";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

type LoggedCompletion = GameCompletionInfo & { at: string };

/**
 * Child page 4 — the engine's one outward hook.
 *
 * `<GameLifecycleProvider onComplete>` hands every `<GameEngine>` below it
 * a callback that fires exactly once per game, when it is won or lost.
 * It is how a host saves a result, awards a badge or posts to a server
 * without the engine knowing any of that exists.
 */
export const LifecycleSection = () => {
    const { showCode } = useLucaStore();
    const [log, setLog] = useState<LoggedCompletion[]>([]);

    const onComplete = useCallback((info: GameCompletionInfo) => {
        setLog((prev) => [{ ...info, at: new Date().toLocaleTimeString() }, ...prev].slice(0, 6));
    }, []);

    return (
        <div>
            <span className="wq-react__label">Live — finish a game to fire onComplete</span>
            <div className="wq-react__demo wq-luca__stage">
                <GameLifecycleProvider onComplete={onComplete}>
                    <GameEngine definition={twentyOneDefinition} className="wq-luca__engine" />
                </GameLifecycleProvider>
            </div>

            <span className="wq-react__label mt-4">onComplete calls</span>
            <div className="wq-react__demo">
                {log.length === 0 ? (
                    <p className="wq-luca__empty">Nothing yet — win or lose a game above.</p>
                ) : (
                    <ol className="wq-luca__log">
                        {log.map((entry, i) => (
                            <li key={`${entry.at}-${i}`}>
                                <span className="wq-luca__log-time">{entry.at}</span>
                                <span className={`wq-luca__status is-${entry.status}`}>{entry.status}</span>
                                <code>
                                    {JSON.stringify({
                                        slug: entry.slug,
                                        reportedComplete: entry.reportedComplete,
                                        stats: entry.stats,
                                    })}
                                </code>
                            </li>
                        ))}
                    </ol>
                )}
            </div>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { GameEngine, GameLifecycleProvider, type GameCompletionInfo } from '@luca-game/engine'

const onComplete = (info: GameCompletionInfo) => {
  // { slug, status: 'won' | 'lost', state, stats, reportedComplete }
  saveResult(info)
}

<GameLifecycleProvider onComplete={onComplete}>
  <GameEngine definition={raceTo21} />
</GameLifecycleProvider>`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default LifecycleSection;
