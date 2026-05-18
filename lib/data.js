const fs = require("fs");
const path = require("path");

// Module Scaffolding
const lib = {};

lib.basedir = path.join(__dirname, "/../.data/");

// write data on file

lib.create = (dir, file, data, callback) => {
  fs.open(
    lib.basedir + dir + "/" + file + ".json",
    "wx",
    (err, fileDescriptor) => {
      if (!err && fileDescriptor) {
        // convert data in string
        const stringData = JSON.stringify(data);
        fs.writeFile(fileDescriptor, stringData, (err2) => {
          if (!err2) {
            fs.close(fileDescriptor, (err3) => {
              if (!err3) {
                callback(false);
              } else {
                callback("Error closing the file");
              }
            });
          } else {
            callback("Error closing the new file");
          }
        });
      } else {
        callback("There was a fucking error in start");
      }
    },
  );
};

lib.read = (dir, file, callback) => {
  fs.readFile(`${lib.basedir + dir}/${file}.json`, "utf8", (err, data) => {
    callback(err, data);
  });
};

lib.update = (dir, file, data, callback) => {
  fs.open(`${lib.basedir + dir}/${file}.json`, "r+", (err, fileDescriptor) => {
    if (!err && fileDescriptor) {
      // convert data in string
      const stringData = JSON.stringify(data);

      // truncate the file
      fs.ftruncate(fileDescriptor, (err2) => {
        if (!err2) {
          // write file data and fuck it
          fs.writeFile(fileDescriptor, stringData, (err3) => {
            if (!err3) {
              // close the file
              fs.close(fileDescriptor, (err3) => {
                if (!err3) {
                  callback(false);
                } else {
                  callback("Error in last");
                }
              });
            } else {
              callback("Error in close the file");
            }
          });
        } else {
          callback("Error in err2");
        }
      });
    } else {
      callback("Error in first error");
    }
  });
};

module.exports = lib;
