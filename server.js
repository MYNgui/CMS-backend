const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/Authentication/authRoutes');
const itemRoutes = require('./src/routes/Items/itemRoutes');
const inventoryRoutes = require('./src/routes/Inventory/inventoryRoutes');
const productRoutes = require('./src/routes/productRoutes');
const warehouseRoutes = require('./src/routes/warehouseRoutes');
const floorRoutes = require('./src/routes/floorRoutes');
const shelfRoutes = require('./src/routes/shelfRoutes');
const stateRoutes = require('./src/routes/stateRoutes');
const cityRoutes = require('./src/routes/cityRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const contactRoutes = require('./src/routes/contactRoutes');
const companyRoutes = require('./src/routes/companyRoutes');
const userRoutes = require('./src/routes/Users/userRoutes');
const statusRoutes = require('./src/routes/Common/statusRoutes');
const commonRoutes = require('./src/routes/commonRoutes');


require('dotenv').config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/crud/products', productRoutes);
app.use('/crud/warehouses', warehouseRoutes);
app.use('/crud/floors', floorRoutes);
app.use('/crud/shelves', shelfRoutes);
app.use('/crud/state', stateRoutes);
app.use('/crud/city', cityRoutes);
app.use('/api/orders', orderRoutes);
app.use('/crud/contacts', contactRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/status', statusRoutes);
app.use('/comm', commonRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
