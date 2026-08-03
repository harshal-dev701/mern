const express = require('express');
const app = express();
const mongoose = require('mongoose');
const { userModel } = require('./Schema/users');
const PORT = 8080
const API_VERSION = "/api"

app.use(express.urlencoded({ extended: true }))
app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb+srv://harshaldev701_db_user:rgPcnRrL0dnmFCMc@cluster0.hvpmjtl.mongodb.net/")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log("MongoDB Error:", err);
    });

app.listen(PORT, (req, res) => {
    console.log("App is Listing on port 8080")
})

// get all Users
app.get(`${API_VERSION}/users`, async (req, res) => {
    const Users = []
    const result = await userModel.find()
    res.send(result)
})

// get singal User
app.get(`${API_VERSION}/users/:id`, () => {
    const id = Number(req.params.id)
    const result = []
    res.status(202).send({ msg: "user Get Successfully", user: result })
})

// create new user
app.post(`${API_VERSION}/users`, async (req, res) => {
    const newUser = req.body;
    const result = await userModel.create({
        first_name: newUser.first_name || "",
        last_name: newUser.last_name || "",
        email: newUser.email || "",
        phone: newUser.phone || "",
        role: newUser.role || "",
    })
    res.status(202).send({ msg: "user Created Successfully", user: result })
})

// delete user
app.delete(`${API_VERSION}/users/:id`, async (req, res) => {
    const id = String(req.params.id)
    const result = await userModel.findByIdAndDelete(id).then((data) => {
        console.log("data---->", data)
        if (data._id) {
            res.status(202).send({ msg: "user Deleted Successfully", user: data })
        } else {
            res.status(400).send({ msg: "something went wrong", user: err.message })
        }
    }).catch((err) => {
        console.log("error---->", err)
        res.status(400).send({ msg: "something went wrong", user: err.message })

    })
})

