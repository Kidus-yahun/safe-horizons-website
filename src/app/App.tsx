import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Toaster } from "@/app/components/ui/sonner";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { HomePage } from "@/app/components/HomePage";
import { ResourcesPage } from "@/app/components/ResourcesPage";
import { SelfCareToolsPage } from "@/app/components/SelfCareToolsPage";
import { CommunityForum } from "@/app/components/CommunityForum";
import { GetHelpPage } from "@/app/components/GetHelpPage";
import { AboutPage } from "@/app/components/AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "resources":
        return <ResourcesPage />;
      case "tools":
        return <SelfCareToolsPage />;
      case "forum":
        return <CommunityForum />;
      case "help":
        return <GetHelpPage />;
      case "about":
        return <AboutPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
        <main>{renderPage()}</main>
        <Footer />
        <Toaster />
      </div>
    </MotionConfig>
  );
}
