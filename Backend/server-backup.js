require('dotenv').config();

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.CEREBRAS_API_KEY,
    baseURL: process.env.CEREBRAS_BASE_URL
});


app.get('/', (req,res)=>{
    res.json({
        message:"AI Chat Server is running!"
    });
});


app.post('/chat', async(req,res)=>{
    try {

        const {message} = req.body;

        const response = await client.chat.completions.create({
            model:"gpt-oss-120b",
            messages:[
                {
                    role:"user",
                    content:message
                }
            ]
        });

        res.json({
            reply: response.choices[0].message.content
        });


    } catch(error){

        console.log(error.message);

        res.status(500).json({
            error:"AI services unavailable"
        });
    }
});


app.listen(PORT,()=>{
    console.log(`✅ Server running on http://localhost:${PORT}`);
});