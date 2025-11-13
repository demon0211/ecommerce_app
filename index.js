const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;
// Simple Mongoose models
const userSchema = new mongoose.Schema({
  name: String,
  email: {type:String, unique:true},
  password: String
}, {timestamps:true});
const productSchema = new mongoose.Schema({
  title:String, description:String, price:Number, image:String, stock:{type:Number, default:10}
}, {timestamps:true});
const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
}, {timestamps:true});
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);
// Connect
mongoose.connect(process.env.MONGO_URI, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('MongoDB connected'))
  .catch(err=> console.error(err));
// Routes
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authMiddleware = async (req,res,next)=>{
  const token = req.header('Authorization')?.replace('Bearer ','');
  if(!token) return res.status(401).json({msg:'No token'});
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  }catch(e){ res.status(401).json({msg:'Invalid token'}) }
};
app.post('/api/auth/register', async (req,res)=>{
  try{
    const {name,email,password} = req.body;
    if(!email||!password) return res.status(400).json({msg:'Missing'});
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({name,email,password:hashed});
    await user.save();
    res.json({msg:'registered'});
  }catch(e){ res.status(400).json({error:e.message}) }
});
app.post('/api/auth/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid'});
    const token = jwt.sign({id:user._id,email:user.email}, process.env.JWT_SECRET, {expiresIn:'7d'});
    res.json({token, user:{id:user._id,name:user.name,email:user.email}});
  }catch(e){ res.status(400).json({error:e.message})}
});
app.get('/api/products', async (req,res)=>{
  const products = await Product.find();
  res.json(products);
});
app.get('/api/products/:id', async (req,res)=>{
  const p = await Product.findById(req.params.id);
  if(!p) return res.status(404).json({msg:'Not found'});
  res.json(p);
});
app.post('/api/orders', authMiddleware, async (req,res)=>{
  const {items,total} = req.body;
  const order = new Order({userId:req.user.id, items, total});
  await order.save();
  res.json({msg:'order placed', orderId:order._id});
});
app.get('/api/me/orders', authMiddleware, async (req,res)=>{
  const orders = await Order.find({userId:req.user.id});
  res.json(orders);
});
app.listen(PORT, ()=> console.log('Server running on', PORT));
