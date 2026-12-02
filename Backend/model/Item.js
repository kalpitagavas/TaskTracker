const mongoose=require('mongoose')
const ItemSchema=new mongoose.Schema({
    userId:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required:true
    },
    title:{
        type:String,require:["Title is required"],
        trim:true
    },
    category:{
        type:String,
        enum:['General','Priority','Work','Personal'],
        trim:true
    },
    status:{
        type:String,
        enum: ["Pending", "In Progress", "Completed"],
        default:'Pending'
    },
    priority:{
        type:String,
       enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    dueDate:{
        type:Date
    }
},{ timestamps: true })
const Item=mongoose.model('Item',ItemSchema)
module.exports=Item