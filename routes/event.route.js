import Router from 'express';
import {createEvent, deleteEvent, getEvent, getEvents, updateEvent, registerForEvent} from "../controllers/event.controller.js";
import authorize from "../middlewares/auth.middleware.js";
import authorizeRoles from '../middlewares/role.middleware.js';

const eventRouter = Router();

//all authenticated users can view events
eventRouter.get('/', getEvents);
eventRouter.get('/:id', getEvent);
eventRouter.post('/register/:id', authorize, registerForEvent);

//only admin can create, update, delete events
eventRouter.post('/', authorize, authorizeRoles('admin'), createEvent);
eventRouter.put('/:id', authorize, authorizeRoles('admin'), updateEvent);
eventRouter.delete('/:id', authorize, authorizeRoles('admin'), deleteEvent);

export default eventRouter;