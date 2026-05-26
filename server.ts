import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Set up JSON body parser
  app.use(express.json());

  // API Gemini automatic Responder route
  app.post("/api/gemini/respond", async (req, res) => {
    const { rating, comment, author } = req.body;

    if (!comment) {
      return res.status(400).json({ error: "Comment is required" });
    }

    // Lazy initialize SDK to prevent crashes on startup if secret key is missing
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Graceful fallback response
      let fallbackText = "";
      if (rating <= 2) {
        fallbackText = `مرحباً أستاذ ${author || 'العميل الفاضل'}، نأسف جداً على هذه الملاحظة وسوء الفهم. نرجو منك إمدادنا برقم هاتفك وتفاصيل المشكلة عبر الرسائل الخاصة لنتمكن من مراجعة الأمر مع الإدارة وحله فوراً لرضاك التام. رضاك يهمنا.`;
      } else {
        fallbackText = `أهلاً بك أستاذ ${author || 'العميل العزيز'}، يسعدنا جداً سماع رأيك الإيجابي وثقتك الغالية في خدماتنا! نحن في فيرتكس ميديا نواصل الابتكار لنكون دائماً عند حسن ظنكم وتطلعاتكم الرائدة. طاب يومكم!`;
      }
      return res.json({ response: fallbackText });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const promptMsg = `أنت خبير محترف ومسؤول العلاقات العامة في شركة "فيرتكس ميديا" لإدارة السمعة الرقمية للشركات.
اكتب رداً مهذباً، ذكياً، وبليغاً باللغة العربية الفصحى على مراجعة تركها العميل بالبيانات التالية:
- اسم المراجع: ${author || "عميلنا الكريم"}
- التقييم بالنجوم: ${rating || 5} نجوم
- نص المراجعة والتعليق: "${comment}"

إرشادات هامة:
1. إذا كان التقييم سلبياً (أقل من 3 نجوم)، كن واسع الصدر، اعتذر بلطف، وأكد أن الشركة تأخذ أي نقد بجدية بالغة، واطلب منه التواصل برقم هاتفه لحل المشكلة فوراً.
2. إذا كان التقييم إيجابياً، وجه له شكراً حاراً وعبارات تفيض ترحيباً وتأكيداً على التطوير المستمر لخدمته.
3. تجنب الرموز التعبيرية الزائدة واجعل النبرة ودودة وواثقة ومحترفة للغاية.
اكتب الرد النهائي مباشرة دون أي مقدمات أو شروحات إضافية.`;

      const geminiResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptMsg,
      });

      const responseText = geminiResponse.text || "تم تلقي مراجعتكم الكريمة وسيتم الرد بشكل مفصل والاتصال بكم فوراً.";
      res.json({ response: responseText });
    } catch (error) {
      console.error("Gemini Generation Error:", error);
      // Fallback
      let fallbackText = "";
      if (rating <= 2) {
        fallbackText = `مرحباً أستاذ ${author || 'العميل الفاضل'}، نأسف جداً على هذه الملاحظة وسوء الفهم. نرجو منك إمدادنا برقم هاتفك وتفاصيل المشكلة لنتمكن من مراجعة الأمر مع الإدارة وحله للتو. رضاك يهمنا.`;
      } else {
        fallbackText = `أهلاً بك أستاذ ${author || 'العميل العزيز'}، يسعدنا جداً سماع رأيك الإيجابي وثقتك الغالية في خدماتنا! نحن في فيرتكس ميديا نواصل الابتكار لنكون دائماً عند حسن ظنكم وتطلعاتكم الرائدة. طاب يومكم!`;
      }
      res.json({ response: fallbackText });
    }
  });

  // API Healthcheck
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy" });
  });

  // Dynamic Sitemap XML route for SEO crawling
  app.get("/sitemap.xml", (req, res) => {
    const host = req.get("host") || "vertex-media.com";
    const protocol = req.secure ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    const today = new Date().toISOString().split("T")[0];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;

    res.header("Content-Type", "application/xml; charset=utf-8");
    res.send(xml);
  });

  // Dynamic robots.txt route linking to the sitemap
  app.get("/robots.txt", (req, res) => {
    const host = req.get("host") || "vertex-media.com";
    const protocol = req.secure ? "https" : "http";
    const content = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${protocol}://${host}/sitemap.xml`;

    res.header("Content-Type", "text/plain; charset=utf-8");
    res.send(content);
  });

  // Vite middleware for development vs Static file server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
