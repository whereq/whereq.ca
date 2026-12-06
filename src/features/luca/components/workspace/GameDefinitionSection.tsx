import { GameEngine } from "@luca-game/engine";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { twentyOneDefinition } from "@/features/luca/games/twentyOne";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

/**
 * Child page 2 — a game written for this page, against the public
 * `GameDefinition` contract, running in the same `<GameEngine>` as the
 * bundled games. Its source is `features/luca/games/twentyOne.tsx`.
 */
export const GameDefinitionSection = () => {
    const { showCode } = useLucaStore();

    return (
        <div>
            <span className="wq-react__label">Live — a game written for this page</span>
            <div className="wq-react__demo wq-luca__stage">
                <GameEngine definition={twentyOneDefinition} className="wq-luca__engine" />
            </div>
            <p className="wq-react__note">
                You and the computer take turns adding 1, 2 or 3. Whoever says 21 wins —
                and the computer knows the trick. Keys <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>,{" "}
                <kbd>Esc</kbd> to pause, <kbd>?</kbd> for help.
            </p>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { GameEngine, type GameDefinition, type GameStats } from '@luca-game/engine'

const raceTo21: GameDefinition<State, Action, GameStats> = {
  meta: { slug: 'race-to-21', title: 'Race to 21', icon: '🎯' },
  initialState: () => ({ total: 0, history: [], winner: null }),

  // Pure: return the next state, never mutate. The CPU answers in the same transition.
  applyAction: (state, action) => {
    if (state.total + action.payload > 21) return { state, consumed: false }
    const next = playTurn(state, action.payload)
    return { state: next, stats: { moves: next.yourMoves }, events: [{ kind: 'MOVE' }] }
  },

  isWin:  (s) => s.winner === 'you',      // the engine checks both after every action
  isLoss: (s) => s.winner === 'cpu',

  controls: {
    keyboard: { '1': { type: 'ADD', payload: 1 }, '2': { type: 'ADD', payload: 2 }, '3': { type: 'ADD', payload: 3 } },
    pausable: true,                       // Esc pauses and resumes
  },
  help: { description: 'Take turns adding 1, 2 or 3…', controls: [{ keys: '1 2 3', action: 'Add' }] },
  stat: { label: 'race.total', compute: (s) => s.total },   // an i18n key

  render: (state, ctx) => <Board state={state} onAdd={(n) => ctx.dispatch({ type: 'ADD', payload: n })} />,
}

<GameEngine definition={raceTo21} />`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default GameDefinitionSection;
