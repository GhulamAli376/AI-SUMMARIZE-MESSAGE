
import { useState } from "react";

import {
  Box, Container, Typography, Button,
  TextField, Paper, Stack, Chip, Divider,
  CircularProgress, IconButton, Snackbar, Alert
} from "@mui/material";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const sampleText =
    "Artificial Intelligence is transforming the modern world. Businesses use AI to automate repetitive tasks, improve customer support, analyze large amounts of data and make better decisions. AI is also becoming an important part of healthcare, education and software development.";

  const handleSummarize = async () => {
    console.log(text)
    if (text.trim().length < 20) {
      setError("Please enter at least 20 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSummary("");

      const response = await fetch(
        "http://localhost:5000/api/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ text })
        }
      );

      const data = await response.json();
console.log(data.message)
      if (!response.ok) {
        throw new Error(data.message || "Request failed");
      }
if (!data.message?.trim()) {
    throw new Error("Summary is empty");
}

      setSummary(data.message);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setSummary("");
    setError("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setError("Unable to copy summary.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8F8FB",
        py: { xs: 3, md: 5 }
      }}
    >
      <Container maxWidth="md">

        {/* Navbar */}

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={7}
        >
          <Stack direction="row" alignItems="center" spacing={1.3}>
            <Box
              sx={{
                width: 38,
                height: 38,
                bgcolor: "#6658D3",
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                color: "white"
              }}
            >
              <AutoAwesomeRoundedIcon />
            </Box>

            <Typography
              fontSize={21}
              fontWeight={800}
              color="#25243A"
              letterSpacing={-0.7}
            >
              Scribely
            </Typography>
          </Stack>

          <Chip
            label="AI Powered"
            size="small"
            sx={{
              bgcolor: "#EFEDFC",
              color: "#6658D3",
              fontWeight: 600,
              borderRadius: 2
            }}
          />
        </Stack>

        {/* Heading */}

        <Box textAlign="center" mb={4}>
          <Chip
            icon={<AutoAwesomeOutlinedIcon />}
            label="AI Writing Assistant"
            size="small"
            sx={{
              mb: 2,
              bgcolor: "#EFEDFC",
              color: "#6658D3",
              fontWeight: 600
            }}
          />

          <Typography
            sx={{
              fontSize: { xs: 30, sm: 38 },
              fontWeight: 800,
              color: "#25243A",
              letterSpacing: -1.3
            }}
          >
            Text Summarizer
          </Typography>

          <Typography
            color="#858493"
            fontSize={14}
            mt={1}
          >
            Make long content short, clear and easy to understand.
          </Typography>
        </Box>

        {/* Input Card */}

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 3 },
            border: "1px solid #EAE9F0",
            borderRadius: 3,
            bgcolor: "#FFFFFF",
            mb: 2.5
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <DescriptionOutlinedIcon
                sx={{ color: "#6658D3", fontSize: 21 }}
              />

              <Typography fontWeight={700} fontSize={15}>
                Your content
              </Typography>
            </Stack>

            <Typography fontSize={12} color="#92919F">
              {text.length} / 5000
            </Typography>
          </Stack>

          <TextField
            fullWidth
            multiline
            minRows={7}
            maxRows={12}
            value={text}
            placeholder="Paste your article, notes or any long text here..."
            onChange={(e) => {
              setText(e.target.value.slice(0, 5000));
              setSummary("");
              setError("");
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "#FAFAFC",
                borderRadius: 2,
                fontSize: 14,
                lineHeight: 1.8,
                "& fieldset": {
                  borderColor: "#ECEBF1"
                },
                "&:hover fieldset": {
                  borderColor: "#C8C1F2"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#6658D3"
                }
              }
            }}
          />

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mt={1.5}
          >
            <Typography fontSize={11} color="#92919F">
              Minimum 20 characters
            </Typography>

            <Button
              size="small"
              onClick={() => {
                setText(sampleText);
                setSummary("");
                setError("");
              }}
              sx={{
                color: "#6658D3",
                textTransform: "none",
                fontWeight: 600,
                fontSize: 12
              }}
            >
              Try sample text
            </Button>
          </Stack>

          <Divider sx={{ my: 2.5, borderColor: "#F0EFF4" }} />

          <Stack
            direction={{ xs: "column-reverse", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            spacing={1.5}
          >
            <Button
              // startIcon={<DeleteOutlineRoundedIcon />}
              onClick={handleClear}
              sx={{
                color: "#777686",
                textTransform: "none",
                fontWeight: 600
              }}
            >
              Clear
            </Button>

            <Button
              variant="contained"
              disableElevation
              startIcon={
                loading
                  ? <CircularProgress size={17} color="inherit" />
                  : <AutoAwesomeRoundedIcon />
              }
              disabled={loading || text.trim().length < 20}
              onClick={handleSummarize}
              sx={{
                bgcolor: "#6658D3",
                borderRadius: 2,
                px: 3,
                py: 1.2,
                textTransform: "none",
                fontWeight: 700,
                "&:hover": {
                  bgcolor: "#5446BB"
                },
                "&.Mui-disabled": {
                  bgcolor: "#DAD7EE",
                  color: "#FFFFFF"
                }
              }}
            >
              {loading ? "Generating..." : "Generate summary"}
            </Button>
          </Stack>
        </Paper>

        {/* Error */}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Result Card */}

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 3 },
            border: "1px solid #EAE9F0",
            borderRadius: 3,
            bgcolor: "#FFFFFF",
            minHeight: 175
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <AutoAwesomeRoundedIcon
                sx={{ color: "#6658D3", fontSize: 21 }}
              />

              <Typography fontWeight={700} fontSize={15}>
                Your summary
              </Typography>
            </Stack>

            {summary && (
              <Chip
                icon={<CheckCircleOutlineRoundedIcon />}
                label="Generated"
                size="small"
                color="success"
                variant="outlined"
              />
            )}
          </Stack>

          {loading ? (
            <Stack alignItems="center" py={4} spacing={2}>
              <CircularProgress size={28} sx={{ color: "#6658D3" }} />
              <Typography color="#858493" fontSize={13}>
                AI is generating your summary...
              </Typography>
            </Stack>
          ) : summary ? (
            <>
              <Typography
                fontSize={14}
                color="#4E4D5E"
                lineHeight={1.9}
                whiteSpace="pre-wrap"
              >
                {summary}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" justifyContent="flex-end">
                <Button
                  size="small"
                  startIcon={<ContentCopyOutlinedIcon />}
                  onClick={handleCopy}
                  sx={{
                    color: "#6658D3",
                    textTransform: "none",
                    fontWeight: 600
                  }}
                >
                  Copy summary
                </Button>
              </Stack>
            </>
          ) : (
            <Stack alignItems="center" py={3} spacing={1}>
              <Box
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: 2,
                  bgcolor: "#F3F1FC",
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <DescriptionOutlinedIcon
                  sx={{ color: "#8B80D8", fontSize: 23 }}
                />
              </Box>

              <Typography fontSize={14} fontWeight={600} color="#49485A">
                Your summary will appear here
              </Typography>

              <Typography fontSize={12} color="#92919F">
                Enter some text above to get started.
              </Typography>
            </Stack>
          )}
        </Paper>

        {/* Footer */}

        <Typography
          textAlign="center"
          color="#A09FAC"
          fontSize={11}
          mt={4}
        >
          Scribely · Simple AI writing tools
        </Typography>

        <Snackbar
          open={copied}
          autoHideDuration={2500}
          onClose={() => setCopied(false)}
        >
          <Alert severity="success">
            Summary copied successfully!
          </Alert>
        </Snackbar>

      </Container>
    </Box>
  );
}

export default App;
