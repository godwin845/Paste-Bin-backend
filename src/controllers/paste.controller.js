import Paste from "../models/Paste.js";
import { nanoid } from "nanoid";
import { isExpired } from "../utils/expiry.js";

export const createPaste = async (req, res) => {
  try {
    const { content, expireMinutes, maxViews } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    const expiresAt = expireMinutes
      ? new Date(Date.now() + expireMinutes * 60000)
      : null;

    const paste = await Paste.create({
      content,
      shortId: nanoid(8),
      expiresAt,
      maxViews
    });

    res.status(201).json({
      link: `${req.protocol}://${req.get("host")}/api/pastes/${paste.shortId}`,
      shortId: paste.shortId
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getPaste = async (req, res) => {
  try {
    const { id } = req.params;

    const paste = await Paste.findOne({ where: { shortId: id } });

    if (!paste) return res.status(404).json({ message: "Paste not found" });

    if (isExpired(paste)) {
      await paste.destroy();
      return res.status(410).json({ message: "Paste expired" });
    }

    paste.views += 1;
    await paste.save();

    res.json({
      content: paste.content,
      views: paste.views,
      expiresAt: paste.expiresAt
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};