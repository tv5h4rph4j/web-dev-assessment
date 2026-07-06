import {PrismicRichText} from "@prismicio/react";
import PartnerCard from "./components/PartnerCard";

const GROUPS = ["Implementation Partner", "Sales Partner"];

const PartnerTypes = ({slice}) => {
    const {primary, items} = slice;

    return (
        <section id="partner-types" className="pt-15 pb-40">
            <div className="px-6">
                <div className="max-w-[1280px] mx-auto mb-8 px-25 py-30">
                    <h2 className="text-4xl font-bold tracking-wide text-gray-900 mb-6">
                        {primary.headline}
                    </h2>
                    <PrismicRichText
                        field={primary.copy}
                        components={{
                            paragraph: ({children}) => (
                                <p className="text-4xl font-light leading-14 tracking-wide text-gray-900">{children}</p>
                            ),
                        }}
                    />
                </div>

                {primary.quote && (
                    <div className="relative flex items-center my-12 -mx-5">
                        <div className="absolute inset-0 border-t-2 border-gray-300"></div>
                        <p className="max-w-[1280px]  bg-[#F8F8F8] mx-auto px-50 text-center tracking-wide text-4xl quando-regular text-gray-900  transform -translate-y-1/2">
                            {primary.quote} <span
                            className="underline decoration-primary-eddyson decoration-6 underline-offset-0 underline-skip-ink">{primary.quote_ul}</span>
                        </p>
                    </div>)}

                <div className="mx-auto max-w-[1280px] mt-20">
                    <div className="grid grid-cols-3 gap-10">
                        {items.map((item, i) => (
                            <PartnerCard
                                key={i}
                                title={item.title}
                                description={item.description}
                                image={item.image}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerTypes;