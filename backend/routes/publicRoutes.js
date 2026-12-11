
const express = require("express");
const router = express.Router();

const db = require("../database/db");

// Get all active dentists
router.get("/dentists", (req, res) => {
    db.all(
        "SELECT id, name, specialization, experience FROM dentists WHERE is_active = 1",
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to fetch dentists"
                });
            }

            res.json({
                success: true,
                dentists: rows
            });
        }
    );
});

// Get all dental services
router.get("/services", (req, res) => {
    db.all(
        "SELECT id, name, description, duration, price FROM services",
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to fetch services"
                });
            }

            res.json({
                success: true,
                services: rows
            });
        }
    );
});

module.exports = router;
