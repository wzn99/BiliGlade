navigator.serviceWorker.addEventListener("message", ({ data, ports }) => {
  if (data?.type !== "audio-parts" || !ports[0]) return;
  const port = ports[0];
  let buffer,
    parts,
    index = 0;
  const stop = () => {
    port.onmessage = null;
    port.close();
    buffer = null;
  };
  port.onmessage = async (event) => {
    if (event.data === "stop") return stop();
    try {
      if (!buffer) {
        const context = new OfflineAudioContext(1, 1, 16000);
        buffer = await context.decodeAudioData(await data.blob.arrayBuffer());
        data.blob = null;
        if (!port.onmessage) return;
        parts = planAudioChunks(buffer.duration, data.seconds);
      }
      const part = parts[index++];
      const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));
      const start = part.start * buffer.sampleRate;
      const end = index === parts.length ? buffer.length : start + data.seconds * buffer.sampleRate;
      const mono = channels.length === 1 ? channels[0].subarray(start, end) : mixToMono(channels, start, end);
      const mp3 = encodeMp3(mono, buffer.sampleRate, 64);
      port.postMessage({
        blob: new Blob([mp3], { type: "audio/mpeg" }),
        name: "audio-" + index + ".mp3",
        startSeconds: part.start,
        count: parts.length,
      });
      if (index === parts.length) stop();
    } catch (error) {
      port.postMessage({ error: "音频转换或切片失败：" + error.message });
      stop();
    }
  };
});

function encodeMp3(float32, sampleRate, bitrate) {
  if (typeof lamejs?.Mp3Encoder !== "function") {
    throw new Error("MP3 编码器未加载");
  }
  if (!Number.isFinite(sampleRate) || sampleRate <= 0 || !Number.isFinite(bitrate) || bitrate <= 0) {
    throw new Error("MP3 编码参数无效");
  }
  const pcm = new Int16Array(float32.length);
  for (let index = 0; index < float32.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, Number(float32[index]) || 0));
    pcm[index] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }

  const encoder = new lamejs.Mp3Encoder(1, sampleRate, bitrate);
  const chunks = [];
  const frameSize = 1152;
  for (let offset = 0; offset < pcm.length; offset += frameSize) {
    const encoded = encoder.encodeBuffer(pcm.subarray(offset, offset + frameSize));
    if (encoded.length) chunks.push(new Int8Array(encoded));
  }
  const flushed = encoder.flush();
  if (flushed.length) chunks.push(new Int8Array(flushed));
  if (!chunks.length) throw new Error("MP3 编码后没有生成音频数据");

  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const output = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength), offset);
    offset += chunk.byteLength;
  }
  return output;
}
