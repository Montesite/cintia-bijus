import VitrineHeader from "@/components/VitrineHeader";

const Vitrine = () => {
  // Header: 80px (sem badge nesta página)
  const iframeHeight = "calc(100vh - 80px)";

  return (
    <div className="h-screen overflow-hidden fixed inset-0">
      <VitrineHeader />
      
      {/* Main content - iframe taking remaining space */}
      <main 
        className="pt-20 w-full overflow-hidden" 
        style={{ height: iframeHeight }}
      >
        <iframe
          src="https://lojacinthiav4.egestor.com.br/vitrine/"
          className="w-full h-full border-none"
          title="Demonstração de Vitrine"
          scrolling="auto"
        />
      </main>
    </div>
  );
};

export default Vitrine;
