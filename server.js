const express = require('express');
const app = express();
const PORT = 3000;
const morgan = require('morgan');

app.use(morgan('combined'))

app.get('/api/hello', (req, res) => {
    res.send(`
        <h1>Docker funkar! 🚀</h1>
        <p>Servern svarar från containern.</p>
        <p>Klockan är just nu: ${new Date().toLocaleTimeString()}</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Servern körs på http://localhost:${PORT}`);
});