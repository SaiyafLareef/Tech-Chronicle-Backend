import { test } from "../../models/user.model.js"

async function httpGetUser(req, res) {
    try {
        const result = await test()
        res.status(200).json({
            success: true,
            message: 'Database connected successfully!',
            time: result.now
        });
    } catch(error) {
        console.error('Database connection error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed',
            error: error.message
        });
    }
}

export { httpGetUser }