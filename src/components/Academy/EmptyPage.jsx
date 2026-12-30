// Temporary body for pages that are not designed yet: just the page name.
export default function EmptyPage({ title }) {
    return (
        <div className="bg-[#fafaf9] min-h-[70vh] pt-36 pb-24 flex items-center justify-center">
            <h1 className="w-[92%] md:w-[90%] mx-auto text-center text-balance text-4xl sm:text-5xl md:text-6xl font-black text-[#0f1424] tracking-[-0.03em] leading-[1.1]">
                {title}
            </h1>
        </div>
    );
}
