import { Router } from "express";
import {
    createPassword,
    getAllPasswords,
    getPassword,
    updatePassword,
    deletePassword
} from "../controllers/passcontroller.js";
import { verifyjwt } from "../middlewares/auth.js";

const router = Router();

// All password routes require authentication
router.use(verifyjwt);

// Routes for password CRUD operations
router.route("/").post(createPassword); // Create a new password
router.route("/").get(getAllPasswords); // Get all passwords for the user
router.route("/:id").get(getPassword); // Get a specific password by ID
router.route("/:id").put(updatePassword); // Update a password by ID
router.route("/:id").delete(deletePassword); // Delete a password by ID

export default router;
