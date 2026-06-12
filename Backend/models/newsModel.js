import mongoose from "mongoose";

const newsSchema= new mongoose.Schema(

    {   
        email:String
    },
    {
        timestamps:true
    }
    
)

const newsSchemaModel= mongoose.model("news",newsSchema);

export default newsSchemaModel;