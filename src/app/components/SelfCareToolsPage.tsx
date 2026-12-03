import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { MoodTracker } from "@/app/components/MoodTracker";
import { Journal } from "@/app/components/Journal";
import { BreathingExercise } from "@/app/components/BreathingExercise";
import { MindfulnessExercises } from "@/app/components/MindfulnessExercises";
import { Heart, BookOpen, Wind, Sparkles } from "lucide-react";

export function SelfCareToolsPage() {
  const [activeTab, setActiveTab] = useState("mood");

  const tools = [
    {
      id: "mood",
      label: "Mood Tracker",
      icon: Heart,
      description: "Track your emotions and identify patterns",
    },
    {
      id: "journal",
      label: "Journal",
      icon: BookOpen,
      description: "Express your thoughts in a safe space",
    },
    {
      id: "breathing",
      label: "Breathing",
      icon: Wind,
      description: "Calm your mind with guided exercises",
    },
    {
      id: "mindfulness",
      label: "Mindfulness",
      icon: Sparkles,
      description: "Practice being present in the moment",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl mb-4">Self-Care Tools</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Interactive tools to help you understand your emotions, practice mindfulness,
            and take care of your mental well-being.
          </p>
        </motion.div>

        {/* Tools Navigation */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Mobile: Dropdown style */}
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto gap-2 mb-8 bg-muted/50 p-2">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <TabsTrigger
                    key={tool.id}
                    value={tool.id}
                    className="flex flex-col items-center gap-2 py-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{tool.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Tool Descriptions */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center mb-8"
            >
              <p className="text-muted-foreground">
                {tools.find((t) => t.id === activeTab)?.description}
              </p>
            </motion.div>

            {/* Mood Tracker Tab */}
            <TabsContent value="mood" className="mt-0">
              <MoodTracker />
            </TabsContent>

            {/* Journal Tab */}
            <TabsContent value="journal" className="mt-0">
              <Journal />
            </TabsContent>

            {/* Breathing Exercise Tab */}
            <TabsContent value="breathing" className="mt-0">
              <BreathingExercise />
            </TabsContent>

            {/* Mindfulness Tab */}
            <TabsContent value="mindfulness" className="mt-0">
              <MindfulnessExercises />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
