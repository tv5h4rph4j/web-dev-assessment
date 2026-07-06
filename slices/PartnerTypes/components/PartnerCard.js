const PartnerCard = ({ title, description, image }) => (
    <div className="relative rounded-3xl overflow-hidden h-110">
        <img
            src={image?.url}
            alt={image?.alt || ""}
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex flex-col justify-end p-10">
            <h3 className="text-white text-2xl font-bold leading-8 tracking-wide mb-4">{title}</h3>
            <p className="text-gray-200 text-2xl leading-8 tracking-wide">{description}</p>
        </div>
    </div>
);

export default PartnerCard;