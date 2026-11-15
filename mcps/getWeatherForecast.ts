import { tool } from 'ai';
import { z } from 'zod';

import {weatherForecast} from '@/app/lib/weatherForecast';



export const weatherForecastTools = {
   getWeatherForecastTool: tool({
        description: "Calcola temperature e previsioni di pioggia per i giorni successivi a quello corrente.",
        inputSchema: z.object({
          lon: z.number().describe("longitudine"),
          lat: z.number().describe("latitudine"),
        }),
        execute: async ({ lon, lat }) => {
          console.log("forecast",lon,lat);
          const data = await weatherForecast(lat,lon);
         // console.log("data",data);
          return data; // Il risultato viene passato al modello
        },
      }),

   
}