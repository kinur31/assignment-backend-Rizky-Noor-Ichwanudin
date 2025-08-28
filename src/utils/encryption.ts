import crypto from 'crypto';
import config from '../config/config';

const { secret_key, secret_iv, ecnryption_method } = config;

if (!secret_key || !secret_iv || !ecnryption_method) {
  throw new Error('secretKey, secretIV, and ecnryptionMethod are required');
}

// Generate secret hash with crypto to use for encryption
const key = crypto
  .createHash('sha512')
  .update(secret_key)
  .digest('hex')
  .substring(0, 32);
const encryptionIV = crypto
  .createHash('sha512')
  .update(secret_iv)
  .digest('hex')
  .substring(0, 16);

// Encrypt data
export interface EncryptDataFn {
  (data: string): string;
}

export const encryptData: EncryptDataFn = function (data: string): string {
  const cipher = crypto.createCipheriv(ecnryption_method, key, encryptionIV);
  return Buffer.from(
    cipher.update(data, 'utf8', 'hex') + cipher.final('hex')
  ).toString('base64');
};

// Decrypt data
export interface DecryptDataFn {
  (encryptedData: string): string;
}

export const decryptData: DecryptDataFn = function (encryptedData: string): string {
  // Cek apakah data valid
  if (!encryptedData) {
    throw new Error("Data yang diterima untuk dekripsi kosong");
  }

  // Log data yang masuk untuk pengecekan
  console.log('Encrypted Data:', encryptedData);

  const buff: Buffer = Buffer.from(encryptedData, 'base64');
  const decipher = crypto.createDecipheriv(ecnryption_method, key, encryptionIV);

  try {
    return (
      decipher.update(buff.toString('utf8'), 'hex', 'utf8') +
      decipher.final('utf8')
    );
  } catch (error) {
    console.error("Error during decryption:", error);
    throw new Error("Dekripsi gagal");
  }
};
