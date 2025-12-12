import React from "react";

/**
 * AnimatedBg (Premium Dark Background)
 *
 * - Multi-layer gradient + glow blobs
 * - Smooth professional animation (CSS only)
 * - Not childish, not space-themed
 * - Inspired by modern developer portfolio trends
 *
 * The background stays fixed while content scrolls above it.
 */

export default function AnimatedBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* Layer 1: Smooth dark gradient */}
      <div className="absolute inset-0 bg-main-gradient animate-gradientShift opacity-[0.8]" />

      {/* Layer 2: top-left glow blob */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blob-1 blur-[180px] opacity-[0.35] animate-blobMove1" />

      {/* Layer 3: bottom-right glow blob */}
      <div className="absolute bottom-[-20%] right-[-15%] w-[650px] h-[650px] rounded-full bg-blob-2 blur-[200px] opacity-[0.25] animate-blobMove2" />

      {/* Layer 4: subtle top-center highlight */}
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-blob-3 blur-[200px] opacity-[0.20] animate-blobFloat" />
    </div>
  );
}
