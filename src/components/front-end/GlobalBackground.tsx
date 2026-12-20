const particles = [
  [5, 12, 3, 13, 0, 0.3],
  [12, 65, 2, 17, 2, 0.22],
  [18, 28, 3, 15, 4, 0.3],
  [23, 82, 2, 19, 1, 0.25],
  [29, 15, 2, 14, 5, 0.22],
  [34, 48, 4, 18, 3, 0.3],
  [39, 90, 2, 16, 6, 0.25],
  [44, 22, 3, 20, 2, 0.28],
  [49, 72, 2, 15, 7, 0.22],
  [54, 38, 3, 17, 4, 0.3],
  [59, 8, 2, 14, 1, 0.25],
  [64, 84, 3, 19, 5, 0.28],
  [69, 52, 2, 16, 3, 0.22],
  [74, 18, 4, 18, 6, 0.3],
  [79, 68, 2, 15, 2, 0.25],
  [84, 35, 3, 20, 7, 0.28],
  [90, 88, 2, 17, 4, 0.22],
  [95, 24, 3, 14, 1, 0.3],
  [8, 43, 2, 18, 8, 0.25],
  [16, 92, 3, 16, 3, 0.28],
  [26, 55, 2, 19, 6, 0.22],
  [36, 5, 3, 15, 2, 0.3],
  [46, 62, 2, 17, 5, 0.25],
  [56, 94, 3, 20, 1, 0.28],
  [66, 29, 2, 14, 7, 0.22],
  [76, 76, 3, 18, 4, 0.3],
  [86, 10, 2, 16, 2, 0.25],
  [93, 57, 3, 19, 6, 0.28],
  [31, 35, 2, 15, 9, 0.22],
  [61, 58, 3, 17, 8, 0.3],
  [72, 95, 2, 20, 3, 0.25],
  [2, 78, 3, 16, 5, 0.28],
] as const;

export default function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#142318]/35 blur-[140px]" />

      <div className="absolute right-[5%] top-[18%] h-[520px] w-[520px] rounded-full bg-[#8BEA79]/[0.045] blur-[130px]" />

      <div className="absolute bottom-[-15%] left-[30%] h-[450px] w-[450px] rounded-full bg-[#8BEA79]/[0.025] blur-[140px]" />

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {particles.map(
          ([x, y, size, duration, delay, opacity], index) => (
            <span
              key={index}
              className="global-particle"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDuration: `${duration}s`,
                animationDelay: `-${delay}s`,
              }}
            />
          )
        )}
      </div>
    </div>
  );
}