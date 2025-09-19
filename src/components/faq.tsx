import faq from "@/data/faq.json"
import Header from "./header"

const Faq = () => {
    return (
        <div className=" my-8">
            <div className="max-w-[49.25rem] mx-auto mb-6">
                <Header/>
                
            </div>
            <div className=" max-w-[81.25rem] mx-auto border-b border-border">
                {faq.map((item, index) => (
                    <div key={index} className="faq-item border-t border-border">
                        <details className=" py-7">
                            <summary>{item.question}</summary>
                            <p className="text-muted mt-2">{item.answer}</p>
                        </details>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Faq