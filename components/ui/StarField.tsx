'use client'

const STAR_COUNT = 42

const stars = Array.from({ length: STAR_COUNT }, (_, i) => {
  const seed = (i * 7 + 13) % 100
  return {
    id: i,
    left: `${(seed * 3.7 + i * 2.3) % 100}%`,
    top: `${(seed * 2.1 + i * 1.9) % 100}%`,
    size: 1 + (seed % 3),
    opacity: 0.3 + (seed % 8) * 0.1,
    delay: ((seed * 0.09 + i * 0.19) % 8).toFixed(1),
    duration: (3 + (seed % 6)).toFixed(1),
  }
})

export function StarField() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] hidden dark:block"
      aria-hidden="true"
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            ['--star-opacity' as string]: star.opacity,
            ['--star-delay' as string]: `${star.delay}s`,
            ['--star-duration' as string]: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
