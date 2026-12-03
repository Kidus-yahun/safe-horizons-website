import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Sparkles, Eye, Ear, Hand, Mountain, Heart, ArrowLeft } from "lucide-react";

interface Exercise {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  duration: string;
  steps: string[];
}

export function MindfulnessExercises() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const exercises: Exercise[] = [
    {
      id: "five-senses",
      title: "5-4-3-2-1 Grounding",
      description: "Use your senses to anchor yourself in the present moment",
      icon: Eye,
      color: "#9fb8d3",
      duration: "5 minutes",
      steps: [
        "Find a comfortable position and take a few deep breaths",
        "Look around and name 5 things you can SEE",
        "Notice 4 things you can TOUCH or feel",
        "Listen for 3 things you can HEAR",
        "Identify 2 things you can SMELL",
        "Notice 1 thing you can TASTE",
        "Take a moment to appreciate being present in this moment",
      ],
    },
    {
      id: "body-scan",
      title: "Body Scan Meditation",
      description: "Check in with your body from head to toe",
      icon: Mountain,
      color: "#b8d4c2",
      duration: "10 minutes",
      steps: [
        "Lie down or sit comfortably with your eyes closed",
        "Take three deep, calming breaths",
        "Focus on the top of your head. Notice any sensations",
        "Slowly move your attention down to your face, jaw, and neck",
        "Continue to your shoulders and arms. Release any tension",
        "Scan through your chest and stomach, breathing naturally",
        "Move to your hips, legs, and down to your feet",
        "Notice your whole body and how it feels right now",
        "Take a few more breaths before gently opening your eyes",
      ],
    },
    {
      id: "mindful-observation",
      title: "Mindful Observation",
      description: "Give your full attention to a single object",
      icon: Sparkles,
      color: "#d4b8d8",
      duration: "3 minutes",
      steps: [
        "Choose an object nearby (a leaf, stone, or any small item)",
        "Hold it in your hand or place it in front of you",
        "Observe it as if you've never seen it before",
        "Notice its colors, textures, and shapes",
        "Pay attention to how it feels - weight, temperature, texture",
        "Continue observing with curiosity and without judgment",
        "When your mind wanders, gently bring focus back to the object",
      ],
    },
    {
      id: "loving-kindness",
      title: "Loving-Kindness Practice",
      description: "Send compassion to yourself and others",
      icon: Heart,
      color: "#e6c8a8",
      duration: "7 minutes",
      steps: [
        "Sit comfortably and close your eyes",
        "Think of yourself and silently say: 'May I be happy. May I be healthy. May I be safe.'",
        "Repeat this several times, letting the words sink in",
        "Think of someone you care about and send them the same wishes",
        "Think of someone neutral (like a stranger) and wish them well",
        "If you feel ready, think of someone difficult and wish them peace",
        "Finally, extend these wishes to all beings everywhere",
        "Take a moment to notice how you feel",
      ],
    },
    {
      id: "mindful-listening",
      title: "Mindful Listening",
      description: "Focus completely on the sounds around you",
      icon: Ear,
      color: "#f0b4b4",
      duration: "5 minutes",
      steps: [
        "Find a comfortable seat and close your eyes",
        "Take a few deep breaths to settle in",
        "Notice all the sounds around you without labeling them",
        "Listen to sounds far away, then sounds close by",
        "Notice the space between sounds",
        "If your mind wanders to thoughts, gently return to listening",
        "Try not to judge sounds as good or bad - just notice them",
        "When ready, slowly open your eyes",
      ],
    },
    {
      id: "mindful-touch",
      title: "Touch Awareness",
      description: "Explore the sense of touch mindfully",
      icon: Hand,
      color: "#9fb8d3",
      duration: "4 minutes",
      steps: [
        "Bring your hands together and rub them gently",
        "Notice the warmth building between your palms",
        "Feel the texture of your skin",
        "Press your palms together and notice the pressure",
        "Slowly pull your hands apart and feel the air between them",
        "Touch different objects around you - notice textures, temperature",
        "Bring awareness to how your body touches the chair or floor",
        "Take a moment to appreciate your sense of touch",
      ],
    },
  ];

  if (selectedExercise) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card>
          <CardHeader>
            <Button
              variant="ghost"
              onClick={() => setSelectedExercise(null)}
              className="w-fit mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Exercises
            </Button>
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: selectedExercise.color }}
              >
                <selectedExercise.icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-2">
                  {selectedExercise.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {selectedExercise.description} • {selectedExercise.duration}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  💡 Tip: Find a quiet space where you won't be interrupted. You can set a
                  timer if you'd like, or simply move through the steps at your own pace.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Follow these steps:</h3>
                {selectedExercise.steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                      style={{ backgroundColor: selectedExercise.color, color: "white" }}
                    >
                      {index + 1}
                    </div>
                    <p className="text-base leading-relaxed pt-1">{step}</p>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  Remember: There's no "right" way to do mindfulness. If your mind wanders,
                  that's completely normal. Simply notice it and gently bring your attention
                  back to the exercise.
                </p>
                <Button
                  onClick={() => setSelectedExercise(null)}
                  variant="outline"
                  className="w-full"
                >
                  Choose Another Exercise
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Mindfulness Exercises
          </CardTitle>
          <CardDescription>
            Simple practices to help you stay present and reduce stress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exercises.map((exercise, index) => {
              const Icon = exercise.icon;
              return (
                <motion.div
                  key={exercise.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-lg transition-all h-full group"
                    onClick={() => setSelectedExercise(exercise)}
                  >
                    <CardHeader>
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: exercise.color }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <CardTitle className="text-lg mb-2">{exercise.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {exercise.description}
                      </CardDescription>
                      <div className="pt-4">
                        <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                          {exercise.duration}
                        </span>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* What is Mindfulness Section */}
      <Card>
        <CardHeader>
          <CardTitle>What is Mindfulness?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Mindfulness is the practice of paying attention to the present moment without
            judgment. It's about noticing what's happening right now - your thoughts,
            feelings, and sensations - with curiosity and kindness.
          </p>
          <div className="space-y-3">
            <h4 className="font-medium">Benefits of Mindfulness:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Reduces stress and anxiety</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Improves focus and concentration</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Helps manage difficult emotions</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Enhances self-awareness</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Promotes better sleep</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
