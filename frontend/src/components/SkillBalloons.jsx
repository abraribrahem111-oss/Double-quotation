import { topics } from '../data/topics.js'

const colors = ['#ffc933', '#ef4b4b', '#6cb8ff', '#ffffff']
const FLOOR = 300

// Each balloon is one topic: the higher it floats, the stronger the skill.
function SkillBalloons() {
  return (
    <figure>
      <svg
        viewBox="0 0 460 310"
        className="w-full"
        role="img"
        aria-label="Example skill profile: one balloon per topic, higher means stronger"
      >
        {topics.map((topic, i) => {
          const x = 30 + i * 40
          const y = 250 - topic.sample * 2.3
          const color = colors[i % colors.length]
          return (
            <g key={topic.name}>
              <title>{`${topic.name}: ${topic.sample}/100`}</title>
              <path
                d={`M${x} ${y + 22} Q${x + 7} ${(y + FLOOR) / 2} ${x} ${FLOOR}`}
                stroke="#ffffff"
                strokeOpacity="0.35"
                fill="none"
              />
              <ellipse cx={x} cy={y} rx="15" ry="19" fill={color} />
              <path d={`M${x - 4} ${y + 24} L${x} ${y + 18} L${x + 4} ${y + 24} Z`} fill={color} />
            </g>
          )
        })}
        <line x1="10" x2="450" y1={FLOOR} y2={FLOOR} stroke="#ffffff" strokeOpacity="0.5" />
      </svg>
      <figcaption className="mt-4 text-sm text-white/75">
        Example profile. One balloon per topic, from Programming Fundamentals to Dynamic
        Programming. The higher it floats, the stronger the skill.
      </figcaption>
    </figure>
  )
}

export default SkillBalloons
