import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET_NAME;

export const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL ?? "";

export const isR2Configured = Boolean(
  accountId && accessKeyId && secretAccessKey && bucket,
);

let client: S3Client | null = null;

function getClient(): S3Client {
  if (!isR2Configured) {
    throw new Error(
      "Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY and R2_BUCKET_NAME.",
    );
  }

  if (!client) {
    client = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: accessKeyId as string,
        secretAccessKey: secretAccessKey as string,
      },
    });
  }

  return client;
}

export type PresignedUpload = {
  uploadUrl: string;
  key: string;
  publicUrl: string;
  expiresIn: number;
};

export async function createPresignedUpload({
  key,
  contentType,
  expiresIn = 300,
}: {
  key: string;
  contentType: string;
  expiresIn?: number;
}): Promise<PresignedUpload> {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(getClient(), command, { expiresIn });

  return {
    uploadUrl,
    key,
    publicUrl: publicUrlFor(key),
    expiresIn,
  };
}

export function publicUrlFor(key: string): string {
  if (!R2_PUBLIC_URL) return "";
  return `${R2_PUBLIC_URL.replace(/\/$/, "")}/${key.replace(/^\//, "")}`;
}

export async function deleteObject(key: string): Promise<void> {
  if (!isR2Configured) return;
  await getClient().send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}
