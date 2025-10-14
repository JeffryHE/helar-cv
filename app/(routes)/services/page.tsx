import AvatarService from "@/components/avatar-services"
import CircleImage from "@/components/circle-image"
import SliderServices from "@/components/slider-services"
import TransitionPage from "@/components/transition-page"

const ServicesPage=()=>{
    return(
        <>
            <TransitionPage/>
            <CircleImage/>
            <AvatarService/>
            <div className="grid items-center justify-center h-screen max-w-5xl gap-6 mx-auto md:grid-cols-2 md:px-20">
                <div className="mx-w-[450px] mt-20 md:mt-0">
                    <h1 className="text-2xl leading-tight text-center md:text-left md:text-xl md:mb-5">
                        Mis {" "}
                        <span className="font-bold text-secondary">
                            servicios
                        </span>
                    </h1>
                    <p className="mb-3 text-xl text-gray-300 ">
                        Ofrezco servicio de desarroollo web fronted en la creacion de sitios web y aplicaciones atractivas y fuincionales.
                        Utilizando las ultimas tecnologias, como HTML, CSS Y JAVA SCRIPT interfaces que reflejan la identidad de marca de mis clientes y mejoran su precencia en la web
                    </p>
                    <button className="px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/65">
                        Contacta conmigo
                    </button>
                    
                </div>
                
                <div>
                    <SliderServices />
                </div>

            </div>
        </>
    )
}

export default ServicesPage