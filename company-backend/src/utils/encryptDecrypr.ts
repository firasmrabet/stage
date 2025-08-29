import crypto from 'crypto';

const algorithm = 'aes-256-ctr';
const secretKey = process.env.ENCRYPTION_KEY || "1da95a0060df569acca21708e1865b685d36dfb34e9683045072fd71b56ebed4";
const iv = crypto.randomBytes(16); 


const hashedKey = crypto.createHash('sha256').update(secretKey).digest();

export const encrypt = (text: string): string => {
  const cipher = crypto.createCipheriv(algorithm, hashedKey, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return `${iv.toString('hex')}:${encrypted.toString('hex')}`;
};

export const decrypt = (hash: string): string => {
  const [ivString, encryptedText] = hash.split(':');
  const iv = Buffer.from(ivString, 'hex');
  const encryptedBuffer = Buffer.from(encryptedText, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, hashedKey, iv);
  const decrypted = Buffer.concat([decipher.update(encryptedBuffer), decipher.final()]);
  return decrypted.toString();
};
