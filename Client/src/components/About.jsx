import { motion } from "framer-motion";

export default function About() {

    return (

        <section
            id="about"
            className="py-28 px-6"
        >

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="max-w-5xl mx-auto"
            >

                <h2 className="text-5xl font-bold mb-10">
                    About Me
                </h2>

                <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-10">

                    <p className="text-slate-300 text-lg leading-9">
                        I am a passionate and dedicated Full Stack Developer
                        with hands-on experience in building modern,
                        responsive, and scalable web applications using
                        React.js, Node.js, Express.js, Mysql, and
                        Tailwind CSS.

                        I enjoy creating clean and user-friendly interfaces
                        while developing efficient backend systems that
                        deliver high performance and seamless user
                        experiences. My focus is on writing maintainable
                        code, building secure RESTful APIs, and designing
                        applications that are both visually appealing and
                        functionally reliable.

                        I am continuously learning new technologies and
                        improving my skills to stay updated with modern
                        industry standards and development practices.
                    </p>

                </div>

            </motion.div>

        </section>
    );
}