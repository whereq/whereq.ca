import type { GameAction, GameDefinition, GameEvent, GameStats } from "@luca-game/engine";

/**
 * "Race to 21" — a game written for this demo, against the engine's public
 * `GameDefinition` contract only. It is the proof that the engine is a
 * real SDK: nothing below comes from the Luca collection.
 *
 * You and the computer take turns adding 1, 2 or 3 to a running total.
 * Whoever says 21 wins. The computer plays the known strategy (land on
 * 1, 5, 9, 13, 17), so the only way to win is to find it yourself.
 */

export const TARGET = 21;
const STEPS = [1, 2, 3] as const;
export type Step = (typeof STEPS)[number];

export interface TwentyOneState {
    total: number;
    /** Every number said, in order, with who said it. */
    history: Array<{ by: "you" | "cpu"; step: Step; total: number }>;
    winner: "you" | "cpu" | null;
}

export type TwentyOneAction = GameAction<Step> & { type: "ADD" };

/** The computer's reply: the step that lands on 1 mod 4, or a 1 if it cannot. */
export const cpuStep = (total: number): Step => {
    const ideal = (((1 - total) % 4) + 4) % 4;
    return (STEPS as readonly number[]).includes(ideal) ? (ideal as Step) : 1;
};

const isStep = (value: unknown): value is Step => STEPS.includes(value as Step);

/** Points for a win: fewer of your own moves is better. */
const winScore = (yourMoves: number) => Math.max(10, 100 - yourMoves * 10);

export const twentyOneDefinition: GameDefinition<TwentyOneState, TwentyOneAction, GameStats> = {
    meta: { slug: "whereq-race-to-21", title: "Race to 21", icon: "🎯" },

    initialState: () => ({ total: 0, history: [], winner: null }),

    applyAction: (state, action) => {
        if (action.type !== "ADD" || !isStep(action.payload) || state.winner) {
            return { state, consumed: false };
        }
        if (state.total + action.payload > TARGET) {
            return { state, consumed: false, events: [{ kind: "ILLEGAL", payload: { reason: "over 21" } }] };
        }

        // Your move.
        let total = state.total + action.payload;
        const history = [...state.history, { by: "you" as const, step: action.payload, total }];
        let winner: TwentyOneState["winner"] = total === TARGET ? "you" : null;

        // The computer answers in the same transition — a turn is one action.
        if (!winner) {
            const step = Math.min(cpuStep(total), TARGET - total) as Step;
            total += step;
            history.push({ by: "cpu", step, total });
            if (total === TARGET) winner = "cpu";
        }

        const yourMoves = history.filter((entry) => entry.by === "you").length;
        const events: GameEvent[] = [{ kind: "MOVE", payload: { movesMade: 1 } }];
        if (winner === "you") events.push({ kind: "WIN" });
        if (winner === "cpu") events.push({ kind: "LOSS" });

        return {
            state: { total, history, winner },
            stats: { moves: yourMoves, score: winner === "you" ? winScore(yourMoves) : 0 },
            events,
        };
    },

    isWin: (state) => state.winner === "you",
    isLoss: (state) => state.winner === "cpu",

    controls: {
        keyboard: {
            "1": { type: "ADD", payload: 1, source: "keyboard" },
            "2": { type: "ADD", payload: 2, source: "keyboard" },
            "3": { type: "ADD", payload: 3, source: "keyboard" },
        },
        touch: "tap",
        pausable: true,
    },

    help: {
        description: "Take turns with the computer adding 1, 2 or 3 to the total. Whoever says 21 wins.",
        controls: [
            { keys: "1 2 3", action: "Add that much to the total" },
            { keys: "Esc", action: "Pause / resume" },
            { keys: "?", action: "Toggle this help" },
        ],
        goal: "Be the one who says 21.",
    },

    // The engine translates `stat.label` as an i18n key (falling back to the
    // slug), so the label is a key, and its English text lives in the page's
    // i18n resources — see utils/i18n.ts.
    stat: { label: "whereq.race.total", compute: (state) => state.total },

    render: (state, ctx) => (
        <div className="wq-luca__race">
            <div className="wq-luca__race-total" aria-live="polite">
                {state.total}
                <span> / {TARGET}</span>
            </div>
            <div className="wq-luca__race-track" aria-hidden="true">
                {Array.from({ length: TARGET }, (_, i) => {
                    const said = state.history.find((entry) => entry.total === i + 1);
                    return (
                        <span
                            key={i}
                            className={`wq-luca__race-cell${said ? ` is-${said.by}` : ""}`}
                        >
                            {i + 1}
                        </span>
                    );
                })}
            </div>
            <div className="wq-luca__row wq-luca__row--center">
                {STEPS.map((step) => (
                    <button
                        key={step}
                        type="button"
                        className="wq-react__button wq-luca__step"
                        disabled={
                            state.winner !== null ||
                            ctx.status === "paused" ||
                            state.total + step > TARGET
                        }
                        onClick={() => ctx.dispatch({ type: "ADD", payload: step, source: "mouse" })}
                    >
                        +{step}
                    </button>
                ))}
            </div>
            <p className="wq-luca__race-log">
                {state.history.length === 0
                    ? "Your move. Press 1, 2 or 3."
                    : state.history
                          .slice(-4)
                          .map((entry) => `${entry.by === "you" ? "You" : "CPU"} +${entry.step} → ${entry.total}`)
                          .join("   ·   ")}
            </p>
        </div>
    ),
};

export default twentyOneDefinition;
