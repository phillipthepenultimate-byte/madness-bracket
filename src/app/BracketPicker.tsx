"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, useCallback, useMemo } from "react";
import {
  regions,
  mascotUrl,
  logoUrl,
  generateBracketGames,
  roundNames,
  type Team,
  type BracketGame,
} from "./bracketData";

type Picks = Record<string, Team>;

function TeamLogo({ team, size }: { team: Team; size: number }) {
  return (
    <img
      src={mascotUrl(team)}
      alt={team.name}
      width={size}
      height={size}
      className="object-contain"
      style={{ width: size, height: size }}
      onError={(e) => {
        // Fallback: try ESPN logo, then show letter
        const target = e.currentTarget;
        const espnFallback = logoUrl(team.espnId);
        if (!target.src.includes("espncdn")) {
          target.src = espnFallback;
        } else {
          target.style.display = "none";
          const parent = target.parentElement;
          if (parent && !parent.querySelector(".fallback-logo")) {
            const div = document.createElement("div");
            div.className = "fallback-logo";
            div.style.cssText = `width:${size}px;height:${size}px;border-radius:50%;background:#6366f1;color:white;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:${Math.round(size * 0.4)}px`;
            div.textContent = team.name[0];
            parent.appendChild(div);
          }
        }
      }}
    />
  );
}

export default function BracketPicker() {
  const [picks, setPicks] = useState<Picks>({});
  const [showBracket, setShowBracket] = useState(false);
  const games = useMemo(() => generateBracketGames(), []);

  const pick = useCallback(
    (gameId: string, team: Team) => {
      setPicks((prev) => {
        const next = { ...prev };
        next[gameId] = team;
        clearDownstream(next, gameId, games);
        return next;
      });
    },
    [games]
  );

  const currentGame = useMemo(() => {
    const order = [...games].sort((a, b) => {
      if (a.round !== b.round) return a.round - b.round;
      const regionOrder = [
        "East",
        "West",
        "South",
        "Midwest",
        "Final Four",
        "Championship",
      ];
      const ri =
        regionOrder.indexOf(a.region) - regionOrder.indexOf(b.region);
      if (ri !== 0) return ri;
      return a.position - b.position;
    });

    for (const game of order) {
      if (!picks[game.id]) {
        const t = getTeamsForGame(game, picks);
        if (t.team1 && t.team2) return game;
      }
    }
    return null;
  }, [picks, games]);

  const totalGames = 63;
  const picksMade = Object.keys(picks).length;
  const progress = Math.round((picksMade / totalGames) * 100);

  if (showBracket) {
    return (
      <BracketView
        picks={picks}
        games={games}
        onBack={() => setShowBracket(false)}
      />
    );
  }

  if (!currentGame) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-500 to-orange-700 flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-black text-white mb-6 text-center">
          You picked your bracket!
        </h1>
        <div className="flex items-center gap-3 mb-4">
          {picks["CHAMP"] && <TeamLogo team={picks["CHAMP"]} size={64} />}
          <p className="text-2xl text-white font-bold">
            {picks["CHAMP"]?.name}
          </p>
        </div>
        <button
          onClick={() => setShowBracket(true)}
          className="mt-6 bg-white text-orange-600 font-bold text-2xl px-8 py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
        >
          View My Bracket
        </button>
        <button
          onClick={() => setPicks({})}
          className="mt-4 bg-white/20 text-white font-bold text-lg px-6 py-3 rounded-xl active:scale-95 transition-transform"
        >
          Start Over
        </button>
      </div>
    );
  }

  const teams = getTeamsForGame(currentGame, picks);
  const roundLabel =
    currentGame.round < 4
      ? `${currentGame.region} - ${roundNames[currentGame.round]}`
      : roundNames[currentGame.round];

  const regionData = regions.find((r) => r.name === currentGame.region);
  const bgColor =
    currentGame.round >= 4 ? "#7c3aed" : regionData?.color || "#1e40af";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: `linear-gradient(180deg, ${bgColor}, ${bgColor}dd)`,
      }}
    >
      <div className="text-center pt-4 pb-2 px-4">
        <h1 className="text-2xl font-black text-white tracking-tight">
          March Madness Picker
        </h1>
        <p className="text-white/80 font-semibold text-sm mt-1">
          {roundLabel}
        </p>
        <div className="mt-2 mx-auto max-w-xs bg-white/20 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/60 text-xs mt-1">
          {picksMade} / {totalGames} picks
        </p>
      </div>

      <div className="text-center py-2">
        <p className="text-white text-xl font-bold">Who wins?</p>
      </div>

      <div className="flex-1 flex flex-col gap-4 px-4 pb-6 justify-center max-w-lg mx-auto w-full">
        {teams.team1 && (
          <TeamTile
            team={teams.team1}
            onClick={() => pick(currentGame.id, teams.team1!)}
          />
        )}
        <div className="text-center">
          <span className="text-white/60 font-black text-2xl">VS</span>
        </div>
        {teams.team2 && (
          <TeamTile
            team={teams.team2}
            onClick={() => pick(currentGame.id, teams.team2!)}
          />
        )}
      </div>

      {picksMade > 0 && (
        <div className="text-center pb-4">
          <button
            onClick={() => setShowBracket(true)}
            className="text-white/70 underline text-sm active:text-white"
          >
            View picks so far
          </button>
        </div>
      )}
    </div>
  );
}

