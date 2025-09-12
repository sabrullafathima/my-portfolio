import DocumentCard from "./DocumentCard";
import documents from "../../data/documents";

const DocumentSection = () => {
  return (
    <section className="py-10 bg-white/30 backdrop-blur-md rounded-xl border border-white/20 shadow-lg mx-4">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Documenting What I Learned</h2>

        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4 overflow-x-scroll scrollbar-hide scroll-smooth">
            {documents.map((doc, index) => (
              <div
                key={index}
                className="min-w-[300px] transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <DocumentCard
                  title={doc.title}
                  description={doc.description}
                  tags={doc.tags}
                  screenshot={doc.screenshot}
                  linkId={doc.linkId}
                  itemCount={doc.tasks ? doc.tasks.length : 0}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentSection;
