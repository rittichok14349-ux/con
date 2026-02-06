use("0-Rittichok");

//collection products
//insert 5 products
//requird fields: name, price, category, stock
//ที่เหลือเก็บฟิวด์อะไรก็ได้ไม่ต่ำกว่า3ฟลิวด์

db.products.insertMany([
    {name: "mama", price: 30, category: "Food", stock: 100,},
    {name: "Tom Yum Goong", price: 99, category: "Food", stock: 50,},
    {name: "Soi Chu", price: 500,category: "Food", stock: 10,},
    {name: "meatball", price: 15, category: "Food", stock: 25,},
    {name: "fried rice", price: 80, category: "Food", stock: 30,}
    ]);
db.products.insertMany([
    {"pname":"IPhone","price":15000,"categort":"SmartPhone","stock":"20","Made in":"USA","Color":"Black","status":"In Stock"},
    {"pname":"Samsung","price":21000,"categort":"SmartPhone","stock":"15","Made in":"Korea","Color":"Black","status":"In Stock"},
    {"pname":"OPPO","price":11000,"categort":"SmartPhone","stock":"13","Made in":"China","Color":"Black","status":"In Stock"},
    {"pname":"Vivo","price":9800,"categort":"SmartPhone","stock":"25","Made in":"China","Color":"Black","status":"In Stock"},
    {"pname":"Huawei","price":19000,"categort":"SmartPhone","stock":"14","Made in":"China","Color":"Black","status":"In Stock"},
]);
db.products.insertMany([
    {"name": "coconut", "price":20, "category":"fruit", "stock":"55"},
    {"name": "banana", "price":15, "category":"fruit", "stock":"8"},
    {"name": "orange", "price":40, "category":"fruit", "stock":"50"},
    {"name": "water", "price":10, "category":"water", "stock":"20"},
    {"name": "lays", "price":35, "category":"snack", "stock":"50"}
]);
db.products.insertMany([
    {"name": "Mussels", "price": 168, "category": "Shell", "strok": 10, "original": "United State Of America", "size": "big", "quality": "great" },
    {"name": "Cockle", "price": 180, "category": "Shell", "strok": 12, "original": "United Kingdom", "size": "big", "quality": "great" },
    {"name": "Oyster", "price": 200, "category": "Shell", "strok": 5, "coloriginalor": "India", "size": "big", "quality": "great" },
    {"name": "Scallop", "price": 300, "category": "Shell", "strok": 34, "original": "Germany", "size": "big", "quality": "great" },
    {"name": "Freshwater snail", "price": 60, "category": "Shell", "strok": 100, "original": "Thailand", "size": "big", "quality": "great" },
]);
db.products.insertMany([
{"name": "Vaseline", "price": 399, "categry": "Skin cream", "stock": "10"},
    {"name": "Nivea", "price": 299, "categry": "Skin cream", "stock": "15"},
    {"name": "CeraVe", "price": 526, "categry": "Skin cream", "stock": "20", "weight": 250},
    {"name": "Nike", "price": 2990, "categry": "canvas shoes", "stock": "3", "Site": 38-39},
    {"name": "Adidas", "price": 1590, "categry": "canvas shoes", "stock": "7", "Site": 40-42},
]);

// db.contacts.insertOne({
//     name: "torachel Berry",
//     email: "tomma1.srisuk@example.com",
//     phone: {
//         home: "02-123-4567",
//         mobile: "081-234-5678"
//     },
//     address: {
//         street: "123 Main St",
//         city: "Bangkok",
//         country: "Thailand"
//     },   
//     line_id: "tommas1_line",

// });
// db.contacts.insertMany([
//     {"name": "torachel Berry",tel:"01010101"},
//     {"name": "John Doe", email: "john.doe@example.com"},
//     {"name": "Jane Smith", tel:" 02020202"},
// ]);
