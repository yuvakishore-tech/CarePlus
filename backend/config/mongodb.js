import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "../data");
const dataFiles = ["users.json", "doctors.json", "appointments.json", "medicines.json"];

const connectDB = async () => {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    for (const fileName of dataFiles) {
        const filePath = path.join(dataDir, fileName);
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, "[]", "utf-8");
        }
    }

    console.log("Local JSON Database Initialized");
};

export default connectDB;
