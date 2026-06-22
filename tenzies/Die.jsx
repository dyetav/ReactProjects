export default function Die(props) {
    const value = props.die.value;

    return (
        <button onClick={props.onClick} style={{backgroundColor: props.die.isHeld ? "green" : "white"}} >{value}</button>
    )
}