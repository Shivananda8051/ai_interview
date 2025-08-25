import Vapi from "@vapi-ai/web";

// Init with your public web token
export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);

// 🔊 Create audio element for remote stream
if (typeof window !== "undefined") {
  const audio = document.createElement("audio");
  audio.autoplay = true;
  (audio as any).playsInline = true; // Safari iOS needs this
  document.body.appendChild(audio);

  // @ts-ignore (extended in global.d.ts)
  vapi.remoteAudioEl = audio;
}

// Connection state events
// @ts-ignore (extended in global.d.ts)
vapi.on("connection-state-change", (state: string) => {
  console.log("🔌 Vapi connection state:", state);
});

// Optional: raw audio data
// @ts-ignore
vapi.on("audio-stream", (chunk: any) => {
  console.log("🎵 audio chunk received:", chunk);
});
