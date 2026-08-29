export default function HiddenWord({hiddenWord}) {
    return (
        <div className="flex gap-2 mt-12">
            {
                hiddenWord.split('').map( (letter, index) => {
                    return <div key={index} className="w-9 h-11 border-b-4 border-slate-500 flex items-center justify-center text-lg font-bold text-white uppercase">{letter}</div>
                })
            }
        </div>
    )
}