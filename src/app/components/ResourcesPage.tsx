import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Brain, Heart, Users, Moon, Flower2, MessageCircle, BookOpen, Video } from "lucide-react";

export function ResourcesPage() {
  const [selectedType, setSelectedType] = useState<string>("all");

  const resources = [
    {
      title: "Understanding Anxiety",
      description: "Learn what anxiety is, common symptoms, and evidence-based coping strategies that can help you manage anxious feelings.",
      icon: Brain,
      color: "bg-[#9fb8d3]",
      category: "anxiety",
      type: "article",
    },
    {
      title: "Coping with Depression",
      description: "Understand depression, recognize the signs, and discover practical steps you can take to feel better.",
      icon: Heart,
      color: "bg-[#b8d4c2]",
      category: "depression",
      type: "guide",
    },
    {
      title: "Managing Stress",
      description: "Practical techniques for handling school stress, family pressure, and daily challenges in healthy ways.",
      icon: Flower2,
      color: "bg-[#d4b8d8]",
      category: "stress",
      type: "article",
    },
    {
      title: "Building Self-Esteem",
      description: "Tips for developing a positive self-image and learning to appreciate your unique strengths.",
      icon: Users,
      color: "bg-[#e6c8a8]",
      category: "self-esteem",
      type: "guide",
    },
    {
      title: "Sleep & Mental Health",
      description: "How sleep affects your mood and mental well-being, plus tips for better sleep habits.",
      icon: Moon,
      color: "bg-[#f0b4b4]",
      category: "wellness",
      type: "article",
    },
    {
      title: "Talking About Mental Health",
      description: "A guide to opening up conversations about mental health with friends, family, or trusted adults.",
      icon: MessageCircle,
      color: "bg-[#9fb8d3]",
      category: "communication",
      type: "guide",
    },
    {
      title: "Social Media & Mental Wellness",
      description: "Understanding the impact of social media on mental health and how to create healthier digital habits.",
      icon: Users,
      color: "bg-[#b8d4c2]",
      category: "wellness",
      type: "article",
    },
    {
      title: "Mindfulness for Beginners",
      description: "An introduction to mindfulness practice and how it can help reduce stress and improve focus.",
      icon: Flower2,
      color: "bg-[#d4b8d8]",
      category: "mindfulness",
      type: "video",
    },
    {
      title: "Dealing with Panic Attacks",
      description: "What to do when panic strikes: grounding techniques and breathing exercises that can help.",
      icon: Brain,
      color: "bg-[#e6c8a8]",
      category: "anxiety",
      type: "guide",
    },
  ];

  const categories = [
    { id: "all", label: "All Topics" },
    { id: "anxiety", label: "Anxiety" },
    { id: "depression", label: "Depression" },
    { id: "stress", label: "Stress" },
    { id: "wellness", label: "Wellness" },
    { id: "mindfulness", label: "Mindfulness" },
  ];

  const types = [
    { id: "all", label: "All Types", icon: BookOpen },
    { id: "article", label: "Articles", icon: BookOpen },
    { id: "guide", label: "Guides", icon: MessageCircle },
    { id: "video", label: "Videos", icon: Video },
  ];

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = selectedType === "all" || resource.category === selectedType;
    return matchesCategory;
  });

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
          <h1 className="text-4xl sm:text-5xl mb-4">Mental Health Resources</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore helpful information about mental health topics that matter to you.
            Every resource here is created with teens in mind.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12"
        >
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 h-auto gap-2 bg-transparent">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  onClick={() => setSelectedType(category.id)}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Type Filters */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap gap-3 mb-12 justify-center"
        >
          {types.map((type) => {
            const Icon = type.icon;
            return (
              <Button
                key={type.id}
                variant="outline"
                className="gap-2"
                onClick={() => {/* Could add type filtering here */}}
              >
                <Icon className="w-4 h-4" />
                {type.label}
              </Button>
            );
          })}
        </motion.div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.div
                key={resource.title}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:transform-none cursor-pointer group">
                  <CardHeader>
                    <div className={`${resource.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-xl mb-2">{resource.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {resource.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full capitalize">
                        {resource.type}
                      </span>
                      <Button variant="ghost" size="sm" className="text-primary">
                        Read More →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-br from-[#b4c7e7] to-[#c8dbbe] border-none">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-white mb-2">
                Need More Support?
              </CardTitle>
              <CardDescription className="text-lg text-white/90">
                If you're experiencing a crisis or need immediate help, please reach out
                to a trusted adult or contact a helpline.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button className="bg-white text-[#7c9cbf] hover:bg-white/90">
                View Help Resources
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
