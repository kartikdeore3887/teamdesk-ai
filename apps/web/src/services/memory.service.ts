import api from "../lib/api.ts";

export interface Memory {
  id: string;
  memoryType: string;
  content: string;
  metadata: Record<string, unknown>;
  status: string;
  createdAt: string;
  updatedAt: string;
}


export const getMemories = async (
  status: "active" | "archived" = "active"
): Promise<Memory[]> => {
  const response = await api.get("/memories", {
    params: { status },
  });

  return response.data.memories;
};


export const updateMemory = async (
  id: string,
  memoryData: {
    memoryType: string;
    content: string;
    metadata?: Record<string, unknown>;
  }
) => {
  const response = await api.patch(`/memories/${id}`, memoryData);
  return response.data;
};

export const archiveMemory = async (id: string) => {
  const response = await api.delete(`/memories/${id}`);
  return response.data;
};