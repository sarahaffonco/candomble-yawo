
"use client";

import { useEffect, useRef } from "react";
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  Popup,
  setWorkerUrl,
} from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";

import type { Casa } from "@/data/casas";

// Configuração necessária para MapLibre v6 com Next.js/Turbopack
setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url
  ).toString()
);

type Props = {
  casas: Casa[];
};

export default function MapaCasas({ casas }: Props) {
  const mapaContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapaContainer.current) return;

    const mapa = new MapLibreMap({
      container: mapaContainer.current,

      style: "https://tiles.openfreemap.org/styles/positron",

      // Centro aproximado do ABC Paulista
      center: [-46.53, -23.66],

      zoom: 10,
    });

    mapa.addControl(
      new NavigationControl(),
      "top-right"
    );

    casas.forEach((casa) => {
      const conteudo = document.createElement("div");

      const titulo = document.createElement("strong");
      titulo.textContent = casa.nome;

      const municipio = document.createElement("p");
      municipio.textContent = casa.municipio;

      const descricao = document.createElement("p");
      descricao.textContent = casa.endereco ?? "";

      conteudo.appendChild(titulo);
      conteudo.appendChild(municipio);
      conteudo.appendChild(descricao);

      const popup = new Popup({
        offset: 25,
      }).setDOMContent(conteudo);

      new Marker({
        color: "#8B3A32",
      })
        .setLngLat([
          casa.longitude,
          casa.latitude,
        ])
        .setPopup(popup)
        .addTo(mapa);
    });

    return () => {
      mapa.remove();
    };
  }, [casas]);

  return (
    <div
      ref={mapaContainer}
      className="w-full h-[520px] rounded-2xl overflow-hidden"
      aria-label="Mapa interativo das casas de Candomblé do ABC Paulista"
    />
  );
}
