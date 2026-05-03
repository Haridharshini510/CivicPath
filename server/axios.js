const axios = require("axios");

const HF_API_TOKEN = process.env.HF_API_TOKEN;

async function askElectionAssistant(userQuery) {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct",
      {
        inputs: userQuery,
        parameters: {
          max_new_tokens: 300,
          temperature: 0.3
        }
      },
      {
        headers: {
          Authorization: `Bearer ${HF_API_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

askElectionAssistant("What documents are needed for voter ID registration in India?");