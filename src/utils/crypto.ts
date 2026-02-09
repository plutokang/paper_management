import CryptoJS from 'crypto-js';
import type { UploadRawFile } from 'element-plus';

export const encrypt = (text: string, key: string, method = 'AES') => {
    switch (method) {
        case 'AES':
            return CryptoJS.AES.encrypt(text, key).toString();
    }
};

export const decrypt = (text: string, key: string, method = 'AES') => {
    switch (method) {
        case 'AES':
            return CryptoJS.AES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
    }
};

export const fileMD5 = (file: UploadRawFile) => {
    return new Promise((resolve, reject) => {
        file.arrayBuffer().then((buffer: any) => {
            const md5 = CryptoJS.MD5(
                CryptoJS.lib.WordArray.create(buffer)
            ).toString(CryptoJS.enc.Hex);
            resolve(md5);
        });
    });
};
