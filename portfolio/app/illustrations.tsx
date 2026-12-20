export function Illustration({ id }: { id: string }) {
  if (id === "field")
    return (
      <svg
        aria-hidden="true"
        className="illustration"
        viewBox="0 0 500 170"
        fill="none"
      >
        <defs>
          <pattern
            id="street"
            width="66"
            height="54"
            patternTransform="rotate(-24)"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0H66V54H0ZM16 0V54M16 32H66"
              stroke="#a0d4e4"
              strokeOpacity=".17"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="500" height="170" fill="url(#street)" />
        <path
          d="M-10 150 Q130 158 220 40 T530 80"
          stroke="#39769a"
          strokeWidth="15"
          opacity=".5"
        />
        <path
          d="M83 125L200 72L233 126L370 64"
          stroke="#9be9d7"
          strokeWidth="4"
          strokeDasharray="6 5"
        />
        {[
          [83, 125],
          [370, 64],
        ].map(([x, y]) => (
          <g key={x} transform={"translate(" + x + "," + y + ")"}>
            <circle r="30" fill="#5edcca" opacity=".15" />
            <circle r="9" fill="#5fe5d1" stroke="#c2fff6" strokeWidth="3" />
          </g>
        ))}
      </svg>
    );
  return (
    <svg
      aria-hidden="true"
      className="illustration"
      viewBox="0 0 500 170"
      fill="none"
    >
      {Array.from({ length: 30 }, (_, i) => (
        <path
          key={i}
          d={
            "M0 " +
            (124 - i * 2) +
            " C110 " +
            (182 - i * 4) +
            " 130 " +
            (-74 + i * 7) +
            " 246 82 S375 " +
            (160 - i * 6) +
            " 500 " +
            (20 + i * 4)
          }
          stroke={i % 4 ? "#a399ff" : "#eeeaff"}
          strokeOpacity=".7"
        />
      ))}
    </svg>
  );
}
