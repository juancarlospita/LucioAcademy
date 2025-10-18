import { styles } from "@/app/styles/style";
import Image from "next/image";
import React from "react";
import ReviewCard from "../Review/ReviewCard";

type Props = {};

export const reviews = [
  {
    name: "Carlos Mendoza",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    profession: "Trader Profesional | Venezuela",
    comment:
    "Lucio Academy cambió completamente mi perspectiva del trading. En 6 meses pasé de perder dinero constantemente a generar ganancias consistentes. Los métodos que enseñan son reales y funcionan en el mercado real. La comunidad de traders hispanos es increíble y el soporte 24/7 hace la diferencia.",
},
  {
    name: "María González",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    profession: "Trader Independiente | Colombia",
    comment:
    "Después de años intentando aprender trading por mi cuenta, encontré Lucio Academy y todo cambió. Su enfoque práctico y la forma en que explican conceptos complejos de manera simple es excepcional. Ahora tengo mi propio portafolio de trading y genero ingresos pasivos. ¡Recomendado al 100%!",
},
  {
    name: "Diego Ramírez",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    profession: "Ingeniero | México",
    comment:
    "Como ingeniero, pensé que el trading sería fácil de entender, pero estaba equivocado. Lucio Academy me enseñó que el trading es 80% psicología y 20% técnica. Su metodología paso a paso me ayudó a desarrollar la mentalidad correcta. Ahora soy trader full-time y gano más que en mi trabajo anterior."},
  {
    name: "Ana Silva",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    profession: "Contadora | Argentina",
    comment:
    "Siempre quise diversificar mis inversiones más allá de los bancos tradicionales. Lucio Academy me dio las herramientas para hacer trading de forma profesional. Su curso de análisis técnico es el mejor que he visto, y la certificación me abrió puertas en el sector financiero.",
},
  {
    name: "Roberto Torres",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    profession: "Emprendedor | Chile",
    comment:
    "Lucio Academy no es solo una academia, es una familia de traders. La calidad del contenido es excepcional y siempre están actualizando con las últimas tendencias del mercado. Gracias a ellos pude hacer trading durante la pandemia y mantener a mi familia. ¡Increíble experiencia!",
},
  {
    name: "Isabella Cruz",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    profession: "Estudiante de Economía | Perú",
    comment:
    "Como estudiante, necesitaba una forma de generar ingresos mientras estudio. Lucio Academy me enseñó trading desde cero y ahora tengo mi propio capital de trading. Su enfoque en la gestión de riesgo me salvó de muchas pérdidas. Es la mejor inversión que he hecho en mi educación financiera.",
},
];

const Reviews = (props: Props) => {
  return (
  <div className="w-[90%] 800px:w-[85%] m-auto">
      <div className="w-full 800px:flex items-center">
      <div className="800px:w-[50%] w-full">
        <Image
        src={require("../../../public/assests/business-img.png")}
        alt="business"
        width={700}
        height={700}
        />
        </div>
        <div className="800px:w-[50%] w-full">
          <h3 className={`${styles.title} 800px:!text-[40px]`}>
            Nuestros Estudiantes Son <span className="text-gradient">Nuestra Fortaleza</span>{" "}
            <br /> Mira Lo Que Dicen Sobre Nosotros
          </h3>
          <br />
          <p className={styles.label}>
            Más de 10,000 traders de toda Latinoamérica han transformado sus vidas financieras con nuestros cursos. 
            Desde principiantes hasta profesionales, todos encuentran en Lucio Academy la metodología perfecta para 
            dominar los mercados financieros y generar ingresos consistentes.
          </p>
        </div>
        <br />
        <br />
       </div>
       <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-2 lg:gap-[25px] xl:grid-cols-2 xl:gap-[35px] mb-12 border-0 md:[&>*:nth-child(3)]:!mt-[-60px] md:[&>*:nth-child(6)]:!mt-[-20px]">
        {reviews &&
            reviews.map((i, index) => <ReviewCard item={i} key={index} />)}
        </div>
  </div>
  );
};

export default Reviews;