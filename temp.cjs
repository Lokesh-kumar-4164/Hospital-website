import express from 'express';
import {dirname} from "path"
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url))

import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    postcss: {
      plugins: [require('autoprefixer')()],
    },
  },
});

const app = express();
const port = 3000;



app.get('/',(req,res) => {
    res.sendFile(__dirname+'/index.html')
})

app.listen(port,() => {
    console.log("App is running at 3000")
})