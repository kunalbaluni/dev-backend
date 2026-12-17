require("dotenv").config();

const dns = require("node:dns");
const mongoose = require("mongoose");

const dnsServers = process.env.MONGODB_DNS_SERVERS;

if (dnsServers) {
    dns.setServers(dnsServers.split(",").map((server) => server.trim()));
}

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI environment variable is not set");
    }

    await mongoose.connect(uri);

};

module.exports = connectDB;

