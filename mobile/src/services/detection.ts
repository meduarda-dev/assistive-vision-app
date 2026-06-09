import api from "./api";

export interface DetectionResult {
  texto_tts: string;
  dados_brutos: Record<string, number>;
}

export async function detectObjects(photoUri: string): Promise<DetectionResult> {
  const formData = new FormData();
  formData.append("file", {
    uri: photoUri,
    name: "photo.jpg",
    type: "image/jpeg",
  } as any);

  const { data } = await api.post<DetectionResult>("/detect", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 30000,
  });

  return data;
}
