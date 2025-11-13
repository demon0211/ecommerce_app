// Simple seed to add sample products
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
mongoose.connect(process.env.MONGO_URI, {useNewUrlParser:true, useUnifiedTopology:true});
const productSchema = new mongoose.Schema({
  title:String, description:String, price:Number, image:String, stock:{type:Number, default:10}
}, {timestamps:true});
const Product = mongoose.model('Product', productSchema);
const data = [
  {title:'Blue T-Shirt', description:'Comfort cotton tee', price:19.99, image:'/images/blue-shirt.jpg'},
  {title:'Running Shoes', description:'Lightweight running shoes', price:59.99, image:'/images/shoes.jpg'},
  {title:'Wireless Headphones', description:'Noise-cancelling', price:89.99, image:'/images/headphones.jpg'}
];
async function seed(){
  await Product.deleteMany({});
  await Product.insertMany(data);
  console.log('Seeded products');
  process.exit(0);
}
seed().catch(e=>{console.error(e); process.exit(1)});
