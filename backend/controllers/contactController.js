const Contact = require("../models/Contact");
const moment = require('moment');

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    if (contacts.length > 0) {
      res.json(contacts);
    } else {
      res.json({ result: "No Contact Found!!" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addContact = async (req, res) => {
  try {
    const contact = new Contact({
        ...req.body,
        submitted_at: moment().format("YYYY-MM-DD HH:mm:ss")
    });
    const result = await contact.save();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};