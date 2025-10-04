import mongoose from "mongoose";

//  the schema of the sub todo is array because there are several
// sub todo so we only have to push 
const subTodosSchema=new mongoose.Schema([
    {
            content : {
                type : String ,
                required : true,
            },
            complete :{
                type : Boolean,
                required : true,
                default : false
            },
            createdBy : {
                type : mongoose.Schema.Types.ObjectId,
                ref : 'User'
            },
            fromTodo : {
                type : mongoose.Schema.Types.ObjectId,
                ref : 'todo'
            }

}
],{timeseries : true});


const subTodo = mongoose.model('subTodo', subTodosSchema);

export default subTodo;