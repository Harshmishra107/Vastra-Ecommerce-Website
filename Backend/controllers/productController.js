const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");
const { model } = require("mongoose");

const getproducts = async(req,res) =>{
    try{
        const products= await Product.find({});
        res.json(products);

    }
    catch(error){
        res.status(500).json({ 
            error : `${error}`,
            message: "Product fetching error"});
    }
}

const getproductById = async(req,res)=>{
    try{
        const product= await Product.findById(req.params.id);
        if(product){
            res.json(product)
        }
        else{
            res.status(404).json({message:'Product not found'});

        }
    }
    catch(error){
        res.status(500).json({ 

            message: "Product fetching error"});
    }
        
};

const createproduct = async (req,res)=> {
    try{
        const {name, description, price, category, stock}= req.body;
        let imageURL='';
        if(req.file){
            const result= await cloudinary.uploader.upload(req.file.path);
            console.log(result);
            imageURL= result.secure_url;
        }

        const savedproduct= await Product.create({
            name, 
            description,
            price,
            category,
            stock,
            imageURL
        });
        res.status(201).json(savedproduct);


    }
    catch(error){
        res.status(500).json({ 
            error : `${error}`,
            message: "Product creating  error"});
    }
};

const updateProduct = async (req,res) =>{
    try{
        const {name, description, price, category, stock}= req.body;
        console.log("REQ.BODY:", req.body);
        const product= await Product.findById(req.params.id);
        if(product){
            product.name= name || product.name;
            product.description= description ||product.description;
            product.price=  price || product.price;
            product.category= category|| product.category;
            product.stock= stock || product.stock;

            if(req.file){
                const result= await cloudinary.uploader.upload(req.file.path);
                console.log(result);
                product.imageURL= result.secure_url;
            }
            const updatedproduct = await product.save();
            res.json(updatedproduct);

        }
        else{
            res.status(400).json({message : "Product not found"});

        }

    }
    catch(error){
        res.status(500).json({ 
            error : `${error}`,
            message: "Product creating  error"});
    }
};

const deleteProduct= async(req,res)=>{
    try{
        const product= await Product.findById(req.params.id);
        if(product){
            await product.deleteOne();
            res.json({message:'Product reoved'});
        }
        else{
            res.status(404).json({message: 'Product not Found'});

        }
    }
    catch(error){
        res.status(500).json({ 
            error : `${error}`,
            message: "Error in deleting product"});
    }

};
module.exports = {
    getproducts, getproductById, createproduct, updateProduct, deleteProduct
};


