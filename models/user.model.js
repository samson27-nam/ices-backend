import mongoose from 'mongoose';

const registrationRegex = /^[A-Z]{2,5}\/\d{2}\/[A-Z]{2}\/\d{3}$/;

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User name is required'],
        trim: true,
        minlength: 2,
        maxlength: 50,
    },
    email: {
        type: String,
        required: [true, 'User email is required'],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Please enter a valid email address'],
    },
    password: {
        type: String,
        required: [true, 'User password is required'],
        minlength: 6,

    },
    registrationNumber: {
        type: String,
        required: [true, 'Registration number is required'],
        trim: true,
        minlength: 10,
        maxlength: 14,
        match: [registrationRegex, 'Registration number must match pattern BCET/99/SS/000'],
    },
    role:{
        type: String,
        enum: ['member', 'admin'],
        default: 'member'
    },
    membershipStatus: {
        type: String,
        enum: ['registered', 'not registered'],
        default: 'not registered'
    }
}, {timestamps: true});

const User = mongoose.model('User', userSchema);

export default User;