/** Fixed ambient backdrop: faint grid + two slowly drifting glow orbs. */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="orb orb-indigo -left-[20vh] -top-[30vh] h-[95vh] w-[95vh]" />
      <div className="orb orb-cyan -bottom-[40vh] -right-[20vh] h-[105vh] w-[105vh]" />
    </div>
  );
}
