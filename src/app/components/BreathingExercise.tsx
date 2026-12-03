import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Wind, Play, Pause, RotateCcw } from "lucide-react";

type Phase = "inhale" | "hold" | "exhale" | "rest";

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  pattern: { phase: Phase; duration: number; label: string }[];
  color: string;
}

export function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern | null>(null);

  const patterns: BreathingPattern[] = [
    {
      id: "478",
      name: "4-7-8 Breathing",
      description: "Calming technique to reduce anxiety and help with sleep",
      color: "#9fb8d3",
      pattern: [
        { phase: "inhale", duration: 4, label: "Breathe in" },
        { phase: "hold", duration: 7, label: "Hold" },
        { phase: "exhale", duration: 8, label: "Breathe out" },
      ],
    },
    {
      id: "box",
      name: "Box Breathing",
      description: "Used by athletes and military for focus and stress relief",
      color: "#b8d4c2",
      pattern: [
        { phase: "inhale", duration: 4, label: "Breathe in" },
        { phase: "hold", duration: 4, label: "Hold" },
        { phase: "exhale", duration: 4, label: "Breathe out" },
        { phase: "rest", duration: 4, label: "Hold" },
      ],
    },
    {
      id: "calm",
      name: "Calm Breathing",
      description: "Simple, gentle pattern for quick relaxation",
      color: "#d4b8d8",
      pattern: [
        { phase: "inhale", duration: 4, label: "Breathe in" },
        { phase: "exhale", duration: 6, label: "Breathe out" },
      ],
    },
  ];

  useEffect(() => {
    if (!isActive || !selectedPattern) return;

    const currentPhase = selectedPattern.pattern[currentPhaseIndex];
    
    if (timeLeft === 0) {
      setTimeLeft(currentPhase.duration);
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Move to next phase
          const nextIndex = (currentPhaseIndex + 1) % selectedPattern.pattern.length;
          setCurrentPhaseIndex(nextIndex);
          
          // If we completed a full cycle
          if (nextIndex === 0) {
            setCyclesCompleted((prev) => prev + 1);
          }
          
          return selectedPattern.pattern[nextIndex].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, currentPhaseIndex, timeLeft, selectedPattern]);

  const startExercise = (pattern: BreathingPattern) => {
    setSelectedPattern(pattern);
    setCurrentPhaseIndex(0);
    setTimeLeft(pattern.pattern[0].duration);
    setCyclesCompleted(0);
    setIsActive(true);
  };

  const togglePause = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setIsActive(false);
    setCurrentPhaseIndex(0);
    setTimeLeft(0);
    setCyclesCompleted(0);
    setSelectedPattern(null);
  };

  const getCircleScale = () => {
    if (!selectedPattern) return 1;
    const currentPhase = selectedPattern.pattern[currentPhaseIndex].phase;
    if (currentPhase === "inhale") return 1.5;
    if (currentPhase === "exhale") return 0.7;
    return 1;
  };

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {!selectedPattern ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-primary" />
                  Choose a Breathing Pattern
                </CardTitle>
                <CardDescription>
                  Select an exercise that feels right for you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {patterns.map((pattern) => (
                    <Card
                      key={pattern.id}
                      className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-primary"
                      onClick={() => startExercise(pattern)}
                    >
                      <CardHeader>
                        <div
                          className="w-12 h-12 rounded-full mb-3"
                          style={{ backgroundColor: pattern.color }}
                        />
                        <CardTitle className="text-lg">{pattern.name}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed">
                          {pattern.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="ghost" className="w-full">
                          <Play className="w-4 h-4 mr-2" />
                          Start Exercise
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <Card className="overflow-hidden">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{selectedPattern.name}</CardTitle>
                <CardDescription>
                  Cycles completed: {cyclesCompleted}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                {/* Breathing Circle */}
                <div className="relative w-full max-w-md aspect-square flex items-center justify-center mb-8">
                  <motion.div
                    className="absolute rounded-full"
                    style={{
                      backgroundColor: selectedPattern.color,
                      width: "200px",
                      height: "200px",
                    }}
                    animate={{
                      scale: getCircleScale(),
                    }}
                    transition={{
                      duration: selectedPattern.pattern[currentPhaseIndex].duration,
                      ease: "easeInOut",
                    }}
                  />
                  
                  <div className="relative z-10 text-center">
                    <motion.div
                      key={currentPhaseIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-white"
                    >
                      <p className="text-3xl mb-2">
                        {selectedPattern.pattern[currentPhaseIndex].label}
                      </p>
                      <p className="text-6xl">
                        {timeLeft}
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* Instructions */}
                <div className="text-center mb-6 max-w-md">
                  <p className="text-muted-foreground">
                    {selectedPattern.pattern[currentPhaseIndex].phase === "inhale" &&
                      "Take a slow, deep breath in through your nose..."}
                    {selectedPattern.pattern[currentPhaseIndex].phase === "hold" &&
                      "Hold your breath gently..."}
                    {selectedPattern.pattern[currentPhaseIndex].phase === "exhale" &&
                      "Slowly release your breath through your mouth..."}
                    {selectedPattern.pattern[currentPhaseIndex].phase === "rest" &&
                      "Rest and prepare for the next breath..."}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    onClick={togglePause}
                    variant={isActive ? "secondary" : "default"}
                  >
                    {isActive ? (
                      <>
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" />
                        Resume
                      </>
                    )}
                  </Button>
                  <Button size="lg" variant="outline" onClick={reset}>
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Reset
                  </Button>
                </div>

                {/* Pattern Info */}
                <div className="mt-8 p-4 rounded-lg bg-muted/50 w-full max-w-md">
                  <p className="text-sm text-center text-muted-foreground">
                    Pattern: {selectedPattern.pattern.map(p => p.duration).join("-")} seconds
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tips Section */}
      {!selectedPattern && (
        <Card>
          <CardHeader>
            <CardTitle>Tips for Breathing Exercises</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Find a quiet, comfortable place where you won't be disturbed</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Sit or lie down in a relaxed position</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Focus on the sensation of breathing - the air moving in and out</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Don't worry if your mind wanders - gently bring your focus back</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Practice for at least 3-5 cycles for best results</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
