const express= require("express");
const router= express.Router();
const {protect} = require("../middleware/authMiddleware.js");
const {admin} = require("../middleware/adminMiddleware.js");
const {getproducts, getproductById, createproduct,updateProduct,deleteProduct}= require("../controllers/productController.js");
const multer= require('multer');
const upload= multer({dest: 'uploads'});




router.route('/').get(getproducts).post(protect,admin,upload.single('image'), createproduct);
router.route('/:id').get(getproductById).put(protect,admin,upload.single('image'), updateProduct).delete(protect,admin,deleteProduct);

module.exports= router;

