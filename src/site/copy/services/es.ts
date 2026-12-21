import type { ServiceCopy } from './index';

export const es = {
  accounts: [
    [
      "Inicio de sesión y seguridad",
      "Usa tu correo electrónico y contraseña. Cuando esté disponible, puedes vincular Google o GitHub e iniciar sesión con ellos. Revisa tus dispositivos y sesiones activas, cierra las que no reconozcas y gestiona los ajustes de seguridad.",
    ],
    [
      "Elige los productos que conectas",
      "Revisa los permisos que solicita cada producto antes de concederlos. Puedes consultar los productos vinculados y revocar permisos. Cada producto puede gestionar su propio perfil, contenido y preferencias. Compartir el acceso no sincroniza esos datos.",
    ],
    [
      "Cerrar sesión o revocar el acceso",
      "Cerrar sesión termina la sesión actual. Revocar el acceso retira el permiso del producto para usar tu cuenta. Ninguna de estas acciones elimina los datos del producto.",
    ],
    [
      "Eliminar una cuenta de producto o tu LibreCosta Account",
      "Eliminar la cuenta de un producto solo afecta a ese producto. Si eliminas tu LibreCosta Account, podrías perder el acceso a varios productos. Tienes 30 días desde la solicitud para recuperarla. Consulta la política de cada producto para saber qué pasa con tus datos.",
    ],
  ],
  privacy: [
    [
      "Responsable del tratamiento",
      "La empresa indicada en esta página es responsable del tratamiento que se describe aquí. Cada producto puede tener una política propia o complementaria para sus funciones.",
    ],
    [
      "Registro y recuperación",
      "Usamos tu correo electrónico, el identificador de cuenta, el hash de la contraseña y los datos de verificación y recuperación para crear y proteger tu cuenta, comprobar tus credenciales y recuperar el acceso. Te enviamos mensajes de servicio, como códigos de verificación y avisos de seguridad.",
    ],
    [
      "Inicio de sesión con Google y GitHub",
      "Al vincular una cuenta o iniciar sesión recibimos un identificador estable del proveedor. También podemos recibir el correo, su estado de verificación y datos básicos del perfil según la autorización mostrada. Reconocemos el vínculo por el identificador. La coincidencia de correos no fusiona cuentas automáticamente.",
      "Tras la autenticación no conservamos el token de acceso externo, el perfil original ni el token de identidad. Guardamos el identificador para permitir el inicio de sesión vinculado. Puedes desvincular al proveedor o solicitar por correo que eliminemos el vínculo y los datos de Google asociados. Más abajo explicamos la eliminación de la cuenta.",
    ],
    [
      "Permisos y datos compartidos",
      "Registramos qué productos vinculas y qué permisos concedes o revocas. Los productos reciben solo lo necesario para iniciar sesión y ejercer los permisos otorgados. Vincular Google no da por sí solo acceso a tu perfil de Google. Los perfiles, contenidos y ajustes no se sincronizan automáticamente.",
      "Los proveedores de infraestructura pueden tratar datos de acceso de Google según lo requiera el servicio. Podemos comunicar información por obligación legal. Google y GitHub tramitan las solicitudes de acceso según sus propias políticas.",
    ],
    [
      "Sesiones, cookies y estadísticas",
      "Los identificadores de dispositivo y sesión, direcciones IP, horas de solicitud y eventos de seguridad ayudan a mantener sesiones, investigar abusos y diagnosticar errores. Las cookies de cuenta pueden mantener la sesión y proteger las solicitudes. Bloquearlas puede impedir el acceso.",
      "En el sitio, la URL determina el idioma y el navegador gestiona localmente preferencias como el sonido. En el sitio internacional, Cloudflare Web Analytics mide visitas, páginas vistas y rendimiento de carga donde está habilitado.",
    ],
    [
      "Consultas y bases jurídicas",
      "Usamos tu mensaje y datos de contacto para responder y resolver problemas. Cuando corresponde, tratamos datos para ejecutar el contrato en las funciones de cuenta, autorizaciones y correos necesarios. Cuando la ley lo permite, nos basamos en intereses legítimos de seguridad, asistencia y rendimiento del sitio. Pedimos consentimiento cuando es necesario y tratamos los datos requeridos para cumplir obligaciones legales.",
    ],
    [
      "Lugar de tratamiento",
      "Cloudflare ayuda a distribuir y proteger el sitio internacional. Los proveedores de alojamiento y correo tratan los datos necesarios para operar los servicios y entregar mensajes. Usamos servidores en Estados Unidos. También podemos tratar datos en otros países con leyes de privacidad distintas de las de tu lugar de residencia.",
    ],
    [
      "Conservación y eliminación",
      "Conservamos los datos el tiempo necesario para los fines indicados, incluidas la seguridad y las obligaciones legales. Puedes recuperar tu LibreCosta Account durante los 30 días siguientes a la solicitud de eliminación. Después, los datos se eliminan en segundo plano. Pueden quedar copias hasta que se renueven las copias de seguridad.",
      "Cerrar sesión o revocar permisos no borra los registros del producto. Sigue el proceso de eliminación de ese producto o contáctanos.",
    ],
    [
      "Derechos, menores y cambios",
      "Según la ley aplicable, puedes solicitar acceso, rectificación, eliminación, limitación o portabilidad, oponerte al tratamiento, retirar tu consentimiento o reclamar ante una autoridad de control. Escríbenos al correo indicado aquí. Es posible que necesitemos verificar tu identidad.",
      "Los menores deben obtener permiso de sus padres o tutores cuando sea obligatorio. Estos pueden contactarnos sobre los datos del menor. Publicamos los cambios aquí y te avisamos por separado o pedimos consentimiento cuando corresponda.",
    ],
  ],
  terms: [
    [
      "Requisitos y registro",
      "Debes poder aceptar estos términos conforme a la ley aplicable. Obtén el permiso de tus padres o tutores si es necesario. Proporciona datos exactos y mantén el acceso al correo de recuperación.",
    ],
    [
      "Seguridad de la cuenta",
      "Protege tu contraseña, códigos de verificación, cuentas vinculadas y dispositivos. No compartas credenciales. Si sospechas de un uso no autorizado, cierra las sesiones desconocidas y avísanos cuanto antes.",
    ],
    [
      "Productos vinculados",
      "Revisa los permisos y condiciones adicionales de cada producto. Puedes revocar permisos. Cerrar sesión termina la sesión actual. Ninguna acción elimina la cuenta del producto ni su contenido.",
    ],
    [
      "Uso aceptable",
      "Usa los servicios legalmente. No suplantes identidades, vulneres derechos, eludas controles de acceso, distribuyas software malicioso ni interfieras en el funcionamiento de los servicios.",
    ],
    [
      "Contenido y licencias",
      "Conservas tus derechos legítimos sobre tu contenido. Comparte solo material que tengas derecho a usar. LibreCosta y sus licenciantes mantienen sus derechos sobre los servicios y la marca. Cada componente de código abierto conserva su propia licencia.",
    ],
    [
      "Cambios, suspensión y eliminación",
      "Podemos modificar funciones, limitar o suspender el acceso por mantenimiento, seguridad, obligaciones legales o incumplimiento de estos términos. Te avisaremos cuando corresponda.",
      "Puedes eliminar por separado la cuenta de un producto. Eliminar tu LibreCosta Account puede afectar al acceso a varios productos. Tienes 30 días desde la solicitud para recuperarla. Los datos de cada producto se rigen por sus propias normas.",
    ],
    [
      "Responsabilidad, cambios y contacto",
      "Cada parte responde según la ley aplicable. Se mantienen los derechos irrenunciables de los consumidores y las responsabilidades que la ley no permita excluir o limitar.",
      "Publicamos los cambios aquí y te avisaremos o pediremos tu aceptación cuando corresponda. Si tienes dudas o problemas con tu cuenta, escribe al correo de la empresa indicado en esta página.",
    ],
  ],
} satisfies ServiceCopy;
