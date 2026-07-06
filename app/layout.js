import "./globals.css";

export const metadata = {
    title: "eddyson – Your Partner in the EDI Jungle",
    description: "Become an eddyson implementation or sales partner.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body className="antialiased text-gray-900 bg-body-bg">{children}</body>
        </html>
    );
}