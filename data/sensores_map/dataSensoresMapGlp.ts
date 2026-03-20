export const dataSensoresMapGlp = [
    {
        id: 1,
        nombre: "Sensor PTS Sensata",
        descripcion: "Sensor de temperatura y presión de gas LP",
        imagen: "/images/map_glp/brc_sensor_presion_temperatura.jpg",
        caracteristicas: [
            "Masa: 22 g",
            "Dimensiones generales: ø = 24 mm, h = 64,5 mm",
            "Voltaje de alimentación: 5 ± 0.1 V",
            "Corriente de alimentación: 10 mA max",
            "Rango de temperatura: -30 °C a 130 °C",
            "Rango de presión: 0,5 a 4,5 V",
        ],
        pines: [
            {
                pin: 1,
                nombre: "Rojo",
                descripcion: "Voltaje de alimentación +5V",
            },
            {
                pin: 2,
                nombre: "Blanco",
                descripcion: "Señal Temperatura",
            },
            {
                pin: 3,
                nombre: "Verde",
                descripcion: "Señal Presión",
            },
            {
                pin: 4,
                nombre: "Negro",
                descripcion: "Tierra GND",
            },
        ],
        imagen_pinout: "/images/map_glp/brc_sensor_pines.png",
        observaciones: [
            "Este sensor no maneja vacío, solo presión y temperatura",
            "El arnés principal de la ECU de gas LP cuenta con un conector de 4 pines para el sensor de vacío (solo usa 3 pines, Rojo, Negro y Blanco)",
            "En caso de cambio de sensor se debe usar el cable blanco y agregarselo al sensor de presión y temperatura, para usar sensores como: AEB-MP12T, STAG PS-04"
        ],
    },
    {
        id: 2,
        nombre: "STAG PS-04",
        descripcion: "Dispositivo que mide la presión, la temperatura y el vacío del gas en el colector de admisión. 3 en 1",
        imagen: "/images/map_glp/stag_ps04_sensor_map.jpg",
        caracteristicas: [
            "Masa: 34 g",
            "Dimensiones Generales: 52 x 42 x 52",
            "Voltaje de alimentación: 5 ± 0.1 V",
            "Corriente de alimentación: 10 mA max",
            "Rango de temperatura: -40 °C a 130 °C",
            "Rango de presión: 0 a 6,75 bar",
            "Rango de vacío: 0 a 4,5 (bar) (450kpa)",
        ],
        pines: [
            {
                pin: 1,
                nombre: "Rojo",
                descripcion: "Voltaje de alimentación +5V",
            },
            {
                pin: 2,
                nombre: "Anaranjado/Negro",
                descripcion: "Señal Temperatura",
            },
            {
                pin: 3,
                nombre: "Blanco/Verde",
                descripcion: "Señal Presión",
            },
            {
                pin: 4,
                nombre: "Blanco/Rojo",
                descripcion: "Señal Vacío",
            },
            {
                pin: 5,
                nombre: "Negro",

                descripcion: "Tierra GND",
            },
        ],
        imagen_pinout: "/images/map_glp/ps04_sensor_pines.png",
        observaciones: [
            "La relacion pin-color esta basado en el arnes principal de la ECU de gas LP de la marca STAG",
            "Otras opciones de sensores 3 en 1 son: AEB-MP12T, STAG PS-02",
        ],
    },
    {
        id: 3,
        nombre: "STAG PS-02",
        descripcion: "Dispositivo que mide la presión, la temperatura y el vacío del gas en el colector de admisión. 3 en 1",
        imagen: "/images/map_glp/stag_ps02_sensor_map.jpg",
        caracteristicas: [
            "Masa: 45 g",
            "Dimensiones Generales: 39 x 59 x 86",
            "Voltaje de alimentación: 5 ± 0.1 V",
            "Corriente de alimentación: 10 mA max",
            "Rango de temperatura: -40 °C a 130 °C",
            "Rango de presión: 0 a 6,75 bar",
            "Rango de vacío: 0 a 2 (bar) (200kpa)",
        ],
        pines: [
            {
                pin: 1,
                nombre: "Rojo",
                descripcion: "Voltaje de alimentación +5V",
            },
            {
                pin: 2,
                nombre: "Anaranjado/Negro",
                descripcion: "Señal Temperatura",
            },
            {
                pin: 3,
                nombre: "Blanco/Verde",
                descripcion: "Señal Presión",
            },
            {
                pin: 4,
                nombre: "Blanco/Rojo",
                descripcion: "Señal Vacío",
            },
            {
                pin: 5,
                nombre: "Negro",
                descripcion: "Tierra GND",
            },
        ],
        imagen_pinout: "/images/map_glp/ps02_sensor_pines.png",
        observaciones: [
            "La relacion pin-color esta basado en el arnes principal de la ECU de gas LP de la marca STAG",
            "Otras opciones de sensores 3 en 1 son: AEB-MP12T, STAG PS-04",
        ],
    },
    {
        id: 4,
        nombre: "AEB MP12T",
        descripcion: "Sensor de presión de Gas de mapa D12 de alta calidad, Kits de conversión de GLP CNG, MP48 AEB, 5 pines",
        imagen: "/images/map_glp/aeb_mp12t_sensor_map.png",
        caracteristicas: [
            "Masa: 50 g",
            "Dimensiones Generales: 32 x 79 x 88",
            "Voltaje de alimentación: 5 ± 0.1 V",
            "Corriente de alimentación: 10 mA max",
            "Rango de temperatura: -40 °C a 130 °C",
            "Rango de presión: 0 a 4,00 bar",
            "Rango de vacío: 0 a 2,50 (bar) (250kpa)",
        ],
        pines: [
            {
                pin: 1,
                nombre: "Rojo/Negro",
                descripcion: "Voltaje de alimentación +5V",
            },
            {
                pin: 2,
                nombre: "Anaranjado/Negro",
                descripcion: "Señal Temperatura",
            },
            {
                pin: 3,
                nombre: "Azul/Negro",
                descripcion: "Señal Presión",
            },
            {
                pin: 4,
                nombre: "Amarillo/Rojo",
                descripcion: "Señal Vacío",
            },
            {
                pin: 5,
                nombre: "Negro",
                descripcion: "Tierra GND",
            },
        ],
        imagen_pinout: "/images/map_glp/aebMp12t_sensor_pines.png",
        observaciones: [
            "La relacion pin-color esta basado en el arnes principal de la ECU de gas LP de la marca AEB",
            "Otras opciones de sensores 3 en 1 son: AEB-MP12T, STAG PS-04",
        ],
    },
    {
        id: 5,
        nombre: "AEB 025",
        descripcion: "Sensor de presión y vacío (MAP) modelo AEB 025",
        imagen: "/images/map_glp/aeb_025_sensor_map.jpg",
        caracteristicas: [
            "Masa: 37 g",
            "Dimensiones Generales: 39x50x55",
            "Voltaje de alimentación: 5 ± 0.1 V",
            "Corriente de alimentación: 10 mA max",
            "Rango de presión: 0 a 4,00 bar",
            "Rango de vacío: 0 a 2,50 (bar) (250kpa)",
        ],
        pines: [
            {
                pin: 1,
                nombre: "Rojo/Negro",
                descripcion: "Voltaje de alimentación +5V",
            },
            {
                pin: 2,
                nombre: "Amarillo/Rojo",
                descripcion: "Señal Vacío",
            },
            {
                pin: 3,
                nombre: "Anaranjado/Negro",
                descripcion: "Señal Presión",
            },
            {
                pin: 4,
                nombre: "Negro",
                descripcion: "Tierra GND",
            },
        ],
        imagen_pinout: "/images/map_glp/aeb025_sensor_pines.png",
        observaciones: [
            "La relacion pin-color esta basado en el arnés principal de la ECU de gas LP de la marca AEB",
            "Este sensor no maneja temperatura, aunque es muy común que este se incluya por separado en el riel de inyectores comúnmente de color anaranjado/negro, no confundir con el sensor de temperatura del reductor",
            "Para la conexión de presión se recomienda usar adaptadores de presión de vacío (abrazaderas) para evitar fugas de gas"
        ],
    },
];