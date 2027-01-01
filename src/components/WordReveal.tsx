type WordRevealProps = {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
};

export default function WordReveal({
  text,
  delay = 0,
  stagger = 110,
  className = '',
}: WordRevealProps) {
  const words = text.split(' ');

  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="word-mask">
          <span
            className={`animate-word-up ${className}`}
            style={{ animationDelay: `${delay + i * stagger}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  );
}
