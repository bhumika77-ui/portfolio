import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";


const Hero = () => {


return (

<section
id="home"
className="min-h-screen flex items-center justify-center px-6 pt-24"
>


<div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">



{/* Left Content */}

<motion.div

initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>


<p className="text-cyan-400 text-lg mb-4">

Hello, I'm

</p>



<h1 className="text-5xl md:text-6xl font-bold leading-tight">

Bhumika <span className="text-400">Srivastava</span>

</h1>

<h2 className="text-3xl mt-4 text-gray-300">

Full Stack Developer

</h2>




<p className="mt-6 text-gray-400 leading-relaxed">

I build responsive and scalable web applications
using modern frontend and backend technologies.
Passionate about creating clean interfaces and
solving real-world problems through code.

</p>




<div className="flex gap-4 mt-8">


<a

href="#"

className="px-6 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition"

>

Download Resume

</a>




<a

href="#projects"

className="px-6 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"

>

View Projects

</a>


</div>


</motion.div>






{/* Right Developer Card */}


<motion.div

initial={{
opacity:0,
scale:0.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:0.8
}}

className="flex justify-center"

>


<div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 w-80 shadow-xl">


<div className="bg-black rounded-xl p-5 font-mono text-sm">


<p className="text-gray-400">

&lt;developer&gt;

</p>


<p className="text-cyan-400 mt-3">

const role =

</p>


<p className="text-green-400">

"Full Stack Developer"

</p>



<p className="text-gray-400 mt-4">

skills:

</p>


<div className="flex gap-4 mt-4 text-3xl">


<FaReact className="text-cyan-400"/>

<FaNodeJs className="text-green-400"/>

<SiMongodb className="text-green-500"/>

<FaGithub/>


</div>


<p className="text-gray-400 mt-5">

&lt;/developer&gt;

</p>


</div>


</div>


</motion.div>



</div>


</section>

)

}

export default Hero;