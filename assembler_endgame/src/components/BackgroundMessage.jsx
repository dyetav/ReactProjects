export default function BackgroundMessage({gameOver, gameOverWin, backgroundMessage, message}) {
    return (
        <>
            {
                (gameOver || gameOverWin) && (
                    <div className={backgroundMessage}>
                        <div className="">{message}</div>
                    </div>
                )
            }
        </>
    )
}