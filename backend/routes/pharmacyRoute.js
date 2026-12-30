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

// POST /api/pharmacy/orders - place an order and decrement stock in pharmacy.json
pharmacyRouter.post("/orders", (req, res) => {
    try {
        const { items } = req.body;
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "Order items are required" });
        }

        for (const item of items) {
            const qty = Number(item.quantity);
            if (!item._id || !Number.isFinite(qty) || qty <= 0) {
                return res.status(400).json({ success: false, message: "Invalid item or quantity" });
            }
            const med = pharmacyModel.findById(item._id);
            if (!med) {
                return res.status(404).json({ success: false, message: `Medicine not found: ${item._id}` });
            }
            if (med.stock < qty) {
                return res.status(400).json({ success: false, message: `Insufficient stock for ${med.name}` });
            }
        }

        const updatedMedicines = [];
        for (const item of items) {
            const qty = Number(item.quantity);
            const med = pharmacyModel.findById(item._id);
            const updated = pharmacyModel.updateById(item._id, { stock: med.stock - qty });
            updatedMedicines.push(updated);
        }

        res.json({
            success: true,
            message: "Order placed successfully",
            medicines: pharmacyModel.find({}),
            ordered: updatedMedicines,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
});

export default pharmacyRouter;
