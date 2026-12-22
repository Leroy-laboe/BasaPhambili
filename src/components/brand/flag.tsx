/** Zimbabwe flag, simplified for small sizes. */
export function ZimbabweFlag({ className }: { className?: string }) {
  const stripes = ["#006400", "#FFD200", "#D40000", "#000000", "#D40000", "#FFD200", "#006400"];
  return (
    <svg viewBox="0 0 42 21" className={className} role="img" aria-label="Flag of Zimbabwe">
      {stripes.map((fill, i) => (
        <rect key={i} y={i * 3} width="42" height="3.05" fill={fill} />
      ))}
      <path d="M0 0L17 10.500L0 21Z" fill="#fff" stroke="#000" strokeWidth=".7" />
      <path
        d="M6 5.700l1.150 3.300 3.500.05-2.800 2.100 1 3.350L6 12.500l-2.850 2 1-3.350-2.800-2.100 3.500-.05Z"
        fill="#D40000"
      />
      <path d="M5 13.800h2.400l-.3-2.200c.6-1.100.3-2.300-.7-2.900l-.9-.9-.7.500.5.600c-.8 1-.8 2.100-.1 3Z" fill="#FFD200" />
    </svg>
  );
}
