import { frameStyle, useSteps } from "./useSteps";

const QUERY = "road widening";
const TIMES = ["2:41", "37:42", "47:14", "1:06:25"];
const ease = "cubic-bezier(.2,.8,.2,1)";
const chip = {
  fontSize: "1.6cqw",
  padding: "0.5cqw 1.2cqw",
  border: "1px solid #D9DDDA",
  borderRadius: 99,
  background: "#FFFFFF",
} as const;

/** AI Archive: a question is typed, the search box moves up, an AI summary and a timestamped video result appear. */
export const IllArchive = () => {
  const { ref, step } = useSteps(300, 30);
  const s = step % 40;
  const typed = Math.max(0, Math.min(QUERY.length, s - 3));
  const up = s >= 19;
  const lit = s >= 29 ? 1 : -1;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: on the archive's search page a question is typed into the centred search box, the box moves to the top, and an AI summary and a video result with timestamps appear"
      style={frameStyle("#F8F9F8", "#1D1F1E")}
    >
      {/* Mock screen: decorative; the role="img" label describes it. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "9cqw",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.6cqw",
            opacity: up ? 0 : 1,
            transform: `translateY(${up ? "-3cqw" : "0"})`,
            transition: "opacity 400ms ease, transform 500ms ease",
          }}
        >
          <span
            style={{
              fontSize: "1.5cqw",
              letterSpacing: "0.18em",
              color: "#7A817D",
            }}
          >
            DIGITAL LIBRARY · SEARCH
          </span>
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "3.8cqw",
              color: "#1D1F1E",
            }}
          >
            Explore the Assembly's{" "}
            <i style={{ color: "#0B6E4F" }}>legislative business</i>.
          </span>
          <span style={{ fontSize: "1.7cqw", color: "#7A817D" }}>
            Proceedings, bills, questions and committee reports
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: up ? "5cqw" : "14cqw",
            right: up ? "5cqw" : "14cqw",
            top: up ? "4cqw" : "24cqw",
            transition: `top 600ms ${ease}, left 600ms ${ease}, right 600ms ${ease}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.6cqw",
              background: "#FFFFFF",
              border: `1px solid ${typed && !up ? "#0B6E4F" : "#D9DDDA"}`,
              borderRadius: "1.4cqw",
              padding: "1.2cqw 1.2cqw 1.2cqw 2.4cqw",
              boxShadow: "0 0.6cqw 1.6cqw rgba(20,30,25,0.07)",
              transition: "border-color 300ms ease",
            }}
          >
            <span
              style={{
                flex: 1,
                fontSize: "2.3cqw",
                color: typed ? "#1D1F1E" : "#9AA19D",
              }}
            >
              {typed ? QUERY.slice(0, typed) : "Ask about the Assembly…"}
              <span style={{ opacity: !up && s % 2 ? 1 : 0, color: "#0B6E4F" }}>
                |
              </span>
            </span>
            <span
              style={{
                width: "4.2cqw",
                height: "4.2cqw",
                borderRadius: 99,
                background: "#0B6E4F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${s === 18 ? 0.85 : 1})`,
                transition: "transform 200ms ease",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                aria-hidden="true"
                style={{ width: "2cqw", height: "2cqw" }}
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20 20l-4-4" />
              </svg>
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: "5cqw",
            right: "5cqw",
            top: "12cqw",
            bottom: "3cqw",
            display: "flex",
            flexDirection: "column",
            gap: "1.6cqw",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "2.4cqw",
              fontSize: "1.8cqw",
              color: "#5F6662",
              borderBottom: "1px solid #E3E6E4",
              paddingBottom: "1cqw",
              opacity: s >= 21 ? 1 : 0,
              transition: "opacity 400ms ease",
            }}
          >
            <span style={{ color: "#2B2E86", fontWeight: 600 }}>All</span>
            <span>Videos</span>
            <span
              style={{
                marginLeft: "auto",
                padding: "0.3cqw 1.4cqw",
                borderRadius: 99,
                background: "#E3F1EA",
                color: "#0B6E4F",
                fontWeight: 500,
              }}
            >
              Search Assist
            </span>
          </div>
          <div
            style={{
              background: "#F0F2F1",
              borderRadius: "1.4cqw",
              padding: "1.8cqw 2.2cqw",
              display: "flex",
              flexDirection: "column",
              gap: "1.2cqw",
              opacity: s >= 23 ? 1 : 0,
              transform: `translateY(${s >= 23 ? "0" : "1.5cqw"})`,
              transition: "opacity 450ms ease, transform 450ms ease",
            }}
          >
            <span
              style={{ fontSize: "1.8cqw", fontWeight: 600, color: "#0B6E4F" }}
            >
              ✦ Search Assist
            </span>
            <span
              style={{ fontSize: "1.9cqw", lineHeight: 1.5, color: "#2F3431" }}
            >
              Members asked about widening roads in their areas, and the
              minister said the work had been approved this year.
            </span>
            <div style={{ display: "flex", gap: "1cqw" }}>
              <span style={chip}>▦ session video · 1</span>
              <span style={chip}>▦ session video · 2</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1cqw",
              opacity: s >= 26 ? 1 : 0,
              transform: `translateY(${s >= 26 ? "0" : "1.5cqw"})`,
              transition: "opacity 450ms ease, transform 450ms ease",
            }}
          >
            <span
              style={{
                fontSize: "1.5cqw",
                color: "#7A817D",
                letterSpacing: "0.02em",
              }}
            >
              VIDEO · question hour · 4 matches
            </span>
            <span
              style={{ fontSize: "2.5cqw", color: "#2B2E86", fontWeight: 500 }}
            >
              Assembly session, morning sitting
            </span>
            <div style={{ display: "flex", gap: "1cqw", flexWrap: "wrap" }}>
              {TIMES.map((t, i) => (
                <span
                  key={t}
                  style={{
                    fontSize: "1.6cqw",
                    padding: "0.5cqw 1.3cqw",
                    borderRadius: 99,
                    background: i === lit ? "#0B6E4F" : "#ECEEED",
                    color: i === lit ? "#FFFFFF" : "#2F3431",
                    transition: "background 300ms ease, color 300ms ease",
                  }}
                >
                  ◷ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
