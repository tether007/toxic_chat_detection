import { GoogleGenerativeAI } from '@google/generative-ai';

async function run() {
  const genAI = new GoogleGenerativeAI("AIzaSyBBEtnW3-tQqudFMxOs_IZDCwhw4ZOixAU");
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Hello");
    console.log("gemini-2.5-flash works:", result.response.text());
  } catch (e) {
    console.error("gemini-2.5-flash error:", e.message);
  }
}
run();
