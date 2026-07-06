const PartnerSpotlight = ({ slice }) => {
    const { primary, items } = slice;

    return (
        <section className="">
            <div className="mx-auto max-w-[1400px] overflow-x-hidden mb-20">
                <div className="bg-gray-200 flex flex-nowrap items-center justify-center gap-8 p-15 rounded-b-3xl mb-10">
                    {items.map((item, i) => (
                        <img
                            key={i}
                            src={item.logo?.url}
                            alt={item.name || ""}
                            className="h-8 w-auto items-center justify-items-center grayscale"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnerSpotlight;