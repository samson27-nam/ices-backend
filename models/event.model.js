import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Event title is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Event description is required'],
        trim: true,
    },
    date: {
        type: Date,
        required: [true, 'Event date is required'],
    },
    location: {
        type: String,
        required: [true, 'Event location is required'],
        trim: true,
    },
    registrationDeadline: {
        type: Date,
        required: [true, 'Registration deadline is required'],
    },
    registeredUsers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
}, {timestamps: true});

const Event = mongoose.model('Event', eventSchema);

export default Event;