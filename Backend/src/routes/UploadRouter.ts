import { Router } from "express";
import { upload } from "../middleware/upload.js"; 
import { parseCV } from "../services.ts/OgparsedCv.js";
import { getCvIntro } from "../services.ts/Genrateintro.js";
import { generateMurfSpeech } from "./genratemurf.js";
import { createVideoFromAudio } from "./Genrateintro.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UploadRouter = Router();

UploadRouter.post("/", upload.single("Pdf-file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file || !file.path) return res.status(400).json({ message: "File not found" });

 
    const parsed = await parseCV(file.path);

   
    const prompt = `
      Generate a 1-minute professional self-introduction based on this CV data:
      Note: Number of words should not be more than 130

      Name: ${parsed.name || "N/A"}
      Education: ${parsed.education?.join("; ") || "N/A"}
      Skills: ${parsed.skills?.join(", ") || "N/A"}
      Experience: ${JSON.stringify(parsed.experience || [])}
      Projects: ${parsed.projects?.map(p => `${p.title} - ${p.description}`).join("; ") || "N/A"}
      Achievements: ${parsed.achievement?.join("; ") || "N/A"}
    `;

    
    // const Airesponse = await getCvIntro(prompt);
    // const audioBuffer = await generateMurfSpeech(Airesponse);
    const Airesponse = await getCvIntro(prompt);

console.log("===== GEMINI RESPONSE =====");
console.log(Airesponse);
console.log("Type:", typeof Airesponse);

const audioBuffer = await generateMurfSpeech(Airesponse);

    
    const audioPath = path.join(process.cwd(), "Audiofiles", "intro.mp3");
    const videoPath = path.join(process.cwd(), "Videofiles", "video.mp4"); // optional background
    const outputPath = path.join(process.cwd(), "FinalVideo", "final_video.mp4");

    await createVideoFromAudio(audioPath, outputPath, videoPath);

    
    res.sendFile(outputPath, (err) => {
      if (err) {
        console.error("Error sending video:", err);
        res.status(500).end();
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
