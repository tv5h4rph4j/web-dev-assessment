"use client";

import { PrismicRichText } from "@prismicio/react";

const ContactForm = ({ slice }) => {
    const { primary } = slice;

    return (
        <section className="bg-[url(/images/Bottom-bg.png)] bg-contain bg-no-repeat bg-bottom">
            <div className="mx-auto max-w-[1280px] pb-40 grid grid-cols-2 gap-10">
                <div className="flex flex-col justify-center ps-5">
                    <h2 className="text-4xl font-bold leading-10 tracking-wide text-gray-900 mb-4">
                        {primary.headline}
                    </h2>
                    <PrismicRichText
                        field={primary.copy}
                        components={{
                            paragraph: ({ children }) => (
                                <p className="text-gray-600 text-4xl font-light leading-12 tracking-wide">{children}</p>
                            ),
                        }}
                    />
                </div>

                <form className="bg-white border border-gray-200 rounded-3xl p-10 ms-10 space-y-5 shadow-lg">
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            First and Last Name *
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Valery Jacobson jr III"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Company *
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Your company"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Business Email *
                        </label>
                        <input
                            type="email"
                            required
                            placeholder="you@yourcompany.com"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Phone *
                        </label>
                        <input
                            type="tel"
                            required
                            placeholder="+1 000 000 0000"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Partner Type *
                        </label>
                        <select
                            required
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        >
                            <option value="">Select at least one</option>
                            <option value="Implementation Partner">Implementation Partner</option>
                            <option value="Sales Partner">Sales Partner</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Industries *
                        </label>
                        <select
                            required
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        >
                            <option value="">Select at least one</option>
                            <option value="Automotive">Automotive</option>
                            <option value="Grocery">Grocery</option>
                            <option value="Logistics">Logistics</option>
                            <option value="Retail">Retail</option>
                            <option value="Production">Production</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            System focus
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. SAP, Microsoft"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">
                            Questions or comments
                        </label>
                        <textarea
                            rows={3}
                            placeholder="Anything you would like to add for optimal feedback"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange shadow-sm"
                        />
                    </div>

                    <label className="flex items-start gap-2 text-sm text-gray-500">
                        <input
                            type="checkbox"
                            required
                            className="mt-0.5"
                        />
                        By submitting this form, I agree with the privacy policy *
                    </label>

                    <button
                        type="button"
                        className="w-full rounded-lg bg-gray-900 p-4 shadow font-medium text-white hover:bg-gray-800 transition"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;