import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Phone, MessageCircle, AlertCircle, Heart, Users, BookOpen, ExternalLink } from "lucide-react";

export function GetHelpPage() {
  const helplines = [
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "24/7 free and confidential support for people in distress",
      icon: Phone,
      color: "#f0b4b4",
      available: "24/7",
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "Free, 24/7 support via text message",
      icon: MessageCircle,
      color: "#9fb8d3",
      available: "24/7",
    },
    {
      name: "Teen Line",
      number: "1-310-855-4566 or Text TEEN to 839863",
      description: "Teens helping teens, operated by trained teen counselors",
      icon: Users,
      color: "#b8d4c2",
      available: "6pm-10pm PST",
    },
    {
      name: "SAMHSA National Helpline",
      number: "1-800-662-4357",
      description: "Treatment referral and information service",
      icon: Heart,
      color: "#d4b8d8",
      available: "24/7",
    },
  ];

  const emergencySteps = [
    {
      title: "Call 911 or go to the nearest emergency room",
      description: "If you or someone you know is in immediate danger",
    },
    {
      title: "Reach out to a trusted adult",
      description: "Parent, teacher, school counselor, or family member",
    },
    {
      title: "Contact a crisis helpline",
      description: "Trained counselors are available 24/7 to help",
    },
    {
      title: "Stay with someone",
      description: "Don't be alone if you're having thoughts of self-harm",
    },
  ];

  const counselingResources = [
    {
      name: "School Counselor",
      description: "Free, confidential support available at your school",
      icon: BookOpen,
    },
    {
      name: "Psychology Today",
      description: "Find therapists in your area who specialize in teen mental health",
      icon: Users,
      link: "https://www.psychologytoday.com",
    },
    {
      name: "BetterHelp for Teens",
      description: "Online therapy platform for teenagers (with parent consent)",
      icon: MessageCircle,
      link: "https://www.betterhelp.com",
    },
  ];

  const talkingTips = [
    "Choose a good time and a private, comfortable place",
    "Be honest about what you're feeling",
    "It's okay if you don't have all the words - just start somewhere",
    "You can bring notes or show them something you've written",
    "Remember: asking for help is a sign of strength, not weakness",
    "If the first person doesn't respond well, try talking to someone else",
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
          <h1 className="text-4xl sm:text-5xl mb-4">Get Help Now</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            You don't have to face difficult times alone. Help is available, and reaching
            out is a brave first step.
          </p>
        </motion.div>

        {/* Emergency Alert */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12"
        >
          <Card className="bg-destructive/10 border-destructive/30">
            <CardContent className="flex items-start gap-4 pt-6">
              <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0" />
              <div>
                <h3 className="font-medium text-lg mb-2">In a Crisis?</h3>
                <p className="text-muted-foreground mb-4">
                  If you or someone you know is in immediate danger or having thoughts of
                  suicide, please call 911 or the National Suicide Prevention Lifeline at{" "}
                  <strong className="text-foreground">988</strong> right away.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="bg-destructive hover:bg-destructive/90" asChild>
                    <a href="tel:988">
                      <Phone className="w-5 h-5 mr-2" />
                      Call 988
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="sms:741741?body=HOME">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Text HOME to 741741
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Crisis Helplines */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl mb-6">Crisis Helplines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {helplines.map((helpline, index) => {
              const Icon = helpline.icon;
              return (
                <motion.div
                  key={helpline.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: helpline.color }}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">{helpline.name}</CardTitle>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-2xl font-bold text-primary">
                              {helpline.number}
                            </span>
                          </div>
                          <span className="text-xs px-3 py-1 bg-accent text-accent-foreground rounded-full">
                            {helpline.available}
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {helpline.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Emergency Steps */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl mb-6">What to Do in an Emergency</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {emergencySteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex gap-4 items-start p-4 rounded-lg bg-muted/50"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Counseling Resources */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl mb-6">Counseling & Therapy Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {counselingResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <Card key={resource.name} className="hover:shadow-lg transition-all">
                  <CardHeader>
                    <Icon className="w-10 h-10 text-primary mb-3" />
                    <CardTitle className="text-lg">{resource.name}</CardTitle>
                    <CardDescription className="text-base">
                      {resource.description}
                    </CardDescription>
                  </CardHeader>
                  {resource.link && (
                    <CardContent>
                      <Button variant="ghost" className="w-full gap-2" asChild>
                        <a href={resource.link} target="_blank" rel="noopener noreferrer">
                          Learn More
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        </motion.div>

        {/* How to Talk to Someone */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-[#b4c7e7]/20 to-[#c8dbbe]/20">
            <CardHeader>
              <CardTitle className="text-2xl">How to Talk to a Trusted Adult</CardTitle>
              <CardDescription className="text-base">
                It can feel scary to open up, but talking to someone you trust can make a
                huge difference. Here are some tips:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {talkingTips.map((tip, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-primary text-xl">•</span>
                    <span className="text-base">{tip}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-lg bg-primary/10">
                <p className="text-sm text-muted-foreground">
                  💡 You can start with something like: "I've been struggling with some
                  things and I could really use someone to talk to. Do you have time?"
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
