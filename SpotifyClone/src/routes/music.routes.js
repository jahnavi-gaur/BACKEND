import express from 'express';
import {createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById} from '../controllers/music.controller.js';
import multer from 'multer';
import {authArtist, authUser} from '../middlewares/auth.middleware.js';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 20 * 1024 * 1024 // 20MB
    }

})

const musicRoutes = express.Router()

musicRoutes.post('/upload', authArtist, upload.single('music'), createMusic)

musicRoutes.post("/album", authArtist, createAlbum)

musicRoutes.get("/", authUser, getAllMusics)

musicRoutes.get("/album", authUser, getAllAlbums)

musicRoutes.get("/album/:albumId", authUser, getAlbumById)

export default musicRoutes