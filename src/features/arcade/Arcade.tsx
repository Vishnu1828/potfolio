"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Power } from "lucide-react";
import { liveGames } from "@/data/games";
import { cn } from "@/lib/cn";

/**
 * The arcade: pick a game and play it inside the page.
 *
 * A game is a separate site, so nothing is requested from it until the
 * visitor presses Play. Only one game runs at a time, and Power off removes
 * it again. Each game can also be opened in its own tab.
 */
export function Arcade() {
  const [selectedId, setSelectedId] = useState(liveGames[0]?.id ?? "");
  const [running, setRunning] = useState(false);

  const game = liveGames.find((item) => item.id === selectedId) ?? liveGames[0];
  if (!game) return null;

  function select(id: string) {
    setSelectedId(id);
    setRunning(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
      {/* Game select */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:content-start">
        {liveGames.map((item, index) => {
          const selected = item.id === game.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => select(item.id)}
                className={cn(
                  "group relative block w-full overflow-hidden border-[3px] text-left transition-[border-color,transform,box-shadow] duration-200",
                  selected
                    ? "border-accent shadow-[8px_8px_0_0_var(--accent)]"
                    : "border-line-strong hover:-translate-y-0.5 hover:border-accent",
                )}
              >
                <span className="relative block aspect-[16/9]">
                  <Image
                    src={item.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 18rem, 50vw"
                    className={cn(
                      "object-cover transition-[filter,transform] duration-500 group-hover:scale-105",
                      selected ? "" : "grayscale-[60%]",
                    )}
                  />
                </span>
                <span className="flex items-center justify-between gap-3 bg-bg-deep px-4 py-3">
                  <span>
                    <span className="label-mono block text-[0.625rem] text-accent-text">
                      0{index + 1} · {item.genre}
                    </span>
                    <span className="mt-1 block font-display text-lg uppercase">{item.name}</span>
                  </span>
                  {selected ? (
                    <span className="label-mono bg-accent px-2 py-1 text-[0.5625rem] text-on-accent">Selected</span>
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Screen */}
      <div className="border-[6px] border-accent bg-bg-deep shadow-[14px_14px_0_0_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-3 border-b-[3px] border-accent bg-bg-deep px-4 py-3">
          <p className="label-mono flex min-w-0 items-center gap-2.5 text-[0.6875rem] text-fg">
            <span
              aria-hidden="true"
              className={cn("size-2.5 shrink-0", running ? "animate-soft-blink bg-accent" : "bg-line-strong")}
            />
            <span className="truncate">
              {game.name} · {running ? "Running" : "Insert coin"}
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-2">
            {running ? (
              <button
                type="button"
                onClick={() => setRunning(false)}
                className="inline-flex h-9 items-center gap-1.5 border-2 border-line-strong px-3 text-xs font-bold text-fg uppercase transition-colors hover:border-accent"
              >
                <Power className="size-3.5" aria-hidden="true" />
                Power off
              </button>
            ) : null}
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 border-2 border-line-strong px-3 text-xs font-bold text-fg uppercase transition-colors hover:border-accent"
            >
              New tab
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens {game.name} in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="relative aspect-[9/14] w-full bg-bg-deep sm:aspect-[16/9]">
          {running ? (
            <iframe
              key={game.id}
              src={game.url}
              title={`${game.name}, playable game`}
              allow="autoplay; fullscreen"
              sandbox="allow-scripts allow-same-origin allow-pointer-lock"
              referrerPolicy="no-referrer"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <div className="absolute inset-0 overflow-hidden">
              <Image
                key={game.id}
                src={game.poster}
                alt={`${game.name} screenshot`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="animate-ken-burns object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/50 to-bg-deep/10" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 p-6 sm:p-10">
                <p className="label-mono bg-accent px-2 py-1 text-on-accent">{game.genre}</p>
                <p className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.9] tracking-tight uppercase text-hard-shadow">
                  {game.name}
                </p>
                <button
                  type="button"
                  onClick={() => setRunning(true)}
                  className="animate-button-pulse group inline-flex h-16 items-center gap-3 bg-accent pr-8 pl-7 font-display text-lg text-on-accent uppercase transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1"
                >
                  <Play className="size-5 fill-current" aria-hidden="true" />
                  Press start
                </button>
                <p className="text-sm font-semibold text-muted">Loads the live game in this page. Sound may play.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
