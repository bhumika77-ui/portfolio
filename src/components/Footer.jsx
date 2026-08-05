import { FaGithub, FaLinkedin } from "react-icons/fa";


const Footer = () => {


return (

<footer

className="
border-t
border-white/10
px-6
py-8
"

>


<div className="
max-w-6xl
mx-auto
flex
flex-col
md:flex-row
justify-between
items-center
gap-4
">


<p className="text-gray-400 text-center">

© {new Date().getFullYear()} Bhumika Srivastava.
All Rights Reserved.

</p>




<div className="flex gap-5">


<a

href="https://github.com/bhumika77-ui"

target="_blank"

className="
text-gray-400
hover:text-cyan-400
text-2xl
"

>

<FaGithub/>

</a>



<a

href="#"

className="
text-gray-400
hover:text-cyan-400
text-2xl
"

>

<FaLinkedin/>

</a>

</div>

</div>

</footer>

)

}

export default Footer;