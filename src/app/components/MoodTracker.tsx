import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/textarea";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Smile, Meh, Frown, Angry, Heart, Calendar } from "lucide-react";
import { toast } from "sonner";
import { api, ApiList } from "@/app/lib/api";

interface MoodEntry {
  id: string;
  mood: string;
  note: string;
  date: string;
  timestamp: number;
}

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [showNoteInput, setShowNoteInput] = useState(false);

  const moods = [
    { id: "great", label: "Great", icon: Smile, color: "#b8d4c2", emoji: "😊" },
    { id: "good", label: "Good", icon: Heart, color: "#9fb8d3", emoji: "🙂" },
    { id: "okay", label: "Okay", icon: Meh, color: "#e6c8a8", emoji: "😐" },
    { id: "sad", label: "Sad", icon: Frown, color: "#d4b8d8", emoji: "😔" },
    { id: "stressed", label: "Stressed", icon: Angry, color: "#f0b4b4", emoji: "😰" },
  ];

  // Mood notes are stored on the Django service and scoped to this browser.
  useEffect(() => {
    api<ApiList<MoodEntry>>("/moods/").then(({ results }) => setEntries(results)).catch(() => toast.error("Could not load mood entries. Check that the backend is running."));
  }, []);

  // Save entries to localStorage
  const saveEntry = async () => {
    if (!selectedMood) return;

    try {
      const newEntry = await api<MoodEntry>("/moods/", { method: "POST", body: JSON.stringify({ mood: selectedMood, note }) });
      setEntries((current) => [newEntry, ...current].slice(0, 30));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save mood entry.");
      return;
    }

    toast.success("Mood logged successfully! 🌟");
    setSelectedMood(null);
    setNote("");
    setShowNoteInput(false);
  };

  // Prepare data for chart
  const getMoodStats = () => {
    const last7Days = entries.slice(0, 7).reverse();
    return last7Days.map((entry) => {
      const mood = moods.find((m) => m.id === entry.mood);
      return {
        date: entry.date,
        mood: entry.mood,
        color: mood?.color || "#ccc",
        value: moods.findIndex((m) => m.id === entry.mood) + 1,
      };
    });
  };

  const moodStats = getMoodStats();

  return (
    <div className="space-y-8">
      {/* Mood Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            How are you feeling today?
          </CardTitle>
          <CardDescription>
            Select the mood that best describes how you're feeling right now
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-6">
            {moods.map((mood) => {
              const Icon = mood.icon;
              return (
                <motion.button
                  key={mood.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedMood(mood.id);
                    setShowNoteInput(true);
                  }}
                  className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                    selectedMood === mood.id
                      ? "border-primary bg-primary/10 shadow-lg"
                      : "border-border hover:border-primary/50 bg-card"
                  }`}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                    style={{ backgroundColor: mood.color }}
                  >
                    {mood.emoji}
                  </div>
                  <span className="text-sm">{mood.label}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {showNoteInput && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="text-sm mb-2 block">
                    Want to add a note? (optional)
                  </label>
                  <Textarea
                    placeholder="What's on your mind? This is private and just for you..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    className="resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <Button onClick={saveEntry} className="flex-1">
                    Save Mood Entry
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowNoteInput(false);
                      setSelectedMood(null);
                      setNote("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Mood Chart */}
      {entries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Mood Journey</CardTitle>
            <CardDescription>
              Track how your mood changes over time (last 7 entries)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={moodStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    stroke="#64748b"
                  />
                  <YAxis
                    domain={[0, 6]}
                    ticks={[1, 2, 3, 4, 5]}
                    tickFormatter={(value) => {
                      const labels = ["", "Great", "Good", "Okay", "Sad", "Stressed"];
                      return labels[value] || "";
                    }}
                    tick={{ fontSize: 12 }}
                    stroke="#64748b"
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        const data = payload[0].payload;
                        const mood = moods.find((m) => m.id === data.mood);
                        return (
                          <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                            <p className="font-medium">{data.date}</p>
                            <p className="text-sm text-muted-foreground">
                              Mood: {mood?.label} {mood?.emoji}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {moodStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Entries */}
      {entries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Entries</CardTitle>
            <CardDescription>Your mood log history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {entries.slice(0, 5).map((entry, index) => {
                const mood = moods.find((m) => m.id === entry.mood);
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-lg bg-muted/50"
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: mood?.color }}
                    >
                      {mood?.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{mood?.label}</span>
                        <span className="text-sm text-muted-foreground">
                          {entry.date}
                        </span>
                      </div>
                      {entry.note && (
                        <p className="text-sm text-muted-foreground">{entry.note}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {entries.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Heart className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-lg mb-2">No mood entries yet</p>
            <p className="text-sm text-muted-foreground">
              Start tracking your mood to see patterns and insights over time
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
