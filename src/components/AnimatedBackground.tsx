"use client";

export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 w-screen h-[100svh] -z-10">
      <div className="animated-fluid-bg" />
      <div
        className="fixed inset-0 w-screen h-[100svh] bg-triangle-mesh bg-cover bg-no-repeat opacity-[0.28]"
        style={{ backgroundPosition: "center 24%" }}
      />
      <div className="fixed inset-0 w-screen h-[100svh] bg-dragon-grid bg-[length:48px_48px] opacity-[0.18]" />
    </div>
  );
}
