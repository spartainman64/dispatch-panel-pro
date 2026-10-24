import * as React from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import useControllerData from "../hooks/useControllerData";
import useStore from "../../shared/hooks/useStore";
import { TENONE_OPTIONS, TenOneLabel } from "./tenOneOptions";

const RTO_CHECK_POLL_MS = 4000;

const sameFreq = (a?: [number, number], b?: [number, number]) =>
  !!a && !!b && a[0] === b[0] && a[1] === b[1];

const formatMHz = (freq: [number, number]) => `${freq[0]}.${String(freq[1]).padStart(3, "0")}MHz`;

const ChannelInfoPanel = () => {
  const { self, units } = useControllerData();
  const { config } = useStore();
  const [search, setSearch] = React.useState("");
  const [inRto, setInRto] = React.useState<boolean | null>(null);
  const [tenOne, setTenOne] = React.useState<{
    inUse: { alpha: boolean; bravo: boolean; staff: boolean };
    current: "alpha" | "bravo" | "staff" | null;
    currentLabel: string;
    members: { id: string; nickname: string; isSelf: boolean }[];
  }>({ inUse: { alpha: false, bravo: false, staff: false }, current: null, currentLabel: "", members: [] });
  const [menu, setMenu] = React.useState<{ x: number; y: number; id: string; name: string } | null>(null);
  const [moveError, setMoveError] = React.useState("");

  // Error messages clear themselves after a few seconds instead of sticking around.
  React.useEffect(() => {
    if (!moveError) return;
    const timer = setTimeout(() => setMoveError(""), 5000);
    return () => clearTimeout(timer);
  }, [moveError]);

  // Radio frequencies are only visible to SonoranRadio for units in the
  // SAME TeamSpeak channel as the local client - so this panel only shows
  // real data while the dispatcher is themselves in the RTO channel.
  React.useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      const result = await window.electron.ts3.getTenOneStatus();
      if (cancelled || !result.success) return;
      setInRto(result.context === "rto");
      setTenOne({
        inUse: result.inUse,
        current: result.context === "tenone" ? result.current : null,
        currentLabel: result.currentLabel,
        members: result.members,
      });
    };
    poll();
    const interval = setInterval(poll, RTO_CHECK_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const channelNameFor = (xmit?: [number, number]): string | null => {
    if (!xmit) return null;
    const match = config.frequencies.find((f) => sameFreq(f.xmit, xmit));
    return match ? match.name : null;
  };

  const openMenu = (e: React.MouseEvent, id: string, name: string) => {
    e.preventDefault();
    setMoveError("");
    setMenu({ x: e.clientX, y: e.clientY, id, name });
    // Refresh the "In Use" flags so they're current when the menu opens.
    window.electron.ts3.getTenOneStatus().then((r) => {
      if (r.success) setTenOne((prev) => ({ ...prev, inUse: r.inUse }));
    });
  };

  const moveUnit = async (target: string) => {
    if (!menu) return;
    const { id, name } = menu;
    setMenu(null);
    const result = await window.electron.ts3.moveUnit(target, id, name);
    if (!result.success) {
      console.warn("[TS3] Move unit failed:", result.message);
      const msg = result.message || "";
      setMoveError(
        /insufficient client permissions/i.test(msg)
          ? `You don't have permission to move ${name} there.`
          : msg || "Could not move that unit."
      );
    }
  };

  const inTenOne = tenOne.current !== null;

  const rtoUnits = (units ?? []).filter((u) => u.name !== self?.nickname);
  const filtered = rtoUnits.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Box sx={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <Box sx={{ backgroundColor: "primary.main", px: 1.5, py: 0.5, flexShrink: 0 }}>
        <Typography variant="caption" sx={{ fontWeight: "bold", letterSpacing: 1 }}>
          CHANNEL INFORMATION
        </Typography>
      </Box>

      <Box sx={{ backgroundColor: "background.paper", p: 1, flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {inTenOne ? (
          <>
            <Typography variant="caption" sx={{ fontWeight: "bold", letterSpacing: 1, mb: 0.5 }}>
              {`${tenOne.currentLabel.toUpperCase()} \u2014 ${tenOne.members.length} IN CHANNEL`}
            </Typography>
            {moveError && (
              <Typography variant="caption" sx={{ color: "error.main", mb: 0.5 }}>
                {moveError}
              </Typography>
            )}
            <List dense disablePadding sx={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
              {tenOne.members.map((m) => (
                <ListItemButton
                  key={m.id}
                  disableRipple
                  dense
                  sx={{ py: 0.5, cursor: "default" }}
                  onContextMenu={(e) => (m.isSelf ? e.preventDefault() : openMenu(e, m.id, m.nickname))}
                >
                  <ListItemText
                    primary={m.isSelf ? `${m.nickname} (you)` : m.nickname}
                    primaryTypographyProps={{ variant: "body2" }}
                  />
                </ListItemButton>
              ))}
            </List>
          </>
        ) : inRto === false ? (
          <Typography variant="body2" color="text.secondary" sx={{ pt: 1 }}>
            You must be in the RTO channel yourself to see unit frequencies here - SonoranRadio only shares
            that data with people in the same TeamSpeak channel.
          </Typography>
        ) : (
          <>
            <TextField
              size="small"
              fullWidth
              placeholder="Search units..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 1, flexShrink: 0 }}
            />

            {moveError && (
              <Typography variant="caption" sx={{ color: "error.main", mb: 0.5 }}>
                {moveError}
              </Typography>
            )}
            <List dense disablePadding sx={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
              {filtered.length === 0 && (
                <Typography variant="body2" color="text.secondary" sx={{ px: 0.5, pt: 1 }}>
                  {rtoUnits.length === 0 ? "No other units in RTO." : "No units match your search."}
                </Typography>
              )}
              {filtered.map((unit) => {
                const xmit = unit.state?.freq_xmit as [number, number] | undefined;
                const channelName = channelNameFor(xmit);
                return (
                  <ListItemButton
                    key={unit.id}
                    disableRipple
                    dense
                    sx={{ py: 0.5, cursor: "default" }}
                    onContextMenu={(e) => openMenu(e, String(unit.id), unit.name)}
                  >
                    <ListItemText
                      primary={unit.name}
                      secondary={xmit ? (channelName ? `${channelName} (${formatMHz(xmit)})` : formatMHz(xmit)) : "Unknown"}
                      primaryTypographyProps={{ variant: "body2" }}
                      secondaryTypographyProps={{ variant: "caption" }}
                    />
                  </ListItemButton>
                );
              })}
            </List>
          </>
        )}
      </Box>

      <Menu
        open={!!menu}
        onClose={() => setMenu(null)}
        anchorReference="anchorPosition"
        anchorPosition={menu ? { top: menu.y, left: menu.x } : undefined}
      >
        {inTenOne ? (
          <MenuItem onClick={() => moveUnit("rto")}>{`Move ${menu?.name ?? ""} back to RTO`}</MenuItem>
        ) : (
          TENONE_OPTIONS.map((o) => (
            <MenuItem key={o.kind} onClick={() => moveUnit(o.kind)}>
              <span style={{ marginRight: 6 }}>Move to 10-1</span>
              <TenOneLabel label={o.label} inUse={tenOne.inUse[o.kind]} />
            </MenuItem>
          ))
        )}
      </Menu>
    </Box>
  );
};

export default ChannelInfoPanel;
