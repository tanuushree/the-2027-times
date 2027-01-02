import type { CSSProperties } from "react";
import Image from "next/image";
import driedGrass from "./images/dried-grass.webp";
import mistyWood from "./images/misty-wood.webp";
import platform from "./images/platform.jpg";
import tapeCream from "./images/tape-cream.webp";
import tapePink from "./images/tape-pink.webp";
import tapeSage from "./images/tape-sage.webp";
import tornNote from "./images/torn-note.webp";

// The collage is laid out on a 520 x 600 board. Every length is a multiple of
// --u (one board pixel), so the whole page shrinks together on small screens.
const u = (n: number) => `calc(${n} * var(--u))`;

type Spot = { x: number; y: number; w?: number; turn: number };

function place({ x, y, w, turn }: Spot): CSSProperties {
  return {
    position: "absolute",
    left: u(x),
    top: u(y),
    width: w && u(w),
    height: "auto",
    maxWidth: "none",
    rotate: `${turn}deg`,
  };
}

const tapes = {
  photoLeft: { src: tapeCream, spot: { x: 26, y: 26, w: 96, turn: -30 } },
  photoRight: { src: tapeSage, spot: { x: 352, y: 24, w: 96, turn: 18 } },
  polaroid: { src: tapePink, spot: { x: 360, y: 196, w: 96, turn: -3 } },
};

const words = [
  { text: "wild", spot: { x: 318, y: 462, turn: -4 } },
  { text: "sorry", spot: { x: 398, y: 494, turn: 3 } },
  { text: "home", spot: { x: 330, y: 532, turn: -2 } },
];

const cutoutShadow = "drop-shadow-[0_5px_6px_rgb(30_20_10/0.38)]";

function Tape({ src, spot }: (typeof tapes)[keyof typeof tapes]) {
  return <Image src={src} alt="" unoptimized style={place(spot)} />;
}

export function SamplePage() {
  return (
    <div className="@container w-full max-w-[520px]">
      <figure
        className="relative"
        style={
          { "--u": "calc(100cqw / 520)", height: u(600) } as CSSProperties
        }
      >
        <figcaption className="sr-only">
          A sample scrapbook page for Wuthering Heights
        </figcaption>

        <Image
          src={mistyWood}
          alt="Mist rolling over a dark wood"
          sizes="(min-width: 640px) 420px, 75vw"
          loading="eager"
          className={cutoutShadow}
          style={place({ x: 18, y: 24, w: 420, turn: -3 })}
        />
        <Tape {...tapes.photoLeft} />
        <Tape {...tapes.photoRight} />

        <Image
          src={driedGrass}
          alt=""
          sizes="(min-width: 640px) 390px, 70vw"
          style={place({ x: 210, y: 352, w: 390, turn: -8 })}
        />

        <div
          className="bg-card shadow-[0_6px_12px_rgb(30_20_10/0.35)]"
          style={{
            ...place({ x: 318, y: 206, w: 176, turn: 5 }),
            padding: `${u(9)} ${u(9)} ${u(7)}`,
          }}
        >
          <Image
            src={platform}
            alt="An empty railway platform at night"
            sizes="(min-width: 640px) 160px, 30vw"
            className="aspect-square w-full object-cover"
          />
          <p
            className="text-center font-hand leading-none text-[#3b332e]"
            style={{ paddingTop: u(6), fontSize: u(26) }}
          >
            the 11.40 home
          </p>
        </div>
        <Tape {...tapes.polaroid} />

        <Image
          src={tornNote}
          alt=""
          sizes="(min-width: 640px) 262px, 48vw"
          className={cutoutShadow}
          style={place({ x: 20, y: 304, w: 262, turn: -3 })}
        />
        <blockquote
          className="font-hand leading-[1.02] text-burgundy"
          style={{
            ...place({ x: 54, y: 352, w: 200, turn: -3 }),
            fontSize: u(33),
          }}
        >
          Whatever our souls are made of, his and mine are the same.
        </blockquote>

        {words.map(({ text, spot }) => (
          <p
            key={text}
            className="bg-[#fbf6ea] font-typewriter leading-[1.15] whitespace-nowrap text-[#2e2622] shadow-[0_2px_4px_rgb(30_20_10/0.35)]"
            style={{
              ...place(spot),
              padding: `${u(5)} ${u(12)} ${u(3)}`,
              fontSize: u(23),
            }}
          >
            {text}
          </p>
        ))}
      </figure>
    </div>
  );
}
