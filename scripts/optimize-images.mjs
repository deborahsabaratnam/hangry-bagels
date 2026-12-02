
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputRoot = 'raw assets';
const outputRoot = 'public/images';

const categories = [
    {
        folder: 'bagels',
        width: 1200,
        height: 1200,
        quality: 90,
        trim: false,
    },
    {
        folder: 'toppings',
        width: 128,
        height: 128,
        quality: 90,
        trim: true,
    },
    {
        folder: 'props',
        width: 1200,
        height: 1200,
        quality: 90,
        trim: false,
    },
];

let totalOriginal = 0;
let totalOptimized = 0;
let processed = 0;
let failed = 0;

async function optimizeImages() {
    for (const category of categories) {
        const inputDir = path.join(inputRoot, category.folder);
        const outputDir = path.join(outputRoot, category.folder);

        await fs.mkdir(outputDir, { recursive: true });

        const files = await fs.readdir(inputDir);

        for (const file of files) {
            if (!file.toLowerCase().endsWith('.png')) continue;

            const inputPath = path.join(inputDir, file);

            const outputName = file
                .replace(/\.png$/i, '')
                .toLowerCase()
                .replace(/\s+/g, '-') + '.webp';

            const outputPath = path.join(outputDir, outputName);

            try {
                const originalSize = (await fs.stat(inputPath)).size;

                let image = sharp(inputPath).ensureAlpha();

                if (category.trim) {
                    image = image.trim({
                        background: '#00000000',
                        threshold: 10,
                    });
                }

                await image
                    .resize({
                        width: category.width,
                        height: category.height,
                        fit: 'contain',
                        background: {
                            r: 0,
                            g: 0,
                            b: 0,
                            alpha: 0,
                        },
                        withoutEnlargement: true,
                    })
                    .webp({
                        quality: category.quality,
                        alphaQuality: 100,
                        effort: 6,
                    })
                    .toFile(outputPath);

                const optimizedSize = (await fs.stat(outputPath)).size;

                totalOriginal += originalSize;
                totalOptimized += optimizedSize;
                processed++;

                const reduction = (
                    (1 - optimizedSize / originalSize) * 100
                ).toFixed(1);

                console.log(
                    `✓ ${outputName} | ` +
                    `${(originalSize / 1024).toFixed(1)} KB → ` +
                    `${(optimizedSize / 1024).toFixed(1)} KB | ` +
                    `${reduction}% reduction`
                );
            } catch (error) {
                failed++;
                console.error(`✗ ${file}: ${error.message}`);
            }
        }
    }

    console.log('\n========== OPTIMIZATION SUMMARY ==========');
    console.log(`Images processed: ${processed}`);
    console.log(`Failed images: ${failed}`);
    console.log(`Original size: ${(totalOriginal / 1048576).toFixed(2)} MB`);
    console.log(`Optimized size: ${(totalOptimized / 1048576).toFixed(2)} MB`);

    if (totalOriginal > 0) {
        console.log(
            `Total reduction: ${((1 - totalOptimized / totalOriginal) * 100).toFixed(1)
            }%`
        );
    }

    console.log('==========================================');

    if (failed > 0) process.exitCode = 1;
}

optimizeImages().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
