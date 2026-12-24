// De agent: getekend in SVG in de huisstijl (geen foto, geen gegenereerd beeld).
export default function AgentFiguur({
  lopen = false,
  links = false,
  draagt = false,
  koffie = false,
  wijst = false,
  maat = 44,
}: {
  lopen?: boolean;
  links?: boolean;
  draagt?: boolean;
  koffie?: boolean;
  wijst?: boolean;
  maat?: number;
}) {
  return (
    <svg
      width={maat}
      height={maat * 1.18}
      viewBox="0 0 44 52"
      aria-hidden="true"
      className={`agent-figuur ${lopen ? "is-lopen" : ""}`}
      style={{ transform: links ? "scaleX(-1)" : undefined, overflow: "visible" }}
    >
      {/* antenne */}
      <line x1="22" y1="3" x2="22" y2="9" stroke="#2A5E83" strokeWidth="2" strokeLinecap="round" />
      <circle className="agent-lampje" cx="22" cy="3" r="2.6" fill="#6EADD4" />
      <g className="agent-lijf">
        {/* hoofd */}
        <rect x="7" y="9" width="30" height="21" rx="7" fill="#4A8EBB" />
        <rect x="11" y="13.5" width="22" height="12" rx="5" fill="#0B1220" />
        <g className="agent-ogen">
          <rect x="15.5" y="17" width="4" height="5" rx="2" fill="#9FCAE3" />
          <rect x="24.5" y="17" width="4" height="5" rx="2" fill="#9FCAE3" />
        </g>
        {/* romp */}
        <rect x="12" y="31" width="20" height="11" rx="4" fill="#2A5E83" />
        {draagt && (
          <g>
            <rect x="27" y="27" width="13" height="16" rx="2" fill="#ffffff" stroke="#B8DDF2" />
            <line x1="30" y1="32" x2="37" y2="32" stroke="#9FCAE3" strokeWidth="1.4" />
            <line x1="30" y1="35.5" x2="37" y2="35.5" stroke="#9FCAE3" strokeWidth="1.4" />
            <line x1="30" y1="39" x2="34" y2="39" stroke="#9FCAE3" strokeWidth="1.4" />
          </g>
        )}
        {wijst && (
          <g className="agent-wijs">
            <rect x="29" y="32.5" width="13" height="4.2" rx="2.1" fill="#2A5E83" />
            <circle cx="42.5" cy="34.6" r="3.1" fill="#4A8EBB" />
            <rect x="43" y="33.4" width="5.5" height="2.4" rx="1.2" fill="#4A8EBB" />
          </g>
        )}
        {koffie && (
          <g>
            <path className="agent-stoom" d="M5 22c-1.5-2 1.5-3 0-5" stroke="#9FCAE3" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path className="agent-stoom agent-stoom-2" d="M9 22c-1.5-2 1.5-3 0-5" stroke="#9FCAE3" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <rect x="2" y="24" width="10" height="11" rx="2" fill="#ffffff" stroke="#B8DDF2" />
            <path d="M12 27h1.5a2 2 0 010 4H12" stroke="#B8DDF2" strokeWidth="1.4" fill="none" />
            <circle cx="7" cy="29.5" r="1.8" fill="#4A8EBB" />
          </g>
        )}
      </g>
      {/* benen */}
      <rect className="agent-been agent-been-l" x="15" y="41" width="5" height="10" rx="2.5" fill="#1D3F57" />
      <rect className="agent-been agent-been-r" x="24" y="41" width="5" height="10" rx="2.5" fill="#1D3F57" />
    </svg>
  );
}
