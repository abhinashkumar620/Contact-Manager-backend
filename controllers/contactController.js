import { Contect } from "../Models/ContectModal.js";

// Create Contact
export const createContact = async (req, res) => {
    const { name, gmail, phone } = req.body;
    try {
        let contect = await Contect.findOne({ gmail });
        if (contect) return res.json({ message: "User already exists" });

        contect = await Contect.create({ name, gmail, phone });
        res.json({ message: "Contact saved successfully", contect });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Contacts
export const getAllContacts = async (req, res) => {
    try {
        const contect = await Contect.find().sort({createdAt:-1});
        res.status(200).json({ message: "All Contacts", contect });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//  Get One Contacts
export const getOneContacts = async (req, res) => {
    const id = req.params.id; 
    try {
        const contectone = await Contect.findById(id);
        res.status(200).json({ message: "One Contacts", contectone });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Contact
export const updateContact = async (req, res) => {
    const id = req.params.id;
    const updateData = req.body;
    try {
        const data = await Contect.findByIdAndUpdate(id, updateData, { new: true });
        res.status(200).json({ message: "User updated successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Contact
export const deleteContact = async (req, res) => {
    const id = req.params.id;
    try {
        const deletdata = await Contect.findByIdAndDelete(id);
        res.status(200).json({ message: "User deleted successfully", deletdata });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
