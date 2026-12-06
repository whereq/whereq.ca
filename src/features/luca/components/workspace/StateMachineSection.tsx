import { useState } from "react";
import {
    STATUS_TRANSITIONS,
    TERMINAL_STATES,
    canTransition,
    hasStarted,
    isFinished,
    isInteractive,
    isTerminal,
    transitionStatus,
    type GameStatus,
} from "@luca-game/engine";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

const STATUSES = Object.keys(STATUS_TRANSITIONS) as GameStatus[];

/**
 * Child page 6 — the lifecycle every game shares.
 *
 * The engine owns one small state machine (`STATUS_TRANSITIONS`) and
 * refuses any move it does not list. The walker drives it with
 * `transitionStatus`; the table is `canTransition` for every pair.
 */
export const StateMachineSection = () => {
    const { showCode } = useLucaStore();
    const [status, setStatus] = useState<GameStatus>("idle");
    const [trail, setTrail] = useState<GameStatus[]>(["idle"]);
    const [refused, setRefused] = useState<string | null>(null);

    const go = (to: GameStatus) => {
        const next = transitionStatus(status, to);
        if (next === null) {
            setRefused(`transitionStatus('${status}', '${to}') → null`);
            return;
        }
        setRefused(null);
        setStatus(next);
        setTrail((prev) => [...prev, next].slice(-10));
    };

    const reset = () => {
        setStatus("idle");
        setTrail(["idle"]);
        setRefused(null);
    };

    const predicates: Array<[string, boolean]> = [
        ["isInteractive", isInteractive(status)],
        ["hasStarted", hasStarted(status)],
        ["isFinished", isFinished(status)],
        ["isTerminal", isTerminal(status)],
    ];

    return (
        <div>
            <span className="wq-react__label">Walk the machine</span>
            <div className="wq-react__demo">
                <div className="wq-luca__row">
                    <span className="wq-luca__muted">now</span>
                    <span className={`wq-luca__status is-${status}`}>{status}</span>
                    <span className="wq-luca__spacer" />
                    <button type="button" className="wq-react__button" onClick={reset}>
                        reset
                    </button>
                </div>
                <div className="wq-luca__row mt-3">
                    {STATUSES.map((to) => (
                        <button
                            key={to}
                            type="button"
                            className={`wq-react__button${canTransition(status, to) ? " wq-luca__allowed" : ""}`}
                            onClick={() => go(to)}
                        >
                            → {to}
                        </button>
                    ))}
                </div>
                <p className="wq-react__note">
                    {refused ??
                        "The highlighted moves are the ones canTransition allows (a status may always stay where it is). Try another one."}
                </p>
                <div className="wq-luca__row mt-2">
                    {predicates.map(([name, value]) => (
                        <span key={name} className={`wq-luca__pill${value ? " is-on" : ""}`}>
                            {name}: {String(value)}
                        </span>
                    ))}
                </div>
                <p className="wq-luca__trail">{trail.join(" → ")}</p>
            </div>

            <span className="wq-react__label mt-4">STATUS_TRANSITIONS — row is from, column is to</span>
            <div className="wq-react__demo wq-luca__table-wrap">
                <table className="wq-luca__table wq-luca__matrix">
                    <thead>
                        <tr>
                            <th scope="col" />
                            {STATUSES.map((to) => (
                                <th key={to} scope="col">{to}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {STATUSES.map((from) => (
                            <tr key={from} className={from === status ? "is-current" : ""}>
                                <th scope="row">
                                    {from}
                                    {TERMINAL_STATES.includes(from) && <span className="wq-luca__muted"> ·terminal</span>}
                                </th>
                                {STATUSES.map((to) => (
                                    <td key={to}>{canTransition(from, to) ? "✓" : ""}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { STATUS_TRANSITIONS, canTransition, transitionStatus, isTerminal } from '@luca-game/engine'

canTransition('playing', 'won')      // true
transitionStatus('lost', 'playing')  // null — a lost game can only go back to idle
isTerminal('won')                    // true`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default StateMachineSection;
