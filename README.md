# Na-Nina Studio

Sitio web desarrollado para **Na-Nina Studio**, un espacio de belleza ubicado en Rosario, Santa Fe. Permite conocer el estudio, consultar sus servicios, seleccionar una fecha y un horario de referencia y enviar una solicitud de turno directamente por WhatsApp.

<p align="center">
  <a href="https://nanina-studio.vercel.app/">
    <img src="https://img.shields.io/badge/Ver%20sitio-Vercel-black?style=flat-square&logo=vercel" alt="Ver sitio en Vercel">
  </a>
</p>

<p align="center">
  <a href="https://nanina-studio.vercel.app/">Ver sitio web</a>
</p>

---

## Vista previa

### Versión desktop

<p align="center">
  <img src="fotos/desktop.png" alt="Na-Nina Studio en escritorio" width="85%">
</p>

### Experiencia mobile

<p align="center">
  <img src="fotos/turnos-mobile.jpeg" alt="Selector de fecha y horario en dispositivos móviles" width="320">
</p>

### Sección de reseñas

<p align="center">
  <img src="fotos/resenas.png" alt="Sección de reseñas de Na-Nina Studio" width="75%">
</p>

---

## Sobre el proyecto

Na-Nina Studio es un sitio web pensado para facilitar el primer contacto entre el estudio y sus clientas.

La propuesta combina una presentación visual del negocio con un selector de fechas y horarios que permite iniciar la coordinación de un turno mediante WhatsApp.

El desarrollo prioriza una experiencia sencilla, intuitiva y adaptable a distintos dispositivos, respetando la identidad visual del establecimiento.

## Funcionalidades

- **Presentación del estudio:** información del negocio y sus servicios de peluquería, manicuría y pestañas.
- **Selector de fecha:** permite elegir una fecha desde el día actual en adelante.
- **Horarios de referencia:** ofrece opciones fijas entre las 10:00 y las 18:00 hs, en intervalos de 30 minutos.
- **Solicitud de turnos por WhatsApp:** genera un mensaje personalizado con la fecha y el horario seleccionados para iniciar la consulta.
- **Reseñas:** permite enviar y consultar opiniones de clientas mediante una integración con Google Apps Script.
- **Diseño responsive:** interfaz adaptada a dispositivos móviles y pantallas de escritorio.

## Funcionamiento del selector de turnos

El proceso de solicitud es el siguiente:

1. La clienta selecciona una fecha.
2. Elige uno de los horarios de referencia disponibles en el selector.
3. Presiona el botón **«Agendar por WhatsApp»**.
4. Se abre WhatsApp con un mensaje generado automáticamente que incluye el nombre de la profesional, el estudio, la fecha y el horario seleccionados.
5. La clienta puede enviar el mensaje para consultar por el turno.

Los horarios ofrecidos son opciones de referencia. El sitio no consulta una agenda de turnos ocupados, no bloquea horarios ni confirma reservas automáticamente. La disponibilidad y la coordinación final quedan a cargo del estudio mediante WhatsApp.

## Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura y contenido del sitio. |
| CSS3 | Diseño visual y adaptación responsive. |
| JavaScript Vanilla | Interactividad, validaciones y lógica del selector. |
| Google Apps Script | Integración para el envío y la consulta de reseñas. |
| Vercel | Publicación y alojamiento del sitio. |

El proyecto utiliza JavaScript Vanilla, sin frameworks de frontend.

## Integración con servicios externos

**WhatsApp**

Se utiliza la API de enlaces de WhatsApp (`wa.me`) para generar mensajes personalizados a partir de la selección realizada por la clienta. La coordinación del turno continúa dentro de la conversación.

**Google Apps Script**

Se conserva una integración con Google Apps Script para gestionar el envío y la consulta de reseñas. Esta integración no interviene en el funcionamiento del selector de turnos.

## Evolución del proyecto

El sistema de turnos tuvo dos etapas de desarrollo:

**Versión inicial**
- Agenda mensual sincronizada con Google Sheets mediante Google Apps Script.
- Consulta de horarios ocupados.
- Gestión de información vinculada a la agenda.

**Versión actual**
- Selector de fecha libre.
- Horarios fijos de referencia.
- Generación de mensajes personalizados.
- Derivación directa a WhatsApp para consultar y coordinar los turnos.

Esta evolución simplificó el flujo de solicitud y eliminó la necesidad de sincronizar una agenda externa para seleccionar fechas y horarios. La integración con Google Apps Script se conserva para el módulo de reseñas.

## Estructura del proyecto

```text
nanina-studio/
│
├── fotos/
│   ├── desktop.png
│   ├── turnos-mobile.png
│   └── resenas.png
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Publicación

El sitio está publicado en Vercel:

https://nanina-studio.vercel.app/

## Autora

**Agustina Monzón**

Desarrollo frontend · HTML · CSS · JavaScript

[GitHub](https://github.com/AgustinaMonzon)

---
✨ *Desarrollado por Agustina Monzón*
