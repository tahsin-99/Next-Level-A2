import express from "express"
const app=express()



app.get('/', (req, res) => {
  res.send('Assignment 2 is here')
})

export default app