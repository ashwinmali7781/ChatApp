const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main()
    .then(()=>{
    console.log("connection successful");
})    
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chitChats=[
    {
        from:"Ronaldo",
        to:"Ashwin",
        msg:"ashwin please give me your autograph",
        created_at:new Date()
    },
    {
        from:"messi",
        to:"Ashwin",
        msg:"lets play Football",   
        created_at:new Date()
    },
    {
        from:"neymar",
        to:"pele",
        msg:"let play ",
        created_at:new Date()
    },
    {
        from:"Virat",
        to:"Dhoni",
        msg:"RCB is Bot",
        created_at:new Date()
    },
]

Chat.insertMany(chitChats);   