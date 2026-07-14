const Property = require("../models/Property");

// Add Property
exports.addProperty = async (req, res) => {

    try {

        const property = await Property.create({
            ...req.body,
            image: req.file ? req.file.filename : ""
        });

        res.status(201).json({
            message: "Property Added Successfully",
            property
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get All Properties
exports.getProperties = async (req, res) => {

    try {

        const properties = await Property.find().populate("owner");

        res.status(200).json(properties);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Property
exports.updateProperty = async (req, res) => {

    try {

        const updateData = {
            ...req.body
        };

        if (req.file) {
            updateData.image = req.file.filename;
        }

        const property = await Property.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        res.json({
            message: "Property Updated Successfully",
            property
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Property
exports.deleteProperty = async (req, res) => {

    try {

        await Property.findByIdAndDelete(req.params.id);

        res.json({
            message: "Property Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};