export const siteConfig = {
  name: 'Mayba Desinfecciones',
  description: 'Soluciones profesionales en control de plagas, desratización, control de aves y desmonte. Servicio para empresas, oficinas, galpones y viviendas.',
  whatsapp: {
    number: '+542616635165',
    prefijo: 'https://wa.me/',
  },
  email: 'mayba.desinfecciones@gmail.com',
  instagram: 'https://www.instagram.com/mayba_desinfecciones',
  facebook: 'https://www.facebook.com/mayba.desinfecciones/',
  servicios: [
    {
      slug: 'control-plagas',
      titulo: 'Control de Plagas',
      descripcion: 'Eliminación efectiva de insectos y artrópodos con productos seguros y certificados.',
      icono: 'bug',
    },
    {
      slug: 'desratizacion',
      titulo: 'Desratización',
      descripcion: 'Sistemas de control integral para ratas y ratones en entornos residenciales e industriales.',
      icono: 'ban',
    },
    {
      slug: 'control-aves',
      titulo: 'Control de Aves',
      descripcion: 'Soluciones humanas y eficientes para el manejo de aves no deseadas.',
      icono: 'bird',
    },
    {
      slug: 'desmonte',
      titulo: 'Desmonte',
      descripcion: 'Limpieza y desinfección profunda de espacios contaminados.',
      icono: 'spray-can',
    },
  ],
  beneficios: [
    {
      titulo: 'Presupuesto sin cargo',
      descripcion: 'Evaluamos tu caso de forma gratuita y te asesoramos sobre la mejor solución.',
      icono: 'file-text',
    },
    {
      titulo: 'Técnicos capacitados',
      descripcion: 'Personal certificado con años de experiencia en el rubro.',
      icono: 'award',
    },
    {
      titulo: 'Productos certificados',
      descripcion: 'Utilizamos insumos de primera calidad, seguros para personas y mascotas.',
      icono: 'shield-check',
    },
    {
      titulo: 'Cobertura en toda la zona',
      descripcion: 'Llegamos a casas de fin de semana, oficinas, galpones y empresas.',
      icono: 'map-pin',
    },
  ],
  procesos: [
    {
      paso: 1,
      titulo: 'Contactanos',
      descripcion: 'Escribinos por WhatsApp o email y contanos sobre tu situación.',
    },
    {
      paso: 2,
      titulo: 'Evaluamos',
      descripcion: 'Analizamos el problema y te pasamos un presupuesto detallado.',
    },
    {
      paso: 3,
      titulo: 'Ejecutamos',
      descripcion: 'Realizamos el tratamiento con equipos y productos profesionales.',
    },
    {
      paso: 4,
      titulo: 'Seguimiento',
      descripcion: 'Te acompañamos post-tratamiento para garantizar resultados.',
    },
  ],
  faq: [
    {
      pregunta: '¿Los productos que usan son seguros para mis mascotas?',
      respuesta: 'Sí. Utilizamos productos certificados de baja toxicidad para mamíferos. Nuestros técnicos te indican las precauciones necesarias durante y después del tratamiento.',
    },
    {
      pregunta: '¿Cuánto tiempo tarda el servicio?',
      respuesta: 'Depende del tipo de plaga y la superficie a tratar. Un tratamiento promedio para una vivienda puede llevar entre 1 y 3 horas. Para empresas o galpones, se evalúa cada caso.',
    },
    {
      pregunta: '¿Hacen servicio en zonas rurales o casas de fin de semana?',
      respuesta: 'Sí. Tenemos experiencia en会去fin de semana, quintas, countries y propiedades rurales. Coordinamos la visita según tu disponibilidad.',
    },
    {
      pregunta: '¿Necesito preparar algo antes del tratamiento?',
      respuesta: 'Te recomendamos despejar las áreas afectadas, cerrar alimentos y, si es posible, ausentarte durante el procedimento. Te informamos todos los detalles al coordinar.',
    },
    {
      pregunta: '¿Ofrecen garantía?',
      respuesta: 'Sí. Cada servicio incluye seguimiento post-tratamiento. Si el problema persiste, volvemos a intervenir sin costo adicional.',
    },
    {
      pregunta: '¿Cómo solicito un presupuesto?',
      respuesta: 'Escribinos por WhatsApp o email con una descripción del problema y la ubicación. Te respondemos a la brevedad con un presupuesto detallado y sin compromiso.',
    },
  ],
  reseñas: [
    {
      nombre: 'María López',
      ubicacion: 'Godoy Cruz',
      rating: 5,
      fecha: 'Hace 2 semanas',
      texto: 'Excelente servicio. Vinieron pronto, fueron muy profesionales y el problema se resolvió en pocos días. Totalmente recomendables.',
    },
    {
      nombre: 'Carlos Mendoza',
      ubicacion: 'Las Heras',
      rating: 5,
      fecha: 'Hace 1 mes',
      texto: 'Teníamos una plaga de ratas en el galpón. Mayba resolvió el problema de forma rápida y eficiente. Muy conforme con el resultado.',
    },
    {
      nombre: 'Ana Rodríguez',
      ubicacion: 'Maipú',
      rating: 5,
      fecha: 'Hace 3 semanas',
      texto: 'Muy contenta con el servicio. El técnicos fue muy amable y nos explicó todo el proceso. Sin duda volvería a contratarlos.',
    },
    {
      nombre: 'Javier Pérez',
      ubicacion: 'Capital',
      rating: 5,
      fecha: 'Hace 1 semana',
      texto: 'Profesionales de verdad. Nos ayudaron con un problema de palomas en la terraza. Trabajo impecable y precio justo.',
    },
    {
      nombre: 'Laura Fernández',
      ubicacion: 'Guaymallén',
      rating: 5,
      fecha: 'Hace 2 meses',
      texto: 'Tuve problemas con insectos en la casa de fin de semana. Respondieron rápido y el problema se terminó. Muy recomendable.',
    },
    {
      nombre: 'Diego Sánchez',
      ubicacion: 'Luján de Cuyo',
      rating: 5,
      fecha: 'Hace 5 días',
      texto: 'Excelente atención y resultados. El presupuestos fue claro y sin sorpresas. Ya los recomiendo a todos mis vecinos.',
    },
  ],
};

export const getWhatsAppUrl = (mensaje: string): string => {
  const texto = encodeURIComponent(mensaje);
  return `${siteConfig.whatsapp.prefijo}${siteConfig.whatsapp.number.replace('+', '')}?text=${texto}`;
};