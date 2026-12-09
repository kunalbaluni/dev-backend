const express = require('express');
const app = express();

app.use("/amit", (req, res) => {
    res.send("hello from amit server")
})

app.use((req, res) => {
    res.send("hello from kunal serverrrrrrrrrrrrrrr")
})


app.use("/nisha", (req, res) => {
    res.send("hello from nisha server")
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});