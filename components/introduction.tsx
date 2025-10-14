"use client"
import Image from "next/image"
import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
import { Send } from 'lucide-react';

const Introduction =()=>{
    return(
        <div className="z-20 w-full bg-darkBg/60">
            <div className="z-20 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2">
                <Image src="/robot.png" priority width="800" height="800" alt="robot" className="xs:ml-[-9px]"/>

                <div className="flex flex-col justify-center mx-w-md">
                    <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
                        Si lo Visualizas,  <br />
                        <TypeAnimation sequence={[
                            "puedes Innovar", 
                            1000,
                            "puedes Liderar",
                            1000,
                            "puedes Optimizar",
                            1000,
                            "puedes programar",
                            1000
                        ]}
                        wrapper='span'
                        speed={50}
                        repeat={Infinity}//como bucle
                        className="font-bold text-secondary"
                        />
                    </h1>
                    <p className="mx-auto b-2 text-xl md:mx-0 md:mb-8 xs:ml-4.5">
                        Soy Ingeniero de Gestión Empresarial; que vive, come y sueña que el mundo empresarial puede transformar la sociedad y la vidas de las personas, siempre con la mejora continua para deleitar al cliente.
                    </p>

                    <div className="flex item-center justify-center gap-3 md:justify-start
                    md:gap-10">
                        <Link href="/proyects" className="px-3 py-2 transition-all border-2 flex  items-center justify-center cursor-pointer text-md w-fit rounded-xl hover:shadow-xl hover:shadow-white/50" >
                            Ver Proyectos
                        </Link>
                        <Link href="/contacto" className="px-3 py-2 transition-all border-2 cursor-pointer text-secondary border-secondary text-2xl font-bold flex items-center justify-center w-fit rounded-xl hover:shadow-xl hover:shadow-secondary" >
                            <Send/> Contacto
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    )
}


export default Introduction