function TeamTile({ team, onClick }: { team: Team; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl shadow-xl p-5 flex items-center gap-5 active:scale-[0.97] transition-transform w-full hover:shadow-2xl"
    >
      <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
        <TeamLogo team={team} size={80} />
      </div>
      <div className="flex-1 text-left">
        <div className="text-xs font-bold text-gray-400">#{team.seed} seed</div>
        <div className="text-xl font-black text-gray-900 leading-tight">
          {team.name}
        </div>
        <div className="text-sm text-gray-500">{team.mascot}</div>
      </div>
      <div className="text-4xl opacity-30">&#x1F449;</div>
    </button>
  );
}

function getTeamsForGame(
  game: BracketGame,
  picks: Picks
): { team1: Team | null; team2: Team | null } {
  if (game.round === 0) {
    for (const region of regions) {
      const m = region.matchups.find((m) => m.id === game.id);
      if (m) return { team1: m.team1, team2: m.team2 };
    }
    return { team1: null, team2: null };
  }
  return {
    team1: game.team1Source ? picks[game.team1Source] || null : null,
    team2: game.team2Source ? picks[game.team2Source] || null : null,
  };
}

function clearDownstream(
  picks: Picks,
  changedId: string,
  games: BracketGame[]
) {
  const toCheck = [changedId];
  while (toCheck.length > 0) {
    const id = toCheck.pop()!;
    for (const g of games) {
      if (g.team1Source === id || g.team2Source === id) {
        if (picks[g.id]) {
          delete picks[g.id];
          toCheck.push(g.id);
        }
      }
    }
  }
}

