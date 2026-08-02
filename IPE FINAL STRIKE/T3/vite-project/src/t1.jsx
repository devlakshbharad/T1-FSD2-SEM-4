import img1 from "./assets/hero.png"
import "./Mycss.css"

function F1(){
const name="laksh"
    

    return(
        <>

        

       
        <p className="p">{name}</p>
        <img src="/hero.png">
        </img>
        <br>
        </br>
        <img src={img1} height="300" width="300" alt="none"></img>
        <ol type="A">
            <li>
                Apple
            </li>
            <li>
                Banana
            </li>
        </ol>

        </>
    )
}
export default F1