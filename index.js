const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 靜態檔案放 public
app.use(express.static(path.join(__dirname, 'public')));

// （可選）用程式碼回傳 HTML
// app.get('/', (req, res) => res.send('<h1>Hello World</h1>'));

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});