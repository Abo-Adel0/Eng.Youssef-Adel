import { motion } from 'framer-motion';
export default function SectionHeading({eyebrow='///',title,subtitle}){return <motion.header className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.45}} transition={{duration:.65}}><span>{eyebrow}</span><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</motion.header>}
