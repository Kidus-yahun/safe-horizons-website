import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog";
import { BookOpen, Plus, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";
import { api, ApiList } from "@/app/lib/api";

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  timestamp: number;
}

export function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState("");
  const [currentTitle, setCurrentTitle] = useState("");
  const [isWriting, setIsWriting] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  const prompts = [
    "What made you smile today?",
    "What's something you're grateful for?",
    "Describe a challenge you faced and how you handled it",
    "What are three things you like about yourself?",
    "Write about a moment when you felt proud of yourself",
    "What's something you'd like to let go of?",
    "Describe your ideal day",
    "What emotions are you feeling right now and why?",
  ];

  const [randomPrompt, setRandomPrompt] = useState(prompts[0]);

  useEffect(() => {
    api<ApiList<JournalEntry>>("/journal/").then(({ results }) => setEntries(results)).catch(() => toast.error("Could not load journal entries. Check that the backend is running."));
    // Set random prompt
    setRandomPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  }, []);

  const saveEntry = async () => {
    if (!currentEntry.trim()) {
      toast.error("Please write something before saving");
      return;
    }

    let newEntry: JournalEntry;
    try {
      newEntry = await api<JournalEntry>("/journal/", { method: "POST", body: JSON.stringify({ title: currentTitle.trim(), content: currentEntry }) });
      setEntries((current) => [newEntry, ...current]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save journal entry.");
      return;
    }

    toast.success("Journal entry saved! 📝");
    setCurrentEntry("");
    setCurrentTitle("");
    setIsWriting(false);
  };

  const deleteEntry = async (id: string) => {
    try {
      await api<void>(`/journal/${id}/`, { method: "DELETE" });
      setEntries((current) => current.filter((entry) => entry.id !== id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete entry.");
      return;
    }
    toast.success("Entry deleted");
    setSelectedEntry(null);
  };

  const getNewPrompt = () => {
    const newPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setRandomPrompt(newPrompt);
  };

  return (
    <div className="space-y-8">
      {/* Writing Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Your Private Journal
          </CardTitle>
          <CardDescription>
            Your entries are saved to this service and linked to this browser. Avoid adding identifying or highly sensitive details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Daily Prompt */}
          <div className="p-4 rounded-lg bg-gradient-to-br from-[#b4c7e7]/20 to-[#c8dbbe]/20 border border-primary/20">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-2">✨ Writing Prompt</p>
                <p className="text-base">{randomPrompt}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={getNewPrompt}>
                New Prompt
              </Button>
            </div>
          </div>

          {/* Writing Area */}
          <AnimatePresence mode="wait">
            {isWriting ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div>
                  <label className="text-sm mb-2 block">Entry Title (optional)</label>
                  <input
                    type="text"
                    placeholder="Give your entry a title..."
                    value={currentTitle}
                    onChange={(e) => setCurrentTitle(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm mb-2 block">Your Thoughts</label>
                  <Textarea
                    placeholder="Start writing... Let your thoughts flow freely. This is your private space."
                    value={currentEntry}
                    onChange={(e) => setCurrentEntry(e.target.value)}
                    rows={10}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {currentEntry.length} characters
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={saveEntry} className="flex-1">
                    <Plus className="w-4 h-4 mr-2" />
                    Save Entry
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsWriting(false);
                      setCurrentEntry("");
                      setCurrentTitle("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Button onClick={() => setIsWriting(true)} size="lg" className="gap-2">
                  <Plus className="w-5 h-5" />
                  Start Writing
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Past Entries */}
      {entries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Journal Entries</CardTitle>
            <CardDescription>
              {entries.length} {entries.length === 1 ? "entry" : "entries"} saved
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {entries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="cursor-pointer hover:shadow-lg transition-all h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <CardTitle className="text-base line-clamp-1">
                          {entry.title}
                        </CardTitle>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setSelectedEntry(entry)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{entry.title}</DialogTitle>
                              <p className="text-sm text-muted-foreground">{entry.date}</p>
                            </DialogHeader>
                            <div className="mt-4">
                              <p className="text-base leading-relaxed whitespace-pre-wrap">
                                {entry.content}
                              </p>
                            </div>
                            <div className="mt-6 flex justify-end gap-2">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteEntry(entry.id)}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Entry
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                      <CardDescription className="text-xs mb-3">
                        {entry.date}
                      </CardDescription>
                      <p className="text-sm line-clamp-3 text-muted-foreground">
                        {entry.content}
                      </p>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {entries.length === 0 && !isWriting && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-lg mb-2">Your journal is empty</p>
            <p className="text-sm text-muted-foreground mb-6">
              Start writing to capture your thoughts and feelings
            </p>
            <Button onClick={() => setIsWriting(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Write Your First Entry
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
