import { frameStyle, mono, useSteps } from "./useSteps";

const ROWS = [
  {
    i: "DT",
    from: "Dispatch team",
    subj: "Shipment leaves at 4 pm",
    t: "10:42",
  },
  { i: "AC", from: "Accounts", subj: "Monthly statement", t: "09:15" },
  { i: "SP", from: "Supplier", subj: "Updated price list", t: "Mon" },
];
const card = {
  background: "#FFFFFF",
  borderRadius: "1.6cqw",
  boxShadow: "0 1.4cqw 3cqw rgba(20,20,20,0.12)",
} as const;
const avatar = (bg: string) =>
  ({
    flex: "0 0 4.4cqw",
    height: "4.4cqw",
    borderRadius: 99,
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.8cqw",
    fontWeight: 600,
  }) as const;

/** Business Email & Workspace Suite: a new email arrives while DKIM, SPF and DMARC turn verified. */
export const IllMail = () => {
  const { ref, step } = useSteps(900, 6);
  const s = step % 9;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: a new email arrives in a business inbox while the domain's DKIM, SPF and DMARC checks turn verified"
      style={frameStyle("#F6E7C8")}
    >
      {/* Mock screen: decorative; the role="img" label describes it. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            ...card,
            position: "absolute",
            left: "5cqw",
            top: "7cqw",
            width: "54cqw",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "2cqw 2.4cqw",
              borderBottom: "1px solid #EEEAE0",
              fontSize: "2.1cqw",
              fontWeight: 600,
            }}
          >
            <span>Inbox</span>
            <span style={{ fontWeight: 400, color: "#8A8A83" }}>
              you@yourshop.in
            </span>
          </div>
          <div
            style={{
              height: s >= 4 ? "8.2cqw" : "0cqw",
              opacity: s >= 4 ? 1 : 0,
              overflow: "hidden",
              transition: "height 450ms ease, opacity 450ms ease",
              background: "#FFF8E6",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "1.6cqw",
                alignItems: "center",
                padding: "1.8cqw 2.4cqw",
              }}
            >
              <span style={avatar("#FFC94A")}>OR</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    fontSize: "2.1cqw",
                    fontWeight: 600,
                  }}
                >
                  New order
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "1.9cqw",
                    color: "#5B5B57",
                  }}
                >
                  Invoice attached, please confirm
                </span>
              </span>
              <span style={{ fontSize: "1.7cqw", color: "#8A5A00" }}>now</span>
            </div>
          </div>
          {ROWS.map((r) => (
            <div
              key={r.i}
              style={{
                display: "flex",
                gap: "1.6cqw",
                alignItems: "center",
                padding: "1.8cqw 2.4cqw",
                borderTop: "1px solid #F1EEE6",
              }}
            >
              <span style={avatar("#ECE9E1")}>{r.i}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    fontSize: "2.1cqw",
                    fontWeight: 500,
                  }}
                >
                  {r.from}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "1.9cqw",
                    color: "#5B5B57",
                  }}
                >
                  {r.subj}
                </span>
              </span>
              <span style={{ fontSize: "1.7cqw", color: "#8A8A83" }}>
                {r.t}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            ...card,
            position: "absolute",
            right: "5cqw",
            top: "11cqw",
            width: "30cqw",
            padding: "2.2cqw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "1.2cqw",
          }}
        >
          <span style={{ fontSize: "1.7cqw", color: "#8A8A83" }}>Domain</span>
          <span
            style={{
              fontSize: "2.3cqw",
              fontWeight: 600,
              marginBottom: "0.6cqw",
            }}
          >
            yourshop.in
          </span>
          {["DKIM", "SPF", "DMARC"].map((n, i) => {
            const ok = s >= 1 + i;
            return (
              <div
                key={n}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "1cqw 1.4cqw",
                  borderRadius: "0.9cqw",
                  background: ok ? "#E3F1E8" : "#F3F1EC",
                  transition: "background 300ms ease",
                  fontFamily: mono,
                  fontSize: "1.8cqw",
                }}
              >
                <span>{n}</span>
                <span style={{ color: ok ? "#2F7D4F" : "#8A8A83" }}>
                  {ok ? "✓ verified" : "checking"}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            right: "5cqw",
            bottom: "7cqw",
            padding: "1.3cqw 2.2cqw",
            borderRadius: "1.2cqw",
            background: "#141414",
            color: "#F3F1EC",
            fontFamily: mono,
            fontSize: "1.9cqw",
            opacity: s >= 5 ? 1 : 0,
            transform: `translateY(${s >= 5 ? "0" : "1.5cqw"})`,
            transition: "opacity 400ms ease, transform 400ms ease",
          }}
        >
          <span style={{ color: "#7CD6A0" }}>●</span> email.delivered
        </div>
      </div>
    </div>
  );
};
