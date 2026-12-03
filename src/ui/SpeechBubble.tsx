interface SpeechBubbleProps {
  line: string | null;
}

export function SpeechBubble({ line }: SpeechBubbleProps) {
  if (!line) return null;
  return <div className="speech">{line}</div>;
}
