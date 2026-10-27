import * as React from "react";
import { Button, Popover, Stack, Typography } from "@mui/material";
import { TENONE_OPTIONS, TenOneLabel } from "./tenOneOptions";

/** Grey "10-1" button that opens a dropdown with the OOC one-on-one channels. */
const TenOneButton = () => {
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 5000);
    return () => clearTimeout(timer);
  }, [error]);
  const [inUse, setInUse] = React.useState({ alpha: false, bravo: false, staff: false });

  const refreshStatus = async () => {
    const status = await window.electron.ts3.getTenOneStatus();
    if (status.success) setInUse(status.inUse);
  };

  const onPick = async (kind: "alpha" | "bravo" | "staff") => {
    setError("");
    const result = await window.electron.ts3.moveTenOne(kind);
    if (result.success) {
      setAnchor(null);
    } else {
      console.warn("[TS3] 10-1 move failed:", result.message);
      setError(
        /insufficient client permissions/i.test(result.message || "")
          ? "You don't have permission to join that channel."
          : result.message || "Could not move to that channel."
      );
    }
  };

  return (
    <>
      <Button
        variant="contained"
        onClick={(e) => {
          setError("");
          setAnchor(e.currentTarget);
          refreshStatus();
        }}
        sx={{
          backgroundColor: "#6b7280",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 13,
          px: 2,
          "@media (min-width: 1040px) and (max-width: 1339px)": { px: 1.25 },
          py: 0.75,
          minWidth: 0,
          "&:hover": { backgroundColor: "#6b7280", filter: "brightness(1.1)" },
        }}
      >
        10-1
      </Button>
      <Popover
        open={!!anchor}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        <Stack spacing={1} sx={{ p: 1.5, minWidth: 220 }}>
          {TENONE_OPTIONS.map((o) => (
            <Button
              key={o.kind}
              variant="contained"
              onClick={() => onPick(o.kind)}
              sx={{
                backgroundColor: "#6b7280",
                color: "#fff",
                fontWeight: "bold",
                fontSize: 18,
                py: 1.75,
                "&:hover": { backgroundColor: "#4b5563" },
              }}
            >
              <TenOneLabel label={o.label} inUse={inUse[o.kind]} />
            </Button>
          ))}
          {error && (
            <Typography variant="caption" sx={{ color: "error.main", maxWidth: 220 }}>
              {error}
            </Typography>
          )}
        </Stack>
      </Popover>
    </>
  );
};

export default TenOneButton;
