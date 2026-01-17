export const metadata = {
    title: "Product",
    description: "Product Page",
};

export default function ProductLayout({children}: {children: React.ReactNode}) {
    return (
        <div className="py-10 px-10">
            {children}
        </div>
    );
}