import mo from 'mongoose';

const courseSc= new mo.Schema({
    _id:Number,
    title :{
        type:String,
        required:true
        },
    price:{
        type:String
        //required:true, 
    },
    description:{
        type:String,
        required:true
    },
    duration:{
        type:String,
        
        trim:true,
    },
    thumbnail:{
        type:String
    },
    instructorid:{
        type:String
    },
    status: {
        type: String
      },
          syllabus: [
        {
          title: String,
          videos: [
            {
              title: String,
              url: String
            }
          ]
        }
      ],
      syllabusPdf: String,
      test:[
        {
            question:String,
            option1:String,
            option2:String,
            option3:String,
            option4:String,
            answer:String

        }
      ],

    info:String
},
 {
    timestamps:true
 }
)

const courseScModel=mo.model("course",courseSc);

export default courseScModel;