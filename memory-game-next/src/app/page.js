"use client";

import { useEffect, useState } from "react";

export default function Home() {

const [tablero, setTablero] = useState(crearTablero);
const [evaluando, setEvaluando] = useState(false);
const [movimiento, setMovimiento] = useState(0);
const [tiempo, setTiempo] = useState(0);
const [jugando, setJugando] = useState(false);
const [victoria, setVictoria] = useState (false);
const [jugadores, setJugadores] = useState([
  { id: 1, nombre: "Jugador 1", pares: 0 },
  { id: 2, nombre: "Jugador 2", pares: 0 },
]);
const [jugadorActual, setJugadorActual] = useState(0);
const [ganador, setGanador] = useState(null);
const [cantidadJugadores, setCantidadJugadores] = useState(1);


function crearTablero () {
  const valores = [1, 2, 3, 4, 5, 6, 7, 8];
  const duplicarValores = [...valores, ...valores];


  function mezclar (array) {
    for (let i=array.length - 1 ; i > 0 ; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  const fichasMezcladas= mezclar (duplicarValores);

  const fichasObjetos = fichasMezcladas.map((numero, indice) => ({id: indice, valor: numero, dadaVuelta:false, encontrada:false})); 

  return fichasObjetos;

};

function crearJugadores(cantidad) {
  return Array.from({ length: cantidad }, (_, indice) => ({
    id: indice + 1,
    nombre: `Jugador ${indice + 1}`,
    pares: 0,
  }));
}


function manejarClick(id){
  setJugando(true);
  setTablero((tableroActual) => {
    return tableroActual.map((ficha) => {
      if (ficha.id === id) {
        return {
        ...ficha,
        dadaVuelta:true
        };
      }
      return ficha;
    })
  })
};

useEffect (()=> {
  const fichasDadaVuelta = tablero.filter((ficha) => ficha.dadaVuelta && !ficha.encontrada)

  
  if (fichasDadaVuelta.length === 2) {
    setEvaluando(true);
    
    if(fichasDadaVuelta[0].valor=== fichasDadaVuelta[1].valor){
      sumarPar();
      setEvaluando(false);
      setMovimiento((actual) => actual +1);
      setTablero((actual)=> {
        return actual.map((ficha)=> {
          if(ficha.id === fichasDadaVuelta[0].id || ficha.id === fichasDadaVuelta[1].id )
            {
            return {...ficha, encontrada:true}
            }
          return ficha;
        })
      });

    } else {
      setTimeout(() => {
          setEvaluando(false);

          setMovimiento((actual) => actual +1);

          setTablero((actual)=> {
            return actual.map ((ficha)=> {
              if (ficha.id === fichasDadaVuelta[0].id || ficha.id === fichasDadaVuelta[1].id) {
                return {...ficha, dadaVuelta:false}
              }
              return ficha
            })
          })
        cambiarTurno();
    }, 1000);
    }
    
  }

  if (jugando && tablero.every((ficha) => ficha.encontrada)) {
  setJugando(false);

  const ganadorFinal = determinarGanador();

  setGanador(ganadorFinal);
  setVictoria(true);
}

}, [tablero]);

useEffect (() => {
      if(!jugando) {
        return
      };

      const intervalo = setInterval(() => {
        setTiempo ((actual)=> actual + 1);
      }, 1000);

      return () => {
        clearInterval(intervalo);
      };

}, [jugando]);

  function nuevaPartida() {
    setTablero(crearTablero);
    setTiempo(0);
    setMovimiento(0);
    setJugando(false);
    setVictoria(false);
    setGanador(null);
    setJugadorActual(0);
    setJugadores(crearJugadores(cantidadJugadores));
  };

  function cambiarTurno() {
  setJugadorActual((actual) => {
    return (actual + 1) % jugadores.length;
  });
}

function sumarPar() {
  setJugadores((jugadoresActuales) => {
    return jugadoresActuales.map((jugador, indice) => {
      if (indice === jugadorActual) {
        return {
          ...jugador,
          pares: jugador.pares + 1,
        };
      }

      return jugador;
    });
  });
};

function determinarGanador() {
  const ganador = jugadores.reduce((mejor, jugador) => {
    if (jugador.pares > mejor.pares) {
      return jugador;
    }

    return mejor;
  });

  const hayEmpate = jugadores.filter(
    (jugador) => jugador.pares === ganador.pares
  ).length > 1;

  if (hayEmpate) {
    return null;
  }

  return ganador;
}


  return (
      
      <main className="min-h-screen w-full max-w-4xl mx-auto px-4 py-6 sm:px-6 md:py-8 bg-[#090b10] text-white flex flex-col gap-6">

      <header className="flex items-center justify-between px-1 sm:px-2">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight ">
            Memory
          </h1>

          <div className="mt-1 h-1  w-8 rounded-full  bg-indigo-500 "></div>
        </div>

        <button
          className="cursor-pointer rounded-xl border  border-indigo-400/20  bg-indigo-500/15 px-4 py-2 text-sm font-medium  text-indigo-200 transition-all duration-200  hover:bg-indigo-500/25  hover:border-indigo-400/40 hover:-translate-y-0.5 active:translate-y-0 "
          onClick={nuevaPartida} >
              Nueva partida
        </button>

      </header>

      <div className=" rounded-2xl border border-white/8 bg-[#11141c] p-4 sm:p-5 shadow-lg shadow-black/20 ">

        <div className="text-center">

          <p className="text-xs uppercase tracking-[0.2em]  text-slate-500">
            Turno
          </p>

          <p className=" mt-1 text-lg sm:text-xl font-semibold text-indigo-300 ">
            {jugadores[jugadorActual].nombre}
          </p>

        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">

          {jugadores.map((jugador) => (

            <div
              key={jugador.id}
              className="rounded-full border border-white/8 bg-[#191d27] px-4 py-2 text-sm text-slate-300 transition-colors duration-200 hover:border-indigo-400/30">
              <span className="text-slate-400">
                {jugador.nombre}
              </span>

              <span className="ml-2 font-bold text-white">
                {jugador.pares}
              </span>

              <span className="ml-1 text-slate-500">
                pares
              </span>
            </div>

          ))}

        </div>

        <div className=" mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">

          <p className="text-sm text-slate-400">
            Elegir cantidad de jugadores
          </p>


          <div className="flex gap-2">

            {[1, 2, 3, 4].map((cantidad) => (

              <button
                key={cantidad}
                onClick={() => {
                  setCantidadJugadores(cantidad);
                  setJugadores(crearJugadores(cantidad));
                  setJugadorActual(0);
                }}
                disabled={jugando}
                className={` flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-200
                  ${cantidadJugadores === cantidad
                    ? "border-indigo-400/50 bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                    : "border-white/8 bg-[#191d27] text-slate-400 hover:border-indigo-400/30 hover:text-white"
                  }
                  ${jugando
                    ? "cursor-not-allowed opacity-40"
                    : "cursor-pointer"
                  }`}>
                        {cantidad}
              </button>
            ))}
          </div>

          <p className="hidden text-sm text-slate-500 sm:block ">
            {cantidadJugadores} jugadores
          </p>

        </div>

      </div>

      <section className=" grid grid-cols-4 gap-3 sm:gap-4 md:gap-5 justify-items-center rounded-2xl border border-white/5 bg-[#0d1016] p-4 sm:p-6 ">

        {tablero.map((fichas) => (

          <button
            key={fichas.id}
            className={` aspect-square w-16 sm:w-20 md:w-22 rounded-full border flex items-center justify-center text-lg sm:text-xl md:text-2xl font-bold transition-all duration-300 ease-out ${fichas.encontrada ? ` border-emerald-400/40 bg-emerald-500/20  text-emerald-300 shadow-lg shadow-emerald-500/10 scale-100 `: fichas.dadaVuelta ? ` border-indigo-400/50 bg-indigo-500/20 text-indigo-200 shadow-lg shadow-indigo-500/15 scale-105 ` : ` border-white/10 bg-[#191d27] text-transparent shadow-md shadow-black/30 hover:-translate-y-1 hover:scale-105 hover:border-indigo-400/30 hover:bg-[#202532] active:scale-95`}`}
            onClick={() => {
              if (
                !fichas.encontrada &&
                !fichas.dadaVuelta &&
                !evaluando
              ) {
                manejarClick(fichas.id)
              }
            }}
          >
            {fichas.encontrada || fichas.dadaVuelta
              ? fichas.valor
              : ""
            }

          </button>

        ))}

      </section>

      <footer className=" flex gap-3 sm:gap-4 justify-center ">

        <div className=" flex-1 rounded-2xl border border-white/8 bg-[#11141c] px-4 py-3 text-center shadow-lg shadow-black/10">
          <p className=" text-xs uppercase tracking-widest text-slate-500 ">
            Tiempo
          </p>

          <p className=" mt-1 text-xl font-semibold tabular-nums text-slate-200 ">
            {Math.floor(tiempo / 60)}:{(tiempo % 60).toString().padStart(2, "0")}
          </p>

        </div>

        <div className="flex-1 rounded-2xl border border-white/8 bg-[#11141c] px-4 py-3 text-center shadow-lg shadow-black/10">
          <p className=" text-xs uppercase tracking-widest  text-slate-500 ">
            Movimientos
          </p>

          <p className=" mt-1 text-xl font-semibold tabular-nums  text-slate-200 ">
            {movimiento}
          </p>

        </div>

      </footer>

      {victoria && (

        <div className=" fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#11141c] p-7 text-center shadow-2xl   shadow-black/50 ">
            <div className=" mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/15 text-3xl"> 
                🎉   
            </div>

            <h2 className=" text-2xl font-bold text-white">
              ¡Lo lograste!
            </h2>

            {ganador ? (

              <p className="mt-3 text-lg  text-slate-300 ">
                Ganador:{" "}
                <span className="font-semibold text-indigo-300">
                  {ganador.nombre}
                </span>{" "}
                🏆
              </p>
                  ) : (

              <p className="
                mt-3
                text-lg
                text-slate-300
              ">
                ¡Empate! 🤝
              </p>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="rounded-xl border border-white/8 bg-[#191d27] p-3 ">

                <p className="text-xs uppercase tracking-wider text-slate-500 ">
                  Tiempo
                </p>

                <p className="mt-1 font-semibold text-slate-200 ">
                  {Math.floor(tiempo / 60)} : {(tiempo % 60).toString().padStart(2, "0")}
                </p>

              </div>


              <div className="rounded-xl border border-white/8 bg-[#191d27] p-3 ">

                <p className=" text-xs uppercase tracking-wider text-slate-500 ">
                  Movimientos
                </p>

                <p className=" mt-1 font-semibold text-slate-200"> 
                  {movimiento}
                </p>

              </div>

            </div>


            <button
              onClick={nuevaPartida}
              className="mt-6 w-full cursor-pointer rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition-all duration-200 hover:bg-indigo-400 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] shadow-lg shadow-indigo-500/20">
                Jugar de nuevo
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
