import { Component as TossGame } from "@luca-game/platform/games/toss";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

/**
 * Child page 9 — the second engine.
 *
 * The turn-based engine waits for a move; the action engine
 * (`@luca-game/engine/action`) runs a fixed-timestep simulation (120 steps a second), turns
 * pointer movement into gestures, and draws every frame — on a 2D canvas
 * or, for 3D games, through react-three-fiber. A game is a plain object:
 * `init`, `step`, `mapGesture`, `apply`, `outcome` and `draw`.
 */
export const ActionEngineSection = () => {
    const { showCode } = useLucaStore();

    return (
        <div>
            <span className="wq-react__label">Live — Toss, a canvas2d game on GameHost</span>
            <div className="wq-react__demo wq-luca__stage">
                <TossGame />
            </div>
            <p className="wq-react__note">
                Flick the ball toward the bin with the mouse or a finger — the angle and
                the speed of the flick decide where it lands. The gesture engine filters
                the pointer (One Euro filter) before the throw system reads it.
            </p>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { GameHost, tone, type Game } from '@luca-game/engine/action'

const toss: Game<State, Throw> = {
  meta: { id: 'toss', title: 'Toss', renderer: 'canvas2d' },
  init: () => initialState(),
  step: (s, dt, emit) => integrate(s, dt, emit),        // fixed dt — deterministic
  mapGesture: (g) => (g.type === 'swipe' ? toThrow(g) : null),
  apply: (s, intent, emit) => launch(s, intent, emit),
  outcome: (s, prev) => (landed(s, prev) ? { won: inBin(s), points: inBin(s) ? 1 : 0 } : null),
  draw: (ctx, s, view) => paint(ctx, s, view),
  sounds: { miss: (a) => tone(a, 120, 'sine', 0.28, 0.12) },   // procedural Web Audio
}

<GameHost game={toss} />`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default ActionEngineSection;
