const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const generateResponse = async (req, res) => {
  let { message, history } = req.body;
  if (!message) {
    return res.status(400).json({
      success: false,
      message: "Input Required",
    });
  }
  if (!history) {
    history = [];
  }

  try {
    const chat = model.startChat({
      history: history,
      generationConfig: {maxOutputTokens: 500},
    });
    const result = await chat.sendMessage(message);
    const response = result.response;
    const text = response.text();

    console.log(text);

    return res.status(200).json({
        success : true,
        message,
        history,
        text
    })
  } catch (err) {
    console.error("AI Error:", err);
    return res.status(400).json({
      success: false,
      message: err.message || "Could not Get Response from Model",
    });
  }
};

module.exports = {
  generateResponse,
};
