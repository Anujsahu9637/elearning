import express from 'express'
import * as contactCo from '../controller/contactController.js'

const contactRoute=express.Router();

contactRoute.post("/save",contactCo.save);
contactRoute.get("/fetch1",contactCo.fetch1);

export default contactRoute;