import HeroSotd from '../components/HeroSotd';
import NomineesSection from '../components/NomineesSection';
import WinnersSection from '../components/WinnersSection';
import AcademySection from '../components/AcademySection';
import CollectionsSection from '../components/CollectionsSection';
import DirectorySection from '../components/DirectorySection';
import BlogSection from '../components/BlogSection';
import MarketSection from '../components/MarketSection';
import RecommendationsSection from '../components/RecommendationsSection';

function HomePage({ data }) {
  return (
    <main>
      <HeroSotd data={data.hero} />
      <NomineesSection data={data.nominees} />
      <WinnersSection data={data.winners} />
      <AcademySection data={data.academy} />
      <CollectionsSection data={data.collections} />
      <DirectorySection data={data.directory} />
      <BlogSection data={data.blog} />
      <MarketSection data={data.market} />
      <RecommendationsSection data={data.recommendations} />
    </main>
  );
}

export default HomePage;
