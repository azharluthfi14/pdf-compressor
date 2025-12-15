import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import {
  runQpdf,
  runGhostscript,
  cleanupFiles,
  calculateCompressionRatio,
  formatFileSize,
} from "./utils";

const app = express();

app.use(cors());
app.use(express.json());

const TMP_DIR = path.join(process.cwd(), "tmp");
if (!fs.existsSync(TMP_DIR)) {
  fs.mkdirSync(TMP_DIR, { recursive: true });
}

const upload = multer({
  dest: TMP_DIR,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    modes: ["safe", "balanced", "max"],
    maxFileSize: "50MB",
  });
});

app.post("/pdf/process", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const mode = (req.query.mode as string) || "balanced";
  const validModes = ["safe", "balanced", "max"];

  if (!validModes.includes(mode)) {
    cleanupFiles([req.file.path]);
    return res.status(400).json({
      error: `Invalid mode. Use: ${validModes.join(", ")}`,
    });
  }

  const input = req.file.path;
  const qpdfOut = `${input}-q.pdf`;
  const finalOut = `${input}-final.pdf`;

  try {
    if (mode === "safe") {
      await runQpdf(input, finalOut);
    } else if (mode === "balanced") {
      await runQpdf(input, qpdfOut);
      await runGhostscript(qpdfOut, finalOut, "/ebook");
    } else if (mode === "max") {
      await runGhostscript(input, finalOut, "/screen");
    }

    const finalSize = fs.statSync(finalOut).size;
    const compressionRatio = calculateCompressionRatio(
      req.file.size,
      finalSize
    );

    console.log(`Output size: ${formatFileSize(finalSize)} MB`);
    console.log(`Compression: ${compressionRatio}% smaller\n`);

    res.download(finalOut, "compressed.pdf", (err) => {
      if (err) {
        console.error("❌ Download error:", err);
      }
      cleanupFiles([input, qpdfOut, finalOut]);
    });
  } catch (error) {
    console.error("❌ Processing failed:", error);
    cleanupFiles([input, qpdfOut, finalOut]);

    res.status(500).json({
      error: "PDF processing failed",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Server error:", err);
    res.status(500).json({ error: err.message });
  }
);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`PDF Compression Server running`);
  console.log(`http://localhost:${PORT}`);
});
