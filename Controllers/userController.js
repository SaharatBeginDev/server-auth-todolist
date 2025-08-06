const db = require('../models')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken');
// const saltRounds = 12;

const register = async (req, res) => {
    try {

        const { username, password, email } = req.body;
        const user = await db.User.findOne({
            where: { username }
        });

        if (user) {
            return res.status(409).json({
                success: false,
                error: {
                    code: 409,
                    message: 'User is already taken.'
                }
            })
        }

        const salt = await bcryptjs.genSalt(12);
        const hashedPassword = await bcryptjs.hash(password, salt)

        await db.User.create({
            username,
            password: hashedPassword,
            email
        });

        res.status(201).json({
            success: true,
            status: {
                code: 201,
                message: 'User created successfully.'
            }
        })

    } catch (err) {
        res.status(500).send({
            success: false,
            error: {
                code: 500,
                message: err.message
            }
        })
    }
}

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await db.User.findOne({ where: { username } })

        if (!user) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 400,
                    message: 'Username or Password is wrong!'
                }
            })
        }

        const isCorrectPassword = await bcryptjs.compare(
            password,
            user.password
        )

        if (!isCorrectPassword) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 400,
                    message: 'Username or Password is wrong!'
                }
            })
        }

        const payload = {
            name: user.username,
            id: user.id
        }

        const token = jwt.sign(payload, "saharatsecret", { expiresIn: 3600 })

        res.status(200).json({
            success: true,
            token,
            message: 'Login successfully.'
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            error: {
                code: 500,
                message: err.message
            }
        })
    }
}

module.exports = {
    register,
    login
}