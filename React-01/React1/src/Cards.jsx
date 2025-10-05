import './Card.css';
function Cards(props){
    return(
        <>
        <div className="cardBox">
            <div className="title">
                <h2>{props.title}</h2>
            </div>
            <div className="desc">
                {props.desc}
            </div>
        </div>
        </>
    );
}
export default Cards;