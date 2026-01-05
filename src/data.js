export const contentData = {
    "factory-method": {
        title: "Factory Method",
        category: "Patrón Creacional",
        steps: [
            {
                title: "Concepto: Factory Method",
                description: "El patrón Factory Method define una interfaz para crear un objeto, pero deja que las subclases decidan qué clase instanciar. Permite que una clase postergue la instanciación a subclases.",
                summary: "Define una interfaz para crear objetos, delegando la instanciación a subclases.",
                highlightLines: [],
                code: `// Propósito:
// Desacoplar la creación de objetos de su uso.

// ¿Cuándo usarlo?
// Cuando no sabes de antemano qué tipos exactos 
// de objetos necesitará tu código.`
            },
            {
                title: "El Problema: Acoplamiento Rígido",
                description: "La aplicación ha crecido y ahora necesitamos soportar transporte marítimo. Sin embargo, al revisar la clase Logistica, nos damos cuenta de que no podemos añadir el nuevo transporte sin modificar el código base que ya funciona y está testeado. ¿Puedes identificar qué línea específica nos impide extender el sistema limpiamente?",
                summary: "El diseño actual viola el principio Abierto/Cerrado: no podemos extender el comportamiento sin modificar el código existente.",
                highlightLines: [9],
                interaction: {
                    type: 'find-problem',
                    targetLine: 9,
                    instruction: 'Identifica y selecciona la línea de código que crea el acoplamiento rígido e impide la fácil extensión.',
                    successMessage: '¡Exacto! La instanciación directa con "new" acopla tu código a una clase concreta.'
                },
                code: `class Camion {
    entrega() {
        return "Entrega por tierra en una caja.";
    }
}

class Logistica {
    planificarEntrega() {
        const t = new Camion();
        console.log(t.entrega());
    }
}

const app = new Logistica();
app.planificarEntrega();`
            },
            {
                title: "La Solución: Método Fábrica (Paso 1)",
                description: "Extraemos la creación del objeto a un método propio `crearTransporte`. Ahora la clase `Logistica` no necesita saber exactamente qué clase se está instanciando, solo usa el método.",
                summary: "Delegamos la creación de objetos a un método especial (factory method).",
                highlightLines: [3, 4, 5, 6, 10],
                code: `class Logistica {
    // El método fábrica
    crearTransporte() {
        // Por defecto devuelve un camión, pero esto ahora es sobrescribible
        return new Camion();
    }

    planificarEntrega() {
        // Ahora usamos el método fábrica
        const t = this.crearTransporte(); 
        console.log(t.entrega());
    }
}
// El resto del código funciona igual por ahora...`
            },
            {
                title: "La Solución: Extensibilidad (Paso 2)",
                description: "Ahora podemos agregar `Barco` y `LogisticaMaritima` sin tocar el código existente de `Logistica`. Cada subclase decide qué transporte crear.",
                summary: "Las subclases alteran el tipo de objetos que se crearán.",
                highlightLines: [5, 6, 7, 9, 10, 11],
                code: `class Barco {
    entrega() { return "Entrega por mar en un contenedor."; }
}

class LogisticaTerrestre extends Logistica {
    crearTransporte() { return new Camion(); }
}

class LogisticaMaritima extends Logistica {
    crearTransporte() { return new Barco(); }
}

// Uso:
const tierra = new LogisticaTerrestre();
tierra.planificarEntrega(); // "Entrega por tierra..."

const mar = new LogisticaMaritima();
mar.planificarEntrega(); // "Entrega por mar..."`
            }
        ]
    },
    "singleton": {
        title: "Singleton",
        category: "Patrón Creacional",
        steps: [
            {
                title: "Concepto: Singleton",
                description: "Garantiza que una clase tenga una única instancia y proporciona un punto de acceso global a ella. Es útil para controlar el acceso a recursos compartidos como bases de datos o archivos de configuración.",
                summary: "Una única instancia para toda la aplicación.",
                highlightLines: [],
                code: `// Propósito:
// Controlar estrictamente cuántas instancias existen.

// ¿Cuándo usarlo?
// Para gestionar conexiones a BD, sistemas de logging,
// o configuraciones globales.`
            },
            {
                title: "El Problema: Múltiples Instancias",
                description: "En nuestra aplicación, cada vez que necesitamos acceder a la base de datos, instanciamos la clase. Esto ha provocado que se agoten las conexiones disponibles y el rendimiento caiga. ¿Qué parte del código permite que esto suceda descontroladamente?",
                summary: "La creación libre de instancias agota recursos del sistema.",
                highlightLines: [9, 10, 11],
                interaction: {
                    type: 'find-problem',
                    targetLine: [9, 10, 11],
                    instruction: 'Selecciona la línea que demuestra la creación descontrolada de instancias.',
                    successMessage: '¡Correcto! El uso libre de "new" permite crear infinitas conexiones.'
                },
                code: `class Database {
    constructor() {
        this.connection = "Conectado: " + Math.random();
        console.log("Nueva conexión costosa iniciada");
    }
}

// En diferentes módulos de la app:
const userDB = new Database();
const productDB = new Database();
const orderDB = new Database();`
            },
            {
                title: "La Solución: Instancia Estática",
                description: "Hacemos el constructor 'privado' (o controlamos su acceso) y proporcionamos un método estático que devuelve siempre la misma instancia guardada.",
                summary: "Controlamos la creación para devolver siempre la misma instancia.",
                highlightLines: [4, 5, 6, 7, 8, 9, 10],
                code: `class Database {
    static instance;

    constructor() {
        if (Database.instance) {
            return Database.instance;
        }
        this.connection = "Conectado: " + Math.random();
        Database.instance = this;
    }
}

const db1 = new Database();
const db2 = new Database();

console.log(db1 === db2); // true`
            }
        ]
    },
    "builder": {
        title: "Builder",
        category: "Patrón Creacional",
        steps: [
            {
                title: "Concepto: Builder",
                description: "Separa la construcción de un objeto complejo de su representación, permitiendo crear diferentes representaciones con el mismo proceso de construcción.",
                summary: "Construcción paso a paso de objetos complejos.",
                highlightLines: [],
                code: `// Propósito:
// Simplificar la creación de objetos con muchas opciones.

// ¿Cuándo usarlo?
// Cuando un constructor tiene demasiados parámetros
// o la configuración del objeto es compleja.`
            },
            {
                title: "El Problema: Constructor Telescópico",
                description: "Tenemos una clase 'Casa' que ha crecido en complejidad. Para crear una casa específica, debemos pasar una lista interminable de parámetros, muchos de los cuales son nulos o booleanos confusos. ¿Dónde está la complejidad inmanejable?",
                summary: "Un constructor con demasiados parámetros es difícil de leer y propenso a errores.",
                highlightLines: [10],
                interaction: {
                    type: 'find-problem',
                    targetLine: 10,
                    instruction: 'Indica la línea que es difícil de leer y mantener debido a la complejidad.',
                    successMessage: '¡Exacto! Tantos parámetros sin nombre hacen el código ilegible.'
                },
                code: `class Casa {
    constructor(paredes, techo, ventanas, tieneGarage, tienePiscina, tieneJardin, direccion) {
        this.paredes = paredes;
        this.techo = techo;
        // ... asignaciones ...
    }
}

// ¿Qué significa 'true', 'false', 'true'? ¡Es confuso!
const miCasa = new Casa('Ladrillo', 'Tejas', 4, true, false, true, 'Calle 123');`
            },
            {
                title: "La Solución: Fluent Builder",
                description: "Usamos un objeto Builder que permite configurar la casa paso a paso. El código resultante se lee casi como lenguaje natural.",
                summary: "Encadenamos métodos claros para configurar el objeto.",
                highlightLines: [12, 13, 14, 15, 16],
                code: `class CasaBuilder {
    constructor() { this.casa = new Casa(); }
    
    setParedes(tipo) { this.casa.paredes = tipo; return this; }
    setTecho(tipo) { this.casa.techo = tipo; return this; }
    conGarage() { this.casa.garage = true; return this; }
    
    build() { return this.casa; }
}

const miCasa = new CasaBuilder()
    .setParedes('Ladrillo')
    .setTecho('Tejas')
    .conGarage()
    .build();`
            }
        ]
    },
    "adapter": {
        title: "Adapter",
        category: "Patrón Estructural",
        steps: [
            {
                title: "Concepto: Adapter",
                description: "Permite que objetos con interfaces incompatibles colaboren. Actúa como un 'enchufe' adaptador entre dos extremos que no encajan.",
                summary: "Convierte la interfaz de una clase en otra que el cliente espera.",
                highlightLines: [],
                code: `// Propósito:
// Hacer compatibles clases que no lo son.

// ¿Cuándo usarlo?
// Al integrar librerías externas o código legado 
// con una interfaz diferente a la de tu app.`
            },
            {
                title: "El Problema: Interfaces Incompatibles",
                description: "Nuestra app usa \`MediaPlayer\` que espera archivos MP3. Queremos usar una nueva librería avanzada que solo reproduce VLC, pero sus métodos son diferentes. Si intentamos usarla directamente, el código fallará. ¿Dónde está la incompatibilidad?",
                summary: "El cliente intenta llamar a un método que no existe en la nueva clase.",
                highlightLines: [16],
                interaction: {
                    type: 'find-problem',
                    targetLine: 16,
                    instruction: 'Selecciona la línea donde instanciamos la clase incompatible que causará problemas.',
                    successMessage: '¡Exacto! "AdvancedPlayer" es la clase que no encaja con la interfaz esperada.'
                },
                code: `class AudioPlayer {
    playMp3(file) { console.log("Tocando MP3: " + file); }
}

class AdvancedPlayer {
    playVlc(file) { console.log("Tocando VLC: " + file); }
}

// Cliente existente:
function runMusic(player, file) {
    // Espera que todos los players tengan playMp3
    player.playMp3(file);
}

const oldPlayer = new AudioPlayer();
const newPlayer = new AdvancedPlayer();

runMusic(oldPlayer, "song.mp3"); // Funciona
runMusic(newPlayer, "movie.vlc"); // ¡Error!`
            },
            {
                title: "La Solución: Adapter Wrapper",
                description: "Creamos una clase \`Adapter\` que envuelve al objeto incompatible y traduce las llamadas del cliente al formato que el objeto envuelto entiende.",
                summary: "El adaptador traduce \`playMp3\` a \`playVlc\` internamente.",
                highlightLines: [1, 2, 3, 4, 5, 6, 7],
                code: `class AdapterVlcToMp3 {
    constructor(advancedPlayer) {
        this.player = advancedPlayer;
    }

    playMp3(file) {
        // Traducimos la llamada
        this.player.playVlc(file);
    }
}

const newPlayer = new AdvancedPlayer();
const adaptedPlayer = new AdapterVlcToMp3(newPlayer);

// Ahora funciona porque adaptedPlayer tiene playMp3
runMusic(adaptedPlayer, "movie.vlc");`
            }
        ]
    },
    "decorator": {
        title: "Decorator",
        category: "Patrón Estructural",
        steps: [
            {
                title: "Concepto: Decorator",
                description: "Permite añadir funcionalidades a objetos dinámicamente envolviéndolos en objetos 'decoradores'. Es una alternativa flexible a la herencia para extender comportamientos.",
                summary: "Añade responsabilidades adicionales a un objeto de forma dinámica.",
                highlightLines: [],
                code: `// Propósito:
// Evitar la explosión de subclases para cada combinación.

// ¿Cuándo usarlo?
// Cuando necesitas agregar funcionalidades (como notificaciones) 
// en diferentes combinaciones.`
            },
            {
                title: "El Problema: Explosión de Subclases",
                description: "Queremos enviar notificaciones. Empezamos con Email, luego agregamos SMS, luego Slack. Si usamos herencia para combinar (Email+SMS, Email+Slack, etc.), terminamos con docenas de clases. ¿Cuál es el síntoma de este diseño rígido?",
                summary: "Crear una subclase para cada combinación posible es insostenible.",
                highlightLines: [8, 9, 10],
                interaction: {
                    type: 'find-problem',
                    targetLine: [8, 9, 10],
                    instruction: 'Identifica cualquiera de las clases que demuestran lo absurdo de crear subclases para combinaciones.',
                    successMessage: '¡Así es! Crear clases específicas para cada combinación posible (Email+Slack, etc.) no escala.'
                },
                code: `class Notifier { send(msg) { /* ... */ } }

class EmailNotifier extends Notifier {}
class SMSNotifier extends Notifier {}
class SlackNotifier extends Notifier {}

// Combinaciones rígidas:
class EmailAndSMSNotifier extends Notifier {}
class EmailAndSlackNotifier extends Notifier {}
class EmailAndSMSAndSlackNotifier extends Notifier {} // ¡Locura!`
            },
            {
                title: "La Solución: Composición con Decoradores",
                description: "Usamos clases pequeñas que envuelven al objeto original. Cada decorador agrega su funcionalidad y llama al siguiente. Podemos apilar tantos como queramos.",
                summary: "Envolvemos el objeto base con capas de funcionalidad.",
                highlightLines: [12, 13, 14, 15],
                code: `class BaseNotifier {
    send(msg) { console.log("Email: " + msg); }
}

class SMSDecorator {
    constructor(wrapee) { this.wrapee = wrapee; }
    send(msg) {
        this.wrapee.send(msg);
        console.log("SMS: " + msg);
    }
}

// Uso flexible:
let stack = new BaseNotifier();
stack = new SMSDecorator(stack); // Ahora envía Email + SMS
// stack = new SlackDecorator(stack); // Podríamos agregar más

stack.send("Alerta!");`
            }
        ]
    },
    "facade": {
        title: "Facade",
        category: "Patrón Estructural",
        steps: [
            {
                title: "Concepto: Facade",
                description: "Proporciona una interfaz simplificada a un sistema complejo de clases, biblioteca o framework. Oculta la complejidad del subsistema detrás de una 'fachada' simple.",
                summary: "Una puerta de entrada simple para un sistema complejo.",
                highlightLines: [],
                code: `// Propósito:
// Simplificar el uso de subsistemas complejos.

// ¿Cuándo usarlo?
// Cuando interactuar con una librería requiere 
// inicializar y configurar docenas de objetos.`
            },
            {
                title: "El Problema: Complejidad Expuesta",
                description: "Para convertir un video, nuestro código cliente tiene que interactuar con muchísimas clases del framework de video (Codec, AudioMixer, BitrateReader, etc.). Esto acopla nuestro código a los detalles internos del framework. ¿Qué bloque muestra este exceso de complejidad?",
                summary: "El cliente sabe demasiado sobre cómo funciona la librería por dentro.",
                highlightLines: [9, 10, 11, 12, 13],
                interaction: {
                    type: 'find-problem',
                    targetLine: [9, 10, 11, 12, 13],
                    instruction: 'Selecciona cualquier parte del bloque de código donde el cliente se ve obligado a hacer micro-gestión del framework.',
                    successMessage: '¡Correcto! El cliente no debería tener que orquestar tantas clases internas.'
                },
                code: `// Framework de Video complejo:
class VideoFile { /*...*/ }
class OggCompressionCodec { /*...*/ }
class MPEG4CompressionCodec { /*...*/ }
class CodecFactory { /*...*/ }
class BitrateReader { /*...*/ }

// Nuestro código cliente sufriendo:
const file = new VideoFile("video.ogg");
const sourceCodec = new CodecFactory().extract(file);
const destCodec = new MPEG4CompressionCodec();
const buffer = BitrateReader.read(file, sourceCodec);
const result = BitrateReader.convert(buffer, destCodec);`
            },
            {
                title: "La Solución: Clase Fachada",
                description: "Creamos una clase \`VideoConverter\` con un método simple \`convert\`. Esta clase maneja toda la complejidad interna. El cliente solo llama a ese método.",
                summary: "Encapsulamos la complejidad detrás de un método simple.",
                highlightLines: [1, 2, 3, 4, 5, 12],
                code: `class VideoConverterFacade {
    convert(filename, format) {
        // La fachada maneja todo el lío interno aquí dentro
        const file = new VideoFile(filename);
        const source = new CodecFactory().extract(file);
        // ... lógica compleja oculta ...
        return new VideoFile("resultado." + format);
    }
}

// El cliente vive feliz:
const converter = new VideoConverterFacade();
const mp4 = converter.convert("video.ogg", "mp4");`
            }
        ]
    },
    "observer": {
        title: "Observer",
        category: "Patrón de Comportamiento",
        steps: [
            {
                title: "Concepto: Observer",
                description: "Define una dependencia de uno a muchos entre objetos, para que cuando un objeto cambie de estado, notifique y actualice automáticamente a todos sus dependientes.",
                summary: "Suscripción a eventos para reaccionar a cambios.",
                highlightLines: [],
                code: `// Propósito:
// Notificar cambios sin acoplar las clases.

// ¿Cuándo usarlo?
// Cuando un cambio en un objeto requiere cambiar 
// otros, y no sabes cuántos objetos necesitan cambiar.`
            },
            {
                title: "El Problema: Polling Ineficiente",
                description: "Tenemos una Tienda y Clientes esperando un producto. Si los clientes llaman cada 5 minutos preguntando '¿Llegó?', saturamos al vendedor. ¿Qué línea representa este comportamiento ineficiente?",
                summary: "Consultar repetidamente por un cambio de estado desperdicia recursos.",
                highlightLines: [8, 9, 10],
                interaction: {
                    type: 'find-problem',
                    targetLine: [8, 9, 10],
                    instruction: 'Identifica el bucle o llamada repetitiva que desperdicia recursos consultando el estado.',
                    successMessage: '¡Exacto! El "Polling" (preguntar constantemente) es ineficiente.'
                },
                code: `class Tienda {
    tieneProducto() { return Math.random() > 0.9; }
}

class Cliente {
    esperarProducto(tienda) {
        // El cliente pregunta una y otra vez...
        while (!tienda.tieneProducto()) {
            console.log("¿Ya llegó?...");
        }
        console.log("¡Comprado!");
    }
}

const c = new Cliente();
c.esperarProducto(new Tienda());`
            },
            {
                title: "La Solución: Suscripción",
                description: "Los clientes se 'suscriben' a la tienda. Cuando llega el producto, la tienda notifica a todos los suscriptores. Nadie pierde tiempo preguntando.",
                summary: "Inversión de control: 'No nos llames, nosotros te llamamos'.",
                highlightLines: [3, 4, 8, 9, 10, 11],
                code: `class Tienda {
    constructor() { this.suscriptores = []; }
    
    suscribir(cliente) { this.suscriptores.push(cliente); }
    
    nuevoProducto() {
        // Notificamos a todos automáticamente
        this.suscriptores.forEach(c => c.notificar());
    }
}

class Cliente {
    notificar() { console.log("¡Yupi! Voy a comprar."); }
}

const tienda = new Tienda();
tienda.suscribir(new Cliente());
tienda.nuevoProducto();`
            }
        ]
    },
    "strategy": {
        title: "Strategy",
        category: "Patrón de Comportamiento",
        steps: [
            {
                title: "Concepto: Strategy",
                description: "Permite definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables. Permite que el algoritmo varíe independientemente de los clientes que lo usan.",
                summary: "Intercambiar algoritmos en tiempo de ejecución.",
                highlightLines: [],
                code: `// Propósito:
// Cambiar el comportamiento de un objeto dinámicamente.

// ¿Cuándo usarlo?
// Cuando tienes muchas versiones de un algoritmo
// o un condicional gigante que elige variantes.`
            },
            {
                title: "El Problema: Condicionales Gigantes",
                description: "Un navegador GPS calcula rutas. Al principio solo carretera. Luego añadimos a pie, bici, transporte público... El método principal se ha vuelto un monstruo de 'if/else'. ¿Dónde está la complejidad difícil de mantener?",
                summary: "Un método monolítico con muchos condicionales es difícil de extender.",
                highlightLines: [4],
                interaction: {
                    type: 'find-problem',
                    targetLine: 3,
                    instruction: 'Selecciona el inicio de la estructura condicional que hace difícil agregar nuevas rutas.',
                    successMessage: '¡Correcto! Este "if/else" crecerá infinitamente con cada nuevo tipo de ruta.'
                },
                code: `class Navegador {
    calcularRuta(origen, destino, modo) {
        if (modo === 'carretera') {
            // ... 500 líneas de lógica carretera ...
        } else if (modo === 'pie') {
            // ... 300 líneas de lógica peatonal ...
        } else if (modo === 'bici') {
            // ... lógica bici ...
        }
        // Cada vez que agregamos algo, tocamos este archivo
    }
}

const nav = new Navegador();
nav.calcularRuta('A', 'B', 'pie');`
            },
            {
                title: "La Solución: Estrategias Encapsuladas",
                description: "Extraemos cada algoritmo a su propia clase (Estrategia). El navegador solo guarda una referencia a la estrategia actual y delega el trabajo.",
                summary: "El contexto delega el trabajo a un objeto estrategia intercambiable.",
                highlightLines: [11, 12, 13, 16],
                code: `// Estrategias
class RutaCarretera { calcular(a, b) { /*...*/ } }
class RutaPie { calcular(a, b) { /*...*/ } }

class Navegador {
    setEstrategia(estrategia) {
        this.estrategia = estrategia;
    }

    calcularRuta(a, b) {
        // Delegación
        return this.estrategia.calcular(a, b);
    }
}

const nav = new Navegador();
nav.setEstrategia(new RutaPie());
nav.calcularRuta('A', 'B');`
            }
        ]
    },
    "command": {
        title: "Command",
        category: "Patrón de Comportamiento",
        steps: [
            {
                title: "Concepto: Command",
                description: "Convierte una solicitud en un objeto independiente. Esto te permite parametrizar objetos con diferentes solicitudes, encolar solicitudes o soportar operaciones deshacer (undo).",
                summary: "Encapsula una acción como un objeto.",
                highlightLines: [],
                code: `// Propósito:
// Desacoplar quien solicita una acción de quien la ejecuta.

// ¿Cuándo usarlo?
// Para implementar Undo/Redo, colas de tareas,
// o botones de interfaz reutilizables.`
            },
            {
                title: "El Problema: Acoplamiento UI-Lógica",
                description: "Tenemos botones en una interfaz. El botón 'Guardar' tiene el código de guardado pegado dentro de su clase. Si queremos guardar desde un atajo de teclado, tenemos que duplicar ese código. ¿Qué línea muestra este mal diseño?",
                summary: "La lógica de negocio está pegada a la interfaz gráfica.",
                highlightLines: [3, 4, 5, 6],
                interaction: {
                    type: 'find-problem',
                    targetLine: [3, 4, 5, 6],
                    instruction: 'Identifica la línea donde la lógica de negocio está hardcodeada dentro del componente visual.',
                    successMessage: '¡Exacto! El botón sabe "demasiado" sobre cómo guardar. Debería solo lanzar una orden.'
                },
                code: `class SaveButton {
    click() {
        // Lógica de negocio mezclada con UI
        console.log("Conectando a BD...");
        console.log("Serializando datos...");
        console.log("Guardando...");
    }
}

// Si quiero guardar con Ctrl+S, tengo que copiar el código.`
            },
            {
                title: "La Solución: Objetos Comando",
                description: "Creamos comandos como \`SaveCommand\`. El botón solo recibe un comando y lo ejecuta al hacer click. El mismo comando puede usarse en atajos de teclado.",
                summary: "El invocador (botón) no sabe qué hace el comando, solo lo ejecuta.",
                highlightLines: [1, 2, 3, 9, 10, 11],
                code: `class SaveCommand {
    execute() { console.log("Guardando datos..."); }
}

class Button {
    constructor(command) { this.command = command; }
    click() { 
        this.command.execute(); 
    }
}

const save = new SaveCommand();
const btn = new Button(save);
btn.click(); // "Guardando datos..."`
            }
        ]
    },
    "long-method": {
        title: "Long Method",
        category: "Code Smell: Bloaters",
        steps: [
            {
                title: "Concepto: Long Method",
                description: "Un método contiene demasiadas líneas de código. Generalmente, si sientes la necesidad de comentar algo dentro de un método, deberías tomar ese código y ponerlo en un nuevo método.",
                summary: "Métodos largos y monolíticos que hacen demasiado.",
                highlightLines: [],
                code: `// Síntomas:
// - Más de 10-20 líneas de código.
// - Variables temporales por todas partes.
// - Código difícil de entender y mantener.`
            },
            {
                title: "El Problema: Todo en Uno",
                description: "Tenemos una función para imprimir una factura. Calcula precios, aplica descuentos, formatea texto y envía correos, todo mezclado. ¿Dónde empieza el caos de responsabilidades mezcladas?",
                summary: "Un método que hace de todo es imposible de reutilizar o testear.",
                highlightLines: [2, 3, 4, 5, 6, 7],
                interaction: {
                    type: 'find-problem',
                    targetLine: [2, 3, 4, 5, 6, 7],
                    instruction: 'Identifica el bloque de código que debería estar extraído en su propia función (por ejemplo, el cálculo de totales).',
                    successMessage: '¡Bien! Calcular totales es una responsabilidad distinta a imprimir o enviar emails.'
                },
                code: `function printOwing() {
    let totalAmount = 0;
    // Cálculo complejo mezclado con impresión
    for (const o of orders) {
        totalAmount += o.amount;
    }
    
    // Impresión de detalles
    console.log("Nombre: " + name);
    console.log("Monto: " + totalAmount);
}`
            },
            {
                title: "Solución: Extract Method",
                description: "Movemos el código agrupado lógicamente a funciones separadas con nombres descriptivos. El método original se convierte en una lista de pasos de alto nivel.",
                summary: "Divide y vencerás: funciones pequeñas y enfocadas.",
                highlightLines: [2, 3, 8, 9, 10],
                code: `function printOwing() {
    const totalAmount = calculateTotal(orders);
    printDetails(name, totalAmount);
}

function calculateTotal(orders) {
    let total = 0;
    for (const o of orders) total += o.amount;
    return total;
}`
            }
        ]
    },
    "large-class": {
        title: "Large Class",
        category: "Code Smell: Bloaters",
        steps: [
            {
                title: "Concepto: Large Class",
                description: "Una clase contiene muchos campos, métodos y líneas de código. A menudo intenta hacer demasiado, violando el Principio de Responsabilidad Única.",
                summary: "Clases 'Dios' que saben y hacen demasiado.",
                highlightLines: [],
                code: `// Síntomas:
// - Cientos de métodos.
// - Prefijos comunes en métodos (ej: processUser, processOrder).
// - Difícil de leer y navegar.`
            },
            {
                title: "El Problema: Clase Multiusos",
                description: "Tenemos una clase 'User' que maneja datos personales, lógica de autenticación, validación de pagos y formateo de dirección. ¿Qué métodos sobran aquí?",
                summary: "Mezclar dominios diferentes en una sola clase.",
                highlightLines: [6, 7],
                interaction: {
                    type: 'find-problem',
                    targetLine: [6, 7],
                    instruction: 'Selecciona los métodos que claramente pertenecen a otro dominio (como pagos) y no al usuario básico.',
                    successMessage: '¡Exacto! El procesamiento de pagos no debería ser responsabilidad directa de la entidad Usuario.'
                },
                code: `class User {
    constructor(name, email) { /*...*/ }
    
    getName() { return this.name; }
    
    // ¿Esto pertenece aquí?
    processCreditCard(amount) { /*...*/ }
    validateBankToken(token) { /*...*/ }
}`
            },
            {
                title: "Solución: Extract Class",
                description: "Creamos una nueva clase para la funcionalidad extra. En este caso, movemos la lógica de pagos a 'PaymentMethod'.",
                summary: "Delegar responsabilidades a nuevas clases colaboradoras.",
                highlightLines: [8, 9, 10],
                code: `class User {
    constructor(name, paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
}

class PaymentMethod {
    processCreditCard(amount) { /*...*/ }
    validateBankToken(token) { /*...*/ }
}`
            }
        ]
    },
    "long-parameter-list": {
        title: "Long Parameter List",
        category: "Code Smell: Bloaters",
        steps: [
            {
                title: "Concepto: Long Parameter List",
                description: "Un método tiene más de 3 o 4 parámetros. Es difícil entender qué hace la función y difícil de llamar sin cometer errores en el orden de los argumentos.",
                summary: "Demasiados argumentos hacen que las llamadas sean confusas.",
                highlightLines: [],
                code: `// Síntomas:
// - Llamadas como func(1, true, null, "a", false).
// - Necesidad de mirar la definición constantemente.`
            },
            {
                title: "El Problema: Lista Interminable",
                description: "Para reservar un vuelo, pasamos cada detalle por separado. Si queremos agregar 'comida vegetariana', tendríamos que cambiar la firma del método y todas sus llamadas.",
                summary: "Pasar datos relacionados como parámetros sueltos.",
                highlightLines: [1, 5],
                interaction: {
                    type: 'find-problem',
                    targetLine: [1, 5],
                    instruction: 'Selecciona la definición de la función o su llamada donde la lista de parámetros es excesiva.',
                    successMessage: '¡Correcto! Tantos parámetros sueltos son un dolor de cabeza para mantener.'
                },
                code: `function bookFlight(date, dest, isWindow, isVeg, hasLuggage, classType) {
    // ...
}

// Llamada confusa:
bookFlight("2023-01-01", "Paris", true, false, true, "economy");`
            },
            {
                title: "Solución: Introduce Parameter Object",
                description: "Agrupamos los parámetros relacionados en un objeto. Esto hace que el código sea más legible y fácil de extender sin romper firmas.",
                summary: "Pasar un único objeto de configuración.",
                highlightLines: [1, 5, 6, 7, 8, 9],
                code: `function bookFlight(options) {
    // options.date, options.isVeg...
}

const flightOptions = {
    date: "2023-01-01",
    destination: "Paris",
    preferences: { window: true, veg: false }
};
bookFlight(flightOptions);`
            }
        ]
    },
    "alternative-classes": {
        title: "Alternative Classes with Different Interfaces",
        category: "Code Smell: OO Abusers",
        steps: [
            {
                title: "Concepto: Alternative Classes",
                description: "Dos clases realizan funciones idénticas pero tienen nombres de métodos diferentes. Esto sucede a menudo cuando dos desarrolladores escriben código similar sin coordinarse.",
                summary: "Misma funcionalidad, diferentes nombres.",
                highlightLines: [],
                code: `// Síntomas:
// - Clase A tiene start(timeout)
// - Clase B tiene activate(limit)
// - Ambas hacen lo mismo por dentro.`
            },
            {
                title: "El Problema: Inconsistencia",
                description: "Tenemos dos servicios de mensajería creados por equipos distintos. Uno usa 'send' y el otro 'push'. El código cliente tiene que saber cuál usar en cada caso.",
                summary: "Falta de una interfaz común.",
                highlightLines: [2, 6],
                interaction: {
                    type: 'find-problem',
                    targetLine: [2, 6],
                    instruction: 'Selecciona los métodos que hacen lo mismo pero se llaman diferente.',
                    successMessage: '¡Exacto! "sendEmail" y "pushNotification" son conceptualmente lo mismo.'
                },
                code: `class EmailService {
    sendEmail(msg, recipient) { /*...*/ }
}

class PushService {
    pushNotification(msg, deviceId) { /*...*/ }
}`
            },
            {
                title: "Solución: Rename Method / Extract Superclass",
                description: "Renombramos los métodos para que sean idénticos en todas las clases, o extraemos una interfaz/clase base común.",
                summary: "Unificar interfaces.",
                highlightLines: [2, 6],
                code: `class EmailService extends MessageSender {
    send(msg, target) { /*...*/ }
}

class PushService extends MessageSender {
    send(msg, target) { /*...*/ }
}`
            }
        ]
    },
    "refused-bequest": {
        title: "Refused Bequest",
        category: "Code Smell: OO Abusers",
        steps: [
            {
                title: "Concepto: Refused Bequest",
                description: "Una subclase utiliza solo una pequeña parte de los métodos y datos heredados de sus padres. A menudo, la subclase lanza excepciones para anular métodos que no puede soportar.",
                summary: "Heredar cosas que no necesitas y romperlas.",
                highlightLines: [],
                code: `// Síntomas:
// - Métodos que lanzan 'NotImplementedException'.
// - Herencia forzada solo para reutilizar un poco de código.`
            },
            {
                title: "El Problema: Herencia Incorrecta",
                description: "Creamos 'Perro' como subclase de 'Animal'. Pero 'Silla' también extiende 'Animal' solo para usar la propiedad 'edad', aunque no come ni duerme. ¿Qué método sobra en Silla?",
                summary: "Una Silla no debería comer.",
                highlightLines: [8],
                interaction: {
                    type: 'find-problem',
                    targetLine: 8,
                    instruction: 'Selecciona el método heredado que la subclase rechaza o no tiene sentido que tenga.',
                    successMessage: '¡Así es! Una silla no come. Heredar de Animal fue un error.'
                },
                code: `class Animal {
    comer() { console.log("Ñam ñam"); }
}

class Perro extends Animal {}

class Silla extends Animal {
    comer() {
        throw new Error("¡Las sillas no comen!");
    }
}`
            },
            {
                title: "Solución: Replace Inheritance with Delegation",
                description: "Si la herencia no tiene sentido, elimínala. Si necesitas compartir lógica (como 'edad'), usa composición o una clase 'EntidadConEdad' más específica.",
                summary: "Prefiere composición sobre herencia.",
                highlightLines: [5, 6, 7],
                code: `class Animal {
    comer() { /*...*/ }
}

class Silla {
    // Ya no extiende Animal
    constructor() { this.age = 0; }
    // No tiene el método comer()
}`
            }
        ]
    },
    "switch-statements": {
        title: "Switch Statements",
        category: "Code Smell: OO Abusers",
        steps: [
            {
                title: "Concepto: Switch Statements",
                description: "Tienes una sentencia 'switch' (o secuencia de 'if') compleja que elige un comportamiento basado en el tipo de un objeto. Si añades un nuevo tipo, tienes que buscar y actualizar todos estos 'switch'.",
                summary: "Abuso de condicionales en lugar de polimorfismo.",
                highlightLines: [],
                code: `// Síntomas:
// - Switch gigante basado en type code.
// - Código duplicado en cada 'case'.`
            },
            {
                title: "El Problema: Switch Gigante",
                description: "Calculamos el sueldo según el tipo de empleado. Si agregamos 'Pasante', tenemos que modificar este archivo. ¿Dónde está la estructura rígida?",
                summary: "Falta de polimorfismo.",
                highlightLines: [2],
                interaction: {
                    type: 'find-problem',
                    targetLine: 2,
                    instruction: 'Selecciona el inicio del switch que impide extender el sistema fácilmente.',
                    successMessage: '¡Correcto! Este switch crecerá para siempre. Debería ser polimorfismo.'
                },
                code: `function getPayAmount(employee) {
    switch (employee.type) {
        case "ENGINEER":
            return employee.salary;
        case "MANAGER":
            return employee.salary + employee.bonus;
        case "SALESMAN":
            return employee.salary + employee.commission;
    }
}`
            },
            {
                title: "Solución: Replace Conditional with Polymorphism",
                description: "Movemos la lógica de cada 'case' a una clase propia (Engineer, Manager) y llamamos a un método común 'getPayAmount'.",
                summary: "Cada clase sabe cómo calcular su propio pago.",
                highlightLines: [2, 3, 4],
                code: `class Engineer {
    getPayAmount() { return this.salary; }
}
class Manager {
    getPayAmount() { return this.salary + this.bonus; }
}

// Uso polimórfico:
employee.getPayAmount();`
            }
        ]
    },
    "divergent-change": {
        title: "Divergent Change",
        category: "Code Smell: Change Preventers",
        steps: [
            {
                title: "Concepto: Divergent Change",
                description: "Ocurre cuando una sola clase se ve afectada por muchos tipos diferentes de cambios. Por ejemplo, tienes que modificar la clase 'Producto' si cambia la base de datos, Y TAMBIÉN si cambia el formato de impresión.",
                summary: "Una clase sufre cambios por razones no relacionadas.",
                highlightLines: [],
                code: `// Síntomas:
// - "Si cambio la BD, toco esta clase."
// - "Si cambio el HTML, toco la MISMA clase."
// - Violación del Single Responsibility Principle.`
            },
            {
                title: "El Problema: Clase Todoterreno",
                description: "La clase 'Reporte' maneja datos XML y también HTML. Si cambia el estándar XML, modifico esta clase. Si el jefe quiere el HTML azul en vez de rojo, también modifico esta clase.",
                summary: "Mezcla de razones de cambio (Formato de datos vs Presentación).",
                highlightLines: [2, 3, 4, 5, 7, 8, 9, 10],
                interaction: {
                    type: 'find-problem',
                    targetLine: [2, 3, 4, 5, 7, 8, 9, 10],
                    instruction: 'Selecciona cualquiera de los métodos que cambian por razones completamente diferentes (Datos vs. UI).',
                    successMessage: '¡Exacto! "saveToXML" cambia por estructura de datos, "printHTML" por diseño visual.'
                },
                code: `class Reporte {
    saveToXML() {
        // Cambia si modificamos la estructura de datos
        console.log("<xml>...</xml>");
    }

    printHTML() {
        // Cambia si modificamos el diseño visual
        console.log("<div>...</div>");
    }
}`
            },
            {
                title: "Solución: Extract Class",
                description: "Separamos las responsabilidades. Una clase maneja la persistencia (XML) y otra la presentación (HTML).",
                summary: "Cada clase cambia solo por una razón.",
                highlightLines: [1, 5],
                code: `class ReporteXMLSerializer {
    save(reporte) { /*...*/ }
}

class ReporteHTMLPrinter {
    print(reporte) { /*...*/ }
}`
            }
        ]
    },
    "shotgun-surgery": {
        title: "Shotgun Surgery",
        category: "Code Smell: Change Preventers",
        steps: [
            {
                title: "Concepto: Shotgun Surgery",
                description: "Es lo opuesto a Divergent Change. Aquí, hacer un solo cambio simple (como agregar un campo en la BD) te obliga a hacer pequeños cambios en muchas clases diferentes a la vez.",
                summary: "Un cambio dispara modificaciones en múltiples archivos.",
                highlightLines: [],
                code: `// Síntomas:
// - Agregar una columna 'status' en la tabla.
// - Tienes que editar Account.js, Billing.js, Admin.js...
// - Fácil olvidar uno y romper el sistema.`
            },
            {
                title: "El Problema: Lógica dispersa",
                description: "Queremos asegurar que ninguna cuenta tenga saldo negativo. Pero la validación de 'saldo < 0' está copiada en crearCuenta, transferir, retirar... Si cambiamos la regla a 'saldo < -100', tenemos que editar 3 métodos en lugares distintos.",
                summary: "La misma regla de negocio repetida en múltiples lugares.",
                highlightLines: [3, 6, 9],
                interaction: {
                    type: 'find-problem',
                    targetLine: [3, 6, 9],
                    instruction: 'Selecciona las líneas donde se repite la misma validación de negocio.',
                    successMessage: '¡Correcto! Si la regla cambia, tienes que operar en todos estos lugares.'
                },
                code: `class Account {
    withdraw(amount) {
        if (this.balance < 0) throw new Error("Error"); // Copiado
    }
    transfer(amount) {
        if (this.balance < 0) throw new Error("Error"); // Copiado
    }
    create() {
        if (this.balance < 0) throw new Error("Error"); // Copiado
    }
}`
            },
            {
                title: "Solución: Move Method / Field",
                description: "Centralizamos la lógica en un solo lugar o clase. Todos los demás métodos llaman a esta única fuente de la verdad.",
                summary: "Centralizar la regla en un solo método.",
                highlightLines: [2, 7],
                code: `class Account {
    checkBalance() {
        if (this.balance < 0) throw new Error("Error");
    }

    withdraw(amount) {
        this.checkBalance(); // Reutilización
    }
    transfer(amount) {
        this.checkBalance(); // Reutilización
    }
}`
            }
        ]
    },
    "duplicate-code": {
        title: "Duplicate Code",
        category: "Code Smell: Dispensables",
        steps: [
            {
                title: "Concepto: Duplicate Code",
                description: "Bloques de código idénticos o muy similares en múltiples lugares. Es el enemigo número uno del mantenimiento.",
                summary: "No te repitas (DRY - Don't Repeat Yourself).",
                highlightLines: [],
                code: `// Síntomas:
// - Copy-Paste es tu herramienta favorita.
// - Corregir un bug requiere buscar dónde más pegaste ese código.`
            },
            {
                title: "El Problema: Copy-Paste",
                description: "Tenemos dos métodos para generar reportes. Ambos hacen exactamente el mismo encabezado y pie de página, solo cambia el cuerpo. ¿Qué líneas son redundantes?",
                summary: "Código repetido innecesariamente.",
                highlightLines: [2, 3, 7, 8],
                interaction: {
                    type: 'find-problem',
                    targetLine: [2, 3, 7, 8],
                    instruction: 'Selecciona las líneas duplicadas en ambas funciones.',
                    successMessage: '¡Bien! El encabezado se repite. Debería estar en una función común.'
                },
                code: `function reportA() {
    console.log("Inicio Reporte");
    console.log("Fecha: " + Date.now());
    console.log("Datos A...");
}

function reportB() {
    console.log("Inicio Reporte");
    console.log("Fecha: " + Date.now());
    console.log("Datos B...");
}`
            },
            {
                title: "Solución: Extract Method",
                description: "Extraemos el código repetido a su propia función 'printHeader'.",
                summary: "Reutilizar lógica común.",
                highlightLines: [1, 2, 8],
                code: `function printHeader() {
    console.log("Inicio Reporte");
    console.log("Fecha: " + Date.now());
}

function reportA() {
    printHeader();
    console.log("Datos A...");
}

function reportB() {
    printHeader();
    console.log("Datos B...");
}`
            }
        ]
    },
    "lazy-class": {
        title: "Lazy Class",
        category: "Code Smell: Dispensables",
        steps: [
            {
                title: "Concepto: Lazy Class",
                description: "Una clase que no hace lo suficiente para justificar su existencia. Quizás antes era útil, pero tras refactorizaciones ha quedado vacía o inútil.",
                summary: "Clases que no aportan valor.",
                highlightLines: [],
                code: `// Síntomas:
// - Clases vacías.
// - Clases que solo delegan a otra sin agregar lógica.
// - "Por si acaso la necesitamos en el futuro".`
            },
            {
                title: "El Problema: Intermediario Inútil",
                description: "Tenemos una clase 'WebPage' que delega todo a 'PageController'. 'WebPage' no tiene lógica propia, solo pasa la pelota. ¿Cuál es el método que demuestra esta inutilidad?",
                summary: "Delegación pura sin valor agregado.",
                highlightLines: [5, 6, 7, 8, 9, 10, 11],
                interaction: {
                    type: 'find-problem',
                    targetLine: [5, 6, 7, 8, 9, 10, 11],
                    instruction: 'Selecciona la clase o el método que solo actúa como pasamanos sin hacer nada útil.',
                    successMessage: '¡Exacto! Esta clase no hace nada. Deberíamos usar PageController directamente.'
                },
                code: `class PageController {
    render() { return "HTML"; }
}

class WebPage {
    constructor() { this.ctrl = new PageController(); }
    
    render() {
        return this.ctrl.render(); // Inútil
    }
}`
            },
            {
                title: "Solución: Inline Class",
                description: "Eliminamos la clase perezosa y movemos sus pocas responsabilidades (si las tiene) directamente a la clase que la usaba o a la que delegaba.",
                summary: "Eliminar la clase redundante.",
                highlightLines: [],
                code: `// Adiós clase WebPage.
// Usamos PageController directamente.

const page = new PageController();
page.render();`
            }
        ]
    },
    "data-class": {
        title: "Data Class",
        category: "Code Smell: Dispensables",
        steps: [
            {
                title: "Concepto: Data Class",
                description: "Clases que solo tienen campos y métodos getters/setters, sin comportamiento real. Son solo contenedores de datos que suelen ser manipulados por otras clases.",
                summary: "Bolsas de datos sin inteligencia.",
                highlightLines: [],
                code: `// Síntomas:
// - Solo atributos públicos o getters/setters.
// - Otras clases hacen cálculos con sus datos.`
            },
            {
                title: "El Problema: Anemia",
                description: "La clase 'Pedido' solo guarda datos. La clase 'Calculadora' accede a esos datos para calcular el total. Esto viola el principio de encapsulamiento: los datos y el comportamiento deberían estar juntos.",
                summary: "Lógica de negocio separada de sus datos.",
                highlightLines: [1, 2, 3, 4],
                interaction: {
                    type: 'find-problem',
                    targetLine: [1, 2, 3, 4],
                    instruction: 'Selecciona la clase que actúa solo como un contenedor de datos tonto.',
                    successMessage: '¡Correcto! Esta clase es "anémica". Debería saber calcular su propio total.'
                },
                code: `class Pedido {
    constructor() { 
        this.items = [10, 20]; 
    }
}

class Calculadora {
    calcularTotal(pedido) {
        // La lógica está fuera de la clase Pedido
        return pedido.items.reduce((a, b) => a + b, 0);
    }
}`
            },
            {
                title: "Solución: Move Method",
                description: "Movemos la lógica de cálculo dentro de la clase que tiene los datos. Ahora 'Pedido' es un objeto rico e inteligente.",
                summary: "Dotar de comportamiento a los datos.",
                highlightLines: [3, 4, 5],
                code: `class Pedido {
    constructor() { 
        this.items = [10, 20]; 
    }

    calcularTotal() {
        // ¡Ahora la clase es dueña de su lógica!
        return this.items.reduce((a, b) => a + b, 0);
    }
}`
            }
        ]
    }
};
