"use client";

import { Chess, DEFAULT_POSITION, SQUARES, type Square } from "chess.js";
import { Lightbulb, RotateCcw, Shuffle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { puzzles } from "@/data/chessPuzzles";
import ChessPiece from "./ChessPiece";
import Link from "next/link";

const names = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const control = "focus-accent flex min-h-11 items-center gap-2 text-sm chess-compact:gap-1 chess-compact:text-xs hover:text-[var(--accent)]";

export function ChessGame() {
    const [round, setRound] = useState(0);
    return <Round key={round} fen={DEFAULT_POSITION} retry={() => setRound(round + 1)} />;
}

export function ChessPuzzle() {
    const [index, setIndex] = useState<number>();
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        // Pick on the client so a statically generated 404 varies per visit.
        const frame = requestAnimationFrame(() => setIndex(Math.floor(Math.random() * puzzles.length)));
        return () => cancelAnimationFrame(frame);
    }, []);

    if (index === undefined) return <div className="aspect-square bg-zinc-950" />;

    return (
        <Round key={index + "-" + attempt} fen={puzzles[index]}
            retry={() => setAttempt(attempt + 1)}
            next={() => setIndex((index + 1 + Math.floor(Math.random() * (puzzles.length - 1))) % puzzles.length)} />
    );
}

function Round({ fen, retry, next }: { fen: string; retry: () => void; next?: () => void }) {
    const [moves, setMoves] = useState<string[]>([]);
    const [selected, select] = useState<Square>();
    const [promotion, setPromotion] = useState<Square>();
    const [failed, setFailed] = useState(false);
    const worker = useRef<Worker | null>(null);
    const game = useMemo(() => {
        const position = new Chess(fen);
        for (const move of moves) position.move(move);
        return position;
    }, [fen, moves]);
    const legal = useMemo(() => game.moves({ verbose: true }), [game]);
    const last = game.history({ verbose: true }).at(-1);
    const over = game.isGameOver();
    const thinking = !over && game.turn() === "b";

    useEffect(() => () => worker.current?.terminate(), []);

    useEffect(() => {
        if (!thinking) return;
        const fail = () => setFailed(true);
        const timeout = window.setTimeout(fail, 15000);
        try {
            const engine = worker.current ??= new Worker("/stockfish/stockfish-19-lite-single.js");
            engine.onerror = fail;
            engine.onmessage = ({ data }) => {
                if (data === "readyok") {
                    engine.postMessage("position fen " + fen + " moves " + moves.join(" "));
                    engine.postMessage("go movetime 450");
                } else if (data.startsWith("bestmove ")) {
                    clearTimeout(timeout);
                    const reply = data.split(" ")[1];
                    if (!legal.some(move => move.lan === reply)) return fail();
                    setFailed(false);
                    setMoves([...moves, reply]);
                }
            };
            engine.postMessage("isready");
        } catch {
            clearTimeout(timeout);
            queueMicrotask(fail);
        }
        return () => clearTimeout(timeout);
    }, [thinking, fen, moves, legal]);

    function play(move: string) {
        setMoves([...moves, move]);
        select(undefined);
        setPromotion(undefined);
    }

    function pick(square: Square) {
        const move = legal.find(m => m.from === selected && m.to === square);
        if (move?.promotion) setPromotion(square);
        else if (move) play(move.lan);
        else select(game.get(square)?.color === "w" && selected !== square ? square : undefined);
    }

    function status() {
        if (game.isCheckmate()) return game.turn() === "w"
            ? <span className="text-rose-300">Manan wins by checkmate.</span>
            : "Checkmate! You win.";
        if (over) return game.isStalemate() ? "Stalemate." : "Draw.";
        if (failed) return <span className="text-rose-300">Opponent unavailable. Please retry.</span>;
        if (promotion) return "Choose a promotion piece.";
        if (thinking) return <>
            {next && moves.length === 1 && "Missed mate. "}
            Manan is thinking…
        </>;
        if (last) return <>
            <span className="text-white">Manan played </span>{last.san}
            <span className="text-zinc-400"> · </span>
            {game.inCheck()
                ? "You’re in check."
                : "Your move."}
        </>;
        return selected ? "Choose a highlighted square." : "Select a white piece to move.";
    }

    return (
        <section aria-label={next ? "Chess puzzle" : "Chess game"} className="mx-auto w-full max-w-md">
            <div className="mb-3 flex items-center justify-between text-sm chess-compact:mb-1.5">
                <h2 className="font-bold">{next && moves.length < 2 ? "Mate in one" : "Free play"}</h2>
                <span className="text-zinc-400">{over ? "Game over" : thinking ? "Black to move" : "White to move"}</span>
            </div>
            <div className="chess-board mx-auto grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden">
                {SQUARES.map((square, i) => {
                    const piece = game.get(square);
                    const dark = (i + Math.floor(i / 8)) % 2 === 1;
                    const target = selected && legal.some(m => m.from === selected && m.to === square);
                    const active = square === selected || square === last?.from || square === last?.to;
                    const label = piece ? (piece.color === "w" ? "white " : "black ") + names[piece.type] : "empty";
                    return (
                        <button key={square} aria-label={square + " " + label} aria-pressed={selected === square}
                            disabled={over || thinking || !!promotion || (!target && piece?.color !== "w")}
                            onClick={() => pick(square)}
                            className={`relative grid place-items-center focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white enabled:hover:brightness-110
                                ${active ? "bg-[var(--accent)]" : dark ? "bg-[#304f70]" : "bg-[#c5d9eb]"}`}>
                            {piece && <ChessPiece piece={piece} />}
                            {target && <span className={`rounded-full ${dark ? "text-sky-200" : "text-sky-900"}
                                ${piece ? "absolute inset-0 border-4 border-current" : "size-1/3 bg-current"}`} />}
                        </button>
                    );
                })}
            </div>
            <p role="status" className="mt-3 min-h-6 font-bold leading-6 accent-text chess-compact:mt-1.5 chess-compact:text-[13px] chess-compact:leading-5">{status()}</p>
            {promotion && <div aria-label="Promotion" role="group" className="flex justify-between">
                {(["q", "r", "b", "n"] as const).map(type =>
                    <button key={type} className={control} onClick={() => play(selected + promotion + type)}>{names[type]}</button>)}
            </div>}
            <div className="mt-2 flex justify-between border-t border-zinc-800 [&>button:only-child]:mx-auto">
                {next && moves.length === 0 ?
                    <button className={control} onClick={() => select(legal.find(m => m.san.endsWith("#"))?.from)}>
                        <Lightbulb className="accent-text" size={16} /> Hint
                    </button> :
                    <button className={control} onClick={retry}><RotateCcw className="accent-text" size={16} /> {next ? "Retry" : "New game"}</button>}
                {next && <>
                    <Link href="/chess" className={control + " accent-text"}>Play chess</Link>
                    <button className={control} onClick={next}><Shuffle className="accent-text" size={16} /> New puzzle</button>
                </>}
            </div>
        </section>
    );
}
