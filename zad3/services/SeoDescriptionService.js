const grokApiKey = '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';
const groqUrl = 'https://api.groq.com/openai/v1/chat/completions';
const axios = require('axios');


exports.getProductSeoDescription = async (product) => {
   const response = await axios.post(
      groqUrl,
      {
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "user",
            content: `Generate a SEO-friendly description of the following product in HTML format:\n${JSON.stringify(product)}`
          }
        ],
        temperature: 0.7,
        max_tokens: 1000,
        top_p: 1
      },
      {
        headers: {
          'Authorization': `Bearer ${grokApiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
}




