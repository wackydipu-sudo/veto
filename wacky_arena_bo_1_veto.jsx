import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swords, RotateCcw, Trophy, ShieldBan, Map, Sparkles, Coins, Shield, Sword } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const MAPS = [
  { name: "Ascent", color: "from-red-500/30 to-orange-500/10" },
  { name: "Bind", color: "from-rose-500/30 to-red-500/10" },
  { name: "Haven", color: "from-pink-500/30 to-red-500/10" },
  { name: "Split", color: "from-red-600/30 to-fuchsia-500/10" },
  { name: "Lotus", color: "from-amber-500/30 to-red-500/10" },
  { name: "Sunset", color: "from-orange-500/30 to-pink-500/10" },
  { name: "Icebox", color: "from-cyan-500/30 to-blue-500/10" },
  { name: "Abyss", color: "from-indigo-500/30 to-cyan-500/10" },
];

const INITIAL_TEAMS = {
  a: "Team Alpha",
  b: "Team Omega",
};

export default function WackyArenaBo1Veto() {
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [startingTeam, setStartingTeam] = useState("a");
  const [bans, setBans] = useState([]);
  const [locked, setLocked] = useState(false);
  const [coinWinner, setCoinWinner] = useState(null);
  const [coinAnimating, setCoinAnimating] = useState(false);
  const [sideChoice, setSideChoice] = useState(null);

  const availableMaps = useMemo(
    () => MAPS.filter((m) => !bans.find((b) => b.map === m.name)),
    [bans]
  );

  const currentTurn = useMemo(() => {
    return bans.length % 2 === 0 ? startingTeam : startingTeam === "a" ? "b" : "a";
  }, [bans, startingTeam]);

  const selectedMap = availableMaps.length === 1 ? availableMaps[0].name : null;
  const sidePickingTeam = startingTeam === "a" ? "b" : "a";

  useEffect(() => {
    if (!selectedMap) setSideChoice(null);
  }, [selectedMap]);

  const handleBan = (mapName) => {
    if (locked || selectedMap) return;
    if (bans.find((b) => b.map === mapName)) return;
    setBans((prev) => [...prev, { team: currentTurn, map: mapName }]);
  };

  const resetAll = () => {
    setBans([]);
    setLocked(false);
    setCoinWinner(null);
    setCoinAnimating(false);
    setSideChoice(null);
    setStartingTeam("a");
  };

  const teamName = (key) => (key === "a" ? teams.a : teams.b);

  const tossCoin = () => {
    if (coinAnimating) return;
    setCoinAnimating(true);
    setCoinWinner(null);
    setTimeout(() => {
      const winner = Math.random() > 0.5 ? "a" : "b";
      setCoinWinner(winner);
      setStartingTeam(winner);
      setCoinAnimating(false);
    }, 2200);
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(circle_at_top,_rgba(255,0,60,0.25),_transparent_35%),linear-gradient(180deg,#060606_0%,#0b0b0f_40%,#12070a_100%)] text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-red-500 blur-[120px]" />
        <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-rose-600 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-orange-500 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col items-center justify-center text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-sm text-red-200 backdrop-blur">
            <Sparkles className="h-4 w-4" /> WACKY ARENA • BO1 MAP VETO
          </div>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            VCT-STYLE <span className="text-red-500">MAP SELECT</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-300 md:text-base">
            Clean tournament-ready veto flow for your stream, custom built for Wacky Arena.
          </p>
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_1.85fr_1fr]">
          <Card className="rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="mb-5 flex items-center gap-2 text-red-300">
                <Swords className="h-5 w-5" />
                <h2 className="text-lg font-bold">Match Setup</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-zinc-300">Team A</label>
                  <Input
                    value={teams.a}
                    onChange={(e) => setTeams((t) => ({ ...t, a: e.target.value }))}
                    className="h-12 rounded-2xl border-white/10 bg-black/30 text-white"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-zinc-300">Team B</label>
                  <Input
                    value={teams.b}
                    onChange={(e) => setTeams((t) => ({ ...t, b: e.target.value }))}
                    className="h-12 rounded-2xl border-white/10 bg-black/30 text-white"
                  />
                </div>

                <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-4">
                  <div className="mb-3 flex items-center gap-2 text-yellow-200">
                    <Coins className="h-4 w-4" />
                    <p className="font-semibold">Coin Toss for First Ban</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button onClick={tossCoin} className="h-12 flex-1 rounded-2xl bg-yellow-600 text-black hover:bg-yellow-500">
                      Toss Coin
                    </Button>
                    <motion.div
                      animate={coinAnimating ? { rotateY: [0, 180, 360, 540, 720] } : { rotateY: 0 }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/40 bg-yellow-400/20"
                    >
                      <Coins className="h-6 w-6 text-yellow-200" />
                    </motion.div>
                  </div>
                  <p className="mt-3 text-sm text-yellow-100/90">
                    {coinAnimating
                      ? "Flipping coin..."
                      : coinWinner
                      ? `${teamName(coinWinner)} won the toss and bans first.`
                      : "Or manually choose who bans first below."}
                  </p>
                </div>

                <div className="pt-2">
                  <p className="mb-3 text-sm text-zinc-300">Who bans first?</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => setStartingTeam("a")}
                      className={`h-12 rounded-2xl font-bold ${startingTeam === "a" ? "bg-red-600 hover:bg-red-500" : "bg-white/10 hover:bg-white/15"}`}
                    >
                      {teams.a}
                    </Button>
                    <Button
                      onClick={() => setStartingTeam("b")}
                      className={`h-12 rounded-2xl font-bold ${startingTeam === "b" ? "bg-red-600 hover:bg-red-500" : "bg-white/10 hover:bg-white/15"}`}
                    >
                      {teams.b}
                    </Button>
                  </div>
                </div>

                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
                  <div className="mb-2 flex items-center gap-2 font-semibold">
                    <ShieldBan className="h-4 w-4" /> BO1 Veto Order
                  </div>
                  <p className="leading-6 text-red-50/90">
                    Teams alternate bans until one map remains. The team that did NOT ban first chooses Attack or Defense on the final map.
                  </p>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button onClick={resetAll} className="h-12 flex-1 rounded-2xl bg-zinc-800 hover:bg-zinc-700">
                    <RotateCcw className="mr-2 h-4 w-4" /> Reset
                  </Button>
                  <Button onClick={() => setLocked((v) => !v)} className="h-12 flex-1 rounded-2xl bg-red-700 hover:bg-red-600">
                    {locked ? "Unlock" : "Lock"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div>
            <div className="mb-4 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Current Turn</p>
                <p className="mt-1 text-2xl font-black text-white">{selectedMap ? "Veto Complete" : teamName(currentTurn)}</p>
              </div>
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {selectedMap ? "Final map selected" : "Click a map to ban"}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-2">
              {MAPS.map((map, idx) => {
                const ban = bans.find((b) => b.map === map.name);
                const isFinal = selectedMap === map.name;
                const disabled = !!ban || !!selectedMap || locked;

                return (
                  <motion.button
                    key={map.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => handleBan(map.name)}
                    disabled={disabled}
                    className={`group relative overflow-hidden rounded-[28px] border p-[1px] text-left transition-all duration-300 ${
                      isFinal
                        ? "border-emerald-400/80 shadow-[0_0_40px_rgba(16,185,129,0.25)]"
                        : ban
                        ? "border-zinc-800 opacity-55"
                        : "border-white/10 hover:scale-[1.02] hover:border-red-400/50"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${map.color}`} />
                    <div className="relative h-40 rounded-[27px] bg-black/55 p-5 backdrop-blur-sm">
                      <div className="flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                            <Map className="h-3.5 w-3.5" /> VALORANT MAP
                          </div>
                          {ban && (
                            <div className="rounded-full border border-red-500/30 bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-200">
                              BANNED
                            </div>
                          )}
                          {isFinal && (
                            <div className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                              SELECTED
                            </div>
                          )}
                        </div>

                        <div>
                          <h3 className="text-3xl font-black tracking-tight">{map.name}</h3>
                          <p className="mt-1 text-sm text-zinc-300">
                            {ban ? `Banned by ${teamName(ban.team)}` : isFinal ? "Final map for this match" : "Available for veto"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <Card className="rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="mb-5 flex items-center gap-2 text-red-300">
                <Trophy className="h-5 w-5" />
                <h2 className="text-lg font-bold">Veto Timeline</h2>
              </div>

              <AnimatePresence>
                {selectedMap && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mb-5 rounded-3xl border border-emerald-400/25 bg-emerald-500/10 p-5"
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">Map Selected</p>
                    <h3 className="mt-2 text-4xl font-black text-white">{selectedMap}</h3>
                    <p className="mt-2 text-sm text-emerald-100/90">
                      {teams.a} vs {teams.b}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {selectedMap && (
                <div className="mb-5 rounded-3xl border border-blue-400/20 bg-blue-500/10 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-blue-300">Side Selection</p>
                  <p className="mt-2 text-sm text-blue-100/90">
                    {teamName(sidePickingTeam)} chooses starting side.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => setSideChoice("Attack")}
                      className={`h-12 rounded-2xl font-bold ${sideChoice === "Attack" ? "bg-blue-600 hover:bg-blue-500" : "bg-white/10 hover:bg-white/15"}`}
                    >
                      <Sword className="mr-2 h-4 w-4" /> Attack
                    </Button>
                    <Button
                      onClick={() => setSideChoice("Defense")}
                      className={`h-12 rounded-2xl font-bold ${sideChoice === "Defense" ? "bg-blue-600 hover:bg-blue-500" : "bg-white/10 hover:bg-white/15"}`}
                    >
                      <Shield className="mr-2 h-4 w-4" /> Defense
                    </Button>
                  </div>
                  {sideChoice && (
                    <p className="mt-3 text-sm text-blue-200">
                      {teamName(sidePickingTeam)} selected <span className="font-bold">{sideChoice}</span>.
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-3">
                {bans.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-white/10 p-5 text-sm text-zinc-400">
                    No bans yet. Start by clicking a map in the center panel.
                  </div>
                )}

                {bans.map((ban, i) => (
                  <motion.div
                    key={`${ban.map}-${i}`}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl border border-white/10 bg-black/25 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Ban {i + 1}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-lg font-bold text-white">{ban.map}</p>
                      <p className="text-sm text-red-300">{teamName(ban.team)}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
