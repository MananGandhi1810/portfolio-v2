import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import styles from "./ChessPage.module.css";
import { ChessPuzzle, ChessGame } from "./ChessBoard";

export default function ChessPage({ puzzle = false }: { puzzle?: boolean }) {
    return (
        <main className={styles.page}>
            <div>
                <p className="mb-4 text-sm font-bold tracking-widest text-[var(--accent)]">
                    {puzzle ? "404 / PAGE NOT FOUND" : "CHESS / STOCKFISH 19"}
                </p>
                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl sm:leading-tight">
                    {puzzle ? "Looks like you blundered." : "Play against Manan."}
                </h1>
                <p className="my-5 max-w-sm text-sm leading-6 text-zinc-400 sm:text-base">
                    {puzzle
                        ? "This page doesn’t exist. Can you find checkmate in one move before you go?"
                        : "You play White. Stockfish plays Black as Manan. Take your time, there’s no clock."}
                </p>
                <Link href="/" className="btn-primary focus-accent text-sm">
                    <ArrowLeft size={16} /> Back home
                </Link>
            </div>
            {puzzle ? <ChessPuzzle /> : <ChessGame />}
        </main>
    );
}
