require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

async function seedData() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        // Xoá dữ liệu cũ (nếu cần)
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        // Tạo nhà cung cấp
        const suppliers = await Supplier.insertMany([
            { name: 'Công ty ABC', address: '123 Đường Lê Lợi, TP.HCM', phone: '0909123456' },
            { name: 'Công ty XYZ', address: '456 Đường Trần Hưng Đạo, Hà Nội', phone: '0911222333' },
            { name: 'Nhà phân phối PQR', address: '789 Đường Nguyễn Huệ, Đà Nẵng', phone: '0933444555' }
        ]);

        // Tạo sản phẩm
        await Product.insertMany([{
                name: 'Laptop Dell',
                price: 15000000,
                quantity: 10,
                supplierId: suppliers[0]._id
            },
            {
                name: 'Chuột Logitech',
                price: 350000,
                quantity: 50,
                supplierId: suppliers[1]._id
            },
            {
                name: 'Bàn phím cơ',
                price: 900000,
                quantity: 20,
                supplierId: suppliers[2]._id
            }
        ]);

        console.log('✅ Đã thêm dữ liệu mẫu thành công!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi khi thêm dữ liệu mẫu:', err.message);
        process.exit(1);
    }
}

seedData();