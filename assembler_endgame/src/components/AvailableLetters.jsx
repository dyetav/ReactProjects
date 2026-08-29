export default function AvailableLetters({wholeWord, guessedLetters, gameOver, gameOverWin, handleLetterClick}) {
    const keyboardRows = ["ABCDEFGHIJ", "KLMNOPQRST", "UVWXYZ"];

    const getLetterStatus = (letter) => {
        if (!guessedLetters.includes(letter)) return "";
        return wholeWord.includes(letter) ? "bg-green-500" : "bg-red-500";
    }
    
    return (
        <div className="flex flex-col items-center gap-2 mt-12">
            {
                keyboardRows.map((row, index) => {
                    return (
                        <div key={index} className="flex gap-2.5">
                            {
                                row.split('').map((letter) => {
                                    const letterStatus = getLetterStatus(letter);
                                    return (
                                        <button
                                            key={letter}
                                            className={`w-9 h-9 rounded-md font-bold text-black cursor-pointer ${letterStatus || "bg-amber-400 hover:bg-amber-300"}`}
                                            onClick={() => handleLetterClick(letter)}
                                            disabled={gameOver || gameOverWin || guessedLetters.includes(letter)}
                                        >
                                            {letter}
                                        </button>
                                    )
                                })
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}