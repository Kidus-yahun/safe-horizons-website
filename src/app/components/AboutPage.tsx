import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Heart, Shield, Users, Eye, Mail, Lock } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function AboutPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your feedback! We'll be in touch soon.");
    setName("");
    setEmail("");
    setMessage("");
  };

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description:
        "We prioritize creating a secure, moderated environment where teens feel protected and respected.",
      color: "#9fb8d3",
    },
    {
      icon: Heart,
      title: "Compassion",
      description:
        "Every person's mental health journey is unique and valid. We approach all content with empathy and understanding.",
      color: "#b8d4c2",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Mental health challenges can feel isolating. We build connections and foster peer support.",
      color: "#d4b8d8",
    },
    {
      icon: Eye,
      title: "Accessibility",
      description:
        "Mental health resources should be available to everyone, free of charge and easy to access.",
      color: "#e6c8a8",
    },
  ];

  const privacyPoints = [
    "Your journal entries and mood data are stored locally on your device only",
    "We don't collect or share any personally identifiable information",
    "Forum posts are anonymous and use self-chosen usernames",
    "You control your data and can clear it at any time",
    "We use basic analytics to improve the site, but never track individual users",
  ];

  const safetyGuidelines = [
    "Be respectful and kind to all community members",
    "Don't share personal information (full name, address, phone number, school)",
    "Don't post content that could be harmful or triggering to others",
    "Report any concerning posts or behavior to moderators",
    "Remember that this is a support space, not a substitute for professional help",
    "If you see someone in crisis, encourage them to contact a helpline",
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl mb-4">About Safe Horizons</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Building a safer, more supportive digital space for teen mental wellness
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <Card className="bg-gradient-to-br from-[#b4c7e7] to-[#c8dbbe] border-none text-white">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl mb-4">Our Mission</CardTitle>
              <CardDescription className="text-lg text-white/90 max-w-3xl mx-auto">
                Safe Horizons exists to provide teenagers with accessible, judgment-free
                mental health resources and a supportive community. We believe that every
                teen deserves tools to understand and care for their mental well-being, and
                that no one should feel alone in their struggles.
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl text-center mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: value.color }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <CardTitle className="text-xl mb-2">{value.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {value.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Privacy Policy */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-6 h-6 text-primary" />
                <CardTitle className="text-2xl">Privacy & Data Protection</CardTitle>
              </div>
              <CardDescription className="text-base">
                Your privacy is paramount. Here's how we protect your information:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {privacyPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-primary text-xl flex-shrink-0">✓</span>
                    <span className="text-base">{point}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  <strong>Important:</strong> Safe Horizons is designed for educational and
                  supportive purposes. It is not intended to collect personally identifiable
                  information (PII) or sensitive data. Please do not share personal details
                  like your full name, address, or other identifying information.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Safety Guidelines */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-6 h-6 text-primary" />
                <CardTitle className="text-2xl">Community Safety Guidelines</CardTitle>
              </div>
              <CardDescription className="text-base">
                Help us maintain a safe, supportive environment for everyone
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {safetyGuidelines.map((guideline, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-primary text-xl">•</span>
                    <span className="text-base">{guideline}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader className="text-center">
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Get in Touch</CardTitle>
              <CardDescription className="text-base">
                Have feedback, questions, or suggestions? We'd love to hear from you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                <div>
                  <label className="text-sm mb-2 block">Name (optional)</label>
                  <Input
                    placeholder="Your name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm mb-2 block">Email (optional)</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm mb-2 block">Message</label>
                  <Textarea
                    placeholder="Share your thoughts, feedback, or questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={6}
                    className="resize-none"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                <strong>Disclaimer:</strong> Safe Horizons is not a substitute for
                professional mental health care. If you're experiencing a mental health
                crisis, please contact a crisis helpline or seek help from a qualified
                mental health professional.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
