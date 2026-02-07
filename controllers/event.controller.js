import Event from '../models/event.model.js';

export const createEvent = async (req, res, next) => {
    try {
        const {title, description, date, location, registrationDeadline} = req.body;
        const newEvent = await Event.create({title, description, date, location, registrationDeadline});

        res.status(201).json({
            success: true, 
            data: newEvent
        });
    } catch (error){
        next(error);
    }
}

export const getEvents = async (req, res, next) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            success: true,
            data: events
        });

    } catch (error){
        next(error);
    }   
}

export const getEvent = async (req, res, next) => {
    try {
        const event = await Event.findById(req.params.id);

        if(!event){
            const error = new Error('Event not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true, 
            data: event
        });

    } catch (error){
        next(error);
    }   
}

export const updateEvent = async (req, res, next) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
        
        if(!event){
            const error = new Error('Event not found'); 
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true, 
            data: event
        });

    } catch (error){
        next(error);
    }   
}

export const deleteEvent = async (req, res, next) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id); 
       
        if(!event){
            const error = new Error('Event not found'); 
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true, 
            message: 'Event deleted successfully'
        });

    } catch (error){
        next(error);
    }
}

export const registerForEvent = async (req, res, next) => {
    try {
        const event = await Event.findById(req.params.id);
        
        if(!event){
            const error = new Error('Event not found'); 
            error.statusCode = 404;
            throw error;
        }

        if(event.registeredUsers.includes(req.user._id)){
            const error = new Error('Already registered for this event'); 
            error.statusCode = 400;
            throw error;
        }

        event.registeredUsers.push(req.user._id);
        await event.save();

        res.status(200).json({
            success: true, 
            message: 'Successfully registered for event'
        });
    } catch (error){
        next(error);
    }
}

