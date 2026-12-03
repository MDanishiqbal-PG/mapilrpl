"use client";

import { useState, type FormEvent } from "react";
import QuestCard from "@/components/QuestCard";

type Quest = {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
  category: string;
  estimatedMinutes: number;
  boss?: boolean;
};

const CATEGORIES = ["School", "Personal", "Health", "Project"] as const;

const rewardFor = (difficulty: Quest["difficulty"]) =>
  difficulty === "Easy" ? 10 : difficulty === "Medium" ? 20 : 35;

export default function Home() {
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 1,
      title: "Review Mathematics",
      difficulty: "Easy",
      reward: 10,
      category: "School",
      estimatedMinutes: 30,
    },
    {
      id: 2,
      title: "Finish Programming Assignment",
      difficulty: "Medium",
      reward: 20,
      category: "Project",
      estimatedMinutes: 90,
    },
    {
      id: 3,
      title: "Complete Project Report",
      difficulty: "Hard",
      reward: 35,
      category: "Project",
      estimatedMinutes: 120,
    },
    {
      id: 4,
      title: "Practice UI Design",
      difficulty: "Medium",
      reward: 25,
      category: "Health",
      estimatedMinutes: 45,
    },
    {
      id: 5,
      title: "Final Boss: Semester Project",
      difficulty: "Hard",
      reward: 100,
      category: "Project",
      estimatedMinutes: 180,
      boss: true,
    },
  ]);
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState<Quest["difficulty"]>("Easy");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [message, setMessage] = useState("");

  function addQuest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setMessage("Nama quest tidak boleh kosong.");
      return;
    }

    const newQuest: Quest = {
      id: Date.now(),
      title: title.trim(),
      difficulty,
      reward: rewardFor(difficulty),
      category,
      estimatedMinutes,
    };

    setQuests((current) => [...current, newQuest]);
    setTitle("");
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
        <div
          role="progressbar"
          aria-valuenow={20}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-gray-200"
        >
          <div className="h-full w-1/5 rounded-full bg-black" />
        </div>
        <p className="mt-3 text-sm text-amber-700">🔥 3 Day Streak</p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Add New Quest</h2>
        <form onSubmit={addQuest} className="mt-4 grid gap-3 rounded-xl bg-white p-5 shadow">
          <label htmlFor="quest-title">Nama Quest</label>
          <input
            id="quest-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Contoh: Kerjakan tugas Matematika"
            className="rounded border p-2"
          />

          <label htmlFor="quest-difficulty">Difficulty</label>
          <select
            id="quest-difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as Quest["difficulty"])}
            className="rounded border p-2"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <label htmlFor="quest-category">Category</label>
          <select
            id="quest-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded border p-2"
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="quest-minutes">Estimated Duration (minutes)</label>
          <input
            id="quest-minutes"
            type="number"
            min={5}
            step={5}
            value={estimatedMinutes}
            onChange={(event) => setEstimatedMinutes(Number(event.target.value))}
            className="rounded border p-2"
          />

          <p className="text-sm text-gray-600">Preview Reward: {rewardFor(difficulty)} XP</p>
          <button type="submit" className="rounded bg-black px-4 py-2 text-white">
            Add Quest
          </button>
          {message && (
            <p role="status" className="text-sm text-green-700">
              {message}
            </p>
          )}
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
              boss={quest.boss}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
