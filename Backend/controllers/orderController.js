const Order= require('../models/Order');
const SendEmail = require('../utils/SendEmail');

const createOrder= async(req,res)=>{
    try {
        const {items, totalAmount, address, paymentId}= req.body;
        if(items.length===0||!totalAmount||!address||!paymentId||!items){
            return res.status(400).json({message: "All fields are required to create an order"});
        }
        else{
            const order= await Order.create({
                user: req.user._id,
                items,
                totalAmount,
                address,
                paymentId
            });

            await SendEmail({
                email: req.user.email,
                subject: "Order Confirmation",
                message: `Dear ${req.user.name},\n\nThank you for your order! Your order has been successfully placed. Here are the details:\n\nOrder ID: ${order._id}\nTotal Amount: $${totalAmount}\n\nWe will notify you once your order is shipped.\n\nBest regards,\nVastraa`
            });
            res.status(201).json({
                message: "Order created successfully",
                order: order
            });

        }
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

const myOrders= async(req,res)=>{
    try{
        const orders= await Order.find({user: req.user._id}).populate('items.productId', 'name price');
        res.json(orders);
    }
    catch(error){
        res.status(500).json({message: 'Error fetching your orders: ' + error.message});
    }
};

const getOrders = async(req,res)=>{
    try{
        const orders= await Order.find({}).populate('user', 'id name')
        res.json(orders);
    }
    catch(error){
        res.status(500).json({message: 'Error fetching all orders: ' + error.message});
    }
};

const updateOrderStatus= async(req,res)=>{
    try{
        const {status}= req.body;
        const order= await Order.findById(req.params.id);
        if(order){
            order.status= status;
            await order.save();
            res.json({message: 'Order status updated successfully'});
        }
        else{
            res.status(404).json({message: 'Order not found for updatation'});
        }
    }
    catch(error){
        res.status(500).json({message: 'Error updating order status: ' + error.message});
    }
};
module.exports= {createOrder, myOrders,getOrders,updateOrderStatus};

