import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  TextField,
  Stack,
  Alert,
  MobileStepper,
} from "@mui/material";
import useStore from "../../shared/hooks/useStore";
import { SETUP_IMAGES } from "../utils/setupImages";

type Props = {
  open: boolean;
  onClose: () => void;
};

type Step = { id: string; title: string; body: string[] };

const STEPS: Step[] = [
  {
    id: "welcome",
    title: "Welcome to CommsCenter",
    body: [
      "This quick guide connects CommsCenter to TeamSpeak. It takes about two minutes and you only do it once.",
      "Before you start, make sure TeamSpeak 3 is open and you are connected to the server.",
    ],
  },
  {
    id: "enable",
    title: "Step 1: Turn on ClientQuery in TeamSpeak",
    body: [
      "In TeamSpeak, open Settings → Addons → Plugins.",
      "Find ClientQuery in the list and tick the box to enable it.",
    ],
  },
  {
    id: "apikey",
    title: "Step 2: Find your API key",
    body: [
      "With ClientQuery selected in the plugin list, click its Settings button.",
      "Your API key is shown there. Select it and copy it (Ctrl + C).",
    ],
  },
  {
    id: "paste",
    title: "Step 3: Paste your API key",
    body: ["Paste the key below and press Save & Test. CommsCenter will check the connection for you."],
  },
];

const SetupGuideDialog = (props: Props) => {
  const { settings, setSettings } = useStore();
  const [step, setStep] = React.useState(0);
  const [apiKey, setApiKey] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "testing" | "ok" | "fail">("idle");
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    if (props.open) {
      setStep(0);
      setApiKey(settings.ts3ClientQueryApiKey ?? "");
      setStatus("idle");
      setMessage("");
    }
  }, [props.open]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const image = SETUP_IMAGES[current.id];

  const finish = () => {
    setSettings({ ...settings, setupGuideDismissed: true });
    props.onClose();
  };

  const onSaveAndTest = async () => {
    const key = apiKey.trim();
    if (!key) {
      setStatus("fail");
      setMessage("Paste your API key first.");
      return;
    }
    setStatus("testing");
    setMessage("");
    setSettings({ ...settings, ts3ClientQueryApiKey: key });
    // Give the settings write a moment to land before the main process reads the key.
    await new Promise((r) => setTimeout(r, 300));
    const result = await window.electron.ts3.channelList();
    if (result.success) {
      setStatus("ok");
      setMessage("Connected to TeamSpeak. You're all set!");
    } else {
      setStatus("fail");
      setMessage(
        result.message ||
          "Could not connect. Check that TeamSpeak is open, ClientQuery is enabled, and the key is correct."
      );
    }
  };

  return (
    <Dialog open={props.open} onClose={finish} maxWidth="md" fullWidth>
      <DialogTitle>{current.title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          {image && (
            <Box
              component="img"
              src={image}
              alt={current.title}
              sx={{
                width: "100%",
                maxHeight: 340,
                objectFit: "contain",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "action.hover",
              }}
            />
          )}
          {current.body.map((line, i) => (
            <Typography key={i} variant="body1">
              {line}
            </Typography>
          ))}

          {isLast && (
            <>
              <TextField
                size="small"
                label="ClientQuery API key"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setStatus("idle");
                }}
                fullWidth
                autoFocus
              />
              {status === "ok" && <Alert severity="success">{message}</Alert>}
              {status === "fail" && <Alert severity="error">{message}</Alert>}
            </>
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "space-between", px: 3, pb: 2 }}>
        <Button color="inherit" onClick={finish}>
          Skip for now
        </Button>
        <MobileStepper
          variant="dots"
          steps={STEPS.length}
          position="static"
          activeStep={step}
          sx={{ backgroundColor: "transparent", flexGrow: 0 }}
          backButton={null}
          nextButton={null}
        />
        <Box>
          <Button disabled={step === 0} onClick={() => setStep((s) => s - 1)} sx={{ mr: 1 }}>
            Back
          </Button>
          {!isLast ? (
            <Button variant="contained" onClick={() => setStep((s) => s + 1)}>
              Next
            </Button>
          ) : status === "ok" ? (
            <Button variant="contained" color="success" onClick={finish}>
              Finish
            </Button>
          ) : (
            <Button variant="contained" onClick={onSaveAndTest} disabled={status === "testing"}>
              {status === "testing" ? "Testing..." : "Save & Test"}
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default SetupGuideDialog;
