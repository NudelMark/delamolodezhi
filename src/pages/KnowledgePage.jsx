import AcademySection from '../components/AcademySection';

function KnowledgePage({ knowledge }) {
  return (
    <main className="route-page">
      <AcademySection data={knowledge} standalone />
    </main>
  );
}

export default KnowledgePage;
