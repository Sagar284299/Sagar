import fs from 'fs';

const jsonFile = "employees.json";

const employees = [
    { id: 1, name: "Sagar", address: "Bengaluru", salary: 50000 },
    { id: 2, name: "Alien", address: "Space", salary: 45000 }
];

// WRITE
fs.writeFile(jsonFile, JSON.stringify(employees, 2), "utf8", (err) => {
    if (err) {
        console.error("Error writing JSON file:", err);
        return;
    }
    console.log("JSON file written successfully");
});

// READ 
fs.readFile(jsonFile, "utf8", (err, data) => {
    if (err) {
        console.error("Error reading JSON file:", err);
    } else {
        console.log("JSON file read successfully");
        const parsedData = JSON.parse(data);
        console.log(parsedData);
    }
});

