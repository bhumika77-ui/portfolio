import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaCode,
  FaLightbulb
} from "react-icons/fa";


import {
  SiBootstrap,
  SiMongodb,
  SiMysql
} from "react-icons/si";



const Skills = () => {


const skills = [

{
name:"HTML5",
category:"Frontend Development",
icon:<FaHtml5/>
},


{
name:"CSS3",
category:"Frontend Development",
icon:<FaCss3Alt/>
},


{
name:"JavaScript",
category:"Frontend Development",
icon:<FaJs/>
},


{
name:"React.js",
category:"Frontend Development",
icon:<FaReact/>
},


{
name:"Bootstrap",
category:"Frontend Development",
icon:<SiBootstrap/>
},



{
name:"Node.js",
category:"Backend Development",
icon:<FaNodeJs/>
},



{
name:"MongoDB",
category:"Database",
icon:<SiMongodb/>
},


{
name:"MySQL",
category:"Database",
icon:<SiMysql/>
},



{
name:"Python",
category:"Programming Language",
icon:<FaPython/>
},


{
name:"C",
category:"Programming Language",
icon:<FaCode/>
},


{
name:"C++",
category:"Programming Language",
icon:<FaCode/>
},



{
name:"Git & GitHub",
category:"Tools",
icon:<FaGithub/>
},



{
name:"Data Structures & Algorithms",
category:"Computer Science",
icon:<FaCode/>
},


{
name:"Object-Oriented Programming",
category:"Computer Science",
icon:<FaCode/>
},


{
name:"Problem Solving & Analytical Thinking",
category:"Computer Science",
icon:<FaLightbulb/>
}


];



return (

<section 
id="skills"
className="px-6 py-24"
>


<div className="max-w-6xl mx-auto">



<motion.h2

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:0.6
}}

className="
text-4xl
font-bold
text-center
mb-12
"

>

My Skills

</motion.h2>





<div 
className="
grid
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4
gap-6
"
>


{

skills.map((skill,index)=>(


<motion.div


key={index}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.5,
delay:index*0.05
}}


whileHover={{
scale:1.05
}}


className="
bg-white/10
backdrop-blur-lg
border
border-white/10
rounded-2xl
p-6
text-center
hover:border-cyan-400
transition
"


>



<div
className="
text-5xl
text-cyan-400
flex
justify-center
mb-4
"
>

{skill.icon}

</div>




<h3
className="
text-lg
font-semibold
text-white
"
>

{skill.name}

</h3>




<p
className="
text-sm
text-gray-400
mt-2
"
>

{skill.category}

</p>



</motion.div>


))

}


</div>


</div>

</section>

)

}

export default Skills;