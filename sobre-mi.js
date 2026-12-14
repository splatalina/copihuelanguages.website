
const profesionesElement = document.getElementById("profesiones");
const experienciaElement = document.getElementById("experiencia");
const navHomeElement = document.getElementById("nav-home");
const botonIdiomaElement = document.getElementById("boton-idioma");
const traducciones = {
   es: {
       profesiones: "Intérprete<br>Traductora<br>Trabajadora de justicia del lenguaje",
       experiencia: `Interpretación simultánea y consecutiva, virtual y presencial.
            Casi 10 años de experiencia interpretando en conferencias,
            audiencias legales, citas médicas, reuniones académicas,
            reuniones organizacionales, seminarios web, marchas,
            servicios religiosos, consultas legales, presentaciones,
            talleres y más.`,
       navHome: "Inicio",
      botonidioma: "English"
        },
    en: {
        profesiones: "Interpreter<br>Translator<br>Language Justice Worker",
        experiencia: ` Simultaneous and consecutive, virtual and in-person interpreting.
            Nearly 10 years of experience interpreting for conferences,
            legal hearings, medical appointments, academic meetings,
            organizational meetings, webinars, marches, religious services,
            legal consultations, presentations, workshops, and more.`,
            navHome: "Home",
          botonidioma: "Español"
      },
    };

function cambiarIdioma (idioma){
  const textos = traducciones[idioma];
  profesionesElement.innerHTML=textos.profesiones;
  experienciaElement.innerHTML=textos.experiencia;
  navHomeElement.innerHTML=textos.navHome;
  botonIdiomaElement.textcontent=textos.botonidioma
}

const params = new URLSearchParams(window.location.search);
const idioma = params.get("lang");

cambiarIdioma(idioma||'es');

function alternarIdioma (){

const params = new URLSearchParams(window.location.search);
const idioma = params.get("lang") || "es";
const nuevoIdioma = idioma === "es" ? "en" : "es";
params.set("lang", nuevoIdioma);

window.location.search = params.toString();
}

   



