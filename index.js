const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

let foods = [
    { id: 1, name: "Chickenjoy", restaurant: "Jollibee", price: 120 },
    { id: 2, name: "Burger", restaurant: "McDo", price: 90 },
    { id: 3, name: "Pizza", restaurant: "Pizza Hut", price: 250 }
]

let orders = []

app.get('/', (req, res) => {
    res.send("FoodPanda API is running")
})

app.get('/api/foods', (req, res) => {
    res.json(foods)
})

app.get('/api/foods/:id', (req, res) => {
    const food = foods.find(f => f.id == req.params.id)
    if (!food) return res.status(404).json({ message: "Food not found" })
    res.json(food)
})

app.post('/api/foods', (req, res) => {
    const { name, restaurant, price } = req.body

    if (!name || !restaurant || !price) {
        return res.status(400).json({ message: "Missing fields" })
    }

    const newFood = {
        id: foods.length + 1,
        name,
        restaurant,
        price
    }

    foods.push(newFood)

    res.status(201).json({
        message: "Food added",
        food: newFood
    })
})

app.put('/api/foods/:id', (req, res) => {
    const food = foods.find(f => f.id == req.params.id)
    if (!food) return res.status(404).json({ message: "Food not found" })

    const { name, restaurant, price } = req.body

    if (name) food.name = name
    if (restaurant) food.restaurant = restaurant
    if (price) food.price = price

    res.json({
        message: "Food updated",
        food
    })
})

app.delete('/api/foods/:id', (req, res) => {
    const index = foods.findIndex(f => f.id == req.params.id)
    if (index === -1) return res.status(404).json({ message: "Food not found" })

    foods.splice(index, 1)

    res.json({ message: "Food deleted" })
})

app.post('/api/buy/:id', (req, res) => {
    const food = foods.find(f => f.id == req.params.id)
    if (!food) return res.status(404).json({ message: "Food not found" })

    const order = {
        id: orders.length + 1,
        item: food.name,
        restaurant: food.restaurant,
        price: food.price,
        date: new Date()
    }

    orders.push(order)

    res.json({
        message: "Order placed!",
        order
    })
})

app.get('/api/receipt', (req, res) => {
    if (orders.length === 0) {
        return res.json({ message: "No orders yet" })
    }

    const latest = orders[orders.length - 1]
    res.json(latest)
})

app.listen(port, () => {
    console.log(Server running on http://localhost:${port})
})