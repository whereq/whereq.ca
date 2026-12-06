import { useMemo, useState } from "react";
import { GameEngine, type GameRenderContext, type GameStats } from "@luca-game/engine";
import {
    CompletionProvider,
    LocalCompletionClient,
    useCompletion,
    type CompletionClient,
    type CompletionRequest,
    type CompletionResponse,
    type ResolveRequest,
    type ResolveResponse,
    type GameDefinition,
} from "@luca-game/platform";

import { useLucaStore } from "@/features/luca/store/lucaStore";
import {
    TARGET,
    cpuStep,
    twentyOneDefinition,
    type Step,
    type TwentyOneAction,
    type TwentyOneState,
} from "@/features/luca/games/twentyOne";
import { CodeBlock } from "@/features/react/components/workspace/CodeBlock";

type Exchange = { at: string; method: "check" | "resolve"; request: unknown; response: unknown };

/**
 * A `CompletionClient` that runs in the browser.
 *
 * In production the client is a thin HTTP wrapper (`HttpCompletionClient`)
 * and the server re-plays the game to validate a win. Here `check` is the
 * platform's own `LocalCompletionClient`, and `resolve` — which the local
 * client cannot do — is answered with this game's winning strategy. Every
 * call is reported so the page can show the wire traffic.
 */
class DemoCompletionClient implements CompletionClient {
    private readonly local = new LocalCompletionClient();
    private readonly report: (exchange: Exchange) => void;

    constructor(report: (exchange: Exchange) => void) {
        this.report = report;
    }

    async check<GState, GStats>(req: CompletionRequest<GState, GStats>): Promise<CompletionResponse> {
        const response = await this.local.check(req);
        this.report({ at: new Date().toLocaleTimeString(), method: "check", request: req, response });
        return response;
    }

    async resolve<GState, TAction>(req: ResolveRequest<GState>): Promise<ResolveResponse<TAction>> {
        const { total } = req.state as unknown as TwentyOneState;
        // The winning move lands on 1, 5, 9, 13, 17 or 21. From one of those,
        // there is none — the position is lost against perfect play.
        const step = Math.min(cpuStep(total), TARGET - total) as Step;
        const winning = (total + step) % 4 === 1;
        const response: ResolveResponse<TAction> = {
            steps: [
                {
                    action: { type: "ADD", payload: step } as TAction,
                    explanation: winning
                        ? `Add ${step} to land on ${total + step}.`
                        : `No winning move from ${total} — add 1 and hope.`,
                },
            ],
            unsolvable: !winning,
        };
        this.report({ at: new Date().toLocaleTimeString(), method: "resolve", request: req, response });
        return response;
    }
}

/** The hint bar — inside the board, so it sees the live state and the client. */
const HintBar = ({ state, ctx }: { state: TwentyOneState; ctx: GameRenderContext<TwentyOneState, TwentyOneAction, GameStats> }) => {
    const client = useCompletion();
    const [hint, setHint] = useState<ResolveResponse<TwentyOneAction> | null>(null);
    const [askedAt, setAskedAt] = useState(-1);

    const ask = async () => {
        setHint(await client.resolve<TwentyOneState, TwentyOneAction>({ gameId: "whereq-race-to-21", state, maxSteps: 1 }));
        setAskedAt(state.total);
    };

    const current = askedAt === state.total ? hint : null;
    const step = current?.steps[0];

    return (
        <div className="wq-luca__row wq-luca__row--center mt-3">
            <button type="button" className="wq-react__button" disabled={state.winner !== null} onClick={ask}>
                resolve() — hint
            </button>
            {step && (
                <>
                    <span className="wq-luca__hint">{step.explanation}</span>
                    <button
                        type="button"
                        className="wq-react__button"
                        disabled={!ctx.interactive && ctx.status !== "idle"}
                        onClick={() => ctx.dispatch({ ...step.action, source: "programmatic" })}
                    >
                        Play it
                    </button>
                </>
            )}
        </div>
    );
};

const definitionWithHints: GameDefinition<TwentyOneState, TwentyOneAction, GameStats> = {
    ...twentyOneDefinition,
    render: (state, ctx) => (
        <>
            {twentyOneDefinition.render(state, ctx)}
            <HintBar state={state} ctx={ctx} />
        </>
    ),
};

/**
 * Child page 5 — the platform's completion API.
 *
 * `<CompletionProvider client>` wires the engine's `onComplete` to the
 * client's `check()` (validate a win), and `useCompletion()` gives any
 * component the client's `resolve()` (ask for the next move).
 */
export const CompletionSection = () => {
    const { showCode } = useLucaStore();
    const [exchanges, setExchanges] = useState<Exchange[]>([]);
    // One client for the life of the section: the provider re-wires the
    // engine whenever the client's identity changes.
    const client = useMemo(
        () => new DemoCompletionClient((exchange) => setExchanges((prev) => [exchange, ...prev].slice(0, 5))),
        []
    );

    return (
        <div>
            <span className="wq-react__label">Live — ask for a hint, then win to see check()</span>
            <div className="wq-react__demo wq-luca__stage">
                <CompletionProvider client={client}>
                    <GameEngine definition={definitionWithHints} className="wq-luca__engine" />
                </CompletionProvider>
            </div>

            <span className="wq-react__label mt-4">Client calls</span>
            <div className="wq-react__demo">
                {exchanges.length === 0 ? (
                    <p className="wq-luca__empty">No calls yet.</p>
                ) : (
                    <ol className="wq-luca__log">
                        {exchanges.map((exchange, i) => (
                            <li key={`${exchange.at}-${i}`}>
                                <span className="wq-luca__log-time">{exchange.at}</span>
                                <span className="wq-luca__status is-playing">{exchange.method}()</span>
                                <code>→ {JSON.stringify(exchange.response)}</code>
                            </li>
                        ))}
                    </ol>
                )}
            </div>
            <p className="wq-react__note">
                Only a win is sent to <code>check()</code>. A real server re-plays the
                moves before it agrees; the local client trusts the browser.
            </p>

            {showCode && (
                <div className="mt-4">
                    <CodeBlock>{`import { CompletionProvider, HttpCompletionClient, useCompletion } from '@luca-game/platform'

const client = new HttpCompletionClient({ baseUrl: '/api/luca/v1' })   // or your own CompletionClient

<CompletionProvider client={client}>          {/* a win → client.check({ gameId, state, finalStats, reportedComplete }) */}
  <GameEngine definition={raceTo21} />
</CompletionProvider>

const { steps } = await useCompletion().resolve({ gameId: 'race-to-21', state, maxSteps: 1 })`}</CodeBlock>
                </div>
            )}
        </div>
    );
};

export default CompletionSection;
