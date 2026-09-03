export default function BackgroundMessage({status}) {
    
    let backgroundMessageColor = "";
    let message = "";
    if (status === "lost") {
        backgroundMessageColor = "bg-red-400 text-white"
        message = "You lose !" 
    } else if (status === "win") {
        backgroundMessageColor = "bg-green-400 text-white"
        message = "YOU WIN !!!"
    }
    let backgroundMessage = `h-12 w-96 ${backgroundMessageColor} rounded-sm flex flex-col justify-center items-center my-8`;

    
    return (
        (status !== "playing") && (
            <div className={backgroundMessage}>
                <div className="">{message}</div>
            </div>
        )
    )
}