const express = require('express')
const app = express()
const PORT = 3000
const path = require('path');

// middleware 
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));

app.get('/', (req, res) => {
//   res.send('Hello World!')

res.render('index', { name: "Nikhil"});
})

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});