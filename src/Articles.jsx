function Articles(props) {
return (
    <article>
        <span>{props.label}</span>
        <img src={props.image} />
        <p>{props.name}</p>
        <h4>€{props.price}</h4>
    </article>
)
};

export default Articles;