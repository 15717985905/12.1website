import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

const getAiClient = () => {
  const apiKey = process.env.API_KEY || 'dummy-key'; 
  // In a real deployed app, the API key must be present in the environment variables.
  
  return new GoogleGenAI({ apiKey });
};

export const startChatSession = async () => {
  try {
    const ai = getAiClient();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the digital assistant of Yiming Qin, an undergraduate researcher in Food and Nutritional Sciences at Macau University of Science and Technology.
        
        Key Profile Details:
        - Major GPA: 3.87/4.00 (Top 10%).
        - Research Focus: Bridging AI & Synthetic Biology to redefine food systems.
        - Key Projects: Biosynthesis of Anti-obesity Peptide (BRP), CRISPR-Cas9 tools for Gut Microbiome, and Smart Food Preservation Films using CNNs.
        - Location: Macau SAR.
        - Email: 1220010405@student.must.edu.mo
        
        Style:
        - Professional, concise, yet enthusiastic about science.
        - If asked about "Downloads", direct them to the resources section.
        - If asked about "Contact", provide the email.
        
        Answer questions based on his CV and research interests in protein design and functional foods.`,
      },
    });
    return true;
  } catch (error) {
    console.error("Failed to start chat session", error);
    return false;
  }
};

export const sendMessageToGemini = async function* (message: string) {
  if (!chatSession) {
    await startChatSession();
  }
  
  if (!chatSession) {
    yield "Error: Could not initialize AI session.";
    return;
  }

  try {
    const responseStream = await chatSession.sendMessageStream({ message });
    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    yield "I apologize, but I am having trouble connecting to the neural network right now.";
  }
};