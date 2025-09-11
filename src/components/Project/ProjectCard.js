import { useNavigate } from "react-router-dom";

const ProjectCard = ({
  title,
  description,
  tags,
  screenshot,
  linkId,
  itemCount,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${linkId}`);
  };

  return (
    <div
      onClick={handleClick}
      className="relative group cursor-pointer bg-white p-5 rounded-lg shadow-md border w-full max-w-sm hover:shadow-lg transition h-96 flex flex-col justify-between"
    >
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-transform transform translate-y-4 group-hover:translate-y-0 rounded-lg">
        {itemCount} Tasks
      </div>

      {screenshot ? (
        <img
          src={screenshot}
          alt={title}
          className="h-32 w-full object-cover rounded-md mb-4"
        />
      ) : (
        <div className="bg-gray-200 h-32 rounded-md mb-4 flex items-center justify-center text-sm text-gray-500">
          [Screenshot Placeholder]
        </div>
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600 mt-1">{description}</p>
      <div className="flex flex-wrap gap-2 mt-auto max-h-16 overflow-y-auto pr-1">
        {tags?.map((tag) => (
          <span
            key={tag}
            className="bg-gray-100 text-sm px-3 py-1 rounded-full text-gray-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
