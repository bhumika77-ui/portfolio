import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";


const ScrollToTop = () => {


const [show,setShow]=useState(false);



useEffect(()=>{


const handleScroll=()=>{

if(window.scrollY > 400){

setShow(true);

}

else{

setShow(false);

}

};


window.addEventListener(
"scroll",
handleScroll
);


return ()=>{

window.removeEventListener(
"scroll",
handleScroll
);

}


},[]);



return (

show &&

<button

onClick={()=>window.scrollTo({
top:0,
behavior:"smooth"
})}

className="
fixed
bottom-6
right-6
bg-cyan-400
text-black
p-4
rounded-full
shadow-lg
hover:scale-110
transition
z-50
"

>

<FaArrowUp/>

</button>

)

}

export default ScrollToTop;