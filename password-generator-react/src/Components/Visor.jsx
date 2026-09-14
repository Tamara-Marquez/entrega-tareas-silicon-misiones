import { useState } from "react"
import {Copy, Check} from "lucide-react"


function Visor ({password}) {

    const [copiado, setCopiado]= useState(false)

    function copiarPassword() {
        if (password==="") {
            return
        } else {
            navigator.clipboard.writeText(password)
            setCopiado(true)
            setTimeout(() => setCopiado(false), 3000);
        }
    }

    return (
        <div className="flex flex-row items-center justify-center  gap-4  ">
            <input 
                type="text"
                name="texto"
                id="texto"
                value={password}
                placeholder="P4$5W0rD!"
                readOnly
                className="min-w-0 flex-1 rounded-lg bg-[#1a1e28] px-4 py-4 text-left text-xl outline-none text-gray-200"
            />

            <button
            aria-label="copiar"
            className={`flex shrink-0 items-center justify-center rounded-lg text-lg cursor-pointer border p-3 gap-2 ${copiado? "bg-[#63d2be40] border-[#63d2be]" : "bg-[#1a1e28] border-white/30"}  `} 
            onClick={copiarPassword}
            >
                {copiado ? (
                    <>
                        Copiado  <Check />
                    </>
                    ) : (
                    <>
                        Copiar  <Copy />
                    </>
)}
            </button>
        </div>
    )
};


export default Visor
