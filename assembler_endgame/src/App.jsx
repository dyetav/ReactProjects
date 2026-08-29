import { useEffect, useState } from 'react'
import Languages from './components/Languages';
import HiddenWord from './components/HiddenWord';
import AvailableLetters from './components/AvailableLetters';
import ResetButton from './components/ResetButton';
import Header from './components/Header';
import BackgroundMessage from './components/BackgroundMessage';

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

    return (
        <>
            <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
                <Header />
                <BackgroundMessage gameOver={gameOver} gameOverWin={gameOverWin} backgroundMessage={backgroundMessage} message={message}/>
                <Languages languages={languages} />
                <HiddenWord hiddenWord={hiddenWord} />
                <AvailableLetters wholeWord={word} guessedLetters={guessedLetters} gameOver={gameOver} gameOverWin={gameOverWin} handleLetterClick={handleLetterClick}/>
                <ResetButton onClickResetButton={handleReset} />
            </div>
        </>
        
    )
}