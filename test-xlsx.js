const XLSX = require('xlsx');

const data = [
  { "Name": "John", "Link Bukti Transfer": "https://res.cloudinary.com/demo/image/upload/v159898/sample.jpg" }
];

const ws = XLSX.utils.json_to_sheet(data);

// Loop through the cells to find the "Link Bukti Transfer" column
// Actually we know it's column B (index 1)
const cellRef = XLSX.utils.encode_cell({ r: 1, c: 1 });
if(ws[cellRef]) {
  ws[cellRef].t = 's';
  ws[cellRef].v = "Lihat Bukti";
  ws[cellRef].l = { Target: "https://res.cloudinary.com/demo/image/upload/v159898/sample.jpg" };
}

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, "test.xlsx");
console.log("Excel created");
