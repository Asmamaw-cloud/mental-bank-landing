import Person from "./Icons/Person"


const Header = () => {

    return (
        <div className=" flex flex-col gap-2 items-center max-w-[36.1875rem] mx-auto">
            <div className=" flex items-center justify-center gap-1 bg-white rounded-2xl p-2 border border-border">
                <Person />
                <p>Features</p>
            </div>
            <h1 className=" text-foreground font-semibold text-[2.59rem]">Train Your Brain For Success</h1>
        </div>
    )
}

export default Header