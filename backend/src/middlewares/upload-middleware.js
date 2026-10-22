
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadPath = path.join(
    process.cwd(),
    "uploads",
    "profile-pictures"
);

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        cb(null, `${Date.now()}-${require("crypto").randomUUID()}${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
    const extension = path.extname(file.originalname).toLowerCase();
    const allowedMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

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
        fileSize: 2 * 1024 * 1024,
        files: 1
    }
});

module.exports = uploadProfilePicture;