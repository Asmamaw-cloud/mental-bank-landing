import Link from "next/link"
import { ArrowRight, Linkedin, Facebook, Twitter } from "lucide-react"
import Logo from "./Icons/logo"



export const Footer = () => {

    return (
        <footer className="pt-[5.9375rem] bg-secondary-muted">
            <div className=" max-w-[81.1875rem] mx-auto space-y-[3.375rem] py-24 ">
                <div className=" flex gap-12 text-[1.25rem] text-[#FFF] max-w-[37.1875rem] mx-auto ">
                    <Link href="#">Home</Link>
                    <Link href="#">Feature</Link>
                    <Link href="#">How it works</Link>
                    <Link href="#">FAQ</Link>
                    <Link href="#">Testimonial</Link>
                </div>
                <div className=" flex  max-w-[65.77125rem] ml-56">
                    <div className=" flex gap-3.5 mr-[2.719375rem]">
                        {/* <img src="/Logo.svg" alt="" className="text-primary" /> */}
                        <div className=" max-w-[6.75rem]">
                            <Logo fill="#F6F6F9" />
                        </div>
                        <div className="">
                            <h1 className=" text-background font-extrabold text-4xl">Mental Bank</h1>
                            <p className="text-background">Prosperous You!</p>
                        </div>
                    </div>
                    <div className=" flex my-10 gap-9 text-footer-text-secondary mr-36">
                        <Link href="#" className="text-footer-text-secondary">Terms</Link>
                        <Link href="#">Privacy</Link>
                        <Link href="#">Cookies</Link>
                    </div>
                    <div className=" flex gap-4 my-7 mr-0 max-w-[10.59375rem]">
                        <div className="border border-border rounded-full p-3">
                            <Link href="#"><Linkedin className="w-5 h-5 " /></Link>
                        </div>
                        <div className="border border-border rounded-full p-3">
                            <Link href="#"><Facebook className="w-5 h-5" /></Link>
                        </div>
                        <div className="border border-border rounded-full p-3">
                            <Link href="#"><Twitter className="w-5 h-5" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer