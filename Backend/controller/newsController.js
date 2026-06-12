import mongoose from "mongoose";
import newsSchemaModel from "../models/newsModel.js";
import '../models/connection.js'

export const save=async(req,res)=>{
    try{
        console.log(req.body);
    await newsSchemaModel.create(req.body)
    res.status(200).json({"news":"saved"})
    }
    catch(e){console.log(e)}
}

export const fetch1=async(req,res)=>{
    try{
        //console.log(req.query);
    const result= await newsSchemaModel.find();
    console.log(result);
    res.status(200).json(result)
    }
    catch(e){
        console.log(e)
        res.status(502).json({"m":"a"})
        }
}