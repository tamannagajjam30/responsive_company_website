
const express = require('express');
const db = require('../db');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// CREATE A NEW BOOKING
router.post('/', verifyToken, async (req, res) => {
    try {
        const {
            service_name,
            appointment_date,
            appointment_time
        } = req.body;

        if (!service_name || !appointment_date || !appointment_time) {
            return res.status(400).json({
                message: 'All booking details are required'
            });
        }

        const [result] = await db.promise().query(
            `INSERT INTO bookings
            (user_id, service_name, appointment_date, appointment_time)
            VALUES (?, ?, ?, ?)`,
            [
                req.user.id,
                service_name,
                appointment_date,
                appointment_time
            ]
        );

        res.status(201).json({
            message: 'Appointment booked successfully!',
            bookingId: result.insertId
        });

    } catch (error) {
        console.error('Booking error:', error);

        res.status(500).json({
            message: 'Unable to create booking'
        });
    }
});

// GET BOOKINGS FOR THE LOGGED-IN CUSTOMER
router.get('/my-bookings', verifyToken, async (req, res) => {
    try {
        const [bookings] = await db.promise().query(
            `SELECT id, service_name, appointment_date,
                    appointment_time, status, created_at
             FROM bookings
             WHERE user_id = ?
             ORDER BY appointment_date DESC, appointment_time DESC`,
            [req.user.id]
        );

        res.status(200).json({
            bookings: bookings
        });

    } catch (error) {
        console.error('Fetch bookings error:', error);

        res.status(500).json({
            message: 'Unable to fetch bookings'
        });
    }
});

module.exports = router;
