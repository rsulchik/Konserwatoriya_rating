import { createFileRoute, Link } from "@tanstack/react-router";
<<<<<<< HEAD
import { useState } from "react";
=======
>>>>>>> 68d0db7954a06718716733e8e3bf60c5fcb0a67b
import { useScopedStudents } from "@/lib/students-store";
import { usePointAwards, totalPoints } from "@/lib/point-awards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudRate — Bilim jemgyýetinde öz ornuňyzy anyklaň" },
      {
        name: "description",
        content:
          "Talypdaşlaryňyzyň başarnyklaryna baha beriň we öz professional ösüşiňize gözegçilik ediň.",
      },
      { property: "og:title", content: "StudRate" },
      { property: "og:description", content: "Talyplaryň öz-özüni bahalandyryş platformasy." },
    ],
  }),
  component: Index,
});

function Index() {
  const { all } = useScopedStudents();
  const [awards] = usePointAwards();
<<<<<<< HEAD
  const [topCount, setTopCount] = useState(5);
  const top = all
    .map((s) => ({ ...s, points: totalPoints(awards, s.id) }))
    .sort((a, b) => b.points - a.points)
    .slice(0, topCount);
=======
  const top = all
    .map((s) => ({ ...s, points: totalPoints(awards, s.id) }))
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);
>>>>>>> 68d0db7954a06718716733e8e3bf60c5fcb0a67b
  return (
    <main className="mx-auto max-w-7xl space-y-20 px-6 py-12">
      <section className="grid items-end gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <h1 className="max-w-[24ch] text-balance text-4xl font-semibold leading-tight lg:text-5xl">
            Bilim jemgyýetinde öz ornuňyzy anyklaň
          </h1>
          <p className="max-w-[48ch] text-pretty text-lg text-ink/70">
            Talypdaşlaryňyzyň başarnyklaryna halal baha beriň, üstünlik nyşanlary toplaň we
            toparyňyzyň reýtinginde öňe geçiň.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/reyting"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white ring-1 ring-brand transition hover:brightness-110"
            >
              Reýtingi gör
            </Link>
            <div className="flex -space-x-2">
              {all.slice(0, 3).map((s) => (
                <div
                  key={s.id}
                  className="grid size-10 place-items-center rounded-full bg-brand-soft text-[10px] font-semibold text-brand ring-2 ring-paper"
                >
                  {s.initials}
                </div>
              ))}
              <div className="grid size-10 place-items-center rounded-full bg-secondary text-[10px] font-bold text-muted-foreground ring-2 ring-paper">
                +400
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="space-y-1 rounded-2xl bg-card p-6 ring-1 ring-black/5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Jemi teswirler
            </span>
            <div className="font-display text-3xl font-medium">12,480</div>
          </div>
          <div className="space-y-1 rounded-2xl bg-brand p-6 text-white ring-1 ring-brand">
            <span className="text-xs font-medium uppercase tracking-wider text-white/60">
              Aktiw talyp
            </span>
            <div className="font-display text-3xl font-medium">2,140</div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
<<<<<<< HEAD
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold">Iň ýokary reýting</h2>
          <div className="flex items-center gap-4">
            <div className="flex gap-1 rounded-full bg-secondary p-1">
              {[5, 10, 15].map((n) => (
                <button
                  key={n}
                  onClick={() => setTopCount(n)}
                  className={
                    "rounded-full px-3 py-1 text-xs font-semibold transition " +
                    (topCount === n
                      ? "bg-brand text-white"
                      : "text-muted-foreground hover:text-ink")
                  }
                >
                  Top {n}
                </button>
              ))}
            </div>
            <Link to="/reyting" className="text-sm font-medium text-brand">
              Hemmesini gör
            </Link>
          </div>
=======
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Iň ýokary reýting</h2>
          <Link to="/reyting" className="text-sm font-medium text-brand">
            Hemmesini gör
          </Link>
>>>>>>> 68d0db7954a06718716733e8e3bf60c5fcb0a67b
        </div>
        <div className="space-y-3">
          {top.map((s, i) => (
            <div
              key={s.id}
              className="flex items-center rounded-2xl bg-card p-4 ring-1 ring-black/5"
            >
              <span className="w-8 font-display font-medium text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
<<<<<<< HEAD
              {s.photo ? (
                <img
                  src={s.photo}
                  alt={s.fullName}
                  className="mx-4 size-12 shrink-0 rounded-xl object-cover ring-1 ring-black/5"
                />
              ) : (
                <div className="mx-4 grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-semibold text-brand ring-1 ring-black/5">
                  {s.initials}
                </div>
              )}
=======
              <div className="mx-4 grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-semibold text-brand ring-1 ring-black/5">
                {s.initials}
              </div>
>>>>>>> 68d0db7954a06718716733e8e3bf60c5fcb0a67b
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold">{s.fullName}</h3>
                <p className="truncate text-xs text-muted-foreground">
                  {s.faculty} • {s.group}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-brand">{s.points}</div>
                <div className="text-[10px] uppercase text-muted-foreground">Ball</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}