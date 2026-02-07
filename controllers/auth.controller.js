import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {JWT_EXPIRES_IN, JWT_SECRET, ADMIN_CODE} from "../config/env.js";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try{
        //create a new user
        const {name, email, password, registrationNumber, role, adminCode, membershipStatus} = req.body;

        //check if user already exists
        const existingUser = await User.findOne({ email });

        if(existingUser){
            const error = new Error('User already exists');
            error.statusCode = 409;
            throw error;
        }

        //Validate role: only allow creating admin when correct adminCode provided
        let assignedRole = 'member';
        if(role === 'admin'){
            if(!ADMIN_CODE || adminCode !== ADMIN_CODE){
                const error = new Error('Invalid admin code');
                error.statusCode = 403;
                throw error;
            }
            assignedRole = 'admin';
        }

        //Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create([{name, email, registrationNumber, password: hashedPassword, role: assignedRole, membershipStatus: membershipStatus || 'not registered'}], {session});

        //so they can sign in
        const token = jwt.sign({userId: newUsers[0]._id, role: newUsers[0].role}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        await session.commitTransaction();
        session.endSession()
        res.status(201).json(
            {
                success: true,
                message: 'User successfully signed up',
                data: {
                    token,
                    user: {
                        ...newUsers[0].toObject(),
                        password: undefined
                    }
                }
            }
        )
    } catch (error){
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
}

export const signIn = async (req, res, next) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if(!user){
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

       const isPasswordValid = await bcrypt.compare(password, user.password);

        if(!isPasswordValid){
            const error = new Error('Invalid Password');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign({userId: user._id, role: user.role}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        const userObj = user.toObject();
        userObj.password = undefined;

        res.status(200).json({
            success: true,
            message: 'User successfully signed in',
            data: {
                token,
                user: userObj
            }

        })
    } catch(error){
        next(error)
    }

}

export const signOut = async (req, res, next) => {
    try {
        // Clear the authentication cookie
        res.clearCookie('token');

        res.status(200).json({
            success: true,
            message: 'User successfully signed out'
        });
    } catch (error) {
        next(error);
    }
} 