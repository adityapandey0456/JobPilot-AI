const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


const userSchema = new mongoose.Schema(
    {

        name: {
            type: String,
            required: true
        },


        email: {
            type: String,
            required: true,
            unique: true
        },


        password: {
            type: String,
            required: true
        },


        skills: [
            {
                type: String
            }
        ],


        resumeUrl: {
            type: String
        }

    },

    {
        timestamps: true
    }
);



// encrypt password before saving

userSchema.pre(
    "save",
    async function () {


        // agar password change nahi hua
        // jaise resume upload time
        // to kuch mat karo

        if (!this.isModified("password")) {
            return;
        }


        const salt =
            await bcrypt.genSalt(10);


        this.password =
            await bcrypt.hash(
                this.password,
                salt
            );

    }
);




// password compare for login

userSchema.methods.matchPassword =
    async function (enteredPassword) {


        return await bcrypt.compare(
            enteredPassword,
            this.password
        );


    };




module.exports =
    mongoose.model(
        "User",
        userSchema
    );