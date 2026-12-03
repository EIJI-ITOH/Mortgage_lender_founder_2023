import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "./register-sw";

export const metadata: Metadata = {
  title: "住宅ローン・マッチング MVP（営業マン向け）",
  description: "訳あり案件を金融機関にマッチングするMVP。データは未確認（動画メモ 2020〜2023由来）です。",
  applicationName: "ローン・マッチング",
  appleWebApp: {
    capable: true,
    title: "ローン・マッチング",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a2233",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
