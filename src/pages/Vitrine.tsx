import VitrineHeader from "@/components/VitrineHeader";

const Vitrine = () => {
  // Header: 80px (sem badge nesta página)
  const iframeHeight = "calc(100vh - 80px)";

  return (
    <div className="h-screen overflow-hidden">
      <VitrineHeader />
      
      {/* Main content - iframe taking remaining space */}
      <main className="pt-20 w-full" style={{ height: iframeHeight }}>
        <iframe
          src="https://lojacinthiav4.egestor.com.br/vitrine/"
          className="w-full h-full border-none"
          title="Demonstração de Vitrine"
        />
      </main>
    </div>
  );
};

export default Vitrine;
