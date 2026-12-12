import type { Metadata } from "next";
import { Noto_Sans_KR, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_KR({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mori — 오늘의 할 일",
  description: "조용하고 차분한 일상 체크리스트 PWA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSans.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-on-background flex flex-col">
        <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-surface">
          {children}
        </div>
      </body>
    </html>
  );
}
