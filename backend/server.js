const express = require("express")
const cors = require("cors")
const axios = require("axios")

const app = express()

app.use(cors())
app.use(express.json())

const API_URL = "https://api-inference.huggingface.co/models/facebook/bart-large-cnn"

const API_KEY = process.env.HF_API_KEY

app.post("/summarize", async (req, res) => {

    const { text } = req.body

    try {

        const response = await axios.post(
            API_URL,
            { inputs: text },
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        )

        res.json(response.data)

    } catch (error) {

        res.status(500).json({ error: "AI summarization failed" })

    }

})

app.listen(5000, () => {
    console.log("Server running on port 5000")
})