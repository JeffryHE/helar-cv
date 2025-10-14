import AvatarPortafolio from "@/components/avatar-portafolio";
import CircleImage from "@/components/circle-image";
import ContainerPage from "@/components/container";
import PortfolioBox from "@/components/portfolio-box";
import TransitionPage from "@/components/transition-page";
import { dataPortfolio } from "@/data";

const PortafolioPage =()=>{
    return(
        <ContainerPage>
            <TransitionPage/>
            <AvatarPortafolio/>
            <CircleImage/>
            <div className="flex flex-col justify-center h-full">
                <h1 className="text-2xl  leading-tight text-center md:text-4xl md:mb-5">
                    Mis Herramientas {" "}
                    <span className="text-secondary font-bold ">Trabajos Sotware</span> 
                </h1>
                <div className="relative z-10 grid max-w-5xl gap-6 mx-auto mt-4 sm:grid md:grid-cols-4">
                    {
                        dataPortfolio.map((data)=>(
                            <PortfolioBox key={data.id} 
                            data = {data}/>
                            
                        ))
                    }

                </div>
            </div>
        </ContainerPage>
    )
}

export default PortafolioPage;