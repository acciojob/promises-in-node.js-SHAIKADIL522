const fs = require("fs");

function readFile(filePath) {
  return fs.promises.readFile(filePath, "utf8");
}

function sumColumn(filePath, columnName) {
  return readFile(filePath)
    .then((data) => {
      if (!data.trim()) {
        throw new Error("CSV file is empty");
      }

      const [header, ...rows] = data.trim().split(/\r?\n/);
      const index = header
        .split(",")
        .map((h) => h.trim())
        .indexOf(columnName);

      if (index === -1) {
        console.log(`Column '${columnName}' not found in the CSV.`);
        return;
      }

      const sum = rows
        .filter((row) => row.trim())
        .reduce((total, row) => total + Number(row.split(",")[index]), 0);

      console.log(`The Sum of ${columnName} is ${sum}`);
      return sum;
    })
    .catch((error) => {
      if (error.code === "ENOENT") {
        console.log(`ENOENT: no such file or directory, open '${filePath}'`);
      } else {
        console.log(error.message);
      }
    });
}
module.exports = { readFile, sumColumn };
