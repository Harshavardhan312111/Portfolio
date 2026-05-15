import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata = {
  title: "Ippili Sai Harsha Vardhan — Full Stack Developer",
  description:
    "Full Stack Developer specializing in AI systems, robotics, and enterprise automation. Based in Visakhapatnam, India.",
  openGraph: {
    title: "Ippili Sai Harsha Vardhan",
    description:
      "Full Stack Developer specializing in AI systems, robotics, and enterprise automation. Based in Visakhapatnam, India.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
