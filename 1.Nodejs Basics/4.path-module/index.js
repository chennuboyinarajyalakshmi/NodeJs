const path = require("path");

console.log("Directory name:", path.dirname(__filename));

console.log("File name", path.basename(__filename));

console.log("file extension", path.extname(__filename));

const joinPath = path.join("/user", "documents", "node", "projects");
console.log("Joined path", joinPath);
//Joined path: /user/documents/node/projects

const resolvePath = path.resolve("user", "documents", "node", "project");
console.log("Resolve path:", resolvePath);
//Resolved path: /home/rajyalaskhmi/Desktop/MyApp/user/documents/node/project

const normalizePath = path.normalize("/user/.documents/../node/projects");
console.log("normalizePath", normalizePath);
//normalized Path :/user/node/projects
