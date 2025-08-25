// models/user.model.js
// Purpose: Define the User shape and keep password security close to the data layer.
import mongoose from "mongoose"
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
      username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
},{ timestamps: true })

// Pre-save hook: hash passwords automatically before writing to DB.
// Why here (and not in controllers)?
// - DRY & safety: any place that calls user.save() benefits from hashing.
// - Separation of concerns: controllers focus on flow, models on data rules.

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next()
    const saltRounds = 10
    this.password = await bcrypt.hash(this.password. saltRounds)
    next()
})

// Instance method: compare candidate password with the hashed one.
userSchema.methods.matchPassword = function (candidate) {
    return bcrypt.compare(candidate, this.password)
}

const User = mongoose.model("User", userSchema);
export default User;