import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProfileSection from "@/components/ProfileSection";
import PhilosophySection from "@/components/PhilosophySection";
import StatisticsSection from "@/components/StatisticsSection";
import LeadershipSection from "@/components/LeadershipSection";
import ProgramsSection from "@/components/ProgramsSection";
import AspirationsSection from "@/components/AspirationsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral">
      <Navbar />
      <Hero />
      <ProfileSection />
      <PhilosophySection />
      <StatisticsSection />
      <LeadershipSection />
      <ProgramsSection />
      <AspirationsSection />
      <Footer />
    </main>
  );
}
