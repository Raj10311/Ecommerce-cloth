const mongoose = require("mongoose")
const DB =
    async function () {

        try {
            await mongoose.connect(`mongodb+srv://raj1208:rajhemani@cluster0.op6oixk.mongodb.net/Ecommerce`).then(
                () => { console.log("Mongoose Connected") })
        }
        catch (error) {
            {
                console.log(error)

            }

        }
    }




module.exports = DB;