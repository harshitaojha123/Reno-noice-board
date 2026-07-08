import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "PUT") {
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
          message: "All required fields are mandatory.",
        });
      }

      if (isNaN(Date.parse(publishDate))) {
        return res.status(400).json({
          message: "Invalid publish date.",
        });
      }

      const notice = await prisma.notice.update({
        where: {
          id,
        },
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: new Date(publishDate),
          image: image || "",
        },
      });

      return res.status(200).json(notice);
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: {
          id,
        },
      });

      return res.status(200).json({
        message: "Notice deleted successfully",
      });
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