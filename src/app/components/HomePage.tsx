import { motion } from "motion/react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Heart, BookOpen, Users, Phone, Sparkles } from "lucide-react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const quickActions = [
    {
      title: "Explore Resources",
      description: "Learn about mental health topics",
      icon: BookOpen,
      color: "bg-[#9fb8d3]",
      page: "resources",
    },
    {
      title: "Self-Care Tools",
      description: "Track moods & practice mindfulness",
      icon: Heart,
      color: "bg-[#b8d4c2]",
      page: "tools",
    },
    {
      title: "Community Forum",
      description: "Connect with others who understand",
      icon: Users,
      color: "bg-[#d4b8d8]",
      page: "forum",
    },
    {
      title: "Get Help Now",
      description: "Access immediate support",
      icon: Phone,
      color: "bg-[#f0b4b4]",
      page: "help",
    },
  ];

  const featuredContent = [
    {
      title: "Understanding Anxiety",
      description: "Learn about anxiety and how to manage it",
      tag: "Article",
    },
    {
      title: "5-Minute Breathing Exercise",
      description: "Quick relaxation technique for stressful moments",
      tag: "Tool",
    },
    {
      title: "Building Healthy Habits",
      description: "Small steps to improve your mental wellness",
      tag: "Guide",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-gradient-to-br from-[#b4c7e7] via-[#c8dbbe] to-[#d4b8d8] py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
              Welcome to Safe Horizons
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              A safe, supportive space for teens to explore mental health resources,
              connect with others, and prioritize self-care.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate("tools")}
                className="bg-white text-[#7c9cbf] hover:bg-white/90 shadow-lg"
              >
                Start Your Journey
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("help")}
                className="bg-white/20 text-white border-white hover:bg-white/30 backdrop-blur-sm"
              >
                I Need Help Now
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/20 rounded-full blur-3xl" />
      </motion.section>

      {/* Quick Access Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4">How Can We Support You?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose what feels right for you today. There's no wrong choice.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card
                    className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none border-2 h-full"
                    onClick={() => onNavigate(action.page)}
                  >
                    <CardHeader>
                      <div className={`${action.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <CardTitle className="text-xl">{action.title}</CardTitle>
                      <CardDescription className="text-base">
                        {action.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-[#e8f0f7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-[#7c9cbf]" />
            <h2 className="text-3xl sm:text-4xl mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Safe Horizons is here to provide a judgment-free space where teens can
              learn about mental health, access helpful tools, and connect with a
              supportive community. Your well-being matters, and you're not alone.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Safe & Anonymous",
                description: "Your privacy is our priority. Share as much or as little as you feel comfortable.",
              },
              {
                title: "Youth-Centered",
                description: "Created by and for teens, with content that speaks your language.",
              },
              {
                title: "Always Here",
                description: "Access resources and support 24/7, whenever you need it.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#e8f0f7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4">Featured Content</h2>
            <p className="text-lg text-muted-foreground">
              Explore popular resources from the community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredContent.map((content, index) => (
              <motion.div
                key={content.title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="cursor-pointer hover:shadow-lg transition-all h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {content.tag}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{content.title}</CardTitle>
                    <CardDescription className="text-base">
                      {content.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full">
                      Read More →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mindfulness Tip of the Day */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-br from-[#b4c7e7] to-[#c8dbbe] border-none shadow-xl">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl sm:text-3xl text-white mb-4">
                  ✨ Mindfulness Tip of the Day
                </CardTitle>
                <CardDescription className="text-lg text-white/90">
                  "Take three deep breaths. Notice the air filling your lungs, then gently
                  releasing. This simple act can help ground you in the present moment."
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  onClick={() => onNavigate("tools")}
                  className="bg-white text-[#7c9cbf] hover:bg-white/90"
                >
                  Try a Breathing Exercise
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
