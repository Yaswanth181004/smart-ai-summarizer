async function summarizeText() {

const text = document.getElementById("text").value

const response = await fetch("http://localhost:5000/summarize", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({ text })

})

const data = await response.json()

const summary = data[0].summary_text

document.getElementById("summary").innerText = summary

const originalWords = text.split(" ").length
const summaryWords = summary.split(" ").length

const reduction = Math.round(
((originalWords - summaryWords) / originalWords) * 100
)

document.getElementById("stats").innerText =
`Original Words: ${originalWords} | Summary Words: ${summaryWords} | Reduction: ${reduction}%`

}

function copySummary() {

const text = document.getElementById("summary").innerText

navigator.clipboard.writeText(text)

alert("Summary copied!")

}