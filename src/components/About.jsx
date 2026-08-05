import { motion } from "framer-motion";
import { FaCode, FaLightbulb, FaLaptopCode, FaRocket } from "react-icons/fa";


const About = () => {


const expertise = [

{
icon:<FaCode/>,
title:"Full Stack Development",
description:
"Building responsive and scalable web applications using modern frontend and backend technologies."
},


{
icon:<FaLightbulb/>,
title:"Problem Solving",
description:
"Applying Data Structures & Algorithms and logical thinking to solve real-world challenges."
},


{
icon:<FaLaptopCode/>,
title:"Project Experience",
description:
"Developing practical projects to strengthen software engineering skills."
},


{
icon:<FaRocket/>,
title:"Continuous Learning",
description:
"Exploring new technologies, frameworks, and industry best practices."
}

];



return (

<section
id="about"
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

className="text-4xl font-bold text-center mb-12"

>

About Me

</motion.h2>





<div className="grid md:grid-cols-2 gap-10 items-center">



{/* About Text */}


<motion.div

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.7
}}

>


<p className="text-gray-300 leading-relaxed mb-5">

I'm a Computer Science Engineering student with a strong
interest in Full Stack Web Development. I enjoy building
modern, responsive, and scalable web applications that
deliver intuitive user experiences and solve real-world
problems through clean and efficient code.

</p>



<p className="text-gray-300 leading-relaxed">

My technical interests include HTML5, CSS3, JavaScript,
React.js, Node.js, Express.js, MongoDB, MySQL, Git,
and modern web development practices. I continuously
improve my skills through hands-on projects and
problem solving.

</p>


</motion.div>





{/* Stats */}


<motion.div

initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.7
}}

className="grid grid-cols-2 gap-5"

>


<div className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center">

<h3 className="text-4xl font-bold text-cyan-400">
10+
</h3>

<p className="text-gray-400 mt-2">
Technologies
</p>

</div>



<div className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center">

<h3 className="text-4xl font-bold text-cyan-400">
5+
</h3>

<p className="text-gray-400 mt-2">
Projects
</p>

</div>



<div className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center">

<h3 className="text-4xl font-bold text-cyan-400">
2027
</h3>

<p className="text-gray-400 mt-2">
Graduation
</p>

</div>



<div className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center">

<h3 className="text-4xl font-bold text-cyan-400">
∞
</h3>

<p className="text-gray-400 mt-2">
Learning
</p>

</div>


</motion.div>


</div>






{/* Expertise */}


<h2 className="text-4xl font-bold text-center mt-20 mb-10">

My Expertise

</h2>




<div className="grid md:grid-cols-4 gap-6">


{
expertise.map((item,index)=>(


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
delay:index*0.1
}}

className="bg-white/10 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition"

>


<div className="text-cyan-400 text-3xl mb-4">

{item.icon}

</div>



<h3 className="font-semibold text-xl mb-3">

{item.title}

</h3>



<p className="text-gray-400 text-sm">

{item.description}

</p>



</motion.div>


))

}


</div>

</div>

</section>

)

}

export default About;