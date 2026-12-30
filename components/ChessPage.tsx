import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ChessPuzzle, ChessGame } from "./ChessBoard";

export default function ChessPage({ puzzle = false }: { puzzle?: boolean }) {
    return (
        <main className="chess-page mx-auto grid min-h-[78vh] max-w-5xl grid-cols-2 items-center gap-12 px-6 py-14 chess-compact:min-h-[calc(100dvh-57px)] chess-compact:max-w-[30rem] chess-compact:grid-cols-1 chess-compact:content-center chess-compact:gap-[clamp(8px,3dvh,28px)] chess-compact:px-4 chess-compact:py-2">
            <div className="chess-compact:grid chess-compact:grid-cols-[1fr_auto] chess-compact:items-center">
                <p className="mb-4 text-sm font-bold tracking-widest accent-text chess-compact:mb-0 chess-compact:text-xs">
                    {puzzle ? "404 / PAGE NOT FOUND" : "CHESS / STOCKFISH 19"}
                </p>
                <h1 className="text-5xl font-bold leading-tight tracking-tight chess-compact:col-span-full chess-compact:text-[clamp(18px,6vw,28px)] chess-compact:leading-[1.2]">
                    {puzzle ? "Looks like you blundered." : "Play against Manan."}
                </h1>
                <p className="my-5 max-w-sm leading-6 text-zinc-400 chess-compact:hidden">
                    {puzzle
                        ? "This page doesn’t exist. Can you find checkmate in one move before you go?"
                        : "You play White. Stockfish plays Black as Manan. Take your time, there’s no clock."}
                </p>
                <Link href="/" className="btn-primary focus-accent text-sm chess-compact:col-start-2 chess-compact:row-start-1 chess-compact:min-h-10! chess-compact:border-0! chess-compact:p-0! chess-compact:text-xs">
                    <ArrowLeft size={16} /> Back home
                </Link>
            </div>
            {puzzle ? <ChessPuzzle /> : <ChessGame />}
        </main>
    );
}
