"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

export default function Home() {
  const [form, setForm] = useState({
    lifeSituation: "",
    age: "",
    lifeStage: "",
    lifeDomains: "",
    recentChallenges: "",
    successMeaning: "",
    timeHorizon: "1 year",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        system:
          "You are an empathetic and insightful personal development coach. Generate a comprehensive, actionable personal development package based on the user's inputs. Format your response with clear markdown headings, structured sections, and actionable advice. Be specific, honest, and motivating.",
        prompt: `Create a comprehensive personal development coaching package based on the following information:

**Current Life Situation:** ${form.lifeSituation}
**Age:** ${form.age}
**Life Stage:** ${form.lifeStage}
**Key Life Domains of Concern:** ${form.lifeDomains}
**Recent Challenges or Transitions:** ${form.recentChallenges}
**What "Success" Means to the User:** ${form.successMeaning}
**Time Horizon:** ${form.timeHorizon}

Please generate:
1. **Values Hierarchy** — Top 5 core values with brief explanations
2. **Life Strategy Narrative** — A 2-3 paragraph strategic vision for this person's life direction
3. **90-Day Action Plan** — With specific milestones and weekly focuses
4. **Weekly Review Template** — A structured template for weekly self-reflection
5. **Quarterly Reflection Prompts** — 3-5 deep questions for quarterly review
6. **Accountability Recommendations** — How to stay on track`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1
            className="text-4xl font-bold mb-3"
            style={{ color: "#a855f7" }}
          >
            Personal Development Coach
          </h1>
          <p className="text-gray-400 text-lg">
            Your empathetic mentor for life strategy & growth
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Life Situation
              </label>
              <textarea
                name="lifeSituation"
                value={form.lifeSituation}
                onChange={handleChange}
                rows={3}
                required
                placeholder="Describe where you are in life right now..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Age
                </label>
                <input
                  type="text"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 32"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Life Stage
                </label>
                <select
                  name="lifeStage"
                  value={form.lifeStage}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="" className="bg-gray-900">
                    Select...
                  </option>
                  <option value="Early adulthood" className="bg-gray-900">
                    Early adulthood
                  </option>
                  <option value="Career building" className="bg-gray-900">
                    Career building
                  </option>
                  <option value="Mid-life reflection" className="bg-gray-900">
                    Mid-life reflection
                  </option>
                  <option value="Pre-retirement" className="bg-gray-900">
                    Pre-retirement
                  </option>
                  <option value="Career change" className="bg-gray-900">
                    Career change
                  </option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Key Life Domains of Concern
            </label>
            <input
              type="text"
              name="lifeDomains"
              value={form.lifeDomains}
              onChange={handleChange}
              required
              placeholder="e.g. Career, relationships, health, creativity, purpose"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Recent Challenges or Transitions
            </label>
            <textarea
              name="recentChallenges"
              value={form.recentChallenges}
              onChange={handleChange}
              rows={2}
              placeholder="What's been difficult lately? Any big changes?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              What Does &ldquo;Success&rdquo; Mean to You?
            </label>
            <textarea
              name="successMeaning"
              value={form.successMeaning}
              onChange={handleChange}
              rows={2}
              required
              placeholder="Define success in your own words..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Time Horizon
            </label>
            <select
              name="timeHorizon"
              value={form.timeHorizon}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
            >
              <option value="1 year" className="bg-gray-900">1 year</option>
              <option value="5 years" className="bg-gray-900">5 years</option>
              <option value="10 years" className="bg-gray-900">10 years</option>
              <option value="Lifetime" className="bg-gray-900">Lifetime</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "#a855f7" }}
          >
            {loading ? "Generating Your Development Plan..." : "Generate Personal Development Plan"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-4 text-red-400 mb-6">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: "#a855f7" }}
            >
              Your Personal Development Package
            </h2>
            <div className="prose prose-invert prose-purple max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
