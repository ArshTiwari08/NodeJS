import fs from "fs";

function logReqRes(filename) {
    return (req, res, next) => {
        fs.appendFile(
            filename,
            `\n${Date.now()} : ${req.ip} ${req.method} : ${req.path}`,
            (err) => {
                if (err) {
                    console.log("Error writing log file:", err);
                    return res.status(500).send("Internal Server Error");
                }

                next();
            }
        );
    };
}

export default logReqRes;