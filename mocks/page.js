import heroMock from "@/slices/Hero/mocks.json";
import partnerSpotlightMock from "@/slices/PartnerSpotlight/mocks.json";
import stepsToPartnershipMock from "@/slices/PartnerProgram/mocks.json";
import partnerTypesMock from "@/slices/PartnerTypes/mocks.json";
import contactFormMock from "@/slices/ContactForm/mocks.json";
import footerMock from "@/slices/Footer/mocks.json";

function toSlice(sliceType, mock) {
    const m = mock[0];
    return {
        slice_type: sliceType,
        slice_label: null,
        variation: m.variation,
        primary: m.primary,
        items: m.items,
    };
}

export const pageMock = [
    toSlice("hero", heroMock),
    toSlice("partner_spotlight", partnerSpotlightMock),
    toSlice("steps_to_partnership", stepsToPartnershipMock),
    toSlice("partner_types", partnerTypesMock),
    toSlice("contact_form", contactFormMock),
    toSlice("footer", footerMock),
];