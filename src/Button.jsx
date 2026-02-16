function Button(props) {
    const handleClick = () => {
        console.log(props.textLabel);
    };

    return (
        <button onClick={handleClick}>
            {props.textLabel}
        </button>
    );
}

export default Button;