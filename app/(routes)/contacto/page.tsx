import CoverParticles from "@/components/cover-particles"
import TransitionPage from "@/components/transition-page"
import { contactoPersonal } from "@/data"
import { Building,GraduationCap,Mail,Send    } from 'lucide-react'
import Image from "next/image"

const Contacto =()=>{
    return(
        <>        
        <TransitionPage/>
        <CoverParticles/>
        <div className="min-h-screen bg-darkBg/60 flex items-center justify-center py-24 px-2">

            <div className="max-w-md w-full bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center">
            
                <Image src="/fotorobot.png"
                alt="foto perfil"
                width={0}
                height={0}
                sizes="100vw"
                className="mx-auto mb-4 rounded-3xl w-full max-w-[300px]"/>

   
                {contactoPersonal.map(({ id, name, facultad, universidad, wassap, correo }) => (
                    <div key={id}>

                        <h1 className="text-base  mb-4">Nombre: {name}</h1>

                        <p className="mb-2 text-base flex items-center gap-1 justify-center">
                            <Building className="w-4 h-4"/> 
                            <span>Universidad: {universidad}</span>     
                        </p>
                        <p className="mb-2 text-base sm:text-xl flex items-center gap-1 justify-center">
                            <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                            Facultad: {facultad}
                        </p>
                        <p className="mb-2 text-sm sm:text-xl flex items-center gap-2 justify-center text-whatsapp font-bold">
                            <Send className="w-4 h-4 sm:w-5 sm:h-5"/> 
                            <span>Whatsapp: {wassap}</span>
                        </p>
                        <p className="mb-2 text-base sm:text-xl flex items-center gap-2 justify-center">
                            <Mail className="w-4 h-4 sm:w-5 sm:h-5"/> 
                            <span>Correo: {correo}</span>

                        </p>
                    </div>
                ))}
            </div>
            

        </div>
        </>

    )
}

export default Contacto