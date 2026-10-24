import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  FormLabel,
  TextField,
  Typography,
} from "@mui/material";
import useStore from "../../shared/hooks/useStore";
import { DEFAULT_SONORAN_WS_URL, isValidWebSocketUrl } from "../../shared/sonoranUrl";

type Props = {
  open: boolean;
  onClose: () => void;
};

const SettingsDialog = (props: Props) => {
  const { settings, setSettings } = useStore();
  const [url, setUrl] = React.useState(settings.sonoranWebSocketUrl);

  React.useEffect(() => {
    if (props.open) {
      setUrl(settings.sonoranWebSocketUrl);
    }
  }, [props.open, settings.sonoranWebSocketUrl]);

  const urlValid = isValidWebSocketUrl(url);

  const onSave = () => {
    if (!urlValid) return;
    setSettings({ ...settings, sonoranWebSocketUrl: url.trim() });
    window.electron.reload();
    props.onClose();
  };

  return (
    <Dialog open={props.open} onClose={props.onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Configuration</DialogTitle>
      <DialogContent>
        <Typography
          sx={{
            color: "#dc2626",
            fontWeight: 900,
            fontSize: 34,
            textAlign: "center",
            letterSpacing: 1,
            lineHeight: 1.1,
            mb: 0.5,
          }}
        >
          DO NOT TOUCH!
        </Typography>
        <Typography sx={{ color: "#dc2626", fontWeight: "bold", textAlign: "center", fontSize: 13, mb: 1 }}>
          Changing this will break the app. Your API key does NOT go here.
        </Typography>
        <FormControl fullWidth sx={{ mt: 1 }}>
          <FormLabel sx={{ mb: 1 }}>Sonoran Websocket URL</FormLabel>
          <TextField
            variant="outlined"
            size="small"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={!urlValid}
            helperText={
              urlValid
                ? `Default is ${DEFAULT_SONORAN_WS_URL}`
                : `Must start with ws:// (for example ${DEFAULT_SONORAN_WS_URL}). This is not where the API key goes.`
            }
          />
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setUrl(DEFAULT_SONORAN_WS_URL)}>Reset to default</Button>
        <Button onClick={props.onClose}>Cancel</Button>
        <Button onClick={onSave} variant="contained" disabled={!urlValid}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SettingsDialog;
