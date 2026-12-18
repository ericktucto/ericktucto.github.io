---
layout: projects
name: WiFiQR-GTK
featured: true
order: 2
github: https://github.com/ericktucto/wifiqr-gtk
title: "Comparte las redes wifi de tu PC con WiFiQR-GTK"
description: "App de escritorio para Linux, hecha en Rust y GTK, que genera un código QR de tu red wifi para conectar el celular sin escribir la contraseña."
slug: wifiqr-gtk
release: "v1"
categories: ["rust", "gtk", "qr", "application"]
image: https://cdn.stixcode.icu/ericktucto.com/projects/wifiqr-gtk/cover-16x9.webp
imageDescription: 'La app WiFiQR-GTK abierta mostrando un QR para acceder a una red wifi'
activedLink: projects
excerpt_separator: <!--more-->
---

Compartir una red wifi desde el celular es cosa de un par de toques.
 **¿Pero qué pasa cuando estás en tu PC con Linux y necesitas hacer lo mismo?**
 Te presento WiFiQR-GTK, una app que nació justo de esa necesidad.
<!--more-->

Estaba en un entorno donde tenía que compartir una red wifi con alguien, y no
 tenía a mano ninguna herramienta cómoda para hacerlo desde el escritorio. En el
 teléfono es sencillo: muchos modelos ya generan un código QR de la red en
 segundos y listo. Pero en Linux no encontré una forma simple de lograr lo mismo.
 Así que decidí construir esa herramienta yo mismo, y de paso aprovechar el
 proyecto para aprender **Rust** y **GTK**, dos tecnologías que tenía muchas ganas
 de explorar.

## Peleando con Rust y GTK

Este proyecto lo construí con pura investigación, leyendo documentación y
 probando hasta que las cosas funcionaban. Fue un reto de verdad, y quiero ser
 honesto al respecto.

Rust tiene una curva de aprendizaje exigente. Su sistema de *ownership* y el manejo
 de memoria te obligan a pensar distinto a como programas en otros lenguajes; el
 compilador no te deja pasar ni una, y, aunque al principio eso frustra, terminas
 entendiendo por qué lo hace. Y GTK, por su lado, tiene sus propias
 particularidades: entender cómo funcionan los recursos, las señales y el ciclo de
 vida de una aplicación gráfica no fue inmediato. Fueron sus cosas raras las que
 más tiempo me costaron.

Sudé con ambos. Pero justamente de eso se trataba: no quería que una herramienta
 me diera el resultado masticado; quería entender cada pieza. Y para eso, construir
 algo real desde cero sigue siendo la mejor escuela.

## ¿Qué es WiFiQR?

WiFiQR-GTK es una aplicación de escritorio, hecha en Rust con GTK, que genera un
 código QR con la información de tu red wifi. Como puedes ver en la imagen
 principal de este artículo, la app muestra el QR de la red: basta con apuntar la
 cámara de tu celular hacia él para conectarte al instante.

Y no se queda ahí. También puedes tomarle una captura de pantalla al QR,
 imprimirlo y dejarlo disponible cerca —por ejemplo, pegado en una pared o sobre
 una mesa— para que cualquiera lo escanee y use tu wifi. Se acabó eso de dictar
 la contraseña letra por letra, con sus mayúsculas, sus símbolos y esos caracteres
 que nunca se entienden a la primera.

## ¿Cómo funciona por dentro?

La magia detrás no es tan complicada como parece. Un código QR de wifi no es más
 que texto con un formato estándar que los teléfonos saben interpretar. Se ve así:

```
WIFI:T:WPA;S:NombreDeLaRed;P:MiContraseña;;
```

Donde `T` es el tipo de seguridad, `S` es el nombre de la red (SSID) y `P` es la
 contraseña. Cuando tu celular escanea ese texto codificado en el QR, reconoce el
 prefijo `WIFI:`, lee los campos y te ofrece conectarte sin que tengas que escribir
 nada.

El trabajo de la aplicación, entonces, es leer los datos de tus redes guardadas
 desde el gestor de red del sistema, armar esa cadena de texto y convertirla en un
 QR que se muestra en pantalla. Suena sencillo, y conceptualmente lo es; la
 dificultad estuvo en hacerlo bien en Rust y en pintar el resultado en una interfaz
 GTK que se comportara como yo quería.

## ¿Qué limitaciones tiene?

Toda primera versión tiene sus límites, y esta no es la excepción.

Por ahora funciona únicamente con **NetworkManager** y **Connman**, dos gestores
 de red de Linux, y solo con redes protegidas por contraseña (WPA/WPA2), que es el
 caso habitual en casa o en la oficina.

Hay también un escenario donde esta app simplemente no sirve: las redes de tipo
 *portal cautivo*. Son esas donde, para conectarte, no basta una contraseña, sino
 que debes registrarte con usuario y clave en una página web —las típicas de
 hoteles, universidades o edificios corporativos—. En esos casos la autenticación
 no vive en la configuración de la red, sino en un portal externo, así que no hay
 manera de encapsularla en un código QR. Y tiene sentido: no es una red pensada
 para compartirse con credenciales fijas.

## ¿Por qué existe WiFiQR?

WiFiQR nació, antes que nada, para resolver un problema real que tenía
 enfrente. Aprender Rust y GTK por el camino fue la recompensa.

Si alguna vez te preguntaste cómo se construye una aplicación de escritorio en
 Linux, o qué se siente programar en Rust más allá de los tutoriales, un proyecto
 pequeño y con un objetivo claro es la mejor forma de averiguarlo. No hay nada como
 tener una meta concreta —"quiero compartir mi wifi con un QR"— para que el
 aprendizaje deje de ser abstracto y se vuelva tangible.

Y esa, al final, es la invitación: si te da curiosidad Rust, GTK o simplemente
 cómo funciona esto por dentro, clona
 [el repositorio](https://github.com/ericktucto/wifiqr-gtk), ábrelo y échale un
 vistazo. El código está ahí para quien quiera explorarlo.

<br>

Gracias por quedarte hasta el final y leer este post. Espero que te anime a
 construir tus propias herramientas cuando no encuentres la que necesitas, y a no
 tenerle miedo a un lenguaje nuevo por difícil que parezca.

Sígueme en mi canal de YouTube [@ericktucto](https://www.youtube.com/@ericktucto),
 en mi LinkedIn [@ericktucto](https://www.linkedin.com/in/ericktucto/) y en TikTok
 [@erickenelcodigo](https://www.tiktok.com/@erickenelcodigo).
