import { frameStyle, mono, useSteps } from "./useSteps";

const NAMES = ["Detected", "Confirmed by staff", "Sent to field team", "Fixed"];

/** AI City-Monitoring: a camera spots a pothole, a box is drawn, and the issue moves through to fixed. */
export const IllCity = () => {
  const { ref, step } = useSteps(900, 6);
  const s = step % 9;
  const fixed = s >= 5;
  const boxOp = s >= 1 && !fixed ? 1 : 0;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: a street camera spots a pothole, a detection box is drawn around it, and the issue moves from detected to confirmed, sent to the field team, and fixed"
      style={frameStyle("#1B1B1A", "#F3F1EC")}
    >
      {/* Mock screen: decorative; the role="img" label describes it. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            left: "5cqw",
            top: "6cqw",
            width: "58cqw",
            height: "50cqw",
            borderRadius: "1.6cqw",
            overflow: "hidden",
            background: "#2A2C2B",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: "18cqw",
              background: "#3A3D3B",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "32cqw",
              background: "#4A4C49",
              clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "49.4%",
              bottom: 0,
              width: "1.2%",
              height: "32cqw",
              background:
                "repeating-linear-gradient(#E9E2C9 0 3cqw, transparent 3cqw 6cqw)",
              clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "22cqw",
              top: "33cqw",
              width: "11cqw",
              height: "4.2cqw",
              borderRadius: "50%",
              background: "#232423",
              boxShadow: "inset 0 0.6cqw 0.8cqw rgba(0,0,0,0.6)",
              opacity: fixed ? 0.15 : 1,
              transition: "opacity 500ms ease",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "20.5cqw",
              top: "30.6cqw",
              width: "14cqw",
              height: "9cqw",
              border: "0.4cqw solid #FFC94A",
              borderRadius: "0.6cqw",
              opacity: boxOp,
              transform: `scale(${s >= 1 ? 1 : 1.15})`,
              transition: "opacity 300ms ease, transform 300ms ease",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "20.5cqw",
              top: "26.6cqw",
              padding: "0.4cqw 1cqw",
              background: "#FFC94A",
              color: "#141414",
              fontFamily: mono,
              fontSize: "1.7cqw",
              borderRadius: "0.4cqw",
              opacity: boxOp,
              transition: "opacity 300ms ease",
            }}
          >
            pothole
          </span>
          <span
            style={{
              position: "absolute",
              left: "1.6cqw",
              top: "1.4cqw",
              fontFamily: mono,
              fontSize: "1.6cqw",
              color: "#E8E5DD",
            }}
          >
            <span style={{ color: "#D9534F", opacity: s % 2 ? 1 : 0.3 }}>
              ●
            </span>{" "}
            cam-07 · live
          </span>
          <span
            style={{
              position: "absolute",
              right: "1.6cqw",
              top: "1.4cqw",
              fontFamily: mono,
              fontSize: "1.5cqw",
              color: "#A3A39C",
            }}
          >
            edge device
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            right: "5cqw",
            top: "6cqw",
            width: "26cqw",
            display: "flex",
            flexDirection: "column",
            gap: "1.6cqw",
          }}
        >
          <span
            style={{ fontFamily: mono, fontSize: "1.7cqw", color: "#A3A39C" }}
          >
            issue lifecycle
          </span>
          {NAMES.map((n, i) => {
            const on = s >= 2 + i;
            const last = i === 3 && on;
            return (
              <div
                key={n}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.4cqw",
                  padding: "1.5cqw 1.8cqw",
                  borderRadius: "1.2cqw",
                  background: last ? "#2F7D4F" : on ? "#F3F1EC" : "#2A2C2B",
                  color: last ? "#FFFFFF" : on ? "#141414" : "#8A8A83",
                  transition: "background 350ms ease, color 350ms ease",
                  fontSize: "2.1cqw",
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: "1.8cqw",
                    height: "1.8cqw",
                    borderRadius: 99,
                    border: "0.3cqw solid currentColor",
                    background: on ? "currentColor" : "transparent",
                    boxSizing: "border-box",
                  }}
                />
                {n}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
