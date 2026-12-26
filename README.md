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
  <img src="fotos/mobile.jpeg" alt="Selector de fecha y horario en dispositivos móviles" width="320">
</p>

### Sección de reseñas

<p align="center">
  <img src="fotos/resenas.png" alt="Sección de reseñas de Na-Nina Studio" width="75%">
</p>

---

## Sobre el proyecto

Na-Nina Studio es un sitio web desarrollado para un estudio de belleza de Rosario, Santa Fe, como adaptación de una solución de turnos creada inicialmente para Clásica & Moderna.

Ambos sitios comparten la misma estructura y funcionalidades, personalizadas según la identidad visual, los datos y los servicios de cada negocio.

La propuesta combina la presentación del establecimiento, un selector de fechas y horarios de referencia y la posibilidad de iniciar la coordinación de un turno mediante WhatsApp. También incorpora un sistema de reseñas integrado con Google Sheets y Google Apps Script.

El desarrollo prioriza una experiencia sencilla, intuitiva y adaptable a distintos dispositivos.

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

El sistema de turnos atravesó dos etapas de desarrollo a partir de la experiencia de uso en ambos negocios.

**Versión inicial**

- Agenda mensual sincronizada con Google Sheets mediante Google Apps Script.
- Carga y actualización periódica de días y horarios disponibles.
- Consulta de disponibilidad desde el sitio web.

**Versión actual**

- Selector de fecha libre.
- Horarios fijos de referencia.
- Generación de mensajes personalizados.
- Derivación directa a WhatsApp para consultar y coordinar los turnos.

**Motivo de la evolución**

Aunque inicialmente se buscó centralizar la gestión de turnos mediante una agenda digital, los clientes habituales de ambos establecimientos continuaron solicitando sus turnos por WhatsApp, el canal que ya utilizaban desde hacía años.

A partir de esa experiencia, se simplificó el funcionamiento: se eliminó la necesidad de cargar y sincronizar mensualmente la disponibilidad y se mantuvo WhatsApp como canal de coordinación final.

La integración con Google Sheets y Google Apps Script continúa utilizándose exclusivamente para el envío y la consulta de reseñas.

Este cambio permitió adaptar la herramienta a los hábitos reales de los usuarios y reducir las tareas de mantenimiento.
## Estructura del proyecto

```text
nanina-studio/
│
├── fotos/
│   ├── desktop.png
│   ├── mobile.jpeg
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
