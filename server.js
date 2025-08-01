const express=require("express")
const fs=require("fs")
const { json } = require("stream/consumers")
const app=express()
app.use(express.json())

app.post("/books",(req,res)=>{
    const NewBook=req.body
    if(NewBook){
   const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const id=data.Books.length+1
    const Book={id,...NewBook}
    console.log(Book)
    data.Books.push(Book)
    fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
    res.status(201).json({msg:"New Book Adedd"})
    }else{
        res.status(404).json({msg:"404 Erorr"})
    }
})
app.get("/books",(req,res)=>{
  try {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.status(200).json(data.Books);
  } catch (error) {
    res.status(500).json({ msg: "Error reading data", error: error.message });
  }
})
app.get("/books/get",(req,res)=>{
    const author=req.query.author
    if(author){
     const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
     const authorname=data.Books.filter(aut=>
        aut.author.toLowerCase().includes(author.toLowerCase())
     )
     if(authorname.length>0){
     res.status(200).json(authorname)
     }else{
        res.json({Msg:"No Books Found"})
     }
    }else{
      res.status(404).json({msg:"404 Not Found"})
    }
})
app.get("/books/:id",(req,res)=>{
    const id=req.params.id
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const Book=data.Books.find(book=>book.id==id)
    if(!Book){
        res.status(404).json({msg:"404 Not-Found"})
    }
    res.status(200).json(Book)
})
app.put("/books/:id",(req,res)=>{
   const id=req.params.id
   const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
   const index=data.Books.findIndex(ind=>ind.id==id)
   if(index!==1){
    data.Books[index]={...data.Books[index],...req.body}
    fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
    res.status(200).json({msg:"Book Updated Successfully"})
   }else{
    res.status.json({msg:"404 Not Found"})
   }
})
app.delete("/books/:id",(req,res)=>{
   const id=req.params.id
   const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
   const index=data.Books.findIndex(ind=>ind.id==id)
   if(index!=-1){
     data.Books.splice(index,1)
     fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
     res.status(200).json({msg:"Book Deleted Successfully"})
   }else{
    res.status(404).json({msg:"404 Not Found"})
   }
})
app.listen(4000,()=>{
console.log("Port is Started at 4000")
})