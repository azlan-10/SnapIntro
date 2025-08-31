import ffmpeg from "fluent-ffmpeg";
import fs from "fs";
import path from "path";

export function createVideoFromAudio(
  audioPath: string,
  outputPath: string,
  videoPath?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    let command = ffmpeg();

    if (videoPath) {
      command.input(videoPath).inputOptions(["-stream_loop -1"]);
    } else {
      command.input("color=c=black:s=1280x720:d=10").inputFormat("lavfi");
    }

    command.input(audioPath);

    command
      .outputOptions([
        "-c:v libx264",   
        "-c:a aac",       
        "-b:a 192k",
        "-pix_fmt yuv420p",
        "-shortest"
      ])
      .save(outputPath)
      .on("end", () => {
        console.log("✅ Video created with audio, fully compatible:", outputPath);
        resolve();
      })
      .on("error", (err) => {
        console.error("❌ FFmpeg error:", err);
        reject(err);
      });
  });
}
