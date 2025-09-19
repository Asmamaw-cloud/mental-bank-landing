import Image from "next/image"
import AppStore from "./Icons/AppStore"
import Logo from "./Icons/logo"
import PlayStore from "./Icons/PlaySore"
import MainHeader from "./mainHeader"
import { bebasNeue } from "@/app/fonts"


const Hero = () => {

    return (
        <div className="flex flex-col gap-7 bg-[url('/bg.svg')] bg-cover bg-center overflow-x-hidden"   >
            <MainHeader />
            <div className=" flex flex-col w-full max-w-[48.125rem] mx-auto mt-[3.1rem] space-y-[3.5rem]">
                <div className=" flex flex-col gap-8 w-full">
                    {/* LOGO */}
                    <div className="mx-auto">
                        <Logo fill="#0F0D15" />
                    </div>
                    <div className=" space-y-8">
                        <h1 className={`${bebasNeue.className} text-primary text-3xl sm:text-5xl md:text-6xl lg:text-[4.375rem] mx-24 sm:mx-32 md:mx-20 lg:mx-[3.90625rem] items-center uppercase leading-none `}>Deposite Your Dreams. Withdraw A New Reality.</h1>
                        <p className="  text-muted mx-6 xl:mx-3 lg:max-w-full  ">The Mental Bank app helps you rewrite your subconcious, one daily journey entry at a time-turning goals into habits into results.</p>
                    </div>
                </div>

                {/* FOR DOWNLOAD */}
                <div className=" flex flex-col lg:flex-row sm:gap-2 md:gap-4 lg:gap-6 mx-auto  ">
                    <a href=""><PlayStore className="w-24 sm:w-36 md:w-44 -mb-4 sm:-mb-2 md:mb-0" /></a>
                    <a href=""><AppStore className="w-24 sm:w-36 md:w-44" /></a>
                </div>
            </div>
            <div className=" mx-auto">
                <Image src="/heroImage.png" alt="" width={1263} height={434} />
            </div>
        </div>
    )
}


export default Hero