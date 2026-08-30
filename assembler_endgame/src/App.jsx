import { useReducer } from 'react'
import Languages from './components/Languages';
import HiddenWord from './components/HiddenWord';
import AvailableLetters from './components/AvailableLetters';
import ResetButton from './components/ResetButton';
import Header from './components/Header';
import BackgroundMessage from './components/BackgroundMessage';

const LANGUAGES = [
    { name: "HTML", color: "bg-orange-600" },
    { name: "CSS", color: "bg-blue-600 text-white" },
    { name: "Javascript", color: "bg-yellow-400 text-black" },
    { name: "React", color: "bg-sky-500" },
    { name: "Typescript", color: "bg-blue-700 text-white" },
    { name: "Node.js", color: "bg-green-600" },
    { name: "Python", color: "bg-indigo-500" },
    { name: "Ruby", color: "bg-red-600 text-white" },
    { name: "Assembly", color: "bg-gray-600 text-white" },
];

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

function createInitialState() {
    const [word, hiddenWord] = createWord();
    return { word, hiddenWord, counterFailures: 0, guessedLetters: [] };
}

function gameReducer(state, action) {
    switch (action.type) {
        case 'GUESS_LETTER': {
            const { letter } = action;
            const guessedLetters = [...state.guessedLetters, letter];
            if (state.word.includes(letter)) {
                return { ...state, guessedLetters, hiddenWord: modifyHiddenWord(state.word, state.hiddenWord, letter) };
            }
            return { ...state, guessedLetters, counterFailures: state.counterFailures + 1 };
        }
        case 'RESET':
            return createInitialState();
        default:
            return state;
    }
}

export default function App() {

    const [{ word, hiddenWord, counterFailures, guessedLetters }, dispatch] = useReducer(gameReducer, undefined, createInitialState);

    const gameOver = counterFailures >= (LANGUAGES.length - 1);
    const gameOverWin = wordFound(hiddenWord);
    const status = gameOver ? "lost" : (gameOverWin ? "win" : "playing");

    const handleReset = () => dispatch({ type: 'RESET' });

    const handleLetterClick = (letter) => dispatch({ type: 'GUESS_LETTER', letter });

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
            <Header />
            <BackgroundMessage status={status} />
            <Languages languages={LANGUAGES} counterFailures={counterFailures} />
            <HiddenWord hiddenWord={hiddenWord} />
            <AvailableLetters wholeWord={word} guessedLetters={guessedLetters} status={status} handleLetterClick={handleLetterClick}/>
            <ResetButton onClickResetButton={handleReset} />
        </div>
        
    )
}