// Bracket View
function BracketView({
  picks,
  games,
  onBack,
}: {
  picks: Picks;
  games: BracketGame[];
  onBack: () => void;
}) {
  const regionNames = ["East", "West", "South", "Midwest"];

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="bg-white/20 rounded-xl px-4 py-2 font-bold text-sm active:scale-95 transition-transform"
          >
            &larr; Back
          </button>
          <h1 className="text-xl font-black flex-1 text-center">My Bracket</h1>
          <div className="w-16" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-4">
        {/* Final Four + Championship */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
          <h2 className="text-lg font-black text-purple-700 mb-3 text-center">
            Final Four & Championship
          </h2>
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-4 justify-center flex-wrap">
              {games
                .filter((g) => g.round === 4)
                .map((g) => (
                  <BracketSlot
                    key={g.id}
                    game={g}
                    picks={picks}
                    label={g.id === "FF1" ? "East vs West" : "South vs Midwest"}
                  />
                ))}
            </div>
            <div className="text-2xl">&#x2193;</div>
            {games
              .filter((g) => g.round === 5)
              .map((g) => (
                <div key={g.id} className="text-center">
                  <div className="text-xs font-bold text-gray-400 mb-1">
                    CHAMPION
                  </div>
                  {picks[g.id] ? (
                    <div className="flex items-center gap-2 bg-yellow-50 border-2 border-yellow-400 rounded-xl px-4 py-3">
                      <TeamLogo team={picks[g.id]} size={40} />
                      <span className="font-black text-lg">
                        {picks[g.id].name}
                      </span>
                      <span className="text-2xl">&#x1F3C6;</span>
                    </div>
                  ) : (
                    <div className="text-gray-300 font-bold">TBD</div>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Each Region */}
        {regionNames.map((regionName) => {
          const regionData = regions.find((r) => r.name === regionName)!;
          return (
            <div
              key={regionName}
              className="bg-white rounded-2xl shadow-lg p-4 mb-4"
            >
              <h2
                className="text-lg font-black mb-3"
                style={{ color: regionData.color }}
              >
                {regionName} Region
              </h2>
              <RegionBracket
                regionName={regionName}
                games={games}
                picks={picks}
              />
            </div>
          );
        })}

        {/* Text summary for ESPN */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
          <h2 className="text-lg font-black text-gray-800 mb-3">
            Copy for ESPN
          </h2>
          <pre className="text-xs bg-gray-100 rounded-xl p-3 overflow-x-auto whitespace-pre-wrap font-mono">
            {generateTextBracket(picks, games)}
          </pre>
          <button
            onClick={() => {
              navigator.clipboard.writeText(generateTextBracket(picks, games));
              alert("Copied to clipboard!");
            }}
            className="mt-2 bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-sm active:scale-95 transition-transform"
          >
            Copy to Clipboard
          </button>
        </div>
      </div>
    </div>
  );
}

function BracketSlot({
  game,
  picks,
  label,
}: {
  game: BracketGame;
  picks: Picks;
  label: string;
}) {
  const team = picks[game.id];
  return (
    <div className="text-center">
      <div className="text-xs font-bold text-gray-400 mb-1">{label}</div>
      {team ? (
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
          <TeamLogo team={team} size={32} />
          <span className="font-bold text-sm">
            {team.seed} {team.name}
          </span>
        </div>
      ) : (
        <div className="text-gray-300 text-sm font-bold px-3 py-2">TBD</div>
      )}
    </div>
  );
}

function RegionBracket({
  regionName,
  games,
  picks,
}: {
  regionName: string;
  games: BracketGame[];
  picks: Picks;
}) {
  const regionGames = games.filter(
    (g) => g.region === regionName && g.round <= 3
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr>
            {[0, 1, 2, 3].map((r) => (
              <th key={r} className="text-gray-400 font-bold pb-1 px-1 text-left">
                {roundNames[r]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((pos) => {
            const r64Game = regionGames.find(
              (g) => g.round === 0 && g.position === pos
            );
            const r32Game = regionGames.find(
              (g) => g.round === 1 && g.position === Math.floor(pos / 2)
            );
            const s16Game = regionGames.find(
              (g) => g.round === 2 && g.position === Math.floor(pos / 4)
            );
            const e8Game = regionGames.find((g) => g.round === 3);

            const r64Pick = r64Game ? picks[r64Game.id] : null;
            const r32Pick = r32Game ? picks[r32Game.id] : null;
            const s16Pick = s16Game ? picks[s16Game.id] : null;
            const e8Pick = e8Game ? picks[e8Game.id] : null;

            const r64Teams = r64Game
              ? getTeamsForGame(r64Game, picks)
              : null;

            return (
              <tr key={pos} className="border-t border-gray-100">
                <td className="py-1 px-1">
                  {r64Teams && (
                    <div className="space-y-0.5">
                      <TeamMini
                        team={r64Teams.team1!}
                        winner={r64Pick?.name === r64Teams.team1?.name}
                      />
                      <TeamMini
                        team={r64Teams.team2!}
                        winner={r64Pick?.name === r64Teams.team2?.name}
                      />
                    </div>
                  )}
                </td>
                <td className="py-1 px-1">
                  {pos % 2 === 0 && r32Pick && (
                    <TeamMini team={r32Pick} winner={true} />
                  )}
                </td>
                <td className="py-1 px-1">
                  {pos % 4 === 0 && s16Pick && (
                    <TeamMini team={s16Pick} winner={true} />
                  )}
                </td>
                <td className="py-1 px-1">
                  {pos === 0 && e8Pick && (
                    <TeamMini team={e8Pick} winner={true} />
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function TeamMini({ team, winner }: { team: Team; winner: boolean }) {
  return (
    <div
      className={`flex items-center gap-1 rounded px-1 py-0.5 ${
        winner ? "bg-green-50 font-bold text-gray-900" : "text-gray-400"
      }`}
    >
      <TeamLogo team={team} size={16} />
      <span className="text-[10px] truncate">
        {team.seed} {team.name}
      </span>
    </div>
  );
}

function generateTextBracket(picks: Picks, games: BracketGame[]): string {
  const lines: string[] = [];
  lines.push("=== MY 2026 MARCH MADNESS BRACKET ===\n");

  const regionNames = ["East", "West", "South", "Midwest"];

  for (const regionName of regionNames) {
    lines.push(`--- ${regionName.toUpperCase()} REGION ---`);
    const regionGames = games.filter((g) => g.region === regionName);

    for (let round = 0; round <= 3; round++) {
      lines.push(`  ${roundNames[round]}:`);
      const roundGames = regionGames
        .filter((g) => g.round === round)
        .sort((a, b) => a.position - b.position);

      for (const g of roundGames) {
        if (round === 0) {
          const teams = getTeamsForGame(g, picks);
          const winner = picks[g.id];
          lines.push(
            `    (${teams.team1?.seed}) ${teams.team1?.name} vs (${teams.team2?.seed}) ${teams.team2?.name} -> ${winner ? winner.name : "TBD"}`
          );
        } else {
          const winner = picks[g.id];
          lines.push(
            `    ${winner ? `${winner.name} (${winner.seed})` : "TBD"}`
          );
        }
      }
    }
    lines.push("");
  }

  lines.push("--- FINAL FOUR ---");
  const ff1 = picks["FF1"];
  const ff2 = picks["FF2"];
  lines.push(
    `  ${ff1 ? `${ff1.name} (${ff1.seed})` : "East/West TBD"} vs ${ff2 ? `${ff2.name} (${ff2.seed})` : "South/Midwest TBD"}`
  );

  const champ = picks["CHAMP"];
  lines.push(
    `\n  CHAMPION: ${champ ? `${champ.name} (${champ.seed})` : "TBD"}`
  );

  return lines.join("\n");
}
