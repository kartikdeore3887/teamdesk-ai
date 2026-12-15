export const generateEmbeddings = async (text) => {
    try {
        const response = await fetch("http://localhost:11434/api/embed", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "nomic-embed-text",
                input: text
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to generate embeddings: ${response.statusText}`);
        }
        const data = await response.json();
        if (!data.embeddings?.[0]) {
            throw new Error("Embedding not found in Ollama response.");
        }
        return data.embeddings[0];
    } catch (error) {
        console.error("Error generating embeddings:", error.message);
        throw error;
    }
}


