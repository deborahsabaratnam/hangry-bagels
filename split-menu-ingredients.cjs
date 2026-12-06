
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const rootDir = path.join(
    __dirname,
    "public",
    "images",
    "menu",
    "ingredients"
);

const ingredients = [
    { folder: "cheddar", source: "cheddar.webp", prefix: "cheddar" },
    { folder: "chilli", source: "chilli.webp", prefix: "chilli-flake" },
    { folder: "cinnamon", source: "cinnamon.webp", prefix: "cinnamon" },
    { folder: "cinnamon-crunch", source: "cinnamon-crunch.webp", prefix: "cinnamon-crunch" },
    { folder: "herbs", source: "herbs.webp", prefix: "herb" },
    { folder: "jalapeno", source: "jalapeno.webp", prefix: "jalapeno" },
    { folder: "pumpkin", source: "pumpkin.webp", prefix: "pumpkin-seed" },
];

async function splitIngredient(item) {
    const directory = path.join(rootDir, item.folder);
    const sourcePath = path.join(directory, item.source);

    if (!fs.existsSync(sourcePath)) {
        throw new Error(`Source file not found: ${sourcePath}`);
    }

    const metadata = await sharp(sourcePath).metadata();

    if (!metadata.hasAlpha) {
        throw new Error("Image does not have a transparency channel.");
    }

    const { data, info } = await sharp(sourcePath)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

    const { width, height, channels } = info;

    // Detect columns containing visible pixels.
    const occupied = new Array(width).fill(false);

    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            const alpha = data[
                (y * width + x) * channels + channels - 1
            ];

            if (alpha > 60) {
                occupied[x] = true;
                break;
            }
        }
    }

    // Identify horizontal ingredient regions.
    const regions = [];
    let start = -1;

    for (let x = 0; x <= width; x++) {
        if (x < width && occupied[x]) {
            if (start === -1) start = x;
        } else if (start !== -1) {
            regions.push({
                left: start,
                right: x - 1,
            });

            start = -1;
        }
    }

    // Merge small gaps within the same ingredient.
    const merged = [];
    const gapThreshold = Math.max(
        2,
        Math.round(width * 0.003)
    );

    for (const region of regions) {
        const previous = merged[merged.length - 1];

        if (
            previous &&
            region.left - previous.right <= gapThreshold
        ) {
            previous.right = region.right;
        } else {
            merged.push({ ...region });
        }
    }

    const pieces = merged.filter(
        region =>
            region.right - region.left + 1 >
            width * 0.015
    );

    if (pieces.length !== 3) {
        throw new Error(
            `Expected 3 ingredients, detected ${pieces.length}.`
        );
    }

    for (let i = 0; i < pieces.length; i++) {
        const piece = pieces[i];

        let top = height;
        let bottom = -1;

        // Detect vertical ingredient boundaries.
        for (let y = 0; y < height; y++) {
            for (let x = piece.left; x <= piece.right; x++) {
                const alpha = data[
                    (y * width + x) * channels + channels - 1
                ];

                if (alpha > 15) {
                    top = Math.min(top, y);
                    bottom = Math.max(bottom, y);
                }
            }
        }

        // Keep a small transparent margin.
        const padding = 8;

        const left = Math.max(0, piece.left - padding);
        const right = Math.min(width - 1, piece.right + padding);

        top = Math.max(0, top - padding);
        bottom = Math.min(height - 1, bottom + padding);

        const outputName =
            `${item.prefix}-${String(i + 1).padStart(2, "0")}.webp`;

        const outputPath = path.join(directory, outputName);

        await sharp(sourcePath)
            .extract({
                left,
                top,
                width: right - left + 1,
                height: bottom - top + 1,
            })
            .resize({
                width: 512,
                height: 512,
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({
                quality: 90,
                alphaQuality: 100,
                effort: 6,
            })
            .toFile(outputPath);

        const size = fs.statSync(outputPath).size / 1024;

        console.log(
            `Created: ${outputName} (${size.toFixed(2)} KB)`
        );
    }
}

async function main() {
    let successful = 0;
    let failed = 0;

    console.log("\nSplitting menu ingredients...\n");

    for (const item of ingredients) {
        try {
            await splitIngredient(item);
            successful++;
        } catch (error) {
            failed++;
            console.error(
                `Failed: ${item.folder} — ${error.message}`
            );
        }
    }

    console.log("\n--------------------------------");
    console.log(`Successful ingredient sheets: ${successful}`);
    console.log(`Failed ingredient sheets: ${failed}`);
    console.log("--------------------------------");
}

main().catch(console.error);
