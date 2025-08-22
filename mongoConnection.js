import mongoose from 'mongoose'
import dotenv from 'dotenv'


dotenv.config()

const URL = process.env.MONGODB_URI;


const MonngoDB = () =>{
    return mongoose.connect(URL)
}

export default MonngoDB;