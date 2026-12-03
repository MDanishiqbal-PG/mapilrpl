type QuestCardProps = {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
  category: string;
  estimatedMinutes: number;
  isBoss?: boolean;
};

const style = {
  Easy: { ring: "ring-emerald-200", badge: "bg-emerald-100 text-emerald-800", icon: "🍀" },
  Medium: { ring: "ring-amber-200", badge: "bg-amber-100 text-amber-800", icon: "⚔️" },
  Hard: { ring: "ring-rose-200", badge: "bg-rose-100 text-rose-800", icon: "🔥" },
} as const;

export default function QuestCard({
  title,
  difficulty,
  reward,
  category,
  estimatedMinutes,
  isBoss = false,
}: QuestCardProps) {
  const s = style[difficulty];
  return (
    <article
      className={`flex flex-col rounded-xl p-5 shadow ring-2 ${
        isBoss ? "bg-gray-900 text-amber-50 ring-amber-400" : `bg-white ${s.ring}`
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-bold">{title}</h3>
        <span aria-hidden="true" className="text-2xl">
          {isBoss ? "👑" : s.icon}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        {isBoss && (
          <span className="rounded-full bg-amber-400 px-3 py-1 text-black">BOSS QUEST</span>
        )}
        <span className={`rounded-full px-3 py-1 ${isBoss ? "bg-white/10" : s.badge}`}>
          {difficulty}
        </span>
        <span className={`rounded-full px-3 py-1 ${isBoss ? "bg-white/10" : "bg-gray-100 text-gray-700"}`}>
          {category}
        </span>
        <span className={`rounded-full px-3 py-1 ${isBoss ? "bg-white/10" : "bg-gray-100 text-gray-700"}`}>
          ⏱ {estimatedMinutes} min
        </span>
      </div>

      <p className={`mt-3 text-sm ${isBoss ? "text-amber-200" : "text-gray-600"}`}>
        Reward: {reward} XP
      </p>

      <button
        className={`mt-auto self-start rounded-lg px-4 py-2 font-semibold ${
          isBoss ? "bg-amber-400 text-black" : "bg-black text-white"
        }`}
      >
        Complete Quest
      </button>
    </article>
  );
}
