import { dataSensoresMapGlp } from "@/data/sensores_map/dataSensoresMapGlp";
import Image from "next/image";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16 px-4 sm:px-8 lg:px-12 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800">
      <main className="max-w-4xl mx-auto space-y-16">
        {/* Header Section */}
        <section className="text-center space-y-6">
          <Badge variant="outline" className="text-sm uppercase tracking-widest px-3 py-1 mb-2 bg-white dark:bg-zinc-900">
            Guía Técnica
          </Badge>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Sensores Map GLP
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Explora nuestra guía informativa sobre los diferentes tipos de sensores MAP utilizados en equipos de 5ta generación de gas LP. Descubre sus características y configuraciones de pines.
          </p>
        </section>

        <Separator className="w-16 mx-auto bg-zinc-300 dark:bg-zinc-700" />

        {/* Blog Posts (Sensors) */}
        <div className="grid grid-cols-1 gap-16">
          {dataSensoresMapGlp.map((sensor) => (
            <Card key={sensor.id} className="overflow-hidden border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900/40">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">

                {/* Image Section */}
                <div className="col-span-2 flex flex-col items-center justify-between bg-zinc-100/50 dark:bg-zinc-800/20 p-8 min-h-[320px] relative border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-800 space-y-12">
                  <div className="relative w-full max-w-[240px] aspect-square mix-blend-multiply dark:mix-blend-normal">
                    <Image
                      src={sensor.imagen}
                      alt={`Imagen de ${sensor.nombre}`}
                      fill
                      className="object-contain rounded-2xl"
                      sizes="(max-width: 768px) 100vw, 40vw"
                      loading="eager"
                    />
                  </div>

                  {sensor.imagen_pinout && (
                    <div className="w-full max-w-[240px] flex flex-col items-center space-y-3 opacity-90 hover:opacity-100 transition-opacity">
                      <span className="text-xs uppercase tracking-widest font-semibold text-zinc-400 dark:text-zinc-500">
                        Pinout Reference
                      </span>
                      <div className="relative w-full aspect-square mix-blend-multiply dark:mix-blend-normal">
                        <Image
                          src={sensor.imagen_pinout}
                          alt={`Pinout de ${sensor.nombre}`}
                          fill
                          className="object-contain rounded-2xl"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="col-span-3 flex flex-col space-y-8 p-8 sm:p-10">
                  {/* Header */}
                  <header>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                        ID: {String(sensor.id).padStart(2, '0')}
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-medium tracking-tight mb-2">
                      {sensor.nombre}
                    </CardTitle>
                    <CardDescription className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {sensor.descripcion}
                    </CardDescription>
                  </header>

                  {/* Features */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-100">Especificaciones</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {sensor.caracteristicas.map((carac, index) => (
                        <li key={index} className="flex items-start text-sm text-zinc-600 dark:text-zinc-400">
                          <span className="mr-2 text-zinc-300 dark:text-zinc-600 mt-0.5">•</span>
                          <span className="leading-tight">{carac}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pines */}
                  <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-100 mb-4">Configuración de Pines</h4>
                    <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                      <Table>
                        <TableHeader className="bg-zinc-50 dark:bg-zinc-900">
                          <TableRow className="border-b border-zinc-200 dark:border-zinc-800">
                            <TableHead className="w-[80px] text-xs font-medium uppercase tracking-wider text-zinc-500">Pin</TableHead>
                            <TableHead className="text-xs font-medium uppercase tracking-wider text-zinc-500">Color/Cable</TableHead>
                            <TableHead className="text-xs font-medium uppercase tracking-wider text-zinc-500">Señal</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {sensor.pines.map((pin) => (
                            <TableRow key={pin.pin} className="border-b border-zinc-100 dark:border-zinc-800/50 last:border-0 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                              <TableCell className="font-mono text-sm text-zinc-600 dark:text-zinc-400 py-3">{pin.pin}</TableCell>
                              <TableCell className="text-sm font-medium py-3 text-zinc-700 dark:text-zinc-300">
                                <div className="flex items-center gap-2">
                                  {pin.nombre.split('/').map((color, i) => (
                                    <span key={i} className="inline-block px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-xs">
                                      {color}
                                    </span>
                                  ))}
                                </div>
                              </TableCell>
                              <TableCell className="text-sm text-zinc-600 dark:text-zinc-400 py-3">{pin.descripcion}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Observations */}
                  {sensor.observaciones && sensor.observaciones.length > 0 && (
                    <div className="space-y-3 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                      <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        Notas Importantes
                      </h4>
                      <ul className="bg-zinc-50 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 rounded-lg p-5 space-y-3">
                        {sensor.observaciones.map((obs, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <span className="mr-3 mt-1 w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600 shrink-0"></span>
                            <span className="leading-relaxed">{obs}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <footer className="pt-16 pb-8 text-center space-y-2 border-t border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-400 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} Gonzalo Ilhuicatzi</p>
          <p className="text-zinc-400/80 dark:text-zinc-600">Licencia MIT • g.ilhuicatzi@gmail.com</p>
        </footer>
      </main>
    </div>
  );
}

