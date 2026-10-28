
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const uploadPath = path.join(
    process.cwd(),
    "uploads",
    "profile-pictures"
);

fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const filename = `${Date.now()}-${crypto.randomUUID()}${extension}`;

        cb(null, filename);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
    const allowedMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    const extension = path.extname(file.originalname).toLowerCase();

    if (
        !allowedExtensions.includes(extension) ||
        !allowedMimeTypes.includes(file.mimetype)
    ) {
        return cb(
            new Error("Only JPG, JPEG, PNG, and WEBP images are allowed")
        );
    }

    cb(null, true);
};

const uploadProfilePicture = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2 MB
        files: 1
    }
});

module.exports = uploadProfilePicture;