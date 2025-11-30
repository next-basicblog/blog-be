import dotenv from "dotenv";
import cors from "cors";
import express, { Request, Response } from "express";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// 💡 중요: CORS 설정
// 프론트엔드(Next.js)가 접근할 수 있도록 설정
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000", // Next.js 개발 서버 URL
    credentials: true,
  })
);

app.use(express.json()); // JSON 요청 본문 파싱

// 기본 라우트
app.get("/", (req: Request, res: Response) => {
  res.send("Blog Backend Server is Running!");
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
