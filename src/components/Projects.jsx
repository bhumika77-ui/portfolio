import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import spotify from "../assets/spotify.png";
import sidebar from "../assets/sidebar.png";


const Projects = () => {


const projects = [

{
title:"Spotify Clone",

image:spotify,

description:
"A responsive Spotify-inspired music player UI built using HTML5 and CSS3, featuring a modern layout, sidebar navigation, album cards, music player controls, and a clean, user-friendly interface.",

tech:[
"HTML5",
"CSS3",
],

github:
"https://github.com/bhumika77-ui/Spotify-clone",

demo:"#"

},


{
title:"Responsive Sidebar Menu",

image:sidebar,

description:
"A responsive sidebar navigation menu built with HTML5 and CSS3, featuring a modern UI, smooth hover effects, and a mobile-friendly layout.",

tech:[
"HTML5",
"CSS3",
],

github:"https://github.com/bhumika77-ui/responsive-sidebar-menu",

demo:"#"

}

];



return (

<section 
id="projects"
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

Featured Projects

</motion.h2>



<div className="
grid
md:grid-cols-2
gap-8
">


{
projects.map((project,index)=>(


<motion.div

key={index}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.5,
delay:index*0.2
}}


whileHover={{
y:-10
}}


className="
bg-slate-900/70
backdrop-blur-lg
border
border-slate-700
rounded-2xl
"


>


<img

src={project.image}

alt={project.title}

className="
w-full
h-64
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
mb-5
leading-relaxed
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
"

>

<FaGithub/>

GitHub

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
"

>

<FaExternalLinkAlt/>

Live Demo

</a>



</div>



</div>



</motion.div>


))

}



</div>


</div>


</section>

)

}


export default Projects;