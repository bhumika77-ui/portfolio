import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


const Contact = () => {


return (

<section
id="contact"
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

Let's Connect

</motion.h2>





<div className="
grid
md:grid-cols-2
gap-10
">





{/* Contact Info */}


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
duration:0.6
}}

className="
bg-slate-900/70
backdrop-blur-lg
border
border-slate-700
rounded-2xl
p-8
"


>


<h3 className="
text-2xl
font-bold
mb-5
">

Let's build something amazing.

</h3>



<p className="
text-gray-400
mb-8
">

I'm always open to discussing new projects,
creative ideas, and opportunities to collaborate.

</p>




<div className="space-y-5">


<a

href="mailto:bhumika3550@gmail.com"

className="
flex
items-center
gap-4
text-gray-300
hover:text-cyan-400
"

>

<FaEnvelope className="text-cyan-400"/>

Email Me

</a>



<a

href="https://github.com/bhumika77-ui"

target="_blank"

className="
flex
items-center
gap-4
text-gray-300
hover:text-cyan-400
"

>

<FaGithub className="text-cyan-400"/>

GitHub

</a>




<a

href="https://www.linkedin.com/in/bhumikasrivastava77"

className="
flex
items-center
gap-4
text-gray-300
hover:text-cyan-400
"

>

<FaLinkedin className="text-cyan-400"/>

LinkedIn

</a>


</div>



</motion.div>







{/* Contact Form */}



<motion.form

initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

className="
bg-slate-900/70
backdrop-blur-lg
border
border-slate-700
rounded-2xl
p-8
space-y-5
"

>


<input

type="text"

placeholder="Your Name"

className="
w-full
bg-slate-950/50
border
border-slate-700
rounded-lg
px-4
py-3
outline-none
focus:border-cyan-400
"

/>




<input

type="email"

placeholder="Your Email"

className="
w-full
bg-black/30
border
border-white/20
rounded-lg
px-4
py-3
outline-none
focus:border-cyan-400
"

/>





<textarea

rows="5"

placeholder="Your Message"

className="
w-full
bg-black/30
border
border-white/20
rounded-lg
px-4
py-3
outline-none
focus:border-cyan-400
"

></textarea>




<button

type="submit"

className="
px-6
py-3
rounded-full
bg-cyan-400
text-black
font-semibold
hover:scale-105
transition
"

>

Send Message

</button>


</motion.form>


</div>

</div>

</section>

)

}

export default Contact;