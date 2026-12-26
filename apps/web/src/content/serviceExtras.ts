// Bloques extra de las páginas de servicio que reciben tráfico de Google Ads (09-12-2026): «cómo es el proceso» y preguntas frecuentes.
// Solo hechos generales, sin precios, plazos exactos ni promesas de resultado. Textos NUEVOS, POR APROBAR con la clínica.
// Para sumar otro servicio: agrega su id (el de content/services.ts) con los dos idiomas.
import type { L10n } from '@/lib/lang'

export type ServiceExtra = {
  stepsTitle: string
  steps: { t: string; d: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
}

export const serviceExtras: Record<string, L10n<ServiceExtra>> = {
  'all-on-4-implants': {
    en: {
      stepsTitle: 'How All-on-4 works at Luminous Dental',
      steps: [
        { t: 'Consultation and exam', d: 'We look at your mouth, gums, bone and bite, take the X-rays your case needs and listen to what you want to change.' },
        { t: 'Your treatment plan', d: 'You get a clear plan for your case: the stages, the visits and the cost, plus the financing options you can ask about.' },
        { t: 'Implant placement', d: 'Four implants are placed in the jawbone to hold a fixed prosthesis for the full arch. We explain how you will be kept comfortable.' },
        { t: 'Healing and your final teeth', d: 'After healing, we check the implants and fit your final prosthesis. Regular checkups help it last.' },
      ],
      faqTitle: 'All-on-4 questions',
      faq: [
        { q: 'How much does All-on-4 cost?', a: 'It depends on your case: one or both arches, the condition of the bone and the type of prosthesis. After your exam you get a written plan with the cost, and you can ask about financing with Sunbit, Cherry, PlexPay or iCreditWorks.' },
        { q: 'Am I a candidate?', a: 'Many people who have lost most of their teeth, or have teeth that cannot be saved, can be candidates. Bone, gums and general health decide it, so the exam is the first step.' },
        { q: 'Does it hurt?', a: 'The procedure is done with anesthesia. Your dentist explains the comfort options and what to expect during healing before you decide.' },
        { q: 'How long does the whole treatment take?', a: 'It takes several visits over a few months, because the implants need time to heal in the bone. Your plan shows the timeline for your case.' },
        { q: 'How is All-on-4 different from dentures?', a: 'A denture rests on the gums and is taken out. An All-on-4 prosthesis is fixed to implants, so it stays in place and you clean it daily like natural teeth, with regular checkups.' },
        { q: 'Can I use my dental insurance?', a: 'Coverage depends on your plan. Tell us which one you have before your visit and we help you check it.' },
        { q: 'What should I bring to my first visit?', a: 'A photo ID, your insurance card if you have one, a list of the medicines you take and any recent dental X-rays.' },
      ],
    },
    es: {
      stepsTitle: 'Cómo es el All-on-4 en Luminous Dental',
      steps: [
        { t: 'Consulta y examen', d: 'Revisamos tu boca, encías, hueso y mordida, tomamos las radiografías que tu caso necesite y escuchamos lo que quieres cambiar.' },
        { t: 'Tu plan de tratamiento', d: 'Recibes un plan claro para tu caso: las etapas, las visitas y el costo, además de las opciones de financiamiento por las que puedes preguntar.' },
        { t: 'Colocación de implantes', d: 'Se colocan cuatro implantes en el hueso para sostener una prótesis fija de la arcada completa. Te explicamos cómo cuidaremos tu comodidad.' },
        { t: 'Cicatrización y tus dientes finales', d: 'Después de la cicatrización revisamos los implantes y colocamos tu prótesis final. Las revisiones periódicas ayudan a que dure.' },
      ],
      faqTitle: 'Preguntas sobre All-on-4',
      faq: [
        { q: '¿Cuánto cuesta el All-on-4?', a: 'Depende de tu caso: una o las dos arcadas, el estado del hueso y el tipo de prótesis. Después del examen recibes un plan por escrito con el costo, y puedes preguntar por financiamiento con Sunbit, Cherry, PlexPay o iCreditWorks.' },
        { q: '¿Soy candidato?', a: 'Muchas personas que perdieron la mayoría de sus dientes, o tienen dientes que no se pueden salvar, pueden ser candidatas. Lo deciden el hueso, las encías y la salud general, por eso el examen es el primer paso.' },
        { q: '¿Duele?', a: 'El procedimiento se hace con anestesia. Tu dentista te explica las opciones de comodidad y qué esperar durante la cicatrización antes de que decidas.' },
        { q: '¿Cuánto dura todo el tratamiento?', a: 'Lleva varias visitas a lo largo de unos meses, porque los implantes necesitan tiempo para integrarse al hueso. Tu plan muestra los tiempos de tu caso.' },
        { q: '¿En qué se diferencia de una dentadura?', a: 'La dentadura se apoya en la encía y se retira. La prótesis All-on-4 va fija a los implantes, así que no se mueve y la limpias a diario como dientes naturales, con revisiones periódicas.' },
        { q: '¿Puedo usar mi seguro dental?', a: 'La cobertura depende de tu plan. Dinos cuál tienes antes de tu visita y te ayudamos a revisarlo.' },
        { q: '¿Qué llevo a mi primera visita?', a: 'Una identificación con foto, tu tarjeta del seguro si tienes, una lista de las medicinas que tomas y radiografías dentales recientes.' },
      ],
    },
  },
  'dental-implants': {
    en: {
      stepsTitle: 'How dental implants work at Luminous Dental',
      steps: [
        { t: 'Consultation and exam', d: 'We check your health history, your teeth, gums and jawbone to see if implants are right for you.' },
        { t: 'Your treatment plan', d: 'You get a personalized plan with the stages, the visits and the cost, plus the financing options you can ask about.' },
        { t: 'Implant placement', d: 'A biocompatible titanium implant is placed in the jawbone and given time to heal.' },
        { t: 'Your new tooth', d: 'After healing, a crown, bridge or denture is attached to the implant. Daily cleaning and checkups help it last.' },
      ],
      faqTitle: 'Dental implant questions',
      faq: [
        { q: 'How much does a dental implant cost?', a: 'It depends on how many teeth you replace, the bone and the restoration on top. After your exam you get a written plan with the cost, and you can ask about financing with Sunbit, Cherry, PlexPay or iCreditWorks.' },
        { q: 'Am I a candidate for implants?', a: 'Most adults with healthy gums and enough jawbone can be candidates. Health and habits such as smoking can affect healing, so tell your dentist about your health history.' },
        { q: 'Does getting an implant hurt?', a: 'The procedure is done with anesthesia. Your dentist explains what to expect during healing and how to stay comfortable.' },
        { q: 'How long does the process take?', a: 'Usually several visits over a few months, because the implant needs time to heal in the bone. Your plan shows the timeline for your case.' },
        { q: 'Can implants replace several teeth or a full arch?', a: 'Yes. We offer single, multiple and full-arch implant options, including All-on-4 and All-on-6.' },
        { q: 'Can I use my dental insurance?', a: 'Coverage depends on your plan. Tell us which one you have before your visit and we help you check it.' },
        { q: 'What should I bring to my first visit?', a: 'A photo ID, your insurance card if you have one, a list of the medicines you take and any recent dental X-rays.' },
      ],
    },
    es: {
      stepsTitle: 'Cómo son los implantes en Luminous Dental',
      steps: [
        { t: 'Consulta y examen', d: 'Revisamos tu historial de salud, tus dientes, encías y hueso para ver si los implantes son adecuados para ti.' },
        { t: 'Tu plan de tratamiento', d: 'Recibes un plan a tu medida con las etapas, las visitas y el costo, además de las opciones de financiamiento por las que puedes preguntar.' },
        { t: 'Colocación del implante', d: 'Se coloca un implante de titanio biocompatible en el hueso y se le da tiempo para cicatrizar.' },
        { t: 'Tu diente nuevo', d: 'Después de la cicatrización se fija al implante una corona, un puente o una dentadura. La limpieza diaria y las revisiones ayudan a que dure.' },
      ],
      faqTitle: 'Preguntas sobre implantes dentales',
      faq: [
        { q: '¿Cuánto cuesta un implante dental?', a: 'Depende de cuántos dientes reemplazas, del hueso y de la restauración que va encima. Después del examen recibes un plan por escrito con el costo, y puedes preguntar por financiamiento con Sunbit, Cherry, PlexPay o iCreditWorks.' },
        { q: '¿Soy candidato a implantes?', a: 'La mayoría de los adultos con encías sanas y suficiente hueso pueden ser candidatos. La salud y hábitos como fumar pueden afectar la cicatrización, por eso cuéntale a tu dentista tu historial.' },
        { q: '¿Duele ponerse un implante?', a: 'El procedimiento se hace con anestesia. Tu dentista te explica qué esperar durante la cicatrización y cómo mantenerte cómodo.' },
        { q: '¿Cuánto tarda el proceso?', a: 'Normalmente varias visitas a lo largo de unos meses, porque el implante necesita tiempo para integrarse al hueso. Tu plan muestra los tiempos de tu caso.' },
        { q: '¿Los implantes pueden reemplazar varios dientes o una arcada completa?', a: 'Sí. Ofrecemos implantes individuales, múltiples y de arcada completa, incluidos All-on-4 y All-on-6.' },
        { q: '¿Puedo usar mi seguro dental?', a: 'La cobertura depende de tu plan. Dinos cuál tienes antes de tu visita y te ayudamos a revisarlo.' },
        { q: '¿Qué llevo a mi primera visita?', a: 'Una identificación con foto, tu tarjeta del seguro si tienes, una lista de las medicinas que tomas y radiografías dentales recientes.' },
      ],
    },
  },
  'porcelain-veneers-and-crowns': {
    en: {
      stepsTitle: 'How a smile makeover with veneers works',
      steps: [
        { t: 'Smile consultation', d: 'Tell us what you want to change. We check the health of your teeth and gums and talk through veneers, crowns or other options.' },
        { t: 'Your plan', d: 'You get a plan with the number of teeth, the visits and the cost, plus the financing options you can ask about.' },
        { t: 'Preparing your teeth', d: 'The teeth are prepared and impressions or scans are taken so the porcelain is made to fit your smile.' },
        { t: 'Placing your veneers', d: 'Your veneers or crowns are bonded in place and checked for fit and bite. We explain how to care for them.' },
      ],
      faqTitle: 'Veneer questions',
      faq: [
        { q: 'How much do veneers cost?', a: 'It depends on how many teeth you treat and the material. After your consultation you get a written plan with the cost, and you can ask about financing with Sunbit, Cherry, PlexPay or iCreditWorks.' },
        { q: 'Veneers or crowns: which do I need?', a: 'Veneers cover the front of healthy teeth to change their shape and color. Crowns cover the whole tooth when it is damaged. Your dentist recommends one after checking your teeth.' },
        { q: 'Does getting veneers hurt?', a: 'Preparing the teeth is usually done with local anesthesia. Your dentist explains what to expect at each visit.' },
        { q: 'How many visits does it take?', a: 'Usually a consultation and a few treatment visits. Your plan shows the timeline for your case.' },
        { q: 'How do I take care of veneers?', a: 'Brush and floss daily, keep regular checkups and avoid biting very hard objects. Your dentist explains what fits your case.' },
        { q: 'Can I use my dental insurance?', a: 'Coverage depends on your plan. Tell us which one you have before your visit and we help you check it.' },
        { q: 'What should I bring to my first visit?', a: 'A photo ID, your insurance card if you have one, a list of the medicines you take and any recent dental X-rays.' },
      ],
    },
    es: {
      stepsTitle: 'Cómo es un diseño de sonrisa con carillas',
      steps: [
        { t: 'Consulta de sonrisa', d: 'Cuéntanos qué quieres cambiar. Revisamos la salud de tus dientes y encías y hablamos de carillas, coronas u otras opciones.' },
        { t: 'Tu plan', d: 'Recibes un plan con el número de dientes, las visitas y el costo, además de las opciones de financiamiento por las que puedes preguntar.' },
        { t: 'Preparación de los dientes', d: 'Se preparan los dientes y se toman impresiones o escaneos para que la porcelana se haga a la medida de tu sonrisa.' },
        { t: 'Colocación de tus carillas', d: 'Tus carillas o coronas se cementan y se revisa el ajuste y la mordida. Te explicamos cómo cuidarlas.' },
      ],
      faqTitle: 'Preguntas sobre carillas',
      faq: [
        { q: '¿Cuánto cuestan las carillas?', a: 'Depende de cuántos dientes tratas y del material. Después de la consulta recibes un plan por escrito con el costo, y puedes preguntar por financiamiento con Sunbit, Cherry, PlexPay o iCreditWorks.' },
        { q: '¿Carillas o coronas: cuál necesito?', a: 'Las carillas cubren el frente de dientes sanos para cambiar su forma y color. Las coronas cubren todo el diente cuando está dañado. Tu dentista te recomienda una después de revisar tus dientes.' },
        { q: '¿Duele ponerse carillas?', a: 'La preparación de los dientes suele hacerse con anestesia local. Tu dentista te explica qué esperar en cada visita.' },
        { q: '¿Cuántas visitas son?', a: 'Normalmente una consulta y algunas visitas de tratamiento. Tu plan muestra los tiempos de tu caso.' },
        { q: '¿Cómo cuido mis carillas?', a: 'Cepíllate y usa hilo dental a diario, ve a tus revisiones y evita morder objetos muy duros. Tu dentista te explica lo que aplica a tu caso.' },
        { q: '¿Puedo usar mi seguro dental?', a: 'La cobertura depende de tu plan. Dinos cuál tienes antes de tu visita y te ayudamos a revisarlo.' },
        { q: '¿Qué llevo a mi primera visita?', a: 'Una identificación con foto, tu tarjeta del seguro si tienes, una lista de las medicinas que tomas y radiografías dentales recientes.' },
      ],
    },
  },
}

/** Textos fijos de los bloques extra (franja de confianza y doctor). */
export const serviceExtrasText = {
  en: {
    trustLabel: 'Why patients choose Luminous Dental',
    financing: 'Financing with Sunbit, Cherry, PlexPay and iCreditWorks',
    insurance: 'We help you check your insurance coverage',
    emergency: '24/7 dental emergencies',
    location: '1212 S Maryland Pkwy, Las Vegas',
    doctorPill: 'Your dentist',
    doctorRole: 'General dentist · UNLV',
    doctorText: 'Dr. Hahn examines your case, explains your options in plain words and builds a plan around you.',
    doctorAlt: 'Dr. Christian Hahn, general dentist, in a white coat',
    doctorCta: 'Meet our team',
  },
  es: {
    trustLabel: 'Por qué los pacientes eligen Luminous Dental',
    financing: 'Financiamiento con Sunbit, Cherry, PlexPay e iCreditWorks',
    insurance: 'Te ayudamos a revisar la cobertura de tu seguro',
    emergency: 'Emergencias dentales 24/7',
    location: '1212 S Maryland Pkwy, Las Vegas',
    doctorPill: 'Tu dentista',
    doctorRole: 'Dentista general · UNLV',
    doctorText: 'El Dr. Hahn revisa tu caso, te explica tus opciones con palabras claras y arma un plan a tu medida.',
    doctorAlt: 'El Dr. Christian Hahn, dentista general, con bata blanca',
    doctorCta: 'Conoce a nuestro equipo',
  },
} satisfies L10n<Record<string, string>>
