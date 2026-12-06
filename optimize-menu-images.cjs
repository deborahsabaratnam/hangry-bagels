
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const rootDir = path.join(__dirname, "public", "images", "menu");

let converted = 0;
let failed = 0;

async function convertImages(directory) {
    const entries = fs.readdirSync(directory, {
        withFileTypes: true,
    });

    for (const entry of entries) {
        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            await convertImages(fullPath);
            continue;
        }

        if (path.extname(entry.name).toLowerCase() !== ".png") {
            continue;
        }

        const outputPath = fullPath.replace(/\.png$/i, ".webp");

        const isBagel = fullPath
            .split(path.sep)
            .includes("bagels");

        try {
            let image = sharp(fullPath);

            if (isBagel) {
                // Optimise bagel product images
                image = image
                    .resize({
                        width: 1200,
                        height: 1200,
                        fit: "inside",
                        withoutEnlargement: true,
                    })
                    .webp({
                        quality: 88,
                        alphaQuality: 100,
                        effort: 6,
                    });
            } else {
                // Preserve ingredient resolution for splitting
                image = image.webp({
                    lossless: true,
                    effort: 6,
                });
            }

            await image.toFile(outputPath);

            const originalSize = fs.statSync(fullPath).size;
            const newSize = fs.statSync(outputPath).size;

            converted++;

            console.log(`Converted: ${entry.name}`);
            console.log(`Original: ${(originalSize / 1024).toFixed(2)} KB`);
            console.log(`WebP: ${(newSize / 1024).toFixed(2)} KB\n`);

        } catch (error) {
            failed++;
            console.error(`Failed: ${entry.name}`, error.message);
        }
    }
}

async function main() {
    console.log("\nConverting menu images...\n");

    await convertImages(rootDir);

    console.log("--------------------------------");
    console.log(`Converted: ${converted}`);
    console.log(`Failed: ${failed}`);
    console.log("--------------------------------");
}

main().catch(console.error);
