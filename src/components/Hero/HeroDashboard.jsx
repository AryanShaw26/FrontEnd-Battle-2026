const HeroDashboard = () => {
  return (
    <div className="relative flex justify-center items-center lg:-mt-8">
      {/* Floating Revenue Card */}

      <div className="absolute -top-8 -left-10 bg-white rounded-2xl shadow-2xl px-5 py-4 border border-gray-100 animate-bounce duration-[5000ms]">
        <p className="text-xs text-gray-500">Revenue</p>

        <h3 className="text-2xl font-bold text-primary">+38%</h3>
      </div>

      {/* Floating AI Card */}

      <div className="absolute top-10 -right-8 bg-primary text-white rounded-2xl shadow-2xl px-5 py-4">
        <p className="text-xs opacity-80">AI Score</p>

        <h3 className="text-2xl font-bold">98%</h3>
      </div>

      {/* Floating Users */}

      <div className="absolute -bottom-8 left-10 bg-secondary rounded-2xl shadow-xl px-5 py-4">
        <p className="text-xs">Active Users</p>

        <h3 className="text-2xl font-bold">18.2K</h3>
      </div>

      {/* Dashboard */}

      <div className="relative w-full max-w-[560px] rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.18)] p-8">
        {/* Header */}

        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-sm text-gray-500">AI Dashboard</p>

            <h2 className="text-2xl font-bold">Automation Center</h2>
          </div>

          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>

            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>

            <span className="w-3 h-3 rounded-full bg-green-400"></span>
          </div>
        </div>

        {/* Chart */}

        <div className="bg-light rounded-2xl p-5 mb-8">
          <div className="flex justify-between mb-4">
            <span className="font-semibold">AI Performance</span>

            <span className="font-bold text-primary">98%</span>
          </div>

          <svg viewBox="0 0 400 180" className="w-full h-40">
            <defs>
              <linearGradient id="line">
                <stop offset="0%" stopColor="#114C5A" />

                <stop offset="100%" stopColor="#FFC801" />
              </linearGradient>
            </defs>

            <polyline
              fill="none"
              stroke="url(#line)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="
              10,140
              60,110
              110,120
              160,70
              210,90
              260,45
              310,55
              390,20
              "
            />
          </svg>
        </div>

        {/* Metrics */}

        <div className="grid grid-cols-2 gap-5 mb-8">
          <div className="bg-mint rounded-2xl p-5">
            <p className="text-sm text-gray-500">Tasks</p>

            <h3 className="text-3xl font-bold">12.4K</h3>
          </div>

          <div className="bg-light rounded-2xl p-5">
            <p className="text-sm text-gray-500">Accuracy</p>

            <h3 className="text-3xl font-bold">99.2%</h3>
          </div>
        </div>

        {/* Progress */}

        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span>Workflow Progress</span>

            <span className="font-bold text-primary">95%</span>
          </div>

          <div className="h-3 rounded-full bg-gray-200">
            <div className="h-3 rounded-full bg-primary w-[95%]"></div>
          </div>
        </div>

        {/* Activity */}

        <div className="bg-primary rounded-2xl p-6 text-white">
          <h3 className="font-bold mb-5">Live Activity</h3>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Workflow Generated</span>

              <span>✓</span>
            </div>

            <div className="flex justify-between">
              <span>AI Analysis</span>

              <span>Running</span>
            </div>

            <div className="flex justify-between">
              <span>Security Scan</span>

              <span>Passed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDashboard;
