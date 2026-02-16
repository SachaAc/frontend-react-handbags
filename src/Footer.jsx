function Footer(props) {
    return (
        <section>
            {props.image && (<img src={props.image}/>)}
            {!props.image && (
                <>
                <h2>{props.title}</h2>
            <p>{props.paragraph}</p>
                </>)}
        </section>
    )
};

export default Footer;