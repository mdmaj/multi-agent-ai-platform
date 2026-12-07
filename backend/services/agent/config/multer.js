import fs from "fs";
import path from "path";
import multer from "multer";

const uploadDir = path.resolve("./temp");

if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination(req,file,callBack){
        callBack(null, uploadDir);
    },
    filename(req,file,callBack){
        const originalName = path.basename(file.originalname);
        const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, "_");
        callBack(null, `${Date.now()}-${safeName || "upload"}`);
    }
});

const fileFilter = (req,file,callBack) => {
    if (file.mimetype === "application/pdf" ||
        file.mimetype?.startsWith("image/")) {
            callBack(null, true);
        }else{
            callBack(new Error("Only PDF and images are allowed."));
        }
};

export default multer({
    storage, fileFilter, limits:{
        fileSize: 20*1024*1024
    }
});