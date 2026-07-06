const StepCard = ({ number, title, description, image }) => (
    <div className="bg-partner-card rounded-xl overflow-hidden flex flex-col p-5 rounded-xl">
        {image?.url && (
            <img src={image.url} alt={image.alt || ""} className="w-full h-50 object-cover rounded-lg " />
        )}

        <div className="mt-5">
            <h3 className="text-white text-lg mt-1 mb-2">{title}</h3>
            <p className="text-gray-200">{description}</p>
        </div>
    </div>
);

export default StepCard;