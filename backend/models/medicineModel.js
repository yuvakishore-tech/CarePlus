import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.resolve(__dirname, "../data/medicines.json");

const readAll = () => {
    if (!fs.existsSync(filePath)) {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, "[]", "utf-8");
        return [];
    }
    const raw = fs.readFileSync(filePath, "utf-8").trim();
    return raw ? JSON.parse(raw) : [];
};

const writeAll = (records) => {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(records, null, 2), "utf-8");
};

const matchesQuery = (record, query = {}) => {
    return Object.entries(query).every(([key, value]) => record[key] === value);
};

const medicineModel = {
    find: (query = {}) => {
        const records = readAll();
        return records.filter((item) => matchesQuery(item, query));
    },

    findById: (id) => {
        const records = readAll();
        return records.find((item) => item._id === id) || null;
    },

    findOne: (query = {}) => {
        const records = readAll();
        return records.find((item) => matchesQuery(item, query)) || null;
    },

    create: (data) => {
        const records = readAll();
        const newRecord = {
            _id: data._id || crypto.randomUUID(),
            name: data.name,
            category: data.category,
            description: data.description,
            price: Number(data.price),
            quantity: data.quantity !== undefined ? Number(data.quantity) : 0,
            lowStockLimit: data.lowStockLimit !== undefined ? Number(data.lowStockLimit) : 10,
            expiryDate: data.expiryDate,
        };
        records.push(newRecord);
        writeAll(records);
        return newRecord;
    },

    updateById: (id, updates) => {
        const records = readAll();
        const index = records.findIndex((item) => item._id === id);
        if (index === -1) return null;
        const normalized = { ...updates };
        if (normalized.price !== undefined) normalized.price = Number(normalized.price);
        if (normalized.quantity !== undefined) normalized.quantity = Number(normalized.quantity);
        if (normalized.lowStockLimit !== undefined) normalized.lowStockLimit = Number(normalized.lowStockLimit);
        records[index] = { ...records[index], ...normalized, _id: records[index]._id };
        writeAll(records);
        return records[index];
    },

    deleteById: (id) => {
        const records = readAll();
        const index = records.findIndex((item) => item._id === id);
        if (index === -1) return null;
        const [deleted] = records.splice(index, 1);
        writeAll(records);
        return deleted;
    },
};

export default medicineModel;
