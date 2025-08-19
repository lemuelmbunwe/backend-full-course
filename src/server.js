import express from 'express'
import path, { dirname } from 'path'
import { fileURLToPath } from 'url' 
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'

const app = express()
const PORT = process.env.PORT || 5003

//Get the file path from the url of the current module
const __filename = fileURLToPath(import.meta.url)

//Get the directory name from the file path
const __dirname = dirname(__filename)


//Middleware
//configuration that allows the user to send or receive network information
app.use(express.json())
//Serves the html file from the /public directory
// Tells express to serve all files from the public folder as static assets or files. Any requests for the css files will be resolved to the public directory.
app.use(express.static(path.join(__dirname, '../public')))

//this endpoint is for serving up the HTML file from the /public directory
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

//Routes
app.use('/auth', authRoutes)
app.use('/todos', todoRoutes)


app.listen(PORT, () => {
    console.log(`Server has started on: ${PORT}`)
})
