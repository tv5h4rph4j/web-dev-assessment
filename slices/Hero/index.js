import Link from "next/link";
import {PrismicRichText} from "@prismicio/react";

const Hero = ({slice}) => {
    const {primary} = slice;

    return (
        <section className="mx-auto max-w-[1400px]">
            <div className="bg-black text-white text-center text-lg p-2 mt-5">
                We&apos;re hiring! Check out our <a href="#" className="underline">open positions</a>!
            </div>
            <div className="relative px-6 pt-10 pb-6">
                <div className="absolute uppercase text-gray-300 text-xs rotate-90 right-0 translate-x-10 top-0 translate-y-15 tracking-wider">
                    Eddyson | 2026
                </div>
                <img src="images/eddyson-logo.svg" className="w-45 mb-15 ms-10" alt=""/>
                <h1 className="quando-regular text-6xl text-gray-900 max-w-xl leading-24 mb-8 ms-10">
                    {primary.title?.[0]?.text}
                </h1>
            </div>

            <div className="">
                <div className="relative bg-primary-eddyson rounded-t-3xl px-15 py-20 grid grid-cols-8 gap-0 items-center">
                    <div className="absolute uppercase text-white/40 text-xs rotate-270 -translate-x-10 -translate-y-10 tracking-wider">
                        {primary.side}
                    </div>
                    <div className="m-6 col-start-1 col-end-4">
                        <p className="text-4xl mb-3 tracking-wide text-nowrap overflow-x-visible">
                            {primary.topline}
                        </p>
                        <PrismicRichText
                            field={primary.copy}
                            components={{
                                paragraph: ({children}) => (
                                    <p className="text-lg text-black/90 my-8 tracking-wide">{children}</p>
                                ),
                            }}
                        />
                        <div className="flex flex-wrap gap-5">
                            <Link
                                href={primary.cta_secondary_link?.url || "#"}
                                className="inline-flex items-center rounded-lg tracking-wide border-2 border-black/80 px-6 py-4 text-md  hover:bg-black/10 transition"
                            >
                                {primary.cta_secondary_label}
                            </Link>
                            <Link
                                href={primary.cta_primary_link?.url || "#"}
                                className="inline-flex items-center rounded-lg tracking-wide bg-gray-900 px-6 py-4 text-md text-white hover:bg-gray-800 transition shadow-md"
                            >
                                {primary.cta_primary_label}
                            </Link>
                        </div>
                    </div>
                    <div className="relative grid-col-start-4 col-end-8">
                        <img
                            src={primary.hero_image_1?.url}
                            alt={primary.hero_image_1?.alt || ""}
                            className="absolute scale-300 -translate-x-50"
                        />
                        <img
                            src={primary.hero_image_2?.url}
                            alt={primary.hero_image_2?.alt || ""}
                            className="absolute scale-225 translate-x-20 -translate-y-60"
                        />
                        <img
                            src={primary.hero_image_3?.url}
                            alt={primary.hero_image_3?.alt || ""}
                            className="absolute scale-180 -translate-x-45 -translate-y-70"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;