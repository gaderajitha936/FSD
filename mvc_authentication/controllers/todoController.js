
import Todo from "../models/todoModel.js";

export const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create({
            title: req.body.title,
            user: req.user.id
        });

        res.status(201).json({
            message: "Todo created successfully",
            todo
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({
            user: req.user.id
        });

        res.json(todos);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json({
            message: "Todo deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
