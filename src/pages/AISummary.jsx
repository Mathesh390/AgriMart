import { useState } from "react";
import axios from "axios";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";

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
      const response = await axios.post(
        "http://localhost:5000/api/users/summarize",
        { task }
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
    <Card className="w-full max-w-xl mx-auto mt-10">
      <CardHeader>
        <CardTitle>AI Task Auto Summarizer</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            required
          />

          <Button type="submit" disabled={loading}>
            Summarize
          </Button>
        </form>

        {summary && (
          <div className="mt-4 rounded border p-3 whitespace-pre-line">
            {summary}
          </div>
        )}

        {error && (
          <div className="mt-4 rounded border border-red-300 p-3 text-red-700">
            {error}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AISummary;
