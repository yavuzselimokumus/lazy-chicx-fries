type Platform = "Instagram" | "TikTok" | "X";

const paths: Record<Platform, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
  TikTok: (
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  ),
  X: (
    <path d="M4 4l16 16M20 4L4 20" />
  ),
};

export function SocialIcon({ platform, className = "h-4 w-4" }: { platform: string; className?: string }) {
  const key = (platform as Platform) in paths ? (platform as Platform) : "Instagram";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[key]}
    </svg>
  );
}
