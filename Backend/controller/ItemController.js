const Item =require('../model/Item')
const mongoose = require("mongoose");
const createItem = async (req, res) => {
  try {
    const { title, category, status, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const item = await Item.create({
      userId: req.user._id,
      title: title.trim(),
      category,
      status,
      priority,
      dueDate,
    });

    res.status(201).json(item);
  } catch (err) {
    console.error("Create item error:", err);
    res.status(500).json({ message: err.message || "Server error creating item" });
  }
};

const updateItem = async (req, res) => {
  try {
    const updatedItem = await Item.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(updatedItem);
  } catch (err) {
    console.error("Update item error:", err.message);
    res.status(500).json({ message: "Server error updating item" });
  }
};

const deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item deleted" });
  } catch (err) {
    console.error("Delete item error:", err.message);
    res.status(500).json({ message: "Server error deleting item" });
  }
};
const getAllItems=async(req,res)=>{
    try{
     const {status,search,sort}=req.query
      let items = await Item.find({ userId: req.user._id });
       if (status && status !== "All") {
      items = items.filter((item) => item.status === status);
    }
    if(search && search.trim!==""){
        const term=search.trim().toLowerCase()
        items=items.filter((item)=>item.title.toLowerCase().includes(term))
    }
    if (sort === "newest") {
      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === "oldest") {
      items.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === "title") {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "priority") {
      const order = { High: 1, Medium: 2, Low: 3 };
      items.sort(
        (a, b) => (order[a.priority] || 99) - (order[b.priority] || 99)
      );
    }

    res.status(200).json(items);
}
    catch(err){
        res.status(500).json({ message: "Server error fetching data" });
    }
}

// GET /api/items/:id - Get a single item by ID for the logged-in user
const getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findOne({ _id: id, userId: req.user._id });
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(item);
  } catch (err) {
    console.error("Get item by ID error:", err.message);
    res.status(500).json({ message: "Server error fetching item" });
  }
};
module.exports = {
  createItem,
  updateItem,
  deleteItem,
  getItemById,
  getAllItems
};