import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroDashboard from "./HeroDashboard";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center"
    >
      <HeroBackground />

      <div className="section relative z-10 grid lg:grid-cols-2 items-center gap-16 py-20">

        {/* Left Side */}
        <HeroContent />

        {/* Right Side */}
        <div className="flex justify-center lg:justify-end">
          <HeroDashboard />
        </div>

      </div>
    </section>
  );
};

export default Hero;