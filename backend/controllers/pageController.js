const Page = require("../models/Page");

exports.getPages = async (req, res) => {
  try {
    const pages = await Page.find();
    if (pages.length > 0) {
      res.json(pages);
    } else {
      res.json({ result: "No Page Found!!" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPageByName = async (req, res) => {
  try {
    const { name } = req.params;
    const page = await Page.findOne({ page_name: name });

    if (page) {
      res.json(page);
    } else {
      res.json({ result: "Page not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};