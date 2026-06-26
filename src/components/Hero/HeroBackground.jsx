const HeroBackground = () => {
  return (
    <>
      {/* Large Yellow Glow */}
      <div className="absolute top-10 left-1/3 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-secondary/25 blur-[120px]" />

      {/* Blue Glow */}
      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[120px]" />

      {/* Orange Glow */}
      <div className="absolute top-1/2 left-0 h-[250px] w-[250px] rounded-full bg-accent/20 blur-[100px]" />

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#114C5A 1px, transparent 1px),linear-gradient(90deg,#114C5A 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </>
  );
};

export default HeroBackground;