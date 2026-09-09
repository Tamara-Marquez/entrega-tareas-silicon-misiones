function Formulario ({longitud, setLongitud, minusculas, setMinusculas, mayusculas, setMayusculas, numeros, setNumeros, simbolos, setSimbolos, generarPassword}) {

    function calcularFortaleza () {
        let texto="";
        let puntos =0;
        let long= parseInt(longitud);


        if (minusculas) puntos++;
        if (mayusculas) puntos ++;
        if (numeros) puntos++;
        if (simbolos) puntos++;
        if (long >= 12) puntos ++;

        switch (puntos) {
            case 0:
            case 1:
            texto= "Muy débil";
            break;
            case 2:
            texto= "Débil";
            break;
            case 3: 
            texto= "Media";
            break;
            case 4:
            case 5:
            texto= "Fuerte";
            break;
            }
        return {texto:texto, puntos:puntos}
    }

    const fortaleza= calcularFortaleza();
    const porcentaje= (fortaleza.puntos / 5 ) * 100;
    let colorBarra= "";

    if (fortaleza.texto === "Muy débil") colorBarra = "bg-red-600";
    if (fortaleza.texto === "Débil") colorBarra = "bg-orange-400";
    if (fortaleza.texto === "Media") colorBarra = "bg-yellow-400";
    if (fortaleza.texto === "Fuerte") colorBarra = "bg-green-400";



    return (
        <form className="bg-[#1a1e28] rounded-xl p-4">

        <div className="flex justify-between mb-2 text-inherit">
            <label className="text-xl">Longitud</label>
            <p className=" text-lg border text-[#63d2be] bg-[#63d2be40] border-[#63d2be1f] rounded-sm p-2">
                {longitud}
            </p>
        </div>
        <div>
            <input 
            type="range" 
            min="1"
            max="20"
            value={longitud}
            onChange={(e) => setLongitud(e.target.value)}
            className=" w-full h-2  accent-[#63d2be]  cursor-pointer mb-4 "
            />
        </div>

        <div className="bg-[#1a1e28] grid grid-cols-2 gap-4 mt-2 leading-tight">
            <label htmlFor="minuscula" 
                    className={`rounded-sm p-3 flex items-center gap-3 cursor-pointer ${minusculas? "bg-[#63d2be40] border border-[#63d2be]" : "bg-[#1a1e28] border border-white/10" }`}>
                <input 
                    type="checkbox" 
                    name="minuscula" 
                    id="minuscula" 
                    checked= {minusculas}
                    onChange={()=>setMinusculas(!minusculas)}
                    className="peer sr-only"
                    />

                    <span className={`w-5 h-5 shrink-0 rounded border flex items-center justify-center font-bold 
                        ${minusculas ? "bg-[#63d2be] border-[#63d2be] text-stone-900" : "bg-[#1a1e28] border-white/30" }`}
                    > 
                        {minusculas && "✓"}
                    </span>
                        <div className="flex flex-col ">
                            <span>Minúsculas</span>
                            <span className="text-gray-400 ">a - z</span>
                        </div>
            </label>

            <label htmlFor="mayuscula" 
                    className={`rounded-sm p-3 flex items-center gap-3 cursor-pointer ${mayusculas? "bg-[#63d2be40] border border-[#63d2be]" : "bg-[#1a1e28] border border-white/10" }`}>
                <input 
                    type="checkbox" 
                    name="mayuscula" 
                    id="mayuscula" 
                    checked= {mayusculas}
                    onChange={()=>setMayusculas(!mayusculas)}
                    className="peer sr-only"
                    />
                    <span className={`w-5 h-5 shrink-0 rounded border flex items-center justify-center font-bold 
                        ${mayusculas? "bg-[#63d2be] border-[#63d2be] text-stone-900" : "bg-[#1a1e28] border-white/30" }`}
                    > 
                        {mayusculas && "✓"}
                    </span>

                        <div className="flex flex-col ">
                            <span>Mayúscula</span>
                            <span className="text-gray-400">A - Z</span>
                        </div>
            </label>

            <label htmlFor="numeros" 
                    className={`rounded-sm p-3 flex items-center gap-3 cursor-pointer ${numeros? "bg-[#63d2be40] border border-[#63d2be]" : "bg-[#1a1e28] border border-white/10" }`}>
                <input 
                    type="checkbox" 
                    name="numeros" 
                    id="numeros" 
                    checked= {numeros}
                    onChange={()=>setNumeros(!numeros)}
                    className="peer sr-only"/>

                    <span className={`w-5 h-5 shrink-0 rounded border flex items-center justify-center font-bold 
                        ${numeros ? "bg-[#63d2be40] border-[#63d2be] text-stone-900" : "bg-[#1a1e28] border-white/30" }`}
                    > 
                        {numeros && "✓"}
                    </span>

                        <div className="flex flex-col ">
                            <span>Números</span>
                            <span className="text-gray-400">0 - 9</span>
                        </div>
            </label>

            <label htmlFor="simbolos" 
                    className={`rounded-sm p-3 flex items-center gap-3 cursor-pointer ${simbolos? "bg-[#63d2be40] border border-[#63d2be]" : "bg-[#1a1e28] border border-white/10" }`}>
                <input 
                    type="checkbox" 
                    name="simbolos" 
                    id="simbolos" 
                    checked= {simbolos}
                    onChange={()=>setSimbolos(!simbolos)}
                    className="peer sr-only"/>

                    <span className={`w-5 h-5 shrink-0 rounded border flex items-center justify-center font-bold 
                        ${simbolos ? "bg-[#63d2be] border-[#63d2be] text-stone-900" : "bg-[#1a1e28] border-white/30" }`}
                    > 
                        {simbolos && "✓"}
                    </span>

                        <div className="flex flex-col ">
                            <span>Simbolos</span>
                            <span className="text-gray-400">!@#$</span>
                        </div>

            </label>
        </div>

        <button 
            type="button"
            aria-label="generar contraseña"
            className="w-full mt-4 bg-[#6cca24]  text-stone-900 font-bold rounded-sm p-2 cursor-pointer hover:bg-lime-600  "
            onClick={generarPassword}
                >GENERAR →
        </button>

        <div className="flex justify-between gap-2 mt-4 items-center">
            <label htmlFor="fortaleza">Fortaleza</label>
            {/* <div className="flex gap-2 flex-1 items-center">
                <div className={`h-2 rounded flex-1 ${fortaleza.puntos >= 1 ? "bg-red-600": "bg-gray-700"}`}></div>
                <div className={`h-2 rounded flex-1 ${fortaleza.puntos >= 2 ? "bg-orange-400": "bg-gray-700"}`}></div>
                <div className={`h-2 rounded flex-1 ${fortaleza.puntos >= 3 ? "bg-yellow-400 ": "bg-gray-700"}`}></div>
                <div className={`h-2 rounded flex-1 ${fortaleza.puntos >= 4 ? "bg-green-400": "bg-gray-700"}`}></div>
            </div> */}
            <div className="w-full h-2 rounded bg-gray-700 overflow-hidden ">
                <div className={`h-full rounded transition-all duration-300 ease-linear ${colorBarra} `}
                        style={{ width: `${porcentaje}%` }}>
                </div>
            </div>
            <p>{fortaleza.texto}</p>
        </div>

        </form>
    )
};

export default Formulario

