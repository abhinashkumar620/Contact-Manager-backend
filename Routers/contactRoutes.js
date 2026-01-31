import express from "express";
import { createContact, getAllContacts, updateContact, deleteContact, getOneContacts } from "../controllers/contactController.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", getAllContacts);
router.get("/:id", getOneContacts);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;
