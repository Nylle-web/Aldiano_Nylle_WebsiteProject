const bubbles = ['one', 'two', 'three', 'four', 'five', 'six']

export default function GlassBubbles() {
  return (
    <div className="glass-bubbles" aria-hidden="true">
      {bubbles.map((bubble) => <span className={`glass-bubble glass-bubble-${bubble}`} key={bubble} />)}
    </div>
  )
}
