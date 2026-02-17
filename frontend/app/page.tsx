// app/page.tsx
import HeroNews from "@/components/home/HeroNews";
import NewsGrid from "@/components/home/NewsGrid";
import LatestNews from "@/components/home/LatestNews";
import '../styles/home.css'
export default function HomePage() {
  return (
    <>
      <HeroNews />
      <NewsGrid />
      <LatestNews />
    </>
  );
}
