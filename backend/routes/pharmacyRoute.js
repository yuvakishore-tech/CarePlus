import express from "express";
import pharmacyModel from "../models/pharmacyModel.js";

const pharmacyRouter = express.Router();

// GET /api/pharmacy/medicines - list all medicines (read-only)
pharmacyRouter.get("/medicines", (req, res) => {
    try {
        const medicines = pharmacyModel.find({});
        res.json({ success: true, medicines });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET /api/pharmacy/medicines/:id - get single medicine by ID (read-only)
pharmacyRouter.get("/medicines/:id", (req, res) => {
    try {
        const medicine = pharmacyModel.findById(req.params.id);
        if (!medicine) {
            return res.status(404).json({ success: false, message: "Medicine not found" });
        }
        res.json({ success: true, medicine });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
});

export default pharmacyRouter;
