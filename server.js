const express = require('express');
const cors = require('cors');
const { exec } = require('yt-dlp-exec');

const app = express();
app.use(cors()); // Allows your GitHub Pages site to talk to this backend
app.use(express.json());

const PORT = process.env.PORT || 3000;

// API endpoint to fetch direct video download link
app.post('/fetch', async (req, res) => {
    const { url } = req.body;
    
    if (!url) {
        return res.status(400).json({ error: "URL is required" });
    }

    try {
        // Asks yt-dlp to extract the raw video URL without downloading it to the server
        const output = await exec(url, {
            dumpSingleJson: true,
            noWarnings: true,
            preferFreeFormats: true
        });

        // Pull the direct streaming video file link
        const directDownloadUrl = output.url || output.formats.reverse().find(f => f.url).url;

        res.json({ downloadUrl: directDownloadUrl, title: output.title });
    } catch (error) {
        res.status(500).json({ error: "Could not fetch video. Ensure the link is valid." });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
