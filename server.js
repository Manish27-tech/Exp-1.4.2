const express = require("express");
const app = express();

app.use(express.json());

let cards = [
{ id: 1, suit: "Hearts", value: "A" },
{ id: 2, suit: "Spades", value: "K" },
{id: 3, suit:"Diamond", value: "D"},
{id:4,suit:"Queen", value:"Q"},
{id:5,suit:"King",value:"k1"}
];

let nextId = 3;

// GET all cards
app.get("/cards", (req, res) => {
res.json(cards);
});

// GET card by id
app.get("/cards/:id", (req, res) => {
const card = cards.find(c => c.id === parseInt(req.params.id));

if (!card) {
return res.status(404).json({ message: "Card not found" });
}

res.json(card);
});

// POST create new card
app.post("/cards", (req, res) => {
const { suit, value } = req.body;

if (!suit || !value) {
return res.status(400).json({ message: "Suit and value required" });
}

const newCard = {
id: nextId++,
suit,
value
};

cards.push(newCard);

res.status(201).json(newCard);
});

// PUT update card
app.put("/cards/:id", (req, res) => {
const card = cards.find(c => c.id === parseInt(req.params.id));

if (!card) {
return res.status(404).json({ message: "Card not found" });
}

const { suit, value } = req.body;

if (suit) card.suit = suit;
if (value) card.value = value;

res.json(card);
});

// DELETE card
app.delete("/cards/:id", (req, res) => {
const index = cards.findIndex(c => c.id === parseInt(req.params.id));

if (index === -1) {
return res.status(404).json({ message: "Card not found" });
}

const deleted = cards.splice(index, 1);

res.json(deleted[0]);
});

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});
