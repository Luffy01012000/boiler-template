import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

/**
 * User Schema - Represents a user in the system with authentication and role-based access control.
 * Each user can be associated with a client (except super_admin) and has specific permissions.
 * Passwords are hashed before saving to the database for security.
 */
const userSchema = new mongoose.Schema(
    {
        firstname: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            validate: {
                validator: function (firstName) {
                    return /^[a-zA-Z0-9_.-]+$/.test(firstName)
                },
                message: 'Please enter a valid firstname'
            }
        },
        lastname: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            validate: {
                validator: function (lastName) {
                    return /^[a-zA-Z0-9_.-]+$/.test(lastName)
                },
                message: 'Please enter a valid lastname'
            }
        },
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            minlength: 3,
            validate: {
                validator: function (userName) {
                    return /^[a-zA-Z0-9_.-]+$/.test(userName)
                },
                message: 'Please enter a valid username'
            }
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator: function (email) {
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                },
                message: 'Please enter a valid email'
            }
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        collection: 'users'
    }
)
userSchema.virtual('fullName').get(function () {
    return `${this.firstName} ${this.lastName}`
})

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next()
    }

    try {
        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password, salt)
        next()
    } catch (error) {
        next(error)
    }
})

const User = mongoose.model('User', userSchema)
export default User
