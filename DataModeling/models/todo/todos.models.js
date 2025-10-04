import mongoose from 'mongoose';

const todosSchema=new mongoose.Schema({
        content : {
            type : String ,
            required : true,
        },
        isCompleted :{
            type : Boolean,
            required : true,
            default : false
        },
        createdBy :{
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
},{timeseries: true});


const todo=mongoose.model('todo',todosSchema);

export default todo;