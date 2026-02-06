use("0-Rittichok");

//collection procedures
//insert 5 procedures
//requird fields: name, price, category, stock
//ที่เหลือเก็บฟิวด์อะไรก็ได้ไม่ต่ำกว่า3ฟลิวด์

db.contacts.insertMany([
    {
        name: "Alice Johnson",
        price: 29.99,
        category: "Electronics",
        stock: 100,
    },
    {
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
