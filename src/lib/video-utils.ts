export const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500 MB
export const ACCEPTED_EXTENSIONS = [".mp4", ".mov", ".avi"];
export const ACCEPTED_MIME_TYPES = [
  "video/mp4",
  "video/quicktime",
  "video/x-msvideo",
  "video/avi",
];

export interface VideoMetadata {
  name: string;
  size: number;
  duration: number;
  thumbnail: string;
  objectUrl: string;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function getFileExtension(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot).toLowerCase() : "";
}

export function validateVideoFile(file: File): string | null {
  const ext = getFileExtension(file.name);
  const mimeOk = ACCEPTED_MIME_TYPES.includes(file.type);
  const extOk = ACCEPTED_EXTENSIONS.includes(ext);

  if (!mimeOk && !extOk) {
    return "Unsupported format. Please upload an MP4, MOV, or AVI file.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "File is too large. Maximum size is 500 MB.";
  }

  return null;
}

export function extractVideoMetadata(file: File): Promise<VideoMetadata> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;
    video.src = objectUrl;

    video.onloadedmetadata = () => {
      const seekTime = Math.min(1, video.duration * 0.1);

      const captureFrame = () => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(new Error("Could not generate thumbnail."));
          return;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        resolve({
          name: file.name,
          size: file.size,
          duration: video.duration,
          thumbnail: canvas.toDataURL("image/jpeg", 0.85),
          objectUrl,
        });
      };

      video.onseeked = captureFrame;
      video.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Could not read video file."));
      };

      if (video.duration === 0 || Number.isNaN(video.duration)) {
        captureFrame();
      } else {
        video.currentTime = seekTime;
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read video file."));
    };
  });
}

export function simulateUpload(
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    let progress = 0;
    const interval = setInterval(() => {
      if (signal?.aborted) {
        clearInterval(interval);
        reject(new Error("Upload cancelled."));
        return;
      }

      progress += Math.random() * 12 + 4;
      if (progress >= 100) {
        progress = 100;
        onProgress(100);
        clearInterval(interval);
        resolve();
        return;
      }
      onProgress(Math.round(progress));
    }, 180);
  });
}
