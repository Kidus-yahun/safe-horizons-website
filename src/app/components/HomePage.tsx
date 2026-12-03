import { motion } from "motion/react";
import { ArrowDownRight, ArrowRight, BookOpen, Heart, Phone, ShieldCheck, Sparkles, Users, Wind } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const quickActions = [
  { title: "Explore resources", description: "Clear, kind answers for what you're feeling.", icon: BookOpen, page: "resources", tint: "lilac" },
  { title: "Find your reset", description: "Mood check-ins and small self-care tools.", icon: Heart, page: "tools", tint: "mint" },
  { title: "You're not alone", description: "A supportive community, with moderation.", icon: Users, page: "forum", tint: "peach" },
  { title: "Get help now", description: "Reach someone who can support you today.", icon: Phone, page: "help", tint: "blue" },
];

const values = [
  { number: "01", title: "A softer place to land", description: "No judgment, no pressure to share more than you want." },
  { number: "02", title: "Made with teens in mind", description: "Helpful tools and language that feel human, not clinical." },
  { number: "03", title: "Small steps count", description: "A breath, a check-in, or asking for help all matter." },
];

const features = [
  { title: "Understanding anxiety", description: "Make sense of anxious feelings and find a few ways to steady yourself.", tag: "Read · 4 min", icon: BookOpen, tint: "lilac" },
  { title: "A five-minute breathing reset", description: "A gentle guided exercise for a busy or overwhelming moment.", tag: "Practice · 5 min", icon: Wind, tint: "mint" },
  { title: "Build a kinder routine", description: "Simple habits that help you feel a little more grounded each day.", tag: "Guide · 3 steps", icon: Sparkles, tint: "peach" },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="home-page">
      <section className="hero-wrap">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner page-container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow"><span className="eyebrow-dot" /> A little space for you</div>
            <h1>Some days, the next step is <span className="gradient-words">just being here.</span></h1>
            <p className="hero-description">Find a calm moment, explore what you're feeling, or reach out for support. Start wherever you are.</p>
            <div className="hero-actions">
              <Button size="lg" onClick={() => onNavigate("tools")} className="button-gradient">
                Find your next step <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate("help")} className="button-soft">
                I need help now
              </Button>
            </div>
            <div className="hero-reassurance"><ShieldCheck className="h-4 w-4" /> Go at your own pace. Share only what feels okay.</div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sun-halo" aria-hidden="true" />
            <div className="orbit orbit-a" aria-hidden="true" />
            <div className="orbit orbit-b" aria-hidden="true" />
            <div className="wellbeing-card">
              <div className="wellbeing-topline"><span className="wellbeing-mark"><Sparkles className="h-4 w-4" /></span><span>YOUR MOMENT</span><span className="live-dot" /></div>
              <p className="wellbeing-question">How are you<br />arriving today?</p>
              <div className="mood-options" aria-label="A few example moods">
                <span className="mood-chip mood-calm">calm</span>
                <span className="mood-chip mood-tired">tired</span>
                <span className="mood-chip mood-unsure">unsure</span>
              </div>
              <div className="wellbeing-divider" />
              <p className="wellbeing-note">Whatever you're feeling,<br /><strong>there's room for it here.</strong></p>
              <div className="card-sparkle"><Sparkles className="h-5 w-5" /></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><Heart className="h-4 w-4" /></span><span>Take it one breath<br />at a time</span></div>
            <div className="floating-note note-bottom"><span className="note-pulse" /> Your pace. Your space.</div>
          </motion.div>
        </div>
        <a href="#support" className="hero-scroll" aria-label="Scroll to support options"><span>EXPLORE</span><ArrowDownRight className="h-4 w-4" /></a>
      </section>

      <section id="support" className="support-section page-container section-space">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-kicker">A place to begin</span>
          <h2>What would feel helpful <span className="heading-accent">right now?</span></h2>
          <p>Choose a path that fits this moment. You can always change direction.</p>
        </motion.div>
        <div className="action-grid">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.title}
                type="button"
                className={`action-card action-${action.tint}`}
                onClick={() => onNavigate(action.page)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <span className="action-icon"><Icon className="h-5 w-5" /></span>
                <span className="action-text"><strong>{action.title}</strong><small>{action.description}</small></span>
                <span className="action-arrow"><ArrowRight className="h-4 w-4" /></span>
              </motion.button>
            );
          })}
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-inner page-container">
          <motion.div className="mission-intro" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <span className="section-kicker section-kicker-light">A note from us</span>
            <h2>You deserve support that feels <span>safe, kind, and real.</span></h2>
            <p>Safe Horizons is a judgment-free place to learn, pause, and find support. You don't need the perfect words or a plan. Showing up is enough.</p>
            <Button variant="outline" onClick={() => onNavigate("about")} className="mission-button">Get to know us <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </motion.div>
          <div className="values-list">
            {values.map((value, index) => (
              <motion.div key={value.number} className="value-row" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.1 }}>
                <span className="value-number">{value.number}</span><div><h3>{value.title}</h3><p>{value.description}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section page-container section-space">
        <div className="featured-heading">
          <div><span className="section-kicker">A few gentle starting points</span><h2>Small things can <span className="heading-accent">help.</span></h2></div>
          <Button variant="ghost" onClick={() => onNavigate("resources")} className="see-all">Browse resources <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </div>
        <div className="feature-grid">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} viewport={{ once: true }} transition={{ duration: 0.42, delay: index * 0.08 }}>
                <Card className={`feature-card feature-${item.tint}`}>
                  <CardHeader><div className="feature-icon"><Icon className="h-5 w-5" /></div><span className="feature-tag">{item.tag}</span><CardTitle>{item.title}</CardTitle><CardDescription>{item.description}</CardDescription></CardHeader>
                  <CardContent><button className="feature-link" type="button" onClick={() => onNavigate(item.title.includes("breathing") ? "tools" : "resources")}>Take a look <ArrowRight className="h-4 w-4" /></button></CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="breathing-wrap page-container">
        <motion.div className="breathing-banner" initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="breathing-glow" aria-hidden="true" />
          <div className="breathing-copy"><span className="section-kicker section-kicker-light">A 30-second pause</span><h2>Unclench your shoulders.<br /><span>Take one slow breath.</span></h2><p>You don't need to fix everything in this moment. Just arrive.</p></div>
          <div className="breath-orb" aria-hidden="true"><span /><span /><span /><Wind className="h-7 w-7" /></div>
          <Button onClick={() => onNavigate("tools")} className="breathing-button">Try a breathing exercise <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </motion.div>
      </section>
    </div>
  );
}
