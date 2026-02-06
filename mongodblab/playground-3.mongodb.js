use("0-Rittichok");

// db.products.updateMany({"name": "Vaseline"}, {$set: {"price": "499"}});

// db.products.find({"name": "Vaseline"}).pretty();

// db.products.updateMany({ "name":  "Vaseline" }, { $set: { price: 1000 } });

// db.products.deleteMany({ "name": "Nike"});


// // เพิ่มราคาสินค้าที่น้อยกว่า 1000 เป็น 1000
// // $gt, $lt, $gte, $lte, $ne
// db.products.updateMany({ price: { $lt: 1000 }}, { $set: { price: 1000 } });

// db.products.find();

// projections เลือกฟิลด์ที่ต้องการแสดง
// 1 แสดง (inclusion) 0 ไม่แสดง (exclusion)
// _id แสดงโดย default ต้องระบุ 0 ถึงจะไม่แสดง
db.products.find({}, { name:1, price:1, _id:0 });

db.products.find({}, { price: 0 });