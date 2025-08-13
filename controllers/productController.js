const ProductModel = require("../models/productModel");

const productController = {
    getAllProducts: (req, res) => {
        ProductModel.getAll((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    getProductById: (req, res) => {
        ProductModel.getById(req.params.id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results[0] || {});
        });
    },

    searchProduct: (req, res) => {
        ProductModel.search(req.params.keyword, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    createProduct: (req, res) => {
        ProductModel.create(req.body, (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: result.insertId, message: 'Product created' });
        });
    },

    updateProduct: (req, res) => {
        ProductModel.update(req.params.id, req.body, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product updated' });
        });
    },

    softDeleteProduct: (req, res) => {
        ProductModel.softDelete(req.params.id, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product soft-deleted' });
        });
    },

    restoreProduct: (req, res) => {
        ProductModel.restore(req.params.id, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product restored' });
        });
    },

    renderAllProducts: (req, res) => {
    const ProductModel = require("../models/productModel");
    ProductModel.getAll((err, results) => {
        if (err) return res.status(500).send(err.message);
        res.render('products', { products: results }); // ส่งข้อมูลไป views/products.ejs
    });
    }
};




module.exports = productController;
