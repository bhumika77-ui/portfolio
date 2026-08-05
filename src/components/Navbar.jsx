import { Link } from "react-scroll";

const Navbar = () => {

return (

<nav className="
fixed
top-0
w-full
z-50
bg-black/50
backdrop-blur-lg
border-b
border-white/10
">

<div className="
max-w-6xl
mx-auto
flex
justify-between
items-center
px-6
py-4
">

<h1 className="
text-2xl
font-bold
text-cyan-400
">

Bhumika

</h1>

<div className="
flex
gap-8
text-gray-300
">

<Link

to="home"

smooth={true}

duration={500}

className="
cursor-pointer
hover:text-cyan-400
transition
duration-300
"

>

Home

</Link>


<Link

to="about"

smooth={true}

duration={500}

className="cursor-pointer hover:text-cyan-400"

>

About

</Link>

<Link

to="skills"

smooth={true}

duration={500}

className="cursor-pointer hover:text-cyan-400"

>

Skills

</Link>


<Link

to="projects"

smooth={true}

duration={500}

className="cursor-pointer hover:text-cyan-400"

>

Projects

</Link>



<Link

to="contact"

smooth={true}

duration={500}

className="cursor-pointer hover:text-cyan-400"

>

Contact

</Link>



</div>


</div>


</nav>

)

}


export default Navbar;