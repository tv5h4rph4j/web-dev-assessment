import Link from "next/link";

const Footer = ({slice}) => {
    const {primary, items} = slice;

    return (
        <footer className="bg-black">
            <div className="max-w-[1280px] mx-auto px-6 py-15">
                <img src="images/eddyson-logo-footer.svg" className="w-45" alt=""/>
            </div>

            <div className="max-w-[1280px] mx-auto px-6 pb-30 grid grid-cols-3 gap-10">
                <div className="flex flex-col justify-between">
                    <div className="text-2xl text-white leading-8">
                        <p className="">{primary.address_line_1}</p>
                        <p className="">{primary.address_line_2}</p>
                        <p className="">{primary.address_line_3}</p>
                    </div>
                    <div className="grid grid-cols-4 gap-5 me-5 mt-auto">
                        <img src="images/de0a914f-8608-4feb-9d08-a035c56c7087_Software+Made+in+Germany.avif" alt=""/>
                        <img src="images/d5a175ad-33b0-44c6-8f41-aadcff9162c3_Software+hosted+in+Germany.avif" alt=""/>
                        <img src="images/f16fb3a0-13ac-4b27-9c87-90dd52fd55c0_GS1.avif" alt=""/>
                        <img src="images/b041c13a-0434-4f8d-9cf8-939c2de95496_Crefozert.avif" alt=""/>
                    </div>
                </div>

                <div className=" text-2xl text-white ps-10">
                    <h4 className="text-white font-bold mb-3">Contact</h4>
                    <p className="mb-1">{primary.phone_main}</p>
                    <h5 className="mt-8 ">Sales</h5>
                    <p className=" mb-1">{primary.phone_sales}</p>
                    <h5 className="mt-8 ">North America</h5>
                    <p className="">{primary.phone_na}</p>
                </div>

                <div className=" text-2xl text-white">
                    <h4 className="text-white font-bold mb-3">Links</h4>
                    <ul className="space-y-2">
                        {items.map((item, i) => (
                            <li key={i}>
                                <Link href={item.link_url?.url || "#"} className=" hover:text-white">
                                    {item.link_label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <h4 className="text-white font-bold mb-3 mt-8">Follow us</h4>
                    <div className="flex gap-3 mb-12 mt-4">
                        <img src="/images/xing.svg" alt=""/>
                        <img src="/images/linkedin.svg" alt=""/>
                    </div>
                    <Link
                        href={primary.contact_cta_link?.url || "#"}
                        className="inline-flex items-center justify-center rounded-md w-100 bg-white px-6 py-4 text-xl  text-gray-900 hover:bg-gray-100 transition"
                    >
                        {primary.contact_cta_label}
                    </Link>
                </div>


            </div>
        </footer>
    )
        ;
};

export default Footer;