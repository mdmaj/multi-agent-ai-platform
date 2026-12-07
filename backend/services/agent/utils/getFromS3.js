import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3 } from "../config/s3.js";
import { GetObjectCommand } from "@aws-sdk/client-s3";

export const getFromS3 = async (filename, expireIn = 600) => {
    if (!process.env.AWS_BUCKET_NAME) {
        throw new Error("AWS_BUCKET_NAME is not configured");
    }
    if (!Number.isInteger(expireIn) || expireIn <= 0) {
        throw new Error("S3 URL expiration must be a positive integer");
    }

    return getSignedUrl(
        s3,
        new GetObjectCommand({
            Key: filename,
            Bucket: process.env.AWS_BUCKET_NAME,
        }),
        { expiresIn: expireIn },
    );
};