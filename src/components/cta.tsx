import AppStore from "./Icons/AppStore"
import PlayStore from "./Icons/PlaySore"


const Cta = () => {

    return (
        <div className="bg-[url('/cta-bg.jpg')] bg-contain bg-center py-[4.875rem] px-[2.125rem] my-8">
            <div className="  bg-white/15 px-[2.125rem] py-[6.25rem] rounded-[2.5rem] shadow-[4px_4px_76px_0px_#6178C942,inset_2px_2px_16px_0px_#FFFFFF14] backdrop-blur-[84px]">
                <div className="flex flex-col gap-11 max-w-[51.375rem] mx-auto">
                    <div className=" flex flex-col gap-5 items-center">
                        <h1 className="font-semibold text-[2.66rem] text-foreground">Start your first desposit</h1>
                        <p className="text-2xl text-muted">Mental Bank helps you reprogram your subconscious with daily mental deposits based on proven success pyschology.</p>
                    </div>
                    <div className=" flex gap-6 mx-[11.374375rem]  ">
                        <a href=""><PlayStore /></a>
                        <a href=""><AppStore /></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cta