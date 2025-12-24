const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/db.json');

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize DB if not exists
if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({
        market: [],
        pest_reports: [],
        schemes: [],
        crops: []
    }, null, 2));
}

const readDb = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading DB:", err);
        return {};
    }
};

const writeDb = (data) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error("Error writing DB:", err);
        return false;
    }
};

const getCollection = (collectionName) => {
    const db = readDb();
    return db[collectionName] || [];
};

const insertItem = (collectionName, item) => {
    const db = readDb();
    if (!db[collectionName]) {
        db[collectionName] = [];
    }

    // Add simple ID and timestamps
    const newItem = {
        _id: Date.now().toString(),
        ...item,
        createdAt: new Date().toISOString()
    };

    db[collectionName].push(newItem);
    writeDb(db);
    return newItem;
};

module.exports = {
    readDb,
    writeDb,
    getCollection,
    insertItem
};
