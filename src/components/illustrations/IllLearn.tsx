import { frameStyle, mono, useSteps } from "./useSteps";

const SRC = [
  { t: "function grade(a, b) {", c: "#FFC94A" },
  { t: "  const sum = a + b;", c: "#E8E5DD" },
  { t: "  return sum;", c: "#E8E5DD" },
  { t: "}", c: "#FFC94A" },
  { t: "grade(2, 3);", c: "#9FD3B4" },
];
const dot = {
  width: "1.3cqw",
  height: "1.3cqw",
  borderRadius: 99,
  background: "#4A4A45",
} as const;

/** Learning & Testing Platform: code is typed into an editor, then test cases pass one by one. */
export const IllLearn = () => {
  // Reduced motion shows step 9: all code typed and all three tests passed (the design froze at 7, mid-way).
  const { ref, step } = useSteps(850, 9);
  const s = step % 10;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: code is typed into an editor, then test cases pass one by one during a proctored exam"
      style={frameStyle("#ECE9E1")}
    >
      {/* Mock screen: decorative; the role="img" label describes it. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            inset: "7cqw 5cqw 7cqw 5cqw",
            display: "flex",
            gap: "2.4cqw",
          }}
        >
          <div
            style={{
              flex: 1.6,
              background: "#141414",
              borderRadius: "1.4cqw",
              padding: "2.4cqw",
              display: "flex",
              flexDirection: "column",
              gap: "1.4cqw",
              boxShadow: "0 1.4cqw 3cqw rgba(20,20,20,0.18)",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.9cqw" }}
            >
              <span style={dot} />
              <span style={dot} />
              <span style={dot} />
              <span
                style={{
                  marginLeft: "1.4cqw",
                  fontFamily: mono,
                  fontSize: "1.9cqw",
                  color: "#A3A39C",
                }}
              >
                solution.js
              </span>
            </div>
            <div
              style={{
                fontFamily: mono,
                fontSize: "2.3cqw",
                lineHeight: 1.75,
                color: "#E8E5DD",
                flex: 1,
              }}
            >
              {SRC.map((l, i) => (
                <div
                  key={i}
                  style={{
                    opacity: s > i ? 1 : 0.08,
                    transition: "opacity 300ms ease",
                    whiteSpace: "pre",
                  }}
                >
                  <span style={{ color: "#6E6E68", marginRight: "2cqw" }}>
                    {i + 1}
                  </span>
                  <span style={{ color: l.c }}>{l.t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: "2cqw",
                  padding: "0.9cqw 2.2cqw",
                  borderRadius: 99,
                  background: s === 5 ? "#FFFFFF" : "#FFC94A",
                  color: "#141414",
                  transition: "background 250ms ease",
                }}
              >
                run ▸
              </span>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "1.6cqw",
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "1.4cqw",
                padding: "1.8cqw 2cqw",
                display: "flex",
                alignItems: "center",
                gap: "1.2cqw",
                fontSize: "2cqw",
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  width: "1.5cqw",
                  height: "1.5cqw",
                  borderRadius: 99,
                  background: "#D9534F",
                  opacity: s % 2 ? 1 : 0.35,
                  transition: "opacity 600ms ease",
                }}
              />
              proctored · live
            </div>
            <div
              style={{
                flex: 1,
                background: "#FFFFFF",
                borderRadius: "1.4cqw",
                padding: "2cqw",
                display: "flex",
                flexDirection: "column",
                gap: "1.4cqw",
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontSize: "1.8cqw",
                  color: "#5B5B57",
                }}
              >
                test cases
              </span>
              {["case 1", "case 2", "case 3"].map((name, i) => {
                const pass = s >= 6 + i;
                return (
                  <div
                    key={name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "1.2cqw 1.4cqw",
                      borderRadius: "1cqw",
                      background: pass ? "#E3F1E8" : "#F3F1EC",
                      transition: "background 300ms ease",
                      fontSize: "2.1cqw",
                    }}
                  >
                    <span>{name}</span>
                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: "1.9cqw",
                        color: pass ? "#2F7D4F" : "#8A8A83",
                      }}
                    >
                      {pass ? "passed ✓" : "waiting"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
