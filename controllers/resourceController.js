const Resource = require('../models/Resource');

const createResource = async (req, res) => {
    try {

        const newResource = new Resource(req.body);
        const savedResource = await newResource.save();
        res.status(201).json(savedResource);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getResources = async (req, res) => {
    try {
        //find with an empty object fetches all documents
        // -1 sorts by creation date in descending order
        const resources = await Resource.find({}).sort({ createdAt: -1 });
        res.status(200).json(resources);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);

        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        res.status(200).json({ message: 'Resource Removed' });
    }
    catch(error){
        res.status(500).json({message: 'Server Error', error: error.message});
    }
};

const updateResource = async (req, res) => {
    try {
        console.log('Update request received for ID:', req.params.id);
        console.log('Request body:', req.body);
        
        const { title, url, description, tags } = req.body;
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            { title, url, description, tags },
            { new: true, runValidators: true }
        );

        if (!updatedResource) {
            console.log('Resource not found with ID:', req.params.id);
            return res.status(404).json({ message: 'Resource not found' });
        }

        res.status(200).json(updatedResource);
    } catch (error) {
        console.log('Update error:', error.message);
        res.status(400).json({ message: error.message });
    }
};

module.exports = { createResource, getResources, deleteResource, updateResource };