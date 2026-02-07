import User from '../models/user.model.js'
import bcrypt from 'bcryptjs';

export const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json({success: true, data: users});
    } catch (error){
        next(error);
    }
}

export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if(!user){
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({success: true, data: user});
    } catch (error){
        next(error);
    }
}

export const createUser = async (req, res, next) => {
    try {
        const {name, email, password, registrationNumber, role, membershipStatus} = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            const error = new Error('User with this email already exists');
            error.statusCode = 409;
            throw error;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            registrationNumber,
            role: role || 'member',
            membershipStatus: membershipStatus || 'not registered'
        });

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {
                ...newUser.toObject(),
                password: undefined
            }
        });
    } catch (error) {
        next(error);
    }
}

export const updateUser = async (req, res, next) => {
    try {
        const {name, email, password, registrationNumber, role, membershipStatus} = req.body;
        const userId = req.params.id;

        // Find user
        const user = await User.findById(userId);
        if(!user){
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        // Check if new email already exists (if email is being updated)
        if(email && email !== user.email){
            const existingUser = await User.findOne({email});
            if(existingUser){
                const error = new Error('Email already in use');
                error.statusCode = 409;
                throw error;
            }
        }

        // Update fields
        if(name) user.name = name;
        if(email) user.email = email;
        if(registrationNumber) user.registrationNumber = registrationNumber;
        if(role) user.role = role;
        if(membershipStatus) user.membershipStatus = membershipStatus;

        // Hash new password if provided
        if(password){
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        await user.save();

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: {
                ...user.toObject(),
                password: undefined
            }
        });
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const userId = req.params.id;

        // Find and delete user
        const user = await User.findByIdAndDelete(userId);

        if(!user){
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
}