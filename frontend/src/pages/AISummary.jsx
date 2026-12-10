import { useState } from "react";
import axios from "axios";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";

const SAMPLE_PROMPTS = [
  "Plan tomato harvest and packing for 50 kg order",
  "Best way to store fresh onions for 2 weeks",
  "Daily checklist for AgriMart farmer delivery",
];

const AISummary = () => {
  const [task, setTask] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSummary("");
    setError("");
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await axios.post(
        `${API_URL}/api/users/summarize`,
        { task },
        { withCredentials: true }
      );

      setSummary(response.data.summary);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to summarize task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <Card className="w-full max-w-2xl mx-auto mt-4">
        <CardHeader>
          <CardTitle>AgriMart AI Assistant</CardTitle>
          <CardDescription>
            Ask a question or enter a farm/marketplace task to get 3 clear points
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setTask(sample)}
                className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md"
              >
                {sample}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Ask anything or enter a task..."
              required
            />

            <Button type="submit" disabled={loading}>
              {loading ? "Thinking..." : "Get AI Response"}
            </Button>
          </form>

          {summary && (
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 whitespace-pre-line text-sm text-gray-800 leading-relaxed">
              {summary}
            </div>
          )}

          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AISummary;
