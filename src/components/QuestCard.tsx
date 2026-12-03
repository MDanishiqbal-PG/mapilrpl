type QuestCardProps = {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
};

const style = {
  Easy: {
    ring: "ring-emerald-200",
    badge: "bg-emerald-100 text-emerald-800",
    icon: "🍀",
  },
  Medium: {
    ring: "ring-amber-200",
    badge: "bg-amber-100 text-amber-800",
    icon: "⚔️",
  },
  Hard: {
    ring: "ring-rose-200",
    badge: "bg-rose-100 text-rose-800",
    icon: "🔥",
  },
} as const;

export default function QuestCard({ title, difficulty, reward }: QuestCardProps) {
  const s = style[difficulty];
  return (
    <article className={`flex flex-col rounded-xl bg-white p-5 shadow ring-2 ${s.ring}`}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-bold">{title}</h3>
        <span aria-hidden="true" className="text-2xl">
          {s.icon}
        </span>
      </div>
      <span className={`mt-3 w-fit rounded-full px-3 py-1 text-xs font-semibold ${s.badge}`}>
        {difficulty}
      </span>
      <p className="mt-2 text-sm text-gray-600">Reward: {reward} XP</p>
      <button className="mt-auto self-start rounded-lg bg-black px-4 py-2 text-white">
        Complete Quest
      </button>
    </article>
  );
}
