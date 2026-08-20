import { useEffect, useState } from 'react'

function createWord() {
    const words = ["READING", "COMPUTER", "TELEPHONE", "SYSTEM"]
    const createdWord = words[Math.floor(Math.random() * words.length)];
    let hiddenCreatedWord = "";
    createdWord.split('').forEach(item => {
        hiddenCreatedWord += " ";
    })
    return [createdWord, hiddenCreatedWord]; // to change in a random word creation function
}

function modifyHiddenWord(word, hiddenWord, letter) {
    let newHiddenWord = "";
    for (let i = 0; i < hiddenWord.length; i++) {
        if (word.charAt(i) === letter) {
            newHiddenWord += letter;
        } else {
            newHiddenWord += hiddenWord.charAt(i);
        }
    }
    return newHiddenWord;
}

function wordFound(hiddenWord) {
    const countSpaces = hiddenWord.split('').filter(letter => letter === ' ').length;
    return countSpaces == 0;
}

function initialize(setWord, setHiddenWord) {
    const [createdWord, hiddenCreatedWord] = createWord();
    setWord(createdWord)
    setHiddenWord(hiddenCreatedWord);
}

export default function App() {

    const initialLanguages = [
        { name: "HTML", color: "bg-orange-600", disabled: false },
        { name: "CSS", color: "bg-blue-600 text-white", disabled: false },
        { name: "Javascript", color: "bg-yellow-400 text-black", disabled: false },
        { name: "React", color: "bg-sky-500", disabled: false },
        { name: "Typescript", color: "bg-blue-700 text-white", disabled: false },
        { name: "Node.js", color: "bg-green-600", disabled: false },
        { name: "Python", color: "bg-indigo-500", disabled: false },
        { name: "Ruby", color: "bg-red-600 text-white", disabled: false },
        { name: "Assembly", color: "bg-gray-600 text-white", disabled: false },
    ];

    const [hiddenWord, setHiddenWord] = useState("");
    const [word, setWord] = useState("");
    const [languages, setLanguages] = useState(initialLanguages)
    const [counterFailures, setCounterFailures] = useState(0);
    const [guessedLetters, setGuessedLetters] = useState([]);

    const keyboardRows = ["ABCDEFGHIJ", "KLMNOPQRST", "UVWXYZ"];

    const gameOver = counterFailures >= (languages.length - 1);
    const gameOverWin = wordFound(hiddenWord);

    useEffect(() => {
        initialize(setWord, setHiddenWord)
    }, [])

    let backgroundMessageColor = "";
    let message = "";
    if (gameOver) {
        backgroundMessageColor = "bg-red-400 text-white"
        message = "You lose !" 
    } else if (gameOverWin) {
        backgroundMessageColor = "bg-green-400 text-white"
        message = "YOU WIN !!!"
    }
    let backgroundMessage = `h-12 w-96 ${backgroundMessageColor} rounded-sm flex flex-col justify-center items-center my-8`;

    const handleReset = () => {
        setLanguages(initialLanguages);
        initialize(setWord, setHiddenWord)
        setCounterFailures(0)
        setGuessedLetters([])
    }

    const handleLetterClick = (letter) => {
        setGuessedLetters(prev => [...prev, letter]);
        if (word.includes(letter)) {
            setHiddenWord(modifyHiddenWord(word, hiddenWord, letter))
        } else {
            setLanguages(prev => {
                let newLanguages = []
                for (let i = 0; i < prev.length; i++) {
                    if (i <= counterFailures) {
                        newLanguages.push({...prev[i], disabled: true});
                    } else {
                        newLanguages.push({...prev[i]});
                    }
                }
                return newLanguages;
            })
            setCounterFailures(prev => prev + 1);
        }
    }

    const getLetterStatus = (letter) => {
        if (!guessedLetters.includes(letter)) return "";
        return word.includes(letter) ? "bg-green-500" : "bg-red-500";
    }

    return (
        <>
            <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
                <div className="text-2xl font-bold text-white">
                    <h1>Assembly: Endgame</h1>
                </div>
                <p className="font-bold text-gray-400 px-8">Guess the word within 8 attempts to keep the programming world safe from Assembly</p>
                {
                    (gameOver || gameOverWin) && (
                        <div className={backgroundMessage}>
                            <div className="">{message}</div>
                        </div>
                    )
                }
                <div className="flex flex-wrap justify-center gap-2 max-w-sm mt-12">
                    {
                        languages.map( lang => {
                            return (
                                <div 
                                    key={lang.name} 
                                    className={"p-2 rounded-sm " + (lang.disabled ? "opacity-25 " : "opacity-100 ") + lang.color }
                                >
                                    {lang.name}
                                </div>
                            )
                        })
                    }
                </div>
                <div className="flex gap-2 mt-12">
                    {
                        hiddenWord.split('').map( (letter, index) => {
                            return <div key={index} className="w-9 h-11 border-b-4 border-slate-500 flex items-center justify-center text-lg font-bold text-white uppercase">{letter}</div>
                        })
                    }
                </div>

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
                <button className="mt-4 w-20 h-10 rounded-md bg-cyan-200 font-bold text-black hover:bg-cyan-50" onClick={handleReset}>Reset</button>
            </div>
        </>
        
    )
}