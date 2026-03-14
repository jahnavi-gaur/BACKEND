import { ImageKit } from "@imagekit/nodejs";
import "dotenv/config";

const ImageKitClient = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file) {

    const result = await ImageKitClient.files.upload({
        file: file.buffer.toString("base64"),
        fileName: `music_${Date.now()}_${file.originalname}`,
        folder: "SpotifyClone/music"
    });

    return result;
}

export default uploadFile;