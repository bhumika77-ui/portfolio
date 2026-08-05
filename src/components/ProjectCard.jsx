import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


const ProjectCard = ({project}) => {


return (

<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:0.6
}}

whileHover={{
y:-10
}}

className="
bg-white/10
backdrop-blur-lg
border
border-white/10
rounded-2xl
overflow-hidden
hover:border-cyan-400
transition
"


>


<img

src={project.image}

alt={project.title}

className="
w-full
h-60
object-cover
"

/>



<div className="p-6">


<h3 className="
text-2xl
font-bold
mb-3
">

{project.title}

</h3>



<p className="
text-gray-400
leading-relaxed
mb-5
">

{project.description}

</p>




<div className="
flex
flex-wrap
gap-2
mb-6
">


{

project.tech.map((item,index)=>(


<span

key={index}

className="
px-3
py-1
rounded-full
bg-cyan-400/10
text-cyan-400
text-sm
"

>

{item}

</span>


))

}


</div>





<div className="flex gap-4">


<a

href={project.github}

target="_blank"

className="
flex
items-center
gap-2
px-5
py-2
rounded-full
bg-cyan-400
text-black
font-semibold
hover:scale-105
transition
"

>

<FaGithub/>

Github

</a>





<a

href={project.demo}

target="_blank"

className="
flex
items-center
gap-2
px-5
py-2
rounded-full
border
border-cyan-400
text-cyan-400
hover:bg-cyan-400
hover:text-black
transition
"

>

<FaExternalLinkAlt/>

Demo

</a>

</div>

</div>

</motion.div>

)

}

export default ProjectCard;