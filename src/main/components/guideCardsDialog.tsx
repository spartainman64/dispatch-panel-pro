import * as React from "react";
import { INSTRUCTION_UNIVERSAL } from "../utils/guideInstructionContent";
import { Dialog, Box, Button, Typography, IconButton, Stack, Tooltip, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { ALL_CALLER_QUESTIONS, INDEX_CATEGORIES, SERVICES, ServiceId, findCard, GuideCard, CardDetail, searchCards, resolveCardRef, expandLinkRef } from "../utils/guideCards";

type Props = {
  open: boolean;
  onClose: () => void;
};

type Screen = { name: "allcaller" } | { name: "index"; service: ServiceId | null } | { name: "card"; cardId: string };

// Service colours come from the active theme so the screens match whatever theme is selected.
const SERVICE_PALETTE: Record<ServiceId, "primary" | "error" | "success"> = {
  police: "primary",
  fire: "error",
  medical: "success",
};

// A titled section (KEY QUESTIONS / DISPATCH) with a vertical label strip down the left side.
const Section = (props: { label: string; color: string; children: React.ReactNode }) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "38px 1fr",
      border: "2px solid",
      borderColor: "divider",
      borderRadius: 1,
      overflow: "hidden",
      backgroundColor: "background.paper",
    }}
  >
    <Box
      sx={{
        backgroundColor: props.color,
        color: "common.white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          writingMode: "vertical-rl",
          textOrientation: "upright",
          letterSpacing: 4,
          fontWeight: 900,
          fontSize: 13,
        }}
      >
        {props.label}
      </Typography>
    </Box>
    <Box sx={{ minWidth: 0 }}>{props.children}</Box>
  </Box>
);

// Yellow text for instruction cards attached under a call nature (CPR, choking, airway control...).
const INSTRUCTION_TEXT_COLOR = "#facc15";

// Renders the small inline markup: **bold**, *italic*, __underline__, {{cardId|link text}}.
const RichText = (props: { text: string; onGo: (cardId: string) => void }) => {
  const lines = props.text.split("\n");
  return (
    <>
      {lines.map((line, li) => {
        const parts = line.split(/(\*\*.+?\*\*|__.+?__|\*.+?\*|\{\{.+?\}\})/g).filter((x) => x !== "");
        return (
          <React.Fragment key={li}>
            {li > 0 && <br />}
            {parts.map((part, i) => {
              if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
              if (part.startsWith("__")) return <u key={i}><strong>{part.slice(2, -2)}</strong></u>;
              if (part.startsWith("{{")) {
                const [ref, label] = part.slice(2, -2).split("|");
                const expanded = expandLinkRef(ref);
                if (expanded) {
                  return (
                    <React.Fragment key={i}>
                      {expanded.map((e, ei) => (
                        <React.Fragment key={e}>
                          {ei > 0 && " / "}
                          <RichText text={`{{${e}}}`} onGo={props.onGo} />
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  );
                }
                const cardId = resolveCardRef(ref);
                if (!cardId) {
                  // Card hasn't been added yet: show the name, not clickable.
                  return (
                    <Tooltip key={i} title="This card has not been added yet">
                      <Box component="span" sx={{ fontWeight: "bold", color: "text.secondary", borderBottom: "1px dotted" }}>
                        {label ?? ref}
                      </Box>
                    </Tooltip>
                  );
                }
                return (
                  <Box
                    key={i}
                    component="span"
                    role="button"
                    onClick={() => props.onGo(cardId)}
                    sx={{ color: "primary.main", textDecoration: "underline", cursor: "pointer", fontWeight: "bold" }}
                  >
                    {label ?? ref}
                  </Box>
                );
              }
              if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
              return <React.Fragment key={i}>{part}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </>
  );
};

const Banner = (props: { color: string; children: React.ReactNode }) => (
  <Box
    sx={{
      backgroundColor: props.color,
      color: "common.white",
      textAlign: "center",
      fontWeight: 900,
      fontSize: 22,
      py: 0.75,
    }}
  >
    {props.children}
  </Box>
);

const CardPageTwo = (props: {
  detail: CardDetail;
  title: string;
  color: string;
  onGo: (cardId: string) => void;
}) => {
  const { detail } = props;
  if (!detail.preArrival && !detail.prompts) {
    return null;
  }
  return (
    <Stack spacing={2}>
      {detail.preArrival && (
        <Box sx={{ border: "2px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden", backgroundColor: "background.paper" }}>
          <Banner color={props.color}>{`${props.title.toUpperCase()}   ${detail.preArrival.title}`}</Banner>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: `repeat(${Math.max(1, detail.preArrival.columns.length)}, minmax(0, 1fr))`,
              columnGap: 4,
              p: 2.5,
            }}
          >
            {detail.preArrival.columns.map((col, ci) => (
              <Stack key={ci} spacing={2.5}>
                {col.map((para, pi) => (
                  <Typography key={pi} sx={{ fontSize: 18, lineHeight: 1.35 }}>
                    <RichText text={para} onGo={props.onGo} />
                  </Typography>
                ))}
              </Stack>
            ))}
          </Box>
        </Box>
      )}

      {detail.prompts && (
        <Box sx={{ border: "2px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden", backgroundColor: "background.paper" }}>
          <Banner color={props.color}>Prompts</Banner>
          <Box sx={{ display: "grid", gridTemplateColumns: detail.promptNote && detail.promptNote.length <= 60 ? "1fr auto" : "1fr", columnGap: 3, p: 2.5, alignItems: "center" }}>
            <Stack spacing={2.5}>
              {detail.prompts.map((t, i) => (
                <Typography key={i} sx={{ fontSize: 18, lineHeight: 1.35 }}>
                  <RichText text={t} onGo={props.onGo} />
                </Typography>
              ))}
            </Stack>
            {detail.promptNote && detail.promptNote.length <= 60 && (
              <Box
                sx={{
                  border: "2px solid",
                  borderColor: "text.primary",
                  borderRadius: 1,
                  px: 2,
                  py: 1.5,
                  maxWidth: 240,
                  textAlign: "center",
                  fontWeight: 900,
                  fontSize: 15,
                }}
              >
                {detail.promptNote}
              </Box>
            )}
          </Box>
          {detail.promptNote && detail.promptNote.length > 60 && (
            <Box
              sx={{
                mx: 2.5,
                mb: 2.5,
                border: "2px solid",
                borderColor: "text.primary",
                borderRadius: 1,
                px: 2,
                py: 1.25,
                textAlign: "center",
                fontWeight: 900,
                fontSize: 15,
                lineHeight: 1.35,
              }}
            >
              {detail.promptNote}
            </Box>
          )}
        </Box>
      )}
    </Stack>
  );
};

const CardScreen = (props: {
  found: ReturnType<typeof findCard>;
  onGo: (cardId: string) => void;
}) => {
  if (!props.found) {
    return <Typography sx={{ textAlign: "center", color: "text.secondary" }}>That card could not be found.</Typography>;
  }
  const { card, category } = props.found;
  const detail = (card as GuideCard).detail;
  const instruction = (card as GuideCard).instruction;

  if (instruction) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 1000, mx: "auto" }}>
        <Typography sx={{ textAlign: "center", fontSize: 14, color: "text.secondary" }}>{INSTRUCTION_UNIVERSAL}</Typography>
        <Box sx={{ border: "2px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden", backgroundColor: "background.paper" }}>
          <Banner color={category.color}>{card.title.toUpperCase()}</Banner>
          <Box sx={{ p: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography sx={{ fontSize: 18 }}>
              <strong>USE WHEN: </strong>
              {instruction.useWhen}
            </Typography>
          </Box>
          <Stack spacing={1.75} sx={{ p: 2.5 }}>
            {instruction.steps.map((step, i) => (
              <Box key={i} sx={{ display: "grid", gridTemplateColumns: "40px 1fr", columnGap: 2, alignItems: "start" }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    backgroundColor: category.color,
                    color: "common.white",
                    fontWeight: 900,
                    fontSize: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {i + 1}
                </Box>
                <Typography sx={{ fontSize: 19, lineHeight: 1.35, pt: 0.4 }}>
                  <RichText text={step} onGo={props.onGo} />
                </Typography>
              </Box>
            ))}
          </Stack>
          {instruction.prompt && (
            <Box sx={{ mx: 2.5, mb: 2, p: 1.5, borderLeft: "6px solid", borderColor: category.color, backgroundColor: "action.hover" }}>
              <Typography sx={{ fontSize: 17, lineHeight: 1.35 }}>
                <strong>PROMPT: </strong>
                <RichText text={instruction.prompt} onGo={props.onGo} />
              </Typography>
            </Box>
          )}
          {instruction.note && (
            <Box
              sx={{
                mx: 2.5,
                mb: 2.5,
                border: "2px solid",
                borderColor: "text.primary",
                borderRadius: 1,
                px: 2,
                py: 1.25,
                fontWeight: 900,
                fontSize: 15,
                lineHeight: 1.35,
              }}
            >
              {`NOTE: ${instruction.note}`}
            </Box>
          )}
        </Box>
      </Stack>
    );
  }

  if (!detail) {
    return (
      <Box
        sx={{
          minHeight: 260,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px dashed",
          borderColor: "divider",
          borderRadius: 2,
          gap: 1,
        }}
      >
        <Typography sx={{ fontWeight: "bold", fontSize: 20 }}>{card.title}</Typography>
        <Typography color="text.secondary">No content has been added to this card yet.</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={2} sx={{ maxWidth: 1100, mx: "auto" }}>
      <Section label="KEY QUESTIONS" color={category.color}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: detail.sideList ? "repeat(auto-fit, minmax(320px, 1fr))" : "1fr",
            gap: 3,
            p: 2.5,
          }}
        >
          <Stack spacing={2}>
            {detail.keyQuestions.map((q, i) => (
              <Box key={i}>
                <Typography sx={{ fontSize: 22, fontWeight: "bold", fontStyle: "italic", lineHeight: 1.25 }}>
                  {`\u201C${q.say}\u201D`}
                  {q.hint && (
                    <Box component="span" sx={{ fontSize: 17, fontWeight: "normal", fontStyle: "normal", color: "text.secondary" }}>
                      {` (${q.hint})`}
                    </Box>
                  )}
                </Typography>
                {q.followUp && (
                  <Typography sx={{ fontSize: 18, mt: 0.5, ml: 1 }}>{q.followUp}</Typography>
                )}
                {q.goTo && (
                  <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 0.75, ml: 1 }}>
                    <Typography sx={{ fontSize: 18 }}>{q.goTo.condition}</Typography>
                    {q.goTo.links.map((ref) => {
                      const id = resolveCardRef(ref);
                      const target = id ? findCard(id) : null;
                      const color = target?.category.color ?? category.color;
                      return (
                        <Tooltip key={ref} title={id ? "" : "This card has not been added yet"}>
                          <span>
                            <Button
                              variant="contained"
                              size="small"
                              disabled={!id}
                              onClick={() => id && props.onGo(id)}
                              sx={{
                                backgroundColor: color,
                                color: "common.white",
                                fontWeight: "bold",
                                "&:hover": { backgroundColor: color, filter: "brightness(1.15)" },
                              }}
                            >
                              {ref.toUpperCase()}
                            </Button>
                          </span>
                        </Tooltip>
                      );
                    })}
                    {q.goTo.suffix && <Typography sx={{ fontSize: 18 }}>{q.goTo.suffix}</Typography>}
                  </Stack>
                )}
              </Box>
            ))}
          </Stack>

          {detail.sideList && (
            <Box>
              <Typography sx={{ fontWeight: "bold", textDecoration: "underline", textAlign: "center", mb: 1.5, fontSize: 18 }}>
                {detail.sideList.title}
              </Typography>
              <Stack spacing={1}>
                {detail.sideList.items.map((item, i) => (
                  <Typography key={i} sx={{ fontWeight: "bold", fontSize: 17, lineHeight: 1.3 }}>
                    {`\u201C${item}\u201D`}
                  </Typography>
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      </Section>

      <Section label="DISPATCH" color={category.color}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(1, detail.dispatch.length)}, minmax(0, 1fr))`,
          }}
        >
          {detail.dispatch.map((col, ci) => (
            <Box key={ci} sx={{ borderLeft: ci === 0 ? "none" : "1px solid", borderColor: "divider" }}>
              <Box
                sx={{
                  backgroundColor: category.color,
                  color: "common.white",
                  textAlign: "center",
                  fontWeight: 900,
                  fontSize: 14,
                  letterSpacing: 0.5,
                  py: 0.75,
                }}
              >
                {col.title}
              </Box>
              <Stack spacing={0.75} sx={{ p: 2 }}>
                {col.items.map((item, i) => (
                  <Typography key={i} sx={{ fontSize: 17, lineHeight: 1.3 }}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Section>

      <CardPageTwo detail={detail} title={card.title} color={category.color} onGo={props.onGo} />
    </Stack>
  );
};

const GuideCardsDialog = (props: Props) => {
  const [screen, setScreenRaw] = React.useState<Screen>({ name: "allcaller" });
  // Screens the person came from, so Back can return to the Index or the previous card.
  const [history, setHistory] = React.useState<Screen[]>([]);
  const [query, setQuery] = React.useState("");
  const results = React.useMemo(() => searchCards(query), [query]);
  const searching = query.trim().length > 0;
  const bodyRef = React.useRef<HTMLDivElement | null>(null);
  const setScreen = (next: Screen) => {
    // Opening a card remembers where you were; switching tabs (All Caller / Index) starts fresh.
    setHistory((h) => (next.name === "card" ? [...h, screen] : []));
    setScreenRaw(next);
  };
  const goBack = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setScreenRaw(prev);
  };
  React.useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  React.useEffect(() => {
    if (props.open) {
      setScreenRaw({ name: "allcaller" });
      setHistory([]);
      setQuery("");
    }
  }, [props.open]);

  const found = screen.name === "card" ? findCard(screen.cardId) : null;
  const title =
    screen.name === "allcaller"
      ? "ALL CALLER INTERROGATION"
      : screen.name === "card"
      ? (found?.card.title ?? "Guide Card").toUpperCase()
      : "GUIDE CARD INDEX";

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ sx: { height: "82vh" } }}
    >
      {/* Header: screen switchers + title */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          columnGap: 2,
          px: 2,
          py: 1.5,
          flexShrink: 0,
          backgroundColor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            variant="contained"
            color={screen.name === "allcaller" ? "inherit" : "secondary"}
            onClick={() => setScreen({ name: "allcaller" })}
            sx={{ fontWeight: "bold", px: 3 }}
          >
            ALL CALLER
          </Button>
          {screen.name === "card" && (
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBackIcon />}
              onClick={goBack}
              disabled={history.length === 0}
              sx={{ fontWeight: "bold", borderColor: "rgba(255,255,255,0.6)" }}
            >
              BACK
            </Button>
          )}
        </Stack>

        <Typography sx={{ justifySelf: "center", fontWeight: 900, fontSize: 22, letterSpacing: 1 }}>
          {title}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            variant="contained"
            color={screen.name === "index" ? "inherit" : "secondary"}
            onClick={() => setScreen({ name: "index", service: null })}
            sx={{ fontWeight: "bold", px: 3 }}
          >
            INDEX
          </Button>
          <IconButton onClick={props.onClose} aria-label="Close" sx={{ color: "inherit" }}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Screen body */}
      <Box ref={bodyRef} sx={{ flex: 1, minHeight: 0, overflowY: "auto", p: 3, backgroundColor: "background.default" }}>
        {screen.name === "allcaller" ? (
          <Box sx={{ maxWidth: 760, mx: "auto" }}>
            <Box
              sx={{
                backgroundColor: "background.paper",
                border: "2px solid",
                borderColor: "divider",
                borderRadius: 3,
                px: 4,
                py: 3,
              }}
            >
              <Stack spacing={1.5}>
                {ALL_CALLER_QUESTIONS.map((q, i) => (
                  <Typography key={i} sx={{ fontSize: 22, lineHeight: 1.3 }}>
                    <b>{i + 1}.</b>{" "}
                    <b>
                      <i>{`“${q.say}”`}</i>
                    </b>
                    {q.hint && (
                      <Box component="span" sx={{ fontSize: 18, color: "text.secondary" }}>
                        {` (${q.hint})`}
                      </Box>
                    )}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Typography sx={{ textAlign: "center", fontWeight: "bold", fontSize: 20, mt: 4, mb: 2 }}>
              Select the service
            </Typography>
            <Stack direction="row" spacing={3} justifyContent="center">
              {SERVICES.map((s) => (
                <Button
                  key={s.id}
                  variant="contained"
                  color={SERVICE_PALETTE[s.id]}
                  onClick={() => setScreen({ name: "index", service: s.id })}
                  sx={{ fontWeight: 900, fontSize: 22, letterSpacing: 1, minWidth: 200, py: 2.5 }}
                >
                  {s.label}
                </Button>
              ))}
            </Stack>
          </Box>
        ) : screen.name === "card" ? (
          <CardScreen found={found} onGo={(cardId) => setScreen({ name: "card", cardId })} />
        ) : (
          <Box>
            <Box sx={{ maxWidth: 560, mx: "auto", mb: 2.5 }}>
              <TextField
                fullWidth
                size="small"
                autoFocus
                placeholder="Search guide cards by name or keyword (e.g. choking, cpr, fall, gun)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: searching ? (
                    <InputAdornment position="end">
                      <IconButton size="small" aria-label="Clear search" onClick={() => setQuery("")}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : undefined,
                }}
              />
            </Box>

            {searching ? (
              results.length === 0 ? (
                <Typography sx={{ textAlign: "center", color: "text.secondary" }}>
                  {`No guide cards match "${query.trim()}".`}
                </Typography>
              ) : (
                <Stack spacing={1} sx={{ maxWidth: 640, mx: "auto" }}>
                  {results.map((r) => (
                    <Tooltip key={r.card.id} title={r.card.description} placement="right" arrow>
                      <Button
                        variant="contained"
                        onClick={() => setScreen({ name: "card", cardId: r.card.id })}
                        sx={{
                          backgroundColor: r.category.color,
                          color: r.parent ? INSTRUCTION_TEXT_COLOR : "common.white",
                          fontWeight: "bold",
                          textTransform: "none",
                          justifyContent: "space-between",
                          textAlign: "left",
                          "&:hover": { backgroundColor: r.category.color, filter: "brightness(1.15)" },
                        }}
                      >
                        <span>{r.card.title}</span>
                        <Typography component="span" sx={{ fontSize: 12, opacity: 0.85, ml: 2, whiteSpace: "nowrap" }}>
                          {`${r.service.toUpperCase()} \u2022 ${r.category.title}`}
                        </Typography>
                      </Button>
                    </Tooltip>
                  ))}
                </Stack>
              )
            ) : (
            <>
            <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 3 }}>
              {SERVICES.map((s) => {
                const selected = screen.service === s.id;
                return (
                  <Button
                    key={s.id}
                    variant={selected ? "contained" : "outlined"}
                    color={SERVICE_PALETTE[s.id]}
                    onClick={() => setScreen({ name: "index", service: s.id })}
                    sx={{ fontWeight: 900, px: 4 }}
                  >
                    {s.label}
                  </Button>
                );
              })}
            </Stack>

            {!screen.service ? (
              <Typography sx={{ textAlign: "center", color: "text.secondary" }}>
                Choose POLICE, FIRE or MEDICAL to see its guide cards.
              </Typography>
            ) : INDEX_CATEGORIES[screen.service].length === 0 ? (
              <Box
                sx={{
                  minHeight: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px dashed",
                  borderColor: "divider",
                  borderRadius: 2,
                }}
              >
                <Typography color="text.secondary">
                  {`No ${SERVICES.find((s) => s.id === screen.service)?.label.toLowerCase()} guide cards yet.`}
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", alignItems: "start", gap: 2 }}>
                {INDEX_CATEGORIES[screen.service].map((cat) => (
                  <Box
                    key={cat.title}
                    sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1, backgroundColor: "background.paper" }}
                  >
                    <Box sx={{ backgroundColor: cat.color, color: "common.white", p: 1, textAlign: "center", fontWeight: 900 }}>
                      {cat.title}
                    </Box>
                    <Stack spacing={1} sx={{ p: 1.5 }}>
                      {cat.cards.map((c) => (
                        <React.Fragment key={c.id}>
                          <Tooltip title={c.code ? `${c.code} \u2014 ${c.description}` : c.description} placement="right" arrow>
                            <Button
                              variant="contained"
                              onClick={() => setScreen({ name: "card", cardId: c.id })}
                              sx={{
                                backgroundColor: cat.color,
                                color: "common.white",
                                fontWeight: "bold",
                                textTransform: "none",
                                justifyContent: "flex-start",
                                textAlign: "left",
                                "&:hover": { backgroundColor: cat.color, filter: "brightness(1.15)" },
                              }}
                            >
                              {c.title}
                            </Button>
                          </Tooltip>
                          {c.instructions?.map((ins) => (
                            <Tooltip key={ins.id} title={ins.description} placement="right" arrow>
                              <Button
                                variant="contained"
                                onClick={() => setScreen({ name: "card", cardId: ins.id })}
                                sx={{
                                  ml: 3,
                                  pl: 3,
                                  backgroundColor: cat.color,
                                  color: INSTRUCTION_TEXT_COLOR,
                                  fontWeight: "bold",
                                  textTransform: "none",
                                  justifyContent: "flex-start",
                                  textAlign: "left",
                                  // Left-pointing tab shape, like the APCO instruction cards.
                                  clipPath: "polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 50%)",
                                  "&:hover": { backgroundColor: cat.color, filter: "brightness(1.15)" },
                                }}
                              >
                                {ins.title}
                              </Button>
                            </Tooltip>
                          ))}
                        </React.Fragment>
                      ))}
                    </Stack>
                  </Box>
                ))}
              </Box>
            )}
            </>
            )}
          </Box>
        )}
      </Box>
    </Dialog>
  );
};

export default GuideCardsDialog;
