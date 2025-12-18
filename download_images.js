import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PLACES_JSON_PATH = path.join(__dirname, 'src/data/places.json');
const ASSETS_DIR = path.join(__dirname, 'public/assets/places');

const downloadImage = (url, filename) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(path.join(ASSETS_DIR, filename));
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(filename, () => { });
            reject(err);
        });
    });
};

const processPlaces = async () => {
    const data = fs.readFileSync(PLACES_JSON_PATH, 'utf8');
    const places = JSON.parse(data);

    for (const place of places) {
        // Process main place image
        if (place.image && place.image.startsWith('http')) {
            const filename = `${place.slug}_main.jpg`;
            console.log(`Downloading ${place.title} main image...`);
            try {
                await downloadImage(place.image, filename);
                place.image = `/assets/places/${filename}`;
            } catch (e) {
                console.error(`Error downloading ${place.title} main image:`, e.message);
            }
        }

        // Process sub-places
        if (place.placesToVisit) {
            for (const [index, subPlace] of place.placesToVisit.entries()) {
                if (subPlace.image && subPlace.image.startsWith('http')) {
                    // Create a safe filename from title
                    const safeTitle = subPlace.title.toLowerCase().replace(/[^a-z0-9]/g, '_');
                    const filename = `${place.slug}_${safeTitle}.jpg`;
                    console.log(`Downloading ${subPlace.title} image...`);
                    try {
                        await downloadImage(subPlace.image, filename);
                        subPlace.image = `/assets/places/${filename}`;
                    } catch (e) {
                        console.error(`Error downloading ${subPlace.title} image:`, e.message);
                    }
                }
            }
        }
    }

    fs.writeFileSync(PLACES_JSON_PATH, JSON.stringify(places, null, 2));
    console.log('Finished processing images.');
};

processPlaces();
