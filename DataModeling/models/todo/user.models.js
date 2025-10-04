import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
            username :{
                type : String,
                required:true,  
            },
            email :{
                type : String,
                required : true,
            },
            password : {
                type : String ,
                require : true,
                min : [3 ,"minimum length is 3"]
            }
},
 {timeseries: true})


const user =mongoose.model('User',userSchema);

export default user;