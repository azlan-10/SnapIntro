import axios from "axios";
import path from "path";
import fs from "fs";

export async function generateMurfSpeech(text: string) {
  let filePath = "";

  try {
    
    const murfRes = await axios.post(
      "https://api.murf.ai/v1/speech/generate",
      { text, voiceId: "en-US-terrell" },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "api-key": process.env.MURF_API_KEY,
        },
      }
    );

    const audioUrl = murfRes.data.audioFile;

    const audioResponse = await axios.get(audioUrl, { responseType: "arraybuffer" });

    const saveAudioDir = path.join(process.cwd(), "Audiofiles");
    if (!fs.existsSync(saveAudioDir)) fs.mkdirSync(saveAudioDir, { recursive: true });

    
   filePath = path.join(saveAudioDir, `intro.mp3`);
    fs.writeFileSync(filePath, Buffer.from(audioResponse.data));
    console.log("Audio saved to:", filePath);

    return filePath; 

  } catch (error: any) {
    console.error("Murf API Error:", error.response?.data || error.message);
    throw error;
  }
}
