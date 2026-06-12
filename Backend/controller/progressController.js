import mongoose from "mongoose";
import progressSchemaModel from "../models/progressModel.js";
import '../models/connection.js'

export const save=async(req,res)=>{
    try{
        //console.log(req.body);
    await progressSchemaModel.create(req.body)
    res.status(200).json({"progress":"saved"})
    }
    catch(e){console.log(e)}
}

export const fetch1=async(req,res)=>{
    try{
        //console.log(req.query);
    const result= await progressSchemaModel.find(req.query);
    //console.log(result);
    res.status(200).json(result)
    }
    catch(e){
        console.log(e)
        res.status(502).json({"m":"a"})
        }
}