import { PrismicRichText } from "@prismicio/react";
import StepCard from "./components/StepCard";

const StepsToPartnership = ({ slice }) => {
    const { primary, items } = slice;

    return (
        <section className="max-w-[1280px] mx-auto">
            <div className="bg-partner-bg pt-20 pb-15 px-25 rounded-3xl bg-[url(/images/partner_background.svg)] bg-center bg-contain bg-no-repeat">

                <div className="mb-15 mx-40">
                  <span className="border border-2 border-primary-eddyson text-white rounded-full inline-block text-xs uppercase tracking-wide text-brand-orange border border-brand-orange rounded px-2 py-1 mb-4">
                    {primary.topline}
                  </span>
                    <h2 className="text-4xl text-white mb-5">
                        {primary.headline}
                    </h2>
                    <PrismicRichText
                        field={primary.copy}
                        components={{
                            paragraph: ({ children }) => (
                                <p className="text-gray-200 text-2xl">{children}</p>
                            ),
                        }}
                    />
                </div>

                <div className="grid grid-cols-3 gap-6">
                    {items.map((item, i) => (
                        <StepCard
                            key={i}
                            number={item.step_label}
                            title={item.title}
                            description={item.description}
                            image={item.image}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StepsToPartnership;