import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../config/s3.js";


export const uploadToS3= async (filename, buffer, contentType)=>{
    if (!process.env.AWS_BUCKET_NAME) {
        throw new Error("AWS_BUCKET_NAME is not configured");
    }

    await s3.send(
        new PutObjectCommand({
            Bucket:process.env.AWS_BUCKET_NAME,
            Body: buffer,
            Key: filename,
            ContentType:contentType
        })
    )

    return filename
}