/** Fixed ambient backdrop: faint grid + two slowly drifting glow orbs. */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="orb orb-indigo -left-[10vw] -top-[15vh] h-[55vh] w-[55vh]" />
      <div className="orb orb-cyan -bottom-[20vh] -right-[10vw] h-[60vh] w-[60vh]" />
    </div>
  );
}
