import Cards from "./Cards";

function Body(){
    let cardArr = [
        {
            title:"title1",
            desc:"I am title 1"
        },
        {
            title:"title2",
            desc:"I am title 2"
        },
        {
            title:"title3",
            desc:"I am title 3"
        },
        {
            title:"title4",
            desc:"I am title 4"
        },
         {
            title:"title5",
            desc:"I am title 5"
        }
    ]
  return(
    <>
    <h1>welcome to react Js in kannada</h1>
    {
        cardArr.map((Element,index)=>(
            <Cards title={Element.title} desc={Element.desc}/>
        ))
    }
    </>
  );
}
export default Body; 