import React from "react";
import { styles } from "../styles/style";
import Image from "next/image";

const About = () => {
  return (
    <div className="text-black dark:text-white">
      <br />
      <h1 className={`${styles.title} 800px:!text-[45px]`}>
        ¿Qué es <span className="text-gradient">Lucio Academy?</span>
      </h1>
      
      <br />
      <div className="w-[95%] 800px:w-[85%] m-auto">
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
            🏢 Empresa Registrada en Dubai
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            <strong>Lucio Enterprise FZE</strong> - Licencia No. 10885<br />
            Umm Al Quwain Free Trade Zone Authority, UAE<br />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Establecida el 23 de septiembre de 2025
            </span>
          </p>
        </div>

        <p className="text-[18px] font-Poppins leading-relaxed">
          <strong>Nuestra Historia:</strong> Somos un equipo de venezolanos que, tras años de experiencia 
          en los mercados financieros internacionales, decidimos compartir nuestro conocimiento con la 
          comunidad hispanohablante. Nacimos en Venezuela, pero el mundo del trading nos llevó a viajar 
          por diferentes continentes, aprendiendo de las mejores academias y traders profesionales.
          <br />
          <br />
          <strong>Nuestra Misión:</strong> Democratizar el acceso al conocimiento financiero de alta calidad 
          en español. Creemos que cualquier persona, sin importar su nivel económico o educativo, merece 
          la oportunidad de aprender trading profesional y transformar su vida financiera.
          <br />
          <br />
          <strong>Nuestra Experiencia:</strong> Con más de 15 años combinados de experiencia en mercados 
          como Forex, Criptomonedas, Acciones y Commodities, hemos desarrollado una metodología única 
          que combina análisis técnico, fundamental y gestión de riesgo psicológico.
          <br />
          <br />
          <strong>¿Por qué elegirnos?</strong> No somos solo otra academia de trading. Somos traders 
          reales que operamos en los mercados todos los días. Nuestros cursos están basados en 
          estrategias probadas que utilizamos personalmente para generar ingresos consistentes.
          <br />
          <br />
          <strong>Nuestra Comunidad:</strong> Más de 10,000 traders de toda Latinoamérica forman parte 
          de nuestra familia. Desde México hasta Argentina, desde España hasta Colombia, hemos creado 
          una red de apoyo donde todos aprendemos y crecemos juntos.
          <br />
          <br />
          <strong>Certificación Internacional:</strong> Nuestros cursos están certificados y reconocidos 
          internacionalmente. Al completar nuestros programas, recibirás certificaciones que validan 
          tu conocimiento en instituciones financieras de todo el mundo.
        </p>
        
        <br />
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-green-600 dark:text-green-400 mb-4">
              🎯 Nuestros Valores
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Transparencia total en nuestras operaciones</li>
              <li>• Educación de calidad sin barreras económicas</li>
              <li>• Soporte personalizado 24/7</li>
              <li>• Actualización constante con las últimas tendencias</li>
              <li>• Comunidad inclusiva y solidaria</li>
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-4">
              📈 Nuestros Logros
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• 10,000+ estudiantes graduados</li>
              <li>• 95% de satisfacción estudiantil</li>
              <li>• 15+ años de experiencia combinada</li>
              <li>• 50+ países representados</li>
              <li>• Certificaciones internacionales</li>
            </ul>
          </div>
        </div>

        <br />
        <div className="text-center mt-12 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 rounded-lg">
          <h3 className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-4">
            🚀 ¿Listo para Transformar Tu Vida Financiera?
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Únete a miles de traders que ya han cambiado su futuro financiero con Lucio Academy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300">
              Ver Cursos Disponibles
            </button>
            <button className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 transition-all duration-300">
              Contactar Soporte
            </button>
          </div>
        </div>

        <br />
        <div className="text-center">
          <span className="text-[22px] font-bold text-gray-600 dark:text-gray-400">EQUIPO LUCIO ACADEMY</span>
          <h5 className="text-[18px] font-Poppins text-gray-700 dark:text-gray-300">
            Fundadores y Traders Profesionales
          </h5>
        </div>
        <br />
        <br />
        <br />
      </div>
    </div>
  );
};

export default About;