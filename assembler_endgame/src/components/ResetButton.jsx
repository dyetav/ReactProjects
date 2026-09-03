export default function ResetButton({onClickResetButton}) {
    return (
        <button 
            className="mt-4 w-20 h-10 rounded-md bg-cyan-200 font-bold text-black hover:bg-cyan-50" 
            onClick={onClickResetButton}>
            Reset
        </button>
    )
}