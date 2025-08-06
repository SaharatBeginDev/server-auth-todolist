const db = require('../models')

const botCreateTask = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await db.User.findOne({ where: { id: userId } });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: { code: 404, message: 'User not found.' }
            });
        }

        const tasks = [];
        for (let i = 1; i < 50000; i++) {
            tasks.push({
                task: `debug task ${i}`,
                userId: userId
            });
        }

        const result = await db.Todolist.bulkCreate(tasks, { validate: true });
        console.log('Inserted:', result.length); // ตรวจสอบว่าใส่ได้กี่รายการ

        res.status(201).json({ message: 'Bot added tasks.', count: result.length });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            error: { code: 500, message: err.message, stack: err.stack }
        });
    }
};


const createTask = async (req, res) => {
    try {
        const userId = req.user.id;
        const { task } = req.body;

        const user = await db.User.findOne({
            where: {
                id: userId
            }
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 404,
                    message: 'User not found.'
                }
            })
        }

        const addTask = await db.Todolist.create({
            task: task,
            userId: userId
        })

        res.status(201).send(addTask)
    } catch (err) {
        res.status(500).send({ message: err.message })
    }
}

const getAllTask = async (req, res) => {
    try {
        const allTask = await db.Todolist.findAll();
        res.status(200).json(allTask)
    } catch (err) {
        res.status(500).json({
            Error: err.message
        })
    }
}

const getMyTasks = async (req, res) => {
    try {
        const userId = req.user.id;
        const tasks = await db.Todolist.findAll({ where: { userId } });

        res.status(200).json({
            success: true,
            data: tasks
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: {
                code: 500,
                message: 'Failed to retrieve tasks',
                detail: err.message
            }
        });
    }
};


module.exports = {
    createTask,
    getAllTask,
    getMyTasks,
    botCreateTask
}