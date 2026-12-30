import type { Piece } from "chess.js";

const shapes = {
    p: <path d="M14 34Q14 27 20 23C12 16 17 8 24 8S36 16 28 23Q34 27 34 34Z" />,
    r: <path d="M13 34L16 19L11 15V7H17V12H21V7H27V12H31V7H37V15L32 19L35 34ZM16 19H32" />,
    b: <>
        <circle cx="24" cy="7" r="3" />
        <path d="M13 34L18 28Q9 20 24 9Q39 20 30 28L35 34ZM18 28H30M28 13L23 20" />
    </>,
    n: <>
        <path d="M12 34Q13 28 23 21L15 24L10 23L8 19L17 10L16 5L23 8Q37 8 37 34Z" />
        <path d="M24 12Q32 16 31 30M18 15L20 14" />
    </>,
    q: <>
        <path d="M14 34L7 14L17 22L15 9L24 21L33 9L31 22L41 14L34 34ZM14 29Q24 26 34 29" />
        {[[7,14],[15,9],[24,6],[33,9],[41,14]].map(([x,y]) =>
            <circle key={x} cx={x} cy={y} r="2.3" />)}
        <path d="M24 9V21" />
    </>,
    k: <>
        <path d="M24 4V14M19 8H29M14 34L9 23Q6 12 19 16Q24 9 29 16Q42 12 39 23L34 34ZM14 29Q24 25 34 29M19 16L24 25L29 16" />
    </>,
};

export default function ChessPiece({ piece }: { piece: Piece }) {
    const white = piece.color === "w";
    return (
        <svg aria-hidden="true" viewBox="0 0 48 48" className="size-[94%]"
            fill={white ? "#fff" : "#101116"} stroke={white ? "#17181b" : "#e4e4e7"}
            strokeWidth={white ? 1.9 : 1.35} strokeLinejoin="round" strokeLinecap="round">
            {shapes[piece.type]}
            <path d="M10 40L13 34H35L38 40Z" />
        </svg>
    );
}
