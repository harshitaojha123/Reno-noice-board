import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const notices = await prisma.notice.findMany({
        orderBy: [
          {
            priority: "desc",
          },
          {
            publishDate: "desc",
          },
        ],
      });

      return res.status(200).json(notices);
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  if (req.method === "POST") {
    try {
      const {
        title,
        body,
        category,
        priority,
        publishDate,
        image,
      } = req.body;

      if (
        !title?.trim() ||
        !body?.trim() ||
        !category ||
        !priority ||
        !publishDate
      ) {
        return res.status(400).json({
          message: "All required fields must be filled.",
        });
      }

      if (isNaN(Date.parse(publishDate))) {
        return res.status(400).json({
          message: "Invalid publish date.",
        });
      }

      const notice = await prisma.notice.create({
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: new Date(publishDate),
          image: image || "",
        },
      });

      return res.status(201).json(notice);
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}