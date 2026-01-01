import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    initTime :Date ,
    
   recieverId :{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:'User'

    },
    content:{
        type:String,
        required:true,
        minlength:[5,'message content must be at least 5 character long'],
        maxlength:[5000,'message content can not exceed 5000 characters'],
        trim:true

    }
    
},{})

const messagemodel =mongoose.models.message|| mongoose.model('message',messageSchema)


export default messagemodel;