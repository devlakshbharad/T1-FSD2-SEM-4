import img1 from "./assets/hero.png"
import "./task1.css"

function T1(){
    return(
// Always use {} for js code in jsx


         <>  
        {/* Inline CSS */}

      {/* {{}}  (double cout for css in jsx ) */}

        <h1 style={{
            color:"blue",

        }}>
            Hello
        </h1>

        {/* External CSS Using ClassName*/}

        <p className="para">
            Hello 2
        </p>
           {/* image from assets folder */}

           <img src={img1} alt="fruit" width="200"></img>
           <img src="/vite.svg" alt="fruit" width="200"></img>
        </>
    )
}  export default T1