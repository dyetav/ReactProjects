export default function Languages({languages, counterFailures}) {
    return (
        <div className="flex flex-wrap justify-center gap-2 max-w-sm mt-12">
            {
                languages.map((lang, index) => {
                    const disabled = index < counterFailures;
                    return (
                        <div
                            key={lang.name}
                            className={"p-2 rounded-sm " + (disabled ? "opacity-25 " : "opacity-100 ") + lang.color }
                        >
                            {lang.name}
                        </div>
                    )
                })
            }
        </div>
    )
}
