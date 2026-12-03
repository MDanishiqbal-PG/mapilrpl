"use client";

import { useState, type FormEvent } from "react";
import QuestCard from "@/components/QuestCard";

type Quest = {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
  category: "School" | "Personal" | "Health" | "Project";
  estimatedMinutes: number;
};

export default function Home() {
  const [quests, setQuests] = useState<Quest[]>([
    { id: 1, title: "Review Mathematics", difficulty: "Easy", reward: 10, category: "School", estimatedMinutes: 25 },
    { id: 2, title: "Finish Programming Assignment", difficulty: "Medium", reward: 20, category: "Project", estimatedMinutes: 50 },
    { id: 3, title: "Complete Project Report", difficulty: "Hard", reward: 35, category: "School", estimatedMinutes: 90 },
  ]);
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState<Quest["difficulty"]>("Easy");
  const [category, setCategory] = useState<Quest["category"]>("School");
  const [estimatedMinutes, setEstimatedMinutes] = useState(25);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const previewReward = difficulty === "Easy" ? 10 : difficulty === "Medium" ? 20 : 35;

  function addQuest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setIsError(true);
      setMessage("Nama quest tidak boleh kosong.");
      return;
    }
    const reward = difficulty === "Easy" ? 10 : difficulty === "Medium" ? 20 : 35;
    const newQuest: Quest = {
      id: Date.now(),
      title: title.trim(),
      difficulty,
      reward,
      category,
      estimatedMinutes,
    };
    setQuests((current) => [...current, newQuest]);
    setTitle("");
    setIsError(false);
    setMessage(`Quest "${newQuest.title}" berhasil ditambahkan!`);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <h1 className="text-4xl font-bold">Time Quest</h1>
      <p className="mt-2 text-gray-600">Focus. Finish. Level Up.</p>

      <section className="mt-8 rounded-xl bg-white p-5 shadow">
        <h2 className="text-2xl font-semibold">Your Progress</h2>
        <p className="mt-2">Level 1 - Time Rookie</p>
        <p>XP: 20 / 100</p>
        <div className="mt-2 h-3 w-full rounded-full bg-gray-200">
          <div className="h-3 w-1/5 rounded-full bg-green-500"></div>
        </div>
        <p className="mt-3 font-semibold text-orange-600">🔥 3 Day Streak</p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Add New Quest</h2>
        <form onSubmit={addQuest} className="mt-4 grid gap-4 rounded-xl bg-white p-5 shadow md:grid-cols-2">
          <div className="grid gap-1 md:col-span-2">
            <label htmlFor="quest-title" className="font-semibold">Nama Quest</label>
            <input
              id="quest-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Contoh: Kerjakan tugas Matematika bab 3"
              className="rounded-lg border border-gray-300 p-2"
            />
            <p className="text-xs text-gray-500">Tulis tugas nyata yang ingin kamu selesaikan hari ini.</p>
          </div>

          <div className="grid gap-1">
            <label htmlFor="quest-difficulty" className="font-semibold">Difficulty</label>
            <select
              id="quest-difficulty"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value as Quest["difficulty"])}
              className="rounded-lg border border-gray-300 p-2"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="grid gap-1">
            <label htmlFor="quest-category" className="font-semibold">Kategori</label>
            <select
              id="quest-category"
              value={category}
              onChange={(event) => setCategory(event.target.value as Quest["category"])}
              className="rounded-lg border border-gray-300 p-2"
            >
              <option value="School">School</option>
              <option value="Personal">Personal</option>
              <option value="Health">Health</option>
              <option value="Project">Project</option>
            </select>
          </div>

          <div className="grid gap-1">
            <label htmlFor="quest-minutes" className="font-semibold">Perkiraan Durasi (menit)</label>
            <input
              id="quest-minutes"
              type="number"
              min={5}
              step={5}
              value={estimatedMinutes}
              onChange={(event) => setEstimatedMinutes(Number(event.target.value))}
              className="rounded-lg border border-gray-300 p-2"
            />
          </div>

          <div className="flex items-end">
            <p className="rounded-lg bg-yellow-100 px-3 py-2 font-semibold text-yellow-800">
              Preview Reward: +{previewReward} XP
            </p>
          </div>

          <div className="md:col-span-2">
            <button type="submit" className="rounded-lg bg-black px-5 py-2 font-semibold text-white">
              + Add Quest
            </button>
            {message && (
              <p role="status" className={`mt-3 text-sm font-semibold ${isError ? "text-red-600" : "text-green-700"}`}>
                {isError ? "⚠ " : "✔ "}
                {message}
              </p>
            )}
          </div>
        </form>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Your Quests ({quests.length})</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {quests.map((quest) => (
            <QuestCard
              key={quest.id}
              title={quest.title}
              difficulty={quest.difficulty}
              reward={quest.reward}
              category={quest.category}
              estimatedMinutes={quest.estimatedMinutes}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Boss Quest</h2>
        <div className="mt-4">
          <QuestCard title="Build Time Quest MVP" difficulty="Hard" reward={100} category="Project" estimatedMinutes={240} isBoss />
        </div>
      </section>
    </main>
  );
}
