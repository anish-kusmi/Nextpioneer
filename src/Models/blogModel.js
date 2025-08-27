const mongoose = require('mongoose')

const userSchema = new mongoose.schema({
    title:{
        type: String ,
        required: True
    },
    cotent:{
      type: String ,
        required: True
    },
    author:{
         type: String ,
        required: True
    },

})
const User = mongoose.model("blog", userSchema);
module.exports = blog;