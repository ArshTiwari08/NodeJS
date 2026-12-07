import { response } from "express";
import URL from "../models/url.model.js";
import { nanoid } from "nanoid";

async function handleGenerateNewShortURL(req, res) {
    try {
        const body = req.body;

        if (!body.url) {
            return res.status(400).json({
                msg: "URL is required"
            });
        }

        const shortId = nanoid(8);

        await URL.create({
            shortId,
            redirectURL: body.url,
            visitHistory: []
        });

        return res.status(201).json({
            id: shortId
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        });
    }
}

async function handleGetURL(req, res) {
    try {
        const shortId = req.params.shortId;

        const entry = await URL.findOneAndUpdate(
            {
                shortId
            },
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now()
                    }
                }
            }
        );

        if (!entry) {
            return res.status(404).json({
                msg: "Short URL not found"
            });
        }

        return res.redirect(entry.redirectURL);

    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        });
    }
}

async function handleGetAnalytics(req, res) {
    try {
        const shortId = req.params.shortId;

        const result = await URL.findOne({ shortId });

        if (!result) {
            return res.status(404).json({
                msg: "Short URL not found"
            });
        }

        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        });
    }
}


export {
    handleGenerateNewShortURL,
    handleGetURL,
    handleGetAnalytics
};