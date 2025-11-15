import { asynchandler } from "../utils/asynchandler.js";
import { apierror } from "../utils/apierror.js";
import { apiresponse } from "../utils/apiresponse.js";
import { Password } from "../models/passmodel.js";

// Create/Save a new password
const createPassword = asynchandler(async (req, res) => {
    const { site, username, password } = req.body;

    // Validate required fields
    if ([site, username, password].some((field) => field?.trim() === "")) {
        throw new apierror(400, "All fields are required");
    }

    // Get user ID from authenticated user
    const userId = req.user?.id;
    if (!userId) {
        throw new apierror(401, "User not authenticated");
    }

    // Create password entry
    const passwordEntry = await Password.create({
        site: site.trim(),
        username: username.trim(),
        password,
        user: userId
    });

    // Return created password without sensitive data
    const createdPassword = await Password.findById(passwordEntry._id).select("-password");

    if (!createdPassword) {
        throw new apierror(500, "Something went wrong while saving the password");
    }

    return res.status(201).json(
        new apiresponse(201, createdPassword, "Password saved successfully")
    );
});

// Get all passwords for the authenticated user
const getAllPasswords = asynchandler(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        throw new apierror(401, "User not authenticated");
    }

    // Get all passwords for the user
    const passwords = await Password.find({ user: userId });

    return res.status(200).json(
        new apiresponse(200, passwords, "Passwords retrieved successfully")
    );
});

// Get a specific password by ID (for authenticated user only)
const getPassword = asynchandler(async (req, res) => {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
        throw new apierror(401, "User not authenticated");
    }

    // Find password and ensure it belongs to the authenticated user
    const password = await Password.findOne({ _id: id, user: userId });

    if (!password) {
        throw new apierror(404, "Password not found");
    }

    return res.status(200).json(
        new apiresponse(200, password, "Password retrieved successfully")
    );
});

// Update a password
const updatePassword = asynchandler(async (req, res) => {
    const { id } = req.params;
    const { site, username, password } = req.body;
    const userId = req.user?.id;

    if (!userId) {
        throw new apierror(401, "User not authenticated");
    }

    // Validate at least one field is provided
    if (!site && !username && !password) {
        throw new apierror(400, "At least one field must be provided for update");
    }

    // Build update object
    const updateFields = {};
    if (site) updateFields.site = site.trim();
    if (username) updateFields.username = username.trim();
    if (password) updateFields.password = password;

    // Update password and ensure it belongs to the authenticated user
    const updatedPassword = await Password.findOneAndUpdate(
        { _id: id, user: userId },
        { $set: updateFields },
        { new: true }
    );

    if (!updatedPassword) {
        throw new apierror(404, "Password not found or unauthorized");
    }

    return res.status(200).json(
        new apiresponse(200, updatedPassword, "Password updated successfully")
    );
});

// Delete a password
const deletePassword = asynchandler(async (req, res) => {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
        throw new apierror(401, "User not authenticated");
    }

    // Delete password and ensure it belongs to the authenticated user
    const deletedPassword = await Password.findOneAndDelete({ _id: id, user: userId });

    if (!deletedPassword) {
        throw new apierror(404, "Password not found or unauthorized");
    }

    return res.status(200).json(
        new apiresponse(200, {}, "Password deleted successfully")
    );
});

export {
    createPassword,
    getAllPasswords,
    getPassword,
    updatePassword,
    deletePassword
};
