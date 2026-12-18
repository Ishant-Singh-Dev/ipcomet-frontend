/**
 * Spanish guide bodies (trusted HTML), keyed by slug. Same structure as the English body in bodies.ts. Links keep
 * their English paths; the page renderer points them at the Spanish version of a page when one exists.
 */
export const GUIDE_BODIES_ES: Record<string, string> = {
  "how-to-find-your-ip-address": `
<p>Todo dispositivo tiene más de una dirección IP, así que &ldquo;¿cuál es mi dirección IP?&rdquo; tiene dos respuestas. Tu dirección <strong>pública</strong> es la que ven los sitios web, y tu dirección <strong>privada</strong> es la que usa tu dispositivo dentro de tu red doméstica. Aquí tienes cómo encontrar las dos en cualquier dispositivo.</p>

<h2>Encuentra tu dirección IP pública (cualquier dispositivo)</h2>
<p>Abre nuestra herramienta <a href="/">Mi IP</a> en cualquier navegador. Tu dirección pública aparece arriba en una fracción de segundo, junto con tu ubicación aproximada y tu proveedor de internet. Funciona igual en un teléfono, una tableta o un equipo. Si estás conectado a una VPN, verás la dirección de la VPN en lugar de la tuya.</p>

<h2>Encuentra tu dirección IP privada</h2>
<h3>En Windows 11 o Windows 10</h3>
<ol>
<li>Pulsa la tecla Windows, escribe <code>cmd</code> y pulsa Enter.</li>
<li>Escribe <code>ipconfig</code> y pulsa Enter.</li>
<li>Busca <strong>Dirección IPv4</strong> en tu conexión activa, Wi-Fi o Ethernet.</li>
</ol>
<p>También puedes abrir <strong>Configuración</strong>, luego <strong>Red e Internet</strong>, elegir tu conexión y abrir sus propiedades.</p>

<h3>En un Mac</h3>
<p>Abre <strong>Ajustes del Sistema</strong>, elige <strong>Red</strong>, selecciona tu conexión activa y haz clic en <strong>Detalles</strong>. La dirección aparece en <strong>TCP/IP</strong>. En Terminal puedes ejecutar <code>ipconfig getifaddr en0</code> para ver la del Wi-Fi en la mayoría de los Mac modernos.</p>

<h3>En un iPhone o iPad</h3>
<p>Abre <strong>Ajustes</strong>, toca <strong>Wi-Fi</strong> y después toca el botón <strong>(i)</strong> junto a tu red. La <strong>Dirección IP</strong> aparece en esa pantalla.</p>

<h3>En Android</h3>
<p>Abre <strong>Ajustes</strong>, ve a <strong>Redes e Internet</strong> (o <strong>Conexiones</strong>), toca <strong>Wi-Fi</strong> y toca la red a la que estás conectado. La dirección IP aparece en sus detalles. Los nombres de los menús cambian según el fabricante del teléfono.</p>

<h3>En Linux</h3>
<p>Ejecuta <code>ip addr</code> o <code>hostname -I</code> en una terminal.</p>

<h2>Encuentra la dirección IP de tu router</h2>
<p>La dirección de tu router, también llamada <a href="/learn/what-is-my-default-gateway">puerta de enlace predeterminada</a>, es otra distinta. La explicamos paso a paso en <a href="/learn/find-router-ip-address">cómo encontrar la dirección IP de tu router</a>. Para encontrar la dirección de una impresora, consulta <a href="/learn/find-printer-ip-address">cómo encontrar la dirección IP de una impresora</a>.</p>

<h2>Encuentra la dirección IP de un sitio web</h2>
<p>Escribe el dominio en nuestra <a href="/lookup">Consulta de IP</a> y te devolverá la dirección del servidor que hay detrás del sitio, con su ubicación y su propietario. Para ver todos los registros de un dominio, usa la <a href="/dns">Consulta DNS</a>.</p>
<p>La dirección desde la que llegó un correo está en la cabecera del mensaje. <a href="/learn/find-ip-address-from-email">Cómo encontrar una dirección IP en la cabecera de un correo</a> explica dónde mirar en Gmail, Outlook y otras aplicaciones de correo.</p>

<h2>Por qué puedes ver dos direcciones</h2>
<p>Tu dirección pública puede aparecer como IPv4 (por ejemplo, <code>203.0.113.7</code>), como IPv6 (por ejemplo, <code>2001:db8::1</code>) o como ambas. Nuestra página de inicio muestra cada una en su propia línea. Lee <a href="/learn/ipv4-vs-ipv6">IPv4 frente a IPv6</a> para entender la diferencia, y <a href="/learn/public-vs-private-ip-address">direcciones IP públicas y privadas</a> para saber por qué la dirección de tu teléfono nunca coincide con tu dirección pública. Si dos comprobadores dan resultados distintos, <a href="/learn/what-is-my-ip-address">cuál es mi dirección IP</a> repasa los motivos habituales.</p>

<h2>¿Es seguro compartir mi dirección IP?</h2>
<p>Por lo general, sí. Una dirección muestra más o menos dónde estás y quién es tu proveedor, no tu nombre ni la dirección de tu casa. Consulta <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a></p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft: referencia del comando ipconfig</a></li></ul>
`,

  "what-is-an-ip-address": `
<p>Una <strong>dirección IP</strong> es el número que identifica un dispositivo o una red en internet, para que los datos sepan adónde ir y de dónde vienen. Las siglas IP significan Internet Protocol (protocolo de internet). Funciona como la dirección de un sobre: un sitio web envía la página que pediste a tu dirección IP, y los routers por los que pasan los datos la leen para encaminarlos correctamente. Puedes ver la tuya en nuestra herramienta <a href="/">Mi IP</a>.</p>
<p>En resumen:</p>
<ul>
<li>IP significa Internet Protocol (protocolo de internet), el conjunto de reglas que lleva los datos de una red a otra en paquetes con dirección.</li>
<li>Una dirección IPv4 tiene 32 bits y se escribe como cuatro números del 0 al 255, por ejemplo 192.168.1.10. Una dirección IPv6 tiene 128 bits y se escribe en hexadecimal, por ejemplo 2001:db8::1.</li>
<li>Toda dirección tiene una parte de red y una parte de dispositivo. La longitud del prefijo, como /24, indica dónde termina una y empieza la otra.</li>
<li>Con IPv4, tu router suele compartir una sola dirección pública entre todos los dispositivos de casa, y cada dispositivo tiene una privada.</li>
</ul>

<h2>Significado de una dirección IP</h2>
<p>Una dirección IP es una etiqueta numérica para una conexión de red. Cada paquete de datos que circula por internet lleva dos: la dirección de la que viene y la dirección a la que va. El <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a>, la especificación del Internet Protocol de 1981, describe su función como transportar bloques de datos llamados datagramas desde orígenes hasta destinos identificados por direcciones de longitud fija. Los nombres como example.com son para las personas; el <a href="/learn/what-is-a-dns-server">DNS</a> los convierte en direcciones IP para los equipos.</p>
<p>La dirección pertenece a una conexión, no al dispositivo de por vida. Un portátil recibe una dirección en el Wi-Fi de tu casa y otra distinta en una cafetería, y su identificador de hardware es otra cosa, llamada <a href="/learn/what-is-a-mac-address">dirección MAC</a>.</p>

<h2>¿Qué significan las siglas IP?</h2>
<p>IP significa Internet Protocol (protocolo de internet), el conjunto de reglas que divide los datos en paquetes y pone una dirección a cada uno para que pueda cruzar muchas redes. El <a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122</a> lo define como un servicio de datagramas sin conexión que no garantiza la entrega de extremo a extremo: IP mueve cada paquete hacia su dirección, y las capas superiores se encargan de que la entrega sea fiable cuando hace falta. TCP es el protocolo de transporte que añade esa fiabilidad, y los dos nombres juntos, TCP/IP, se usan a menudo para referirse a toda la familia de protocolos. IPv4 se especificó en el RFC 791 en septiembre de 1981. IPv6 se define en el RFC 8200, publicado en julio de 2017, que sustituyó al anterior RFC 2460.</p>

<h2>¿Cómo es una dirección IP?</h2>
<div class="tw"><table><tbody>
<tr><th>Versión</th><th>Ejemplo</th><th>Tamaño</th><th>Direcciones posibles</th></tr>
<tr><td>IPv4</td><td class="mono">203.0.113.42</td><td>32 bits, cuatro números del 0 al 255</td><td>Unos 4300 millones</td></tr>
<tr><td>IPv6</td><td class="mono">2001:db8:85a3::8a2e:370:7334</td><td>128 bits, ocho grupos en hexadecimal</td><td>2 elevado a 128</td></tr>
</tbody></table></div>
<p>Una dirección IPv4 ocupa cuatro bytes. Cada byte tiene 8 bits, es decir, 256 valores posibles, así que cada uno de los cuatro números va del 0 al 255 y algo como 192.168.1.300 no es una dirección válida. Una dirección IPv6 tiene ocho grupos de 16 bits, cada uno escrito con hasta cuatro dígitos hexadecimales. El <a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291</a> permite quitar los ceros a la izquierda de un grupo y sustituir una única serie de grupos formados solo por ceros por dos signos de dos puntos seguidos, así que 2001:0db8:0000:0000:0000:0000:0000:0001 y 2001:db8::1 son la misma dirección.</p>
<p>Las dos versiones hacen el mismo trabajo, y un dispositivo puede tener una de cada a la vez. Lee <a href="/learn/what-is-ipv6">qué es IPv6</a> o la comparación directa <a href="/learn/ipv4-vs-ipv6">IPv4 frente a IPv6</a>.</p>

<h2>Cómo leer una dirección IP: parte de red y parte de dispositivo</h2>
<p>Una dirección IP tiene dos partes. Los primeros bits identifican la red, y el resto identifica un dispositivo de esa red. Los routers de internet solo miran la parte de red para decidir adónde enviar un paquete; el último router usa la parte de dispositivo para entregarlo.</p>
<p>La <strong>longitud del prefijo</strong> es el número que va después de la barra, y cuenta cuántos bits pertenecen a la red. El <a href="https://www.rfc-editor.org/rfc/rfc4632.html" rel="noopener">RFC 4632</a>, que describe esta notación, pone como ejemplo 192.168.99.0/24, en el que los 24 bits más significativos de la máscara son unos y los 8 últimos son ceros. Una <strong>máscara de subred</strong> es la misma división escrita como una dirección, así que /24 se convierte en 255.255.255.0. Para una red doméstica como 192.168.1.0/24:</p>
<div class="tw"><table><tbody>
<tr><th>Elemento</th><th>Valor</th><th>Qué significa</th></tr>
<tr><td>Dirección</td><td class="mono">192.168.1.10/24</td><td>Un dispositivo de la red</td></tr>
<tr><td>Parte de red</td><td class="mono">192.168.1</td><td>Los primeros 24 bits, compartidos por todos los dispositivos de casa</td></tr>
<tr><td>Parte de dispositivo</td><td class="mono">.10</td><td>Los últimos 8 bits, exclusivos de este dispositivo</td></tr>
<tr><td>Máscara de subred</td><td class="mono">255.255.255.0</td><td>La misma división /24 escrita como una dirección</td></tr>
<tr><td>Direcciones utilizables</td><td>254</td><td>8 bits dan 256 valores; los valores de todo ceros y de todo unos están reservados</td></tr>
</tbody></table></div>
<p>El RFC 1122 no permite que un dispositivo normal tenga una parte de dispositivo formada solo por ceros o solo por unos, y usa la de todo unos para la difusión (broadcast), por eso una red /24 admite 254 dispositivos y no 256. Nuestra <a href="/subnet">Calculadora de subredes</a> hace estas cuentas para cualquier prefijo, y <a href="/learn/cidr-subnet-mask-explained">CIDR y máscaras de subred explicados</a> repasa el cálculo bit a bit.</p>

<h2>¿Cómo funciona una dirección IP?</h2>
<p>Cuando abres un sitio web, pasan cuatro cosas con las direcciones:</p>
<ol>
<li>Tu dispositivo pregunta a un servidor DNS cuál es la dirección IP del sitio.</li>
<li>Envía un paquete con la dirección del sitio como destino y su propia dirección como origen.</li>
<li>Tu router cambia la dirección privada de origen por su dirección pública (esto es la <a href="/learn/what-is-nat">NAT</a>), y los routers de internet van pasando el paquete según su parte de red.</li>
<li>El sitio responde a la dirección pública, y tu router entrega la respuesta al dispositivo que la pidió.</li>
</ol>
<p>Puedes ver el primer paso por ti mismo. El 3 de noviembre de 2026 ejecuté <code>dig +short example.com</code> y después <code>dig +short example.com AAAA</code> desde un Mac. El primero devolvió dos direcciones IPv4, 172.66.147.243 y 104.20.23.154, y el segundo devolvió una dirección IPv6, 2606:4700:8395:72db:f20c:0:ef6b:ff98. La salida fue esta:</p>
<pre><code>$ dig +short example.com
172.66.147.243
104.20.23.154
$ dig +short example.com AAAA
2606:4700:8395:72db:f20c:0:ef6b:ff98</code></pre>
<p>Un nombre puede apuntar a varias direcciones, y la respuesta puede cambiar con el tiempo. Nuestra <a href="/dns">Consulta DNS</a> muestra los mismos registros en el navegador.</p>

<h2>Tipos de direcciones IP</h2>
<p>Los primeros números de una dirección indican de qué tipo es. Estos rangos están reservados en los registros de uso especial de IANA y en los RFC que se indican para cada uno:</p>
<div class="tw"><table><tbody>
<tr><th>Empieza por</th><th>Tipo</th><th>Dónde la ves</th></tr>
<tr><td class="mono">10., 172.16. a 172.31., 192.168.</td><td>Privada (RFC 1918)</td><td>Dispositivos de una red doméstica o de oficina</td></tr>
<tr><td class="mono">100.64. a 100.127.</td><td>Espacio de direcciones compartido (RFC 6598)</td><td>La dirección exterior de tu router con <a href="/learn/what-is-cgnat">NAT de grado operador</a></td></tr>
<tr><td class="mono">169.254.</td><td>Enlace local (RFC 3927)</td><td>Un dispositivo que <a href="/learn/what-is-a-169-254-ip-address">no pudo obtener una dirección</a> del router</td></tr>
<tr><td class="mono">127.</td><td>Loopback (RFC 1122)</td><td>El dispositivo hablando consigo mismo, normalmente 127.0.0.1</td></tr>
<tr><td class="mono">192.0.2., 198.51.100., 203.0.113.</td><td>Documentación (RFC 5737)</td><td>Ejemplos en guías como esta</td></tr>
<tr><td class="mono">fe80:</td><td>IPv6 de enlace local (RFC 4291)</td><td>IPv6 solo en el enlace local; los routers no deben reenviarla</td></tr>
<tr><td class="mono">fc o fd</td><td>IPv6 local única (RFC 4193)</td><td>El equivalente IPv6 de una dirección privada</td></tr>
<tr><td class="mono">::1</td><td>Loopback IPv6 (RFC 4291)</td><td>El dispositivo hablando consigo mismo por IPv6</td></tr>
<tr><td class="mono">2001:db8:</td><td>Documentación IPv6 (RFC 3849)</td><td>Solo ejemplos</td></tr>
<tr><td>La mayoría de las demás direcciones unicast</td><td>Pública</td><td>Direcciones accesibles en internet</td></tr>
</tbody></table></div>
<ul>
<li>Públicas y privadas. Tu router tiene una dirección pública que ve internet, y da a cada dispositivo de la red una dirección privada. El <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a> indica que los paquetes con direcciones privadas de origen o destino no deben reenviarse entre organizaciones, y el <a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">registro de uso especial de IANA</a> marca estos rangos como no accesibles globalmente. Consulta <a href="/learn/public-vs-private-ip-address">direcciones IP públicas y privadas</a>.</li>
<li>Dinámicas y estáticas. La mayoría de las conexiones domésticas reciben una dirección dinámica que puede cambiar; las empresas suelen pagar por una estática. Consulta <a href="/learn/static-vs-dynamic-ip-address">direcciones IP estáticas y dinámicas</a>.</li>
</ul>

<h2>Ejemplo: las direcciones pública, privada y de enlace local de un Mac</h2>
<p>Para mostrar cómo encajan estas piezas, revisé una conexión real. Configuración de la prueba: un Mac con macOS 26.7.1 en una red cableada, el 3 de noviembre de 2026, con los comandos de Terminal integrados que aparecen abajo. He ocultado los números exactos, porque una dirección pública apunta a un proveedor y a una zona.</p>
<ul>
<li><code>curl -4 https://ipcomet.com/api/ip</code> devolvió la dirección IPv4 pública, que queda fuera de todos los rangos privados y especiales de la tabla anterior. Esta es la dirección que ven los sitios web.</li>
<li><code>ifconfig en6</code> mostró una dirección privada que empezaba por 172.20, dentro del bloque 172.16.0.0/12 del RFC 1918, con máscara de red 0xfffffc00. Eso equivale a 255.255.252.0, o /22: 22 bits para la red y 10 para los dispositivos, es decir, 1024 valores y 1022 direcciones utilizables.</li>
<li><code>route -n get default</code> mostró la puerta de enlace, la propia dirección privada del router, que también empezaba por 172.20.</li>
<li>La única dirección IPv6 de la interfaz empezaba por fe80, el rango de enlace local. Esta red no tenía IPv6 pública, así que el tráfico salía solo por IPv4.</li>
</ul>
<p>Así que había tres direcciones en juego: la dirección pública del router, que el Mac compartía con todo lo que había detrás, la dirección privada del Mac en la red local y una dirección IPv6 de enlace local que no sale de la red local. Para leer las tuyas de la misma forma, consulta <a href="/learn/get-public-ip-address-command-line">cómo obtener tu IP pública desde la línea de comandos</a>.</p>

<h2>¿Quién asigna las direcciones IP?</h2>
<p>Las direcciones se reparten en bloques. IANA (Internet Assigned Numbers Authority, la autoridad de asignación de números de internet) asigna conjuntos de direcciones a cinco registros regionales de internet:</p>
<ul>
<li>AFRINIC: África</li>
<li>APNIC: Asia-Pacífico</li>
<li>ARIN: Estados Unidos, Canadá y muchas islas del Caribe y del Atlántico Norte</li>
<li>LACNIC: América Latina y el Caribe</li>
<li>RIPE NCC: Europa, Oriente Medio y partes de Asia Central</li>
</ul>
<p>El 3 de febrero de 2011, IANA entregó sus cinco últimos bloques IPv4 de tamaño /8, uno a cada registro, y <a href="https://www.arin.net/vault/announcements/20110203/" rel="noopener">ARIN anunció</a> que la reserva central de direcciones libres se había agotado por completo. En abril de 2012, el RFC 6598 reservó 100.64.0.0/10 para la NAT de grado operador, que permite a un proveedor compartir una dirección IPv4 pública entre muchos clientes. IPv6 evita la escasez gracias a su reserva, muchísimo mayor. Los registros asignan bloques a los proveedores de internet y a las grandes organizaciones, y tu proveedor da a tu router su dirección pública, normalmente de forma automática. Nuestra <a href="/asn-lookup">Consulta ASN</a> muestra qué red anuncia cualquier dirección.</p>

<h2>¿Qué revela tu dirección IP?</h2>
<p>Una dirección IP pública suele revelar tu proveedor de internet, tu país y, a menudo, tu ciudad o región. No revela tu nombre, tu dirección postal ni lo que haces en internet. Para vincular una dirección con una persona hacen falta los registros de abonados de tu proveedor, y los sitios web no los tienen. Nuestra <a href="/lookup">Consulta de IP</a> muestra exactamente lo que cualquiera puede ver de una dirección, y <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a> profundiza en el tema.</p>

<h2>Cómo encontrar tu dirección IP</h2>
<p>Tu dirección pública aparece en la parte superior de nuestra <a href="/">página de inicio</a>, con tu dirección IPv6 debajo si tienes una. Nuestra guía sobre <a href="/learn/what-is-my-ip-address">qué significa cada línea de tu resultado de IP</a> explica los datos de ubicación, ISP y red que aparecen junto a ella. Para encontrar la dirección privada de un dispositivo:</p>
<ul>
<li>Windows: abre el Símbolo del sistema y ejecuta <code>ipconfig</code>. La <a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">referencia de Microsoft</a> indica que, sin opciones, muestra las direcciones IPv4 e IPv6, la máscara de subred y la puerta de enlace predeterminada de cada adaptador.</li>
<li>Mac: ejecuta <code>ipconfig getifaddr en0</code> en Terminal. en0 suele ser el Wi-Fi; en el Mac con cable de arriba, el nombre correcto era en6, que aparece en la lista de <code>ifconfig</code>.</li>
<li>Linux: ejecuta <code>ip address show</code>, el comando de iproute2 para ver las direcciones de protocolo.</li>
</ul>
<p>Los pasos en el teléfono cambian según el modelo y la versión del sistema. Para iPhone, Android y cualquier otro dispositivo, consulta <a href="/learn/how-to-find-your-ip-address">cómo encontrar tu dirección IP</a>.</p>

<h2>Preguntas frecuentes</h2>
<h3>¿Qué es una dirección IP en pocas palabras?</h3>
<p>Es la dirección de tu conexión a internet. Los sitios web la usan para enviarte datos de vuelta, igual que una carta necesita la dirección del remitente.</p>
<h3>¿192.168.1.1 es una dirección IP?</h3>
<p>Sí. Es una dirección IPv4 privada del bloque 192.168.0.0/16, y muchos routers domésticos la usan para sí mismos. Solo funciona dentro de tu propia red; consulta <a href="/learn/find-router-ip-address">cómo encontrar la dirección IP de tu router</a>.</p>
<h3>¿Dos dispositivos pueden tener la misma dirección IP?</h3>
<p>Dos dispositivos de redes domésticas distintas pueden tener la misma dirección privada, como 192.168.1.10, porque las direcciones privadas solo importan dentro de cada red. En la misma red, dos dispositivos nunca deberían compartir dirección; eso se llama conflicto de direcciones. En internet, todos los dispositivos que hay detrás de un router comparten su única dirección pública.</p>
<h3>¿Cambia mi dirección IP?</h3>
<p>A menudo, sí. La mayoría de las conexiones domésticas tienen una dirección dinámica que el proveedor puede cambiar, y tu dirección también cambia cuando te conectas a otra red. También puedes <a href="/learn/how-to-change-your-ip-address">cambiarla tú mismo</a>.</p>
<h3>¿Mi dirección IP es la misma en el teléfono y en el equipo?</h3>
<p>En la misma red Wi-Fi comparten la dirección IPv4 pública de tu router. Si tu red tiene IPv6, cada dispositivo suele tener su propia dirección IPv6. Con datos móviles, tu teléfono usa en cambio la dirección del operador.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, septiembre de 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122: Requirements for Internet Hosts, Communication Layers (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291: IP Version 6 Addressing Architecture (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4632.html" rel="noopener">RFC 4632: Classless Inter-domain Routing (CIDR) (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3927.html" rel="noopener">RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737: IPv4 Address Blocks Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193: Unique Local IPv6 Unicast Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849: IPv6 Address Prefix Reserved for Documentation (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">IANA IPv4 Special-Purpose Address Registry</a></li><li><a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">IANA IPv6 Special-Purpose Address Registry</a></li><li><a href="https://www.nro.net/about/rirs/" rel="noopener">Number Resource Organization: los cinco registros regionales de internet</a></li><li><a href="https://www.arin.net/vault/announcements/20110203/" rel="noopener">ARIN: IANA IPv4 free pool depleted (3 de febrero de 2011)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft Learn: ipconfig</a></li><li><a href="https://man7.org/linux/man-pages/man8/ip-address.8.html" rel="noopener">Página del manual ip-address(8) (iproute2)</a></li></ul>
`,

  "public-vs-private-ip-address": `
<p>Una <strong>dirección IP pública</strong> es la dirección que ve el resto de internet y a la que responde. Tu proveedor de internet se la asigna a tu conexión, y con IPv4 la comparten todos los dispositivos de casa. Una <strong>dirección IP privada</strong> es la que tu router entrega a cada teléfono, portátil y televisor, tomada de rangos que solo funcionan dentro de una red local. Puedes ver tu dirección pública en nuestra herramienta <a href="/">Mi IP</a>; los ajustes de tu dispositivo muestran la privada.</p>
<p>En resumen:</p>
<ul>
<li>Las direcciones IPv4 privadas empiezan por 10., por 172.16. a 172.31. o por 192.168. Son los tres bloques reservados en el RFC 1918.</li>
<li>Se espera que los proveedores de internet filtren las direcciones privadas, así que millones de hogares pueden reutilizar las mismas sin que choquen.</li>
<li>Tu router traduce entre las dos (NAT), y por eso los sitios web solo ven la dirección pública.</li>
<li>Algunos otros rangos, como 100.64 a 100.127, 169.254 y 127, tampoco son públicos, aunque el RFC 1918 no los incluya.</li>
</ul>

<h2>¿Cuál es la diferencia entre una dirección IP pública y una privada?</h2>
<p>La diferencia está en dónde funciona la dirección. Una dirección pública es accesible desde todo internet y es única en un momento dado. Una dirección privada solo tiene sentido dentro de tu propia red, así que la misma puede existir en muchísimos otros hogares.</p>
<div class="tw"><table><tbody>
<tr><th>Pregunta</th><th>Dirección IP pública</th><th>Dirección IP privada</th></tr>
<tr><td>Quién la asigna</td><td>Tu proveedor de internet</td><td>Tu router (por DHCP), o tú, a mano</td></tr>
<tr><td>Dónde funciona</td><td>En todo internet</td><td>Solo en tu red local</td></tr>
<tr><td>¿Es única?</td><td>Sí, en un momento dado</td><td>Solo dentro de tu red</td></tr>
<tr><td>Quién la ve</td><td>Todos los sitios web y servicios a los que te conectas</td><td>Los dispositivos de la misma red</td></tr>
<tr><td>Ejemplo IPv4</td><td><code>8.8.8.8</code> (Google Public DNS)</td><td><code>192.168.1.23</code></td></tr>
<tr><td>Dónde encontrarla</td><td>Un <a href="/">comprobador de IP</a>, o la página de estado WAN de tu router</td><td>Los ajustes de red de tu dispositivo, <code>ipconfig</code> o <code>ifconfig</code></td></tr>
</tbody></table></div>
<p>La mayoría de los hogares tienen una dirección IPv4 pública y varias privadas. Si no sabes cuál de las dos estás mirando, <a href="/learn/what-is-my-ip-address">cuál es mi dirección IP</a> explica cuál se considera la tuya.</p>

<h2>Rangos de direcciones IP privadas</h2>
<p>Hay tres rangos IPv4 privados. Proceden del <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a>, publicado en 1996 con el título "Address Allocation for Private Internets", que los reserva para redes que no necesitan ser accesibles directamente desde internet:</p>
<div class="tw"><table><tbody>
<tr><th>Rango</th><th>CIDR</th><th>Direcciones</th><th>Equivalente en las antiguas clases (RFC 1918)</th></tr>
<tr><td class="mono">10.0.0.0 a 10.255.255.255</td><td>10.0.0.0/8</td><td>16.777.216</td><td>Una red de clase A</td></tr>
<tr><td class="mono">172.16.0.0 a 172.31.255.255</td><td>172.16.0.0/12</td><td>1.048.576</td><td>16 redes de clase B</td></tr>
<tr><td class="mono">192.168.0.0 a 192.168.255.255</td><td>192.168.0.0/16</td><td>65.536</td><td>256 redes de clase C</td></tr>
</tbody></table></div>
<p>El número de direcciones se deduce de la longitud del prefijo: un /8 deja 24 bits para los dispositivos, y por eso el RFC 1918 llama al primer rango el "bloque de 24 bits". Nuestra <a href="/learn/cidr-subnet-mask-explained">guía de CIDR y máscaras de subred</a> muestra cómo calcular el tamaño de cualquier rango, y la <a href="/subnet">Calculadora de subredes</a> lo hace por ti.</p>
<p>El RFC 1918 indica que los paquetes con direcciones privadas de origen o destino no deben reenviarse entre organizaciones, y que se espera que los proveedores de internet filtren las rutas hacia ellas. Eso es lo que hace segura la reutilización.</p>

<h3>¿Cómo es una dirección IP privada?</h3>
<p>Igual que cualquier otra dirección IPv4: cuatro números del 0 al 255 separados por puntos. Solo los primeros números la delatan. <code>192.168.0.10</code>, <code>192.168.1.23</code>, <code>10.0.0.5</code> y <code>172.20.4.17</code> son todas privadas. <code>172.32.0.1</code> y <code>172.15.0.1</code> no lo son, porque el rango 172 solo va de 172.16 a 172.31.</p>

<h2>Cómo saber si una dirección IP es pública o privada</h2>
<p>Lee el primer número o los dos primeros y compáralos con la tabla de abajo. Todos sus rangos aparecen marcados como "Globally Reachable: False" en el <a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">registro de direcciones IPv4 de uso especial de IANA</a>, lo que significa que los paquetes enviados a ellos no están pensados para reenviarse más allá de la red o del proveedor que los usa. Una dirección IPv4 que queda fuera de todos estos rangos suele ser pública. Por ejemplo, <code>8.8.8.8</code> y <code>1.1.1.1</code> son públicas, mientras que <code>10.0.0.5</code> y <code>192.168.1.23</code> no lo son.</p>
<div class="tw"><table><tbody>
<tr><th>Si la dirección empieza por</th><th>Es</th><th>¿Pública?</th></tr>
<tr><td class="mono">10.</td><td>Privada (RFC 1918)</td><td>No</td></tr>
<tr><td class="mono">172.16. a 172.31.</td><td>Privada (RFC 1918)</td><td>No</td></tr>
<tr><td class="mono">192.168.</td><td>Privada (RFC 1918)</td><td>No</td></tr>
<tr><td class="mono">100.64. a 100.127.</td><td>Espacio de direcciones compartido para <a href="/learn/what-is-cgnat">NAT de grado operador</a> (RFC 6598)</td><td>No</td></tr>
<tr><td class="mono">169.254.</td><td>Enlace local, <a href="/learn/what-is-a-169-254-ip-address">autoasignada cuando falla el DHCP</a> (RFC 3927)</td><td>No</td></tr>
<tr><td class="mono">127.</td><td>Loopback, el propio dispositivo (RFC 1122)</td><td>No</td></tr>
<tr><td class="mono">0.</td><td>"Esta red"</td><td>No</td></tr>
<tr><td class="mono">192.0.0.</td><td>Asignaciones de protocolo del IETF</td><td>No</td></tr>
<tr><td class="mono">192.0.2., 198.51.100., 203.0.113.</td><td>Ejemplos para documentación</td><td>No</td></tr>
<tr><td class="mono">198.18. o 198.19.</td><td>Pruebas de rendimiento (benchmarking)</td><td>No</td></tr>
<tr><td class="mono">224. a 239.</td><td>Multidifusión, para tráfico de uno a muchos en lugar de a un solo dispositivo (RFC 5771)</td><td>No</td></tr>
<tr><td class="mono">240. en adelante</td><td>Reservadas, además de 255.255.255.255 para difusión</td><td>No</td></tr>
<tr><td>Cualquier otra</td><td>Normalmente una dirección pública</td><td>Sí</td></tr>
</tbody></table></div>
<p>En IPv6, los primeros caracteres cumplen la misma función. Las direcciones que empiezan por <code>fe80:</code> son de enlace local, y las que empiezan por <code>fc</code> o <code>fd</code> son direcciones locales únicas, la versión IPv6 de una dirección privada. <code>::1</code> es la de loopback, y las que empiezan por <code>ff</code> son de multidifusión. IANA asigna las direcciones globales, el equivalente IPv6 de las públicas, dentro de <code>2000::/3</code>, así que empiezan por 2 o por 3. La única excepción habitual es <code>2001:db8::/32</code>, que el <a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">registro de direcciones IPv6 de uso especial de IANA</a> reserva para documentación.</p>
<p>Para comprobar una dirección sin leer tablas, pégala en nuestra <a href="/lookup">Consulta de IP</a>. Una dirección pública devuelve una ubicación y una red; una dirección privada, compartida o de loopback devuelve "Es una dirección privada o reservada".</p>

<h2>¿Cuál de mis direcciones IP es la pública?</h2>
<p>Tu dirección IP pública es la que te indica un sitio web externo, no la que aparece en los ajustes de tu dispositivo. Abre nuestra herramienta <a href="/">Mi IP</a>: la dirección IPv4 que muestra es la dirección pública que usa tu conexión, y cualquier dispositivo conectado al mismo Wi-Fi mostrará la misma. La dirección que aparece en los detalles del Wi-Fi de tu teléfono o tu equipo es la privada.</p>
<p>Tu router conoce las dos. Por ejemplo, su página de administración suele mostrar una dirección WAN o de internet (el lado público) y una dirección LAN (el lado privado), como 192.168.1.1 en la red que probamos más abajo. Si la dirección WAN está entre 100.64 y 100.127, tu proveedor usa <a href="/learn/what-is-cgnat">NAT de grado operador</a>. Si es una dirección privada como 192.168.x.x, hay otro router delante del tuyo, a menudo el módem del proveedor, o tu proveedor usa NAT de grado operador con direcciones privadas. En ambos casos, los sitios web ven una dirección distinta de la que aparece en tu WAN. Nuestras guías explican cómo <a href="/learn/find-router-ip-address">abrir la página de tu router</a> y cómo <a href="/learn/how-to-find-your-ip-address">encontrar cada dirección en cualquier dispositivo</a>.</p>

<h2>Ejemplo: lo que muestra una conexión doméstica</h2>
<p>Hicimos estas comprobaciones el 8 de noviembre de 2026 en un Mac (macOS 26.7.1) conectado por Wi-Fi a un router doméstico. Las direcciones aparecen ocultas en parte.</p>
<ul>
<li><code>ifconfig en0</code> mostró una dirección privada, <code>192.168.x.x</code> con máscara de red <code>0xffffff00</code> (un /24), y una dirección IPv6 que empezaba por <code>fe80::</code>. No había ninguna dirección IPv6 global, así que esta conexión llega a internet solo por IPv4.</li>
<li><code>route -n get default</code> devolvió la dirección privada del router, <code>192.168.1.1</code>.</li>
<li><code>curl -4 https://ipcomet.com/api/ip</code> devolvió la dirección pública, que empieza por 103. Es la única dirección que ven los sitios web.</li>
<li><code>traceroute -n 1.1.1.1</code> mostró que el segundo salto respondía desde <code>100.64.x.x</code> y el cuarto desde una dirección <code>192.168.x.x</code>. Los proveedores también usan direcciones compartidas y privadas dentro de sus propias redes, así que ver una en un traceroute no significa que tu dirección pública sea privada.</li>
<li>Nuestra API de consulta respondió a 192.168.1.1, 10.0.0.1, 172.20.0.1, 100.64.0.1 y 169.254.1.1 con "That is a private or reserved address, so it has no public location" (es una dirección privada o reservada, así que no tiene ubicación pública), y devolvió una ubicación y una red para 8.8.8.8 y 1.1.1.1.</li>
</ul>

<h2>¿Cómo funcionan juntas las direcciones IP públicas y privadas?</h2>
<p>La <strong>traducción de direcciones de red (NAT)</strong> es la forma en que tu router permite que muchas direcciones privadas compartan una sola dirección pública. El <a href="https://www.rfc-editor.org/rfc/rfc3022.html" rel="noopener">RFC 3022</a> describe la variante más habitual, Network Address Port Translation (traducción de direcciones y puertos de red), como la traducción de muchas direcciones y sus puertos TCP y UDP a una sola dirección y sus puertos. Cuando tu portátil pide una página web, el router cambia la dirección privada del portátil por la pública, anota qué dispositivo la pidió y le envía la respuesta.</p>
<p>El tráfico que llega desde internet sin un registro que coincida no tiene adónde ir, así que el router lo descarta. Las <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">directrices de seguridad de IPv6 del NIST</a> describen el mismo límite: la NAT no permite iniciar sesiones desde equipos con direcciones globales hacia equipos con direcciones privadas. Por eso no puedes acceder desde fuera a una cámara o a un servidor de juegos de casa hasta que configuras la <a href="/learn/what-is-port-forwarding">redirección de puertos</a>, y con NAT de grado operador ni siquiera eso funciona por sí solo. Nuestra <a href="/learn/what-is-nat">guía sobre NAT</a> explica los detalles.</p>

<h2>¿Y qué pasa con IPv6?</h2>
<p>IPv6 tiene direcciones suficientes para que cada dispositivo tenga una global propia. La <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">publicación especial 800-119 del NIST</a>, su guía de 2010 para desplegar IPv6 de forma segura, dice que esto hace innecesaria la NAT y que las direcciones locales únicas sustituyeron a las antiguas direcciones de sitio local (site-local). En una red doméstica, el cortafuegos del router decide qué tráfico entrante pasa. IPv6 sigue teniendo rangos solo locales. Las direcciones locales únicas usan <code>fc00::/7</code>, y el <a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193</a> dice que no se espera que sean enrutables en internet a escala global. Como el RFC 4193 pone a 1 el bit "L" en los prefijos asignados localmente, las que encuentras en la práctica empiezan por <code>fd</code>. Las direcciones de enlace local (<code>fe80::/10</code>) solo funcionan en un enlace, y el <a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291</a> dice que los routers no deben reenviarlas. Consulta <a href="/learn/what-is-ipv6">qué es IPv6</a> e <a href="/learn/ipv4-vs-ipv6">IPv4 frente a IPv6</a>.</p>

<h2>¿Por qué importa la diferencia?</h2>
<ul>
<li>Para acceder desde fuera a un dispositivo de casa, tienes que redirigir un puerto de la dirección pública a la dirección privada de ese dispositivo.</li>
<li>Los sitios web solo ven tu dirección pública. Las direcciones privadas que hay detrás no son visibles directamente para ellos.</li>
<li>Una dirección privada en tu dispositivo es normal. Una dirección 169.254 significa que el dispositivo no obtuvo una del router, y una dirección 100.64 en la WAN de tu router significa que compartes una dirección pública con otros clientes.</li>
<li>Las listas de bloqueo, los límites de solicitudes y las consultas de ubicación funcionan sobre la dirección pública, así que afectan a todos los de casa a la vez. Nuestra <a href="/learn/is-my-ip-address-blacklisted">guía sobre listas de bloqueo</a> explica cómo comprobar la tuya.</li>
</ul>
<p>Para ver cómo encajan ambos tipos con los demás tipos de direcciones, consulta <a href="/learn/what-is-an-ip-address">qué es una dirección IP</a>.</p>

<h2>Preguntas frecuentes</h2>
<h3>¿192.168.1.1 es una dirección IP pública o privada?</h3>
<p>Privada. Todo lo que va de 192.168.0.0 a 192.168.255.255 está en el rango privado del RFC 1918, y 192.168.1.1 era la dirección local del router en la red doméstica que probamos.</p>
<h3>¿100.64.x.x es una dirección IP privada?</h3>
<p>No en el sentido del RFC 1918, pero tampoco es pública. El RFC 6598 reserva 100.64.0.0/10 como espacio de direcciones compartido para los proveedores que usan NAT de grado operador, y dice que los paquetes con estas direcciones no deben reenviarse más allá de los límites de cada proveedor.</p>
<h3>¿Dos dispositivos pueden tener la misma dirección IP privada?</h3>
<p>Sí, siempre que estén en redes distintas. Tu portátil y el de un vecino pueden tener los dos 192.168.1.23. En la misma red, cada dispositivo necesita su propia dirección, y por eso el router entrega una distinta a cada uno.</p>
<h3>¿Es seguro compartir mi dirección IP privada?</h3>
<p>Por lo general, sí. Los paquetes dirigidos a ella desde internet no están pensados para reenviarse, y la misma dirección existe en muchos otros hogares, así que por sí sola no te identifica ni permite que alguien se conecte contigo. Tu dirección pública dice más: consulta <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a></p>
<h3>¿Todos mis dispositivos comparten una dirección IP pública?</h3>
<p>En la misma red doméstica y con IPv4, sí, porque el router traduce la dirección privada de cada dispositivo a su única dirección pública. Con IPv6, cada dispositivo suele tener su propia dirección global. Un teléfono con datos móviles usa en cambio la dirección del operador.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3927.html" rel="noopener">RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122: Requirements for Internet Hosts, direcciones de loopback (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">IANA IPv4 Special-Purpose Address Registry</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6890.html" rel="noopener">RFC 6890: Special-Purpose IP Address Registries (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">IANA IPv6 Special-Purpose Address Registry</a></li><li><a href="https://www.iana.org/assignments/ipv6-unicast-address-assignments" rel="noopener">IANA IPv6 Global Unicast Address Assignments</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193: Unique Local IPv6 Unicast Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291: IP Version 6 Addressing Architecture (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5771.html" rel="noopener">RFC 5771: IANA Guidelines for IPv4 Multicast Address Assignments (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3022.html" rel="noopener">RFC 3022: Traditional IP Network Address Translator (IETF)</a></li><li><a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">NIST SP 800-119: Guidelines for the Secure Deployment of IPv6 (PDF)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft Learn: ipconfig</a></li><li><a href="https://support.apple.com/guide/mac-help/change-tcpip-settings-on-mac-mh14129/mac" rel="noopener">Soporte técnico de Apple: Change TCP/IP settings on Mac</a></li></ul>
`,

  "what-is-my-ip-address": `
<p><strong>Tu dirección IP</strong> es el número público que usa tu conexión a internet cuando se comunica con sitios web y aplicaciones. Te la asigna tu proveedor de internet, todos los sitios que visitas la ven, y puedes <a href="/">comprobar cuál es tu dirección IP</a> en la parte superior de la página de inicio de ipcomet en más o menos un segundo.</p>
<p>La respuesta corta se vuelve más interesante cuando te das cuenta de que la mayoría de las personas tienen más de una dirección. Tu router tiene una pública, tu teléfono o tu portátil tiene una privada dentro de tu red doméstica, y muchas conexiones tienen hoy una dirección IPv6 además de una IPv4. Esta guía explica cuál de ellas cuenta como "mi IP", por qué distintas herramientas pueden no coincidir y cómo comprobar cada una.</p>

<h2>¿Qué dirección IP es "mi IP"?</h2>
<p>Cuando alguien pregunta "¿cuál es mi dirección IP?", casi siempre se refiere a la dirección pública que ven los sitios web. Las demás direcciones importan para configurar una red doméstica o resolver un problema, pero nunca salen de tu red local.</p>
<div class="tw"><table><tbody>
<tr><th>Dirección</th><th>Ejemplo</th><th>Quién la ve</th><th>Dónde encontrarla</th></tr>
<tr><td>IPv4 pública</td><td class="mono">203.0.113.42</td><td>Todos los sitios web y aplicaciones que usas</td><td>El número grande de la <a href="/">página de inicio de ipcomet</a></td></tr>
<tr><td>IPv6 pública</td><td class="mono">2001:db8:4f2a::1c</td><td>Los sitios web a los que llegas por IPv6</td><td>La línea IPv6 que aparece debajo, en la misma página</td></tr>
<tr><td>IPv4 privada (local)</td><td class="mono">192.168.1.23</td><td>Solo los dispositivos de tu red doméstica o de oficina</td><td>Los ajustes de red de tu dispositivo</td></tr>
<tr><td>IPv6 de enlace local</td><td class="mono">fe80::1c</td><td>Solo el segmento de red local</td><td>Los ajustes de red de tu dispositivo</td></tr>
</tbody></table></div>
<p>Las direcciones de ejemplo de esta guía proceden de rangos reservados para documentación (el <a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737</a> para IPv4 y el <a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849</a> para IPv6), así que no pertenecen a nadie. Para profundizar en la diferencia entre la primera y la tercera fila, lee <a href="/learn/public-vs-private-ip-address">direcciones IP públicas y privadas</a>.</p>

<h2>¿Cuál es mi dirección IP pública?</h2>
<p>Tu dirección IP pública es la que tu proveedor de internet asigna a tu conexión. En casa pertenece a tu router, y todos los teléfonos, portátiles y televisores que hay detrás de ese router la comparten. El router lleva la cuenta de qué dispositivo pidió qué, una tarea llamada <a href="/learn/what-is-nat">traducción de direcciones de red (NAT)</a>, así que un sitio web solo ve la dirección pública del router.</p>
<p>Con datos móviles, la dirección pública pertenece a la red de tu proveedor y no solo a tu teléfono, y suele cambiar cuando pasas del Wi-Fi a los datos móviles o al revés. Por eso la IP de tu teléfono puede parecer completamente distinta de la de tu equipo de casa, aunque los dos estén en la misma habitación.</p>
<p>Algunos proveedores van un paso más allá y comparten una sola dirección IPv4 pública entre muchos clientes. Si la dirección WAN de tu propio router está entre 100.64.0.0 y 100.127.255.255, el bloque 100.64.0.0/10 que el <a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598</a> reserva para la NAT de grado operador, la dirección que ven los sitios web no es solo tuya. Nuestra guía sobre <a href="/learn/what-is-cgnat">CGNAT</a> explica cómo saberlo y qué deja de funcionar.</p>

<h2>¿Cuál es mi dirección IPv4?</h2>
<p>Tu dirección IPv4 es la conocida serie de cuatro números separados por puntos, cada uno entre 0 y 255. Las direcciones IPv4 tienen 32 bits, como define el <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a>, la especificación original del Internet Protocol de 1981, lo que permite unos 4300 millones de direcciones en total. Ese límite es el motivo por el que las redes domésticas comparten una sola dirección pública y por el que los proveedores usan NAT de grado operador.</p>
<p>ipcomet muestra tu dirección IPv4 pública como número principal, aunque tu navegador se haya conectado por IPv6. IPv4 sigue siendo la dirección que los juegos, las herramientas de acceso remoto y los equipos de soporte le piden a la mayoría de la gente. Tu dirección IPv6 aparece en la línea de debajo.</p>

<h2>¿Cuál es mi dirección IPv6?</h2>
<p>Tu dirección IPv6 es la más larga, escrita en grupos de letras y números separados por dos puntos. Según el <a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200</a>, las direcciones IPv6 tienen 128 bits, suficientes para que cada dispositivo tenga su propia dirección pública sin compartirla. Si la línea IPv6 de la página de inicio indica que no se detectó, tu proveedor o tu red todavía no ofrece IPv6, algo que sigue siendo habitual y que no hace falta arreglar.</p>
<p>Hay dos cosas que hacen que las direcciones IPv6 parezcan inestables:</p>
<ul>
<li><strong>Direcciones temporales.</strong> La mayoría de los teléfonos y equipos crean direcciones IPv6 temporales aleatorias para las conexiones salientes y las van sustituyendo por otras, así que los sitios no pueden seguir una misma dirección durante mucho tiempo. El <a href="https://www.rfc-editor.org/rfc/rfc8981.html" rel="noopener">RFC 8981</a> fija como valores predeterminados un día hasta que se prefiere una nueva y dos días hasta que la antigua deja de funcionar.</li>
<li><strong>IPv6 se prueba primero.</strong> Cuando un sitio admite las dos versiones, los navegadores y los sistemas operativos suelen preferir IPv6 y recurren a IPv4 si va lento. El <a href="https://www.rfc-editor.org/rfc/rfc8305.html" rel="noopener">RFC 8305</a>, el método "Happy Eyeballs", parte de esta preferencia y recomienda esperar unos 250 milisegundos antes de probar la otra versión.</li>
</ul>
<p>Por eso, un sitio que muestra una sola dirección puede enseñarte tu dirección IPv6 en una visita y tu dirección IPv4 en otra. Nuestra guía sobre <a href="/learn/what-is-ipv6">IPv6</a> explica en detalle el formato y los tipos de direcciones.</p>

<h2>¿Cuál es mi dirección IP privada?</h2>
<p>Tu dirección IP privada identifica tu dispositivo dentro de tu propia red, y los sitios web nunca la ven. El <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a> reserva tres bloques para este uso: de 10.0.0.0 a 10.255.255.255, de 172.16.0.0 a 172.31.255.255 y de 192.168.0.0 a 192.168.255.255. La mayoría de los routers domésticos asignan direcciones que empiezan por 192.168 o por 10.</p>
<p>Necesitas la dirección privada para configurar la redirección de puertos, conectarte a una impresora o acceder a otro equipo de casa. Las formas más rápidas de verla:</p>
<ul>
<li>Windows: abre el Símbolo del sistema y ejecuta <code>ipconfig</code>, y luego lee la línea Dirección IPv4.</li>
<li>Mac: ejecuta <code>ipconfig getifaddr en0</code> en Terminal para ver la del Wi-Fi.</li>
<li>Linux: ejecuta <code>ip addr</code> y mira la línea <code>inet</code> de tu conexión activa.</li>
</ul>
<p>Los teléfonos la muestran en los detalles de la red Wi-Fi a la que estás conectado. Nuestra guía sobre <a href="/learn/how-to-find-your-ip-address">cómo encontrar tu dirección IP</a> tiene los pasos para cada dispositivo, y <a href="/learn/find-router-ip-address">cómo encontrar la dirección IP de tu router</a> explica la dirección de la puerta de enlace.</p>

<h2>¿Qué más muestra una comprobación de IP?</h2>
<p>Un comprobador de IP muestra algo más que el número. La <a href="/">página de inicio de ipcomet</a> también indica la zona de la que parece venir la dirección, la red a la que pertenece y un nombre de DNS inverso. Cada dato se calcula para la petición que tu navegador acaba de hacer, y no se guarda nada. Así de fiable es cada uno:</p>
<div class="tw"><table><tbody>
<tr><th>Campo</th><th>Qué te dice</th><th>Fiabilidad</th></tr>
<tr><td>Ciudad, país, código postal y coordenadas</td><td>Dónde sitúa una base de datos de geolocalización tu bloque de direcciones</td><td>El país suele ser correcto; la ciudad suele ser el nodo más cercano de tu proveedor</td></tr>
<tr><td>Zona horaria</td><td>Un nombre de zona como Europe/Madrid, de la <a href="https://www.iana.org/time-zones" rel="noopener">base de datos de zonas horarias de la IANA</a></td><td>Correcta siempre que lo sean el país y la región</td></tr>
<tr><td>ISP</td><td>La organización que tiene el bloque de direcciones</td><td>Fiable</td></tr>
<tr><td>ASN</td><td>El número de la red que enruta la dirección</td><td>Fiable</td></tr>
<tr><td>Tipo de red</td><td>Nuestra estimación: proveedor residencial o móvil, empresa de hosting o centro de datos, o VPN</td><td>Una pista sólida, no una prueba</td></tr>
<tr><td>Nombre de host</td><td>El nombre de DNS inverso que tu proveedor asignó a la dirección</td><td>Exacto, y vacío en muchas conexiones domésticas</td></tr>
</tbody></table></div>
<p>La ubicación procede de bases de datos que asocian bloques de direcciones con lugares, no del GPS ni de tu dispositivo. Los bloques de direcciones se registran a nombre de organizaciones de un país concreto, así que el país suele ser correcto. La ciudad suele ser aquella por la que tu proveedor encamina el tráfico, y con datos móviles puede estar a cientos de kilómetros. El código postal y las coordenadas marcan un punto para toda la zona, no tu casa. Las redes pueden publicar dónde se usan sus direcciones en un geofeed, un formato definido en el <a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805</a>, y los proveedores de bases de datos pueden usarlo para corregir sus datos.</p>
<p>La línea del ISP indica quién tiene el bloque de direcciones. En casa es tu proveedor de internet, pero con una VPN, en una red de empresa o en un servidor en la nube es el operador de esa red, y por eso quienes usan una VPN suelen ver aquí una empresa de hosting. El ASN es el número de sistema autónomo de esa red: el <a href="https://www.rfc-editor.org/rfc/rfc1930.html" rel="noopener">RFC 1930</a> define un sistema autónomo como un grupo conectado de prefijos IP gestionado por uno o varios operadores de red con una única política de enrutamiento. Un ASN puede abarcar millones de clientes, así que identifica a tu proveedor, no a ti. La <a href="/asn-lookup">consulta de ASN</a> muestra quién tiene cualquier número de AS, y <a href="/learn/what-is-my-isp">cuál es mi ISP</a> trata el lado del proveedor.</p>
<p>El tipo de red se basa en quién es el dueño del bloque de direcciones y en pistas de su nombre de host. Algunos sitios puntúan a los visitantes según este dato, que es uno de los motivos por los que una VPN puede provocar comprobaciones adicionales, y la <a href="/reputation">comprobación de reputación de IP</a> añade una prueba contra listas de bloqueo públicas. El nombre de host es el registro de DNS inverso (PTR) de tu dirección. Muchas conexiones domésticas no tienen ninguno, y es normal. Nuestra guía sobre el <a href="/learn/what-is-reverse-dns">DNS inverso</a> explica por qué lo comprueban los servidores de correo.</p>

<h2>¿Por qué distintos sitios muestran una dirección IP diferente?</h2>
<p>Dos comprobadores de IP pueden acertar los dos y aun así no coincidir. Estos son los motivos habituales, en el orden en que los revisaríamos:</p>
<div class="tw"><table><tbody>
<tr><th>Lo que ves</th><th>Motivo probable</th><th>Qué hacer</th></tr>
<tr><td>Un sitio muestra IPv4 y otro muestra IPv6</td><td>Tu conexión tiene las dos, y cada sitio se conectó por una distinta</td><td>Compara las líneas IPv4 e IPv6 de la <a href="/">página de inicio</a></td></tr>
<tr><td>La dirección cambió desde ayer</td><td>Tu proveedor asigna una dirección dinámica, o tu dirección IPv6 temporal se renovó</td><td>Lee <a href="/learn/why-does-my-ip-address-change">por qué cambia tu dirección IP</a></td></tr>
<tr><td>La dirección de una VPN en un sitio y la tuya real en otro</td><td>La VPN está desactivada en un navegador, o una extensión del navegador solo pasa algunas pestañas por un proxy</td><td>Ejecuta el <a href="/webrtc">Test de fugas WebRTC</a> y consulta <a href="/learn/is-my-vpn-working">¿funciona mi VPN?</a></td></tr>
<tr><td>El teléfono y el portátil muestran direcciones distintas</td><td>Uno usa datos móviles y el otro, Wi-Fi</td><td>Conecta los dos a la misma red y vuelve a comprobarlo</td></tr>
<tr><td>La dirección WAN de tu router no coincide con la que indica el sitio web</td><td>Tu proveedor usa NAT de grado operador</td><td>Lee <a href="/learn/what-is-cgnat">qué es CGNAT</a></td></tr>
<tr><td>Cada comprobador, o cada vez que recargas, muestra una dirección IPv4 distinta</td><td>Tu router reparte el tráfico entre más de una línea de internet (balanceo de carga o conmutación por error), o tu operador móvil hace salir cada conexión desde una dirección compartida distinta</td><td>No hay nada que arreglar: cada una es una dirección pública real de tu conexión. La <a href="/">página de inicio</a> lo indica cuando ve dos</td></tr>
</tbody></table></div>
<p>La ubicación que aparece junto a tu dirección también puede parecer incorrecta, porque procede de una base de datos de bloques de direcciones y no del GPS. Nuestra guía sobre <a href="/learn/why-is-my-ip-location-wrong">por qué la ubicación de tu IP es incorrecta</a> explica por qué a menudo apunta al nodo más cercano de tu proveedor.</p>

<h2>¿Cómo veo mi dirección IP desde la terminal?</h2>
<p>Pide la página de inicio de ipcomet con curl por HTTPS y te responderá con tu dirección pública en una sola línea de texto:</p>
<pre><code>curl https://ipcomet.com</code></pre>
<p>Lo ejecutamos el 30 de octubre de 2026 y nos devolvió la dirección y nada más. Añade <code>-4</code> o <code>-6</code> después de <code>curl</code> para pedir una versión concreta. Incluye <code>https://</code>: una simple solicitud <code>http://</code> se redirige, y curl muestra la página de redirección a menos que añadas <code>-L</code>. Para scripts, <code>https://ipcomet.com/api/ip</code> siempre devuelve texto sin formato. La <a href="/developers">página de la API de IP gratuita</a> enumera todos los endpoints, y nuestra guía para <a href="/learn/get-public-ip-address-command-line">obtener tu IP pública desde la línea de comandos</a> cubre CMD, PowerShell y Terminal.</p>

<h2>¿Es un problema que los sitios web vean mi dirección IP?</h2>
<p>Para la mayoría de las personas, no. Tu dirección pública muestra más o menos dónde te conecta tu proveedor, a menudo tu ciudad o región, y qué proveedor usas. No muestra tu nombre, la dirección de tu casa ni tu historial de navegación. Solo tu proveedor puede vincular una dirección con la cuenta de un cliente, y normalmente solo lo hace ante requerimientos legales.</p>
<p>Si quieres ocultar tu dirección a los sitios que visitas, una VPN o un proxy la sustituye por la suya. Lee <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a> para conocer los límites, y <a href="/learn/how-to-hide-your-ip-address">cómo ocultar tu dirección IP</a> para ver las opciones.</p>

<h2>Preguntas frecuentes</h2>
<h3>¿Mi dirección IP es la misma que mi dirección Wi-Fi?</h3>
<p>No exactamente. Tu dispositivo tiene una dirección privada en tu red Wi-Fi, como 192.168.1.23, y el router tiene la dirección pública que ven los sitios web. Cuando se dice "mi IP", normalmente se habla de la pública.</p>
<h3>¿Todos los dispositivos de mi casa tienen la misma dirección IP?</h3>
<p>Comparten una sola dirección IPv4 pública a través del router, así que los sitios web ven la misma dirección para todos. Aun así, cada dispositivo tiene su propia dirección privada, y con IPv6 cada uno suele tener también su propia dirección pública.</p>
<h3>¿Dos personas pueden tener la misma dirección IP?</h3>
<p>Sí. Todos los que están en la misma red doméstica comparten una dirección IPv4 pública, y los proveedores que usan NAT de grado operador comparten una dirección entre muchos clientes a la vez.</p>
<h3>¿Cuál es mi dirección IP en el teléfono?</h3>
<p>Abre la <a href="/">página de inicio de ipcomet</a> en el navegador de tu teléfono. Con Wi-Fi verás la dirección pública de tu router, y con datos móviles verás la de tu operador.</p>
<h3>¿Cambia mi dirección IP?</h3>
<p>La mayoría de las conexiones domésticas y móviles reciben direcciones dinámicas que pueden cambiar tras reiniciar el router, al volver a conectarte o al vencer un plazo de concesión establecido. Las direcciones IPv6 temporales también se renuevan solas. Una dirección fija suele ser una opción de pago de tu proveedor.</p>
<h3>¿La ubicación de mi IP es mi ubicación real?</h3>
<p>No. Es una estimación de la zona a la que pertenece tu bloque de direcciones, a menudo la ciudad donde tu proveedor te conecta. El código postal y las coordenadas son un punto de esa zona, no tu casa.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8981.html" rel="noopener">RFC 8981: Temporary Address Extensions for Stateless Address Autoconfiguration in IPv6 (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8305.html" rel="noopener">RFC 8305: Happy Eyeballs Version 2 (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737: IPv4 Address Blocks Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849: IPv6 Address Prefix Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805: A Format for Self-Published IP Geolocation Feeds (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1930.html" rel="noopener">RFC 1930: Guidelines for creation, selection, and registration of an Autonomous System (IETF)</a></li><li><a href="https://www.iana.org/time-zones" rel="noopener">IANA: Time Zone Database</a></li></ul>
`,

  "can-someone-track-you-by-ip-address": `
<p>Respuesta corta: alguien puede saber más o menos dónde estás y quién es tu proveedor de internet, pero no puede averiguar tu nombre ni la dirección de tu casa solo con tu dirección IP. Esto es lo que es posible y lo que no.</p>

<h2>¿Qué revela tu dirección IP?</h2>
<ul>
<li><strong>Tu proveedor de internet</strong> y la red a la que pertenece.</li>
<li><strong>Tu ubicación aproximada</strong>, normalmente el país y, a menudo, la ciudad o la región. La precisión varía, y con frecuencia apunta al nodo regional de tu proveedor en lugar de a tu casa. Consulta <a href="/learn/why-is-my-ip-location-wrong">por qué una dirección IP muestra una ubicación incorrecta</a> para conocer las causas.</li>
<li><strong>Tu tipo de conexión</strong>, como residencial, móvil o de centro de datos.</li>
</ul>
<p>Puedes ver exactamente lo que ven los demás si buscas tu propia dirección en nuestra <a href="/lookup">Consulta de IP</a>. Nuestra guía sobre <a href="/learn/what-is-my-ip-address">qué muestra un resultado de "mi IP"</a> explica cada campo, desde la ubicación y el ISP hasta el ASN, y hasta qué punto puedes fiarte del resultado.</p>

<h2>¿Qué no revela tu dirección IP?</h2>
<ul>
<li>Tu nombre, tu correo electrónico o tu número de teléfono.</li>
<li>Tu dirección postal.</li>
<li>Los sitios web que visitas o el contenido de tu tráfico.</li>
</ul>
<p>Solo tu proveedor de internet sabe qué cliente tenía una dirección concreta en un momento concreto, y entrega esa información a las autoridades mediante el procedimiento legal correspondiente, no al público.</p>

<h2>¿Cómo consigue la gente tu dirección IP?</h2>
<p>Cualquier sitio web, servidor o equipo par (peer) al que te conectes ve tu dirección. Algunas formas habituales de obtenerla son que visites un sitio, que entres en la sala de un juego o en un chat de voz, que uses el intercambio de archivos entre pares (P2P) o que hagas clic en un enlace a una página que controla otra persona. Normalmente, el correo electrónico no expone tu dirección al destinatario si usas un gran proveedor de correo web, pero <a href="/learn/find-ip-address-from-email">algunos sistemas de correo la incluyen en las cabeceras del mensaje</a>.</p>

<h2>¿Qué puede hacer alguien con tu dirección IP?</h2>
<ul>
<li><strong>Saturar tu conexión</strong> con tráfico (un ataque de denegación de servicio), algo que se ve sobre todo en disputas de juegos en línea.</li>
<li><strong>Buscar puertos abiertos</strong> y servicios expuestos, como el escritorio remoto o las cámaras.</li>
<li><strong>Geolocalizarte de forma aproximada</strong>, o bloquearte el acceso a un servicio.</li>
</ul>
<p>Tener tu dirección no le permite a nadie leer tus archivos ni tomar el control de tu equipo. Para eso hace falta un punto débil, como un servicio expuesto o un ataque de phishing que haya tenido éxito.</p>

<h2>Cómo protegerte</h2>
<ol>
<li>Oculta tu dirección a los sitios que visitas con una VPN de confianza o con otro método de <a href="/learn/how-to-hide-your-ip-address">cómo ocultar tu dirección IP</a>.</li>
<li>Mantén actualizados el firmware del router y tus dispositivos, y no expongas servicios que no necesitas. Comprueba qué está abierto con nuestro <a href="/port">Comprobador de puertos</a>.</li>
<li>No hagas clic en enlaces de desconocidos, sobre todo en juegos y chats.</li>
<li>Si están atacando tu dirección, pide a tu proveedor que te la <a href="/learn/how-to-change-your-ip-address">cambie</a>.</li>
<li>Comprueba si hay <a href="/learn/webrtc-leak-explained">fugas de WebRTC</a>, que pueden exponer tu dirección real aunque uses una VPN.</li>
</ol>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805: A Format for Self-Published IP Geolocation Feeds (IETF)</a></li><li><a href="https://coveryourtracks.eff.org/" rel="noopener">EFF: Cover Your Tracks (prueba de huella digital del navegador)</a></li></ul>
`,

  "how-to-hide-your-ip-address": `
<p>Para ocultar tu dirección IP, envía tu tráfico a través de otro equipo para que los sitios web vean la dirección de ese equipo en lugar de la tuya. Una VPN lo hace para todas las apps de un dispositivo. Tor Browser y Relay privado de iCloud lo hacen para la navegación, un proxy lo hace para una sola app, y otra red te da una dirección distinta mientras sigas conectado a ella. El modo incógnito, borrar las cookies y reiniciar el router no la ocultan.</p>
<ul>
<li>Para todo el dispositivo, usa una VPN de confianza y activa su kill switch o su opción de conexión siempre activa, para que las apps no puedan salir por fuera del túnel si este se cae.</li>
<li>Solo para navegar, usa Tor Browser, o Relay privado en Safari si pagas iCloud+.</li>
<li>Para una sola app o una prueba puntual, configura un proxy en esa app.</li>
<li>No puedes bloquear ni cifrar la dirección en sí. Cada paquete necesita una dirección de retorno, así que ocultar la tuya significa tomar prestada la de otro.</li>
</ul>

<h2>Ocultar tu dirección IP frente a cambiarla</h2>
<p>Son cosas distintas. <strong>Cambiar tu IP</strong> significa que tu proveedor te asigna una dirección nueva, que sigue vinculada a tu proveedor y a tu región. <strong>Ocultar tu IP</strong> significa que tu tráfico sale a internet desde la dirección de otro, así que los sitios nunca ven la tuya. Si solo quieres una dirección nueva de tu proveedor, lee <a href="/learn/how-to-change-your-ip-address">cómo cambiar tu dirección IP</a>. Si quieres lo contrario, una dirección que deje de cambiar, necesitas una IP estática de tu proveedor, como se explica en <a href="/learn/static-vs-dynamic-ip-address">direcciones IP estáticas y dinámicas</a>.</p>

<h2>Los cinco métodos de un vistazo</h2>
<div class="tw"><table><tbody>
<tr><th>Método</th><th>Oculta la IP a los sitios</th><th>Cifra el tráfico</th><th>Qué cubre</th></tr>
<tr><td><strong>VPN</strong></td><td>Sí</td><td>Sí</td><td>Todas las apps del dispositivo</td></tr>
<tr><td><strong>Tor Browser</strong></td><td>Sí</td><td>Sí, en capas</td><td>Solo Tor Browser</td></tr>
<tr><td><strong>Proxy</strong></td><td>Sí</td><td>Normalmente no</td><td>Una app o un navegador</td></tr>
<tr><td><strong>Relay privado de iCloud</strong></td><td>Sí</td><td>Sí</td><td>Safari, las consultas DNS y parte del tráfico de las apps</td></tr>
<tr><td><strong>Otra red</strong></td><td>La cambia por la dirección de esa red</td><td>No</td><td>Todo el dispositivo</td></tr>
</tbody></table></div>

<h2>¿Se puede bloquear o cifrar tu dirección IP?</h2>
<p>No. Tu dirección va en el campo de dirección de origen de cada paquete que envías. El <a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200</a> define ese campo en IPv6 como la dirección del originador del paquete, y la cabecera IPv4 del <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a> tiene el mismo campo. El servidor envía su respuesta a esa dirección. Una solicitud sin una dirección de origen utilizable no recibe respuesta, así que no hay nada que bloquear por tu parte.</p>
<p>Lo que se suele llamar cifrar una dirección IP es, en realidad, crear un túnel. Una VPN cifra todo tu paquete original, direcciones originales incluidas, y lo mete dentro de un paquete nuevo que viaja desde ti hasta el servidor VPN. El estándar IPsec, el <a href="https://www.rfc-editor.org/rfc/rfc4301.html" rel="noopener">RFC 4301</a>, describe este modo túnel como una cabecera IP externa con el origen y el destino del túnel, y una cabecera interna con el origen y el destino reales. El sitio web solo ve paquetes que salen del servidor VPN, con la dirección del servidor. Tu proveedor de internet sigue viendo que tu dirección real se comunica con el servidor VPN, porque el paquete externo tiene que llegar hasta allí.</p>

<h2>1. Usa una VPN</h2>
<p>Una red privada virtual envía todo tu tráfico por un túnel cifrado hasta un servidor gestionado por la empresa de la VPN. Los sitios web ven la dirección del servidor, y tu proveedor de internet ve tu conexión con el servidor VPN, pero no los sitios que van dentro de ella. Para la mayoría de la gente es la opción más práctica, porque cubre todas las apps y funciona con cualquier navegador.</p>
<p>El problema es la confianza. La Comisión Federal de Comercio de Estados Unidos <a href="https://web.archive.org/web/20260926112952/https://www.ftc.gov/business-guidance/blog/2018/02/market-vpn-app" rel="noopener">señala</a> que una app de VPN obtiene permiso para interceptar todo tu tráfico de internet, y que traslada la confianza de tu red al proveedor de la VPN. Elige con cuidado:</p>
<ul>
<li>Busca una auditoría de seguridad independiente y una política clara de no guardar registros.</li>
<li>Asegúrate de que tenga un kill switch, que corta tu conexión si el túnel se cae, y protección contra fugas de WebRTC, DNS e IPv6.</li>
<li>Lee la política de privacidad, sea gratuita o de pago, para ver qué guarda la empresa y con quién lo comparte.</li>
</ul>

<h2>2. Usa Tor Browser</h2>
<p>Tor envía el tráfico de tu navegador a través de tres repetidores gestionados por voluntarios: uno de guarda, uno intermedio y uno de salida (<a href="https://community.torproject.org/relay/types-of-relays/" rel="noopener">Tor Project: tipos de repetidores</a>). Ningún repetidor sabe a la vez quién eres y adónde vas, y el sitio web ve la dirección del repetidor de salida en lugar de la tuya. Tor es gratuito y, de los cinco métodos, es el que da más anonimato al navegar, pero solo para el tráfico que pasa por Tor Browser. Es lento, no sirve para streaming ni para descargas grandes, y <a href="https://support.torproject.org/tor-browser/general/website-blocking-tor-exits/" rel="noopener">algunos sitios web bloquean a los usuarios de Tor</a> porque no pueden distinguirlos del tráfico automatizado. Puedes ver cómo ve el resto de internet una dirección de Tor con nuestra <a href="/reputation">comprobación de reputación de IP</a>.</p>

<h2>3. Usa un proxy</h2>
<p>Un proxy reenvía las solicitudes de una app o un navegador a través de otro servidor. Es sencillo y barato, y útil para tareas concretas como comprobar cómo se ve un sitio desde otro país. Pero un proxy normalmente no cifra tu tráfico, solo cubre la app que configures y es fácil configurarlo mal. Además, un navegador puede saltárselo con WebRTC y revelar tu dirección real, así que ejecuta el <a href="/webrtc">test de fugas WebRTC</a>. Confías por completo en quien gestiona el proxy. Nuestra guía sobre los <a href="/learn/proxy-anonymity-levels">niveles de anonimato de los proxies</a> explica qué proxies pasan igualmente tu dirección real al sitio.</p>

<h2>4. Usa Relay privado de iCloud (dispositivos Apple)</h2>
<p>Si pagas iCloud+, Relay privado envía el tráfico de Safari a través de dos repetidores separados. Apple gestiona el primero y otra empresa gestiona el segundo, así que ninguna de las partes puede ver por sí sola quién eres y qué sitios visitas. El segundo repetidor te da una dirección temporal, y la <a href="https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" rel="noopener">descripción general de Apple</a> dice que estas direcciones corresponden a tu país o región. Cubre la navegación en Safari, las consultas DNS y el tráfico sin cifrar de las apps, así que el tráfico cifrado de otras apps sigue usando tu dirección real. No está disponible en todos los países o regiones.</p>

<h2>5. Cámbiate a otra red</h2>
<p>Conectarte a través de un punto de acceso móvil o de una red Wi-Fi pública te da una dirección pública distinta mientras sigas en ella. Es gratis e inmediato, pero no protege nada más. El dueño de la red puede ver a qué sitios te conectas, aunque no el contenido de las páginas HTTPS.</p>

<h2>Cómo ocultar tu dirección IP en un solo navegador</h2>
<p>Para ocultar tu dirección solo mientras navegas, usa un navegador con un repetidor integrado o configura un navegador para que use un proxy. Todo lo demás del dispositivo sigue usando tu dirección normal.</p>
<ul>
<li>Tor Browser, en un equipo o en Android, envía su propio tráfico por Tor y nada más.</li>
<li>Safari en un Mac, iPhone o iPad usa Relay privado de iCloud una vez que lo activas.</li>
<li>Un navegador que tiene su propia configuración de proxy puede usar un proxy que el resto del dispositivo ignora. Nuestra guía para <a href="/learn/how-to-check-if-a-proxy-is-working">comprobar que un proxy funciona</a> explica cómo confirmarlo.</li>
</ul>
<p>Safari con Relay privado y un navegador configurado con un proxy comparten un punto débil. WebRTC, la función del navegador que hace posibles las videollamadas, puede encontrar direcciones fuera del proxy. El <a href="https://www.rfc-editor.org/rfc/rfc8828.html" rel="noopener">RFC 8828</a>, que fija las reglas de direcciones de WebRTC, señala que una página web puede conocer direcciones que no están expuestas a internet y que, con algunas configuraciones de VPN, puede encontrar la dirección pública de tu proveedor además de la de la VPN. Después de configurar cualquier método que solo cubra el navegador, ejecuta el <a href="/webrtc">test de fugas WebRTC</a>, y lee <a href="/learn/webrtc-leak-explained">cómo funcionan las fugas de WebRTC</a> si muestra tu dirección real.</p>

<h2>Cómo ocultar tu dirección IP en iPhone</h2>
<p>Un iPhone tiene dos ajustes integrados que ocultan tu dirección a algunos sitios, y funciona con cualquier app de VPN para todo lo demás.</p>
<ol>
<li>Activa Relay privado de iCloud (solo con iCloud+): abre Ajustes, toca tu nombre, luego iCloud y después Relay privado.</li>
<li>Comprueba que Limitar rastreo de dirección IP esté activado: abre Ajustes, luego Wi-Fi, y toca el botón Más información junto a tu red. Para los datos móviles está en Ajustes, luego Datos móviles, debajo de tu número de teléfono (en iOS 18 o versiones anteriores, en Opciones de datos móviles). <a href="https://support.apple.com/guide/mac-help/wi-fi-settings-on-mac-mh11935/mac" rel="noopener">Apple describe el mismo ajuste en un Mac</a> como una forma de ocultar tu dirección a los rastreadores conocidos en Mail y Safari, así que no la oculta por completo. Desactivarlo también desactiva Relay privado en esa red.</li>
<li>Instala una app de VPN fiable, permite que añada una configuración de VPN y conéctate. Esto cubre todas las apps del teléfono.</li>
<li>Para Tor, el Proyecto Tor recomienda Onion Browser en iOS, solo para navegar.</li>
</ol>

<h2>Cómo ocultar tu dirección IP en Android</h2>
<ol>
<li>Instala una app de VPN y conéctate, o añade una VPN en Ajustes, luego Redes e Internet y después VPN (los nombres cambian según el fabricante del teléfono). Toca el icono de configuración junto a la VPN y activa VPN siempre activada si aparece la opción. <a href="https://support.google.com/android/answer/9089766?hl=en" rel="noopener">Google indica</a> que una VPN configurada a través de una app puede no ofrecer esa opción ahí, así que busca también en la app un ajuste de conexión siempre activa o de kill switch.</li>
<li>Instala Tor Browser para Android desde Google Play, F-Droid o el sitio web del Proyecto Tor. Necesita Android 8.0 o posterior y oculta tu dirección al navegar en esa app.</li>
<li>Pasa del Wi-Fi a los datos móviles. Obtienes una dirección distinta, aunque eso no la oculta a tu operador.</li>
</ol>
<p>El ajuste DNS privado de Android no oculta tu IP. Google dice que solo protege las preguntas y respuestas de DNS y que no puede proteger nada más, así que los sitios web siguen viendo tu dirección.</p>

<h2>¿Qué no oculta tu dirección IP?</h2>
<ul>
<li>La navegación privada o el modo incógnito solo hacen que tu navegador no guarde los sitios que visitaste una vez que cierras todas las ventanas privadas. La <a href="https://support.google.com/chrome/answer/95464?hl=en" rel="noopener">página de ayuda de Chrome</a> dice que los sitios que visitas y quien gestiona tu red pueden seguir viendo tu actividad. Los sitios web siguen viendo tu dirección IP.</li>
<li>Borrar las cookies o cambiar de navegador no cambia nada de tu IP.</li>
<li>Reiniciar el módem o pedir a tu proveedor una dirección nueva puede cambiar la dirección, pero no la oculta. Sigue siendo una dirección de tu proveedor en tu región.</li>
<li>La NAT de tu router oculta a internet las direcciones IPv4 privadas de tus dispositivos, pero tu dirección pública sigue siendo visible. Consulta <a href="/learn/public-vs-private-ip-address">direcciones IP públicas y privadas</a>.</li>
</ul>

<h2>Cómo comprobar que funcionó</h2>
<ol>
<li>Abre nuestro <a href="/">comprobador de IP</a> sin el método activado y anota tu dirección, tu ubicación y tu red.</li>
<li>Activa el método y vuelve a cargar la página. La dirección, la ubicación y la red deberían ser distintas, aunque con Relay privado la ubicación puede quedarse cerca de la tuya. Por ejemplo, si antes la línea de red mostraba tu proveedor doméstico y tu ciudad, con una VPN activada debería mostrar la red de alojamiento de la empresa de la VPN y la ciudad del servidor que elegiste.</li>
<li>Mira las líneas IPv4 e IPv6. Si una de ellas sigue mostrando tu dirección real, esa parte de tu tráfico se está filtrando por fuera del túnel.</li>
<li>Ejecuta el <a href="/webrtc">test de fugas WebRTC</a>.</li>
<li>Usa la <a href="/reputation">comprobación de reputación de IP</a> para ver cómo se ve tu nueva dirección. Una dirección de VPN normalmente aparece como red de alojamiento, y eso es lo esperado.</li>
</ol>

<h3>Comprueba IPv4 e IPv6 por separado desde una terminal</h3>
<p>Una VPN que solo gestiona IPv4 puede enviar tu tráfico IPv6 directamente por fuera del túnel. El <a href="https://www.rfc-editor.org/rfc/rfc7359.html" rel="noopener">RFC 7359</a> describe esta fuga: en una conexión con IPv4 e IPv6, los paquetes hacia destinos IPv6 salen sin cifrar por tu router normal. Pide cada tipo de dirección por separado:</p>
<pre><code>curl -4 https://ipcomet.com/api/ip
curl -6 https://ipcomet.com/api/ip</code></pre>
<p>Con la VPN activada, las dos líneas deberían mostrar direcciones que pertenecen a la VPN. Si la segunda línea muestra una dirección de tu propio proveedor, IPv6 se está filtrando. Activa la protección contra fugas de IPv6 de la VPN o prueba con otro proveedor.</p>
<p>Esta comprobación es para una VPN, que cubre todo el dispositivo. Tor Browser, Relay privado y un proxy configurado en un navegador no llevan el tráfico de curl, así que para esos métodos usa el comprobador de IP y el test de WebRTC dentro de ese navegador.</p>
<p>Probamos los dos comandos el 2 de noviembre de 2026 en un Mac (curl 8.7.1) con conexión por cable, sin VPN y sin dirección IPv6 pública. Los dos devolvieron la misma dirección IPv4. Añadir <code>-v</code> mostró el motivo: macOS respondió a la consulta IPv6 con una dirección IPv4 mapeada que empezaba por <code>::ffff:</code>, así que la petición <code>-6</code> salió igualmente por IPv4. En un Mac, una dirección IPv4 en la segunda línea significa que la conexión no tiene IPv6 operativo, no que IPv6 se esté filtrando. Con IPv6 real, la segunda línea muestra una dirección escrita con dos puntos.</p>

<h2>¿Qué no consigues al ocultar tu IP?</h2>
<p>No te hace anónimo. Los sitios pueden seguir reconociéndote por tus inicios de sesión, tus cookies y la huella digital de tu navegador, que puedes inspeccionar en nuestra página <a href="/browser">Info del navegador</a>. Tampoco te protege del malware ni del phishing. Las leyes sobre las VPN y Tor cambian de un país a otro, y ninguna de estas herramientas hace legal un acto ilegal, así que consulta las normas del lugar donde vives.</p>

<h2>¿Qué método deberías elegir?</h2>
<ul>
<li>Privacidad diaria en todos tus dispositivos: una VPN que cumpla la lista de comprobación anterior.</li>
<li>Máximo anonimato al navegar: Tor Browser.</li>
<li>Un cambio de dirección rápido y puntual: un punto de acceso móvil.</li>
<li>Usuarios de Apple que usan sobre todo Safari: Relay privado de iCloud.</li>
</ul>
<p>Para ver en conjunto lo que una dirección revela de ti, lee <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a></p>

<h2>Preguntas frecuentes</h2>
<h3>¿Una VPN oculta tu dirección IP?</h3>
<p>Sí, a los sitios web y servicios que visitas, que ven en su lugar la dirección del servidor VPN. No oculta tu dirección a la empresa de la VPN, que ve la real, y tu proveedor de internet puede seguir viendo que estás conectado a una VPN. Para confirmar que funciona en tu conexión, sigue los pasos de <a href="/learn/is-my-vpn-working">¿funciona mi VPN?</a></p>
<h3>¿Mi proveedor de internet puede ver mi dirección IP si uso una VPN?</h3>
<p>Sí. Tu proveedor te asignó la dirección y transporta cada paquete, incluido el túnel hacia el servidor VPN. Con la VPN activada, ve a qué servidor VPN te conectas y cuántos datos envías, pero no los sitios que van dentro del túnel.</p>
<h3>¿Cómo oculto mi dirección IP en el teléfono?</h3>
<p>Instala una app de VPN y activa su opción de conexión siempre activa o su kill switch. En un iPhone también puedes usar Relay privado con iCloud+ y Limitar rastreo de dirección IP, y en Android Tor Browser oculta tu dirección al navegar. Las secciones sobre iPhone y Android de más arriba explican los pasos.</p>
<h3>¿Ocultar mi dirección IP hará que deje de cambiar?</h3>
<p>No. Tu proveedor sigue asignando tu dirección real y puede cambiarla tanto si la ocultas como si no. Para tener una dirección que no cambie, pide a tu proveedor una IP estática.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, septiembre de 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4301.html" rel="noopener">RFC 4301: Security Architecture for the Internet Protocol (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc7359.html" rel="noopener">RFC 7359: Layer 3 VPN Tunnel Traffic Leakages in Dual-Stack Hosts/Networks (IETF, agosto de 2014)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8828.html" rel="noopener">RFC 8828: WebRTC IP Address Handling Requirements (IETF)</a></li><li><a href="https://web.archive.org/web/20260926112952/https://www.ftc.gov/business-guidance/blog/2018/02/market-vpn-app" rel="noopener">Federal Trade Commission: In the market for a VPN app? (febrero de 2018)</a></li><li><a href="https://support.torproject.org/tor-browser/getting-started/about-tor-browser/" rel="noopener">Tor Project: About Tor Browser</a></li><li><a href="https://community.torproject.org/relay/types-of-relays/" rel="noopener">Tor Project: Types of relays on the Tor network</a></li><li><a href="https://support.torproject.org/tor-browser/getting-started/installing/" rel="noopener">Tor Project: Installing Tor Browser (Android e iOS)</a></li><li><a href="https://support.apple.com/en-us/102602" rel="noopener">Apple: About iCloud Private Relay</a></li><li><a href="https://support.apple.com/guide/icloud/set-up-icloud-private-relay-mm7dc25cb68f/icloud" rel="noopener">Apple: Set up iCloud Private Relay on all your devices</a></li><li><a href="https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" rel="noopener">Apple: iCloud Private Relay Overview (diciembre de 2021, PDF)</a></li><li><a href="https://support.apple.com/en-us/102022" rel="noopener">Apple: Manage iCloud Private Relay for specific websites, networks or system settings</a></li><li><a href="https://support.apple.com/guide/mac-help/wi-fi-settings-on-mac-mh11935/mac" rel="noopener">Apple: Wi-Fi settings on Mac (Limit IP Address Tracking)</a></li><li><a href="https://support.google.com/android/answer/9089766?hl=en" rel="noopener">Ayuda de Android: Connect to a virtual private network (VPN) on Android</a></li><li><a href="https://support.google.com/android/answer/9654714?hl=en" rel="noopener">Ayuda de Android: Manage advanced network settings (DNS privado)</a></li><li><a href="https://support.google.com/chrome/answer/95464?hl=en" rel="noopener">Ayuda de Google Chrome: Browse in Incognito mode</a></li><li><a href="https://support.torproject.org/tor-browser/general/website-blocking-tor-exits/" rel="noopener">Tor Project: Website blocking access over Tor</a></li></ul>
`,

  "ipv4-vs-ipv6": `
<p>IPv4 e IPv6 son las dos versiones del protocolo de internet (Internet Protocol). Las dos dan a los dispositivos una <a href="/learn/what-is-an-ip-address">dirección IP</a> para que puedan comunicarse entre sí. IPv4 es la original y se está quedando sin espacio. IPv6 es el estándar más reciente, con una reserva de direcciones muchísimo mayor.</p>

<h2>Las principales diferencias</h2>
<div class="tw"><table><tbody>
<tr><th>Característica</th><th>IPv4</th><th>IPv6</th></tr>
<tr><td>Tamaño de la dirección</td><td>32 bits</td><td>128 bits</td></tr>
<tr><td>Total de direcciones</td><td>Unos 4300 millones</td><td>Unos 340 sextillones (3,4 × 10<sup>38</sup>)</td></tr>
<tr><td>Cómo se escribe</td><td>En decimal, con puntos: <code>192.0.2.1</code></td><td>En hexadecimal, con dos puntos: <code>2001:db8::1</code></td></tr>
<tr><td>Uso compartido de direcciones (NAT)</td><td>Muy habitual</td><td>Rara vez necesario</td></tr>
<tr><td>Subred doméstica típica</td><td>/24</td><td>/64</td></tr>
</tbody></table></div>

<h2>¿Por qué existe IPv6?</h2>
<p>Cuando se diseñó IPv4, a principios de la década de 1980, 4300 millones de direcciones parecían más que suficientes. Luego llegaron los teléfonos, los portátiles, los televisores y los sensores. La reserva central de direcciones IPv4 libres se agotó en 2011, y desde entonces a los registros regionales también les quedan pocas. Los proveedores se las arreglan compartiendo una sola dirección IPv4 pública entre muchos clientes mediante NAT de grado operador, y comprando y vendiendo bloques ya existentes. Un router doméstico hace el mismo tipo de reparto, y por eso un servidor de juegos o una cámara que tengas en casa suele necesitar <a href="/learn/what-is-port-forwarding">redirección de puertos</a> antes de que alguien en internet pueda acceder a ellos.</p>
<p>IPv6 resuelve la escasez de raíz. Además, simplifica el enrutamiento, elimina la necesidad de la mayor parte de la traducción de direcciones y se diseñó pensando en las redes modernas.</p>

<h2>¿Son compatibles IPv4 e IPv6?</h2>
<p>No directamente. Un dispositivo que solo habla IPv4 no puede comunicarse con otro que solo habla IPv6. En la práctica, la mayoría de las redes funcionan con <strong>doble pila</strong> (dual stack), lo que significa que un dispositivo tiene una dirección IPv4 y otra IPv6 y usa la que mejor funcione. Tu navegador suele probar primero IPv6 y, si no responde, recurre a IPv4 en una fracción de segundo.</p>

<h2>¿Cuál estoy usando?</h2>
<p>Abre nuestra herramienta <a href="/">Mi IP</a>. La dirección grande de arriba es la que usó tu navegador, y las dos líneas de debajo muestran si también tienes una dirección IPv4 y una IPv6. Si en la línea de IPv6 aparece &ldquo;No detectada&rdquo;, lo más probable es que tu proveedor o tu router no lo haya activado.</p>

<h2>¿Importa para la privacidad?</h2>
<p>Un poco. Hay tantas direcciones IPv6 que cada dispositivo puede tener su propia dirección pública, lo que podría facilitar el rastreo. Para limitarlo, los sistemas operativos usan <em>extensiones de privacidad</em> que generan direcciones temporales y rotativas para las conexiones salientes. Si usas una VPN, asegúrate de que cubra las dos versiones; si no, una de ellas puede saltarse el túnel. Nuestro <a href="/webrtc">Test de fugas WebRTC</a> puede ayudarte a detectar problemas.</p>

<h2>¿Tengo que hacer algo?</h2>
<p>Normalmente no. Si tu proveedor admite IPv6, lo más probable es que tu router lo use automáticamente. Si gestionas servidores, asegúrate de que tu DNS tenga tanto un registro A como un registro AAAA, y de que las reglas de tu cortafuegos cubran las dos versiones. Consulta <a href="/learn/dns-records-explained">registros DNS explicados</a>.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.google.com/intl/en/ipv6/statistics.html" rel="noopener">Google: estadísticas de adopción de IPv6</a></li></ul>
`,

  "how-to-change-your-ip-address": `
<p>Para <strong>cambiar tu dirección IP</strong>, reinicia el router, cámbiate a otra red, usa una VPN o pide una nueva a tu proveedor de internet. Cuál funciona depende de a qué dirección te refieras: la dirección pública que ven los sitios web pertenece a tu router y a tu proveedor, mientras que la dirección privada de tu equipo te la da tu router. Esta guía cubre las dos, y puedes comprobar el resultado en nuestra herramienta <a href="/">Mi IP</a>.</p>

<h2>Comparación rápida</h2>
<div class="tw"><table><tbody>
<tr><th>Método</th><th>¿Cambia lo que ven los sitios web?</th><th>Tiempo</th><th>Precio</th></tr>
<tr><td>Reiniciar el router</td><td>A veces</td><td>Minutos</td><td>Gratis</td></tr>
<tr><td>Cambiar de red (datos móviles, otra red Wi-Fi)</td><td>Sí, mientras sigas conectado</td><td>Segundos</td><td>Gratis</td></tr>
<tr><td>Activar y desactivar el modo avión (datos móviles)</td><td>A menudo</td><td>Segundos</td><td>Gratis</td></tr>
<tr><td>VPN</td><td>Sí</td><td>Segundos</td><td>Normalmente de pago</td></tr>
<tr><td>Proxy o Tor</td><td>Sí, para ese navegador o esa aplicación</td><td>Segundos</td><td>Gratis o de pago</td></tr>
<tr><td>Pedírselo a tu proveedor</td><td>Sí</td><td>De horas a días</td><td>Varía</td></tr>
<tr><td>Cambiar la IP local en los ajustes del dispositivo</td><td>No</td><td>Minutos</td><td>Gratis</td></tr>
</tbody></table></div>

<h2>1. Reinicia tu router</h2>
<p>La mayoría de las conexiones domésticas reciben del proveedor una dirección pública dinámica. El RFC 2131 llama a esto asignación dinámica: la dirección se entrega durante un tiempo limitado, lo que se conoce como concesión. Un router que se vuelve a conectar suele pedir otra vez su dirección anterior, y por eso un reinicio rápido a menudo te deja con la misma. Desenchufa el módem y el router y déjalos apagados más tiempo, una hora o toda la noche, para que la concesión pueda caducar; después vuelve a enchufarlos y comprueba tu dirección en nuestra herramienta <a href="/">Mi IP</a>. Nuestra guía sobre <a href="/learn/why-does-my-ip-address-change">por qué cambian las direcciones IP</a> explica las concesiones con más detalle.</p>

<h2>2. Cámbiate a otra red</h2>
<p>Cada red tiene su propia dirección pública. Si desactivas el Wi-Fi del teléfono y usas datos móviles, o te conectas al Wi-Fi de un amigo o a un punto de acceso, obtienes al instante una dirección distinta, que dura mientras sigas conectado.</p>

<h2>3. Cambia tu IP en un teléfono</h2>
<p>Con datos móviles, activar el modo avión unos segundos y desactivarlo de nuevo hace que el teléfono se vuelva a conectar al operador, que a menudo le asigna una dirección nueva. Muchos operadores comparten direcciones entre sus clientes mediante <a href="/learn/what-is-cgnat">NAT de grado operador</a>, así que es posible que otras personas también usen la dirección que ves. Con Wi-Fi, la dirección pública pertenece al router, así que los ajustes del teléfono no pueden cambiarla.</p>

<h2>4. Usa una VPN</h2>
<p>Una VPN envía tu tráfico a través del servidor de la empresa de VPN, así que los sitios web ven la dirección del servidor en lugar de la tuya, y puedes elegir otro país en segundos. Así es también como se cambia la IP a la de otro país. El proveedor de VPN puede ver el tráfico que antes veía tu proveedor de internet, así que elige uno de confianza. Después de conectarte, compruébala con nuestra <a href="/learn/is-my-vpn-working">guía para comprobar tu VPN</a> y con el <a href="/webrtc">Test de fugas WebRTC</a>.</p>

<h2>5. Usa un proxy o Tor</h2>
<p>Un proxy reenvía las solicitudes de un navegador o de una aplicación a través de otro servidor, y el Tor Browser las envía a través de varios repetidores gestionados por voluntarios. Los dos cambian la dirección que ven los sitios web, pero solo para el tráfico que envías a través de ellos. Algunos sitios web bloquean Tor y muchos proxies gratuitos. Si usas un proxy, nuestro <a href="/proxy-checker">Comprobador de proxy</a> muestra qué dirección y qué ubicación te da.</p>

<h2>6. Pídeselo a tu proveedor de internet</h2>
<p>El soporte técnico a menudo puede asignarte una nueva dirección dinámica y, si tienes una dirección estática, puede darte otra distinta. Es la solución más limpia cuando necesitas una dirección realmente nueva, por ejemplo después de un ataque contra la anterior o cuando esta ha acabado en una lista de bloqueo. Nuestra <a href="/learn/is-my-ip-address-blacklisted">guía sobre listas de bloqueo</a> explica cómo comprobarlo.</p>

<h2>7. Cambia tu dirección IP local</h2>
<p>A veces la dirección que necesitas cambiar es la privada que tu router le dio a tu equipo, por ejemplo para dar a una impresora o a una consola de videojuegos una dirección fija para la redirección de puertos. Esto no cambia lo que ven los sitios web.</p>
<ul>
<li>Windows 11: abre Configuración, luego Red e Internet, elige Wi-Fi o Ethernet y tu red, selecciona Editar junto a Asignación de IP y cambia de Automático (DHCP) a Manual. Nuestra <a href="/learn/change-ip-address-windows-11">guía de Windows 11</a> tiene todos los pasos.</li>
<li>Mac: abre Ajustes del Sistema, luego Red, elige tu conexión y haz clic en Detalles y después en TCP/IP. Haz clic en Renovar cesión de DHCP para obtener una dirección nueva del router, o configura una manualmente.</li>
<li>Cualquier dispositivo: una reserva DHCP en tu router le da al dispositivo la misma dirección cada vez, lo que suele ser mejor que una configuración manual.</li>
</ul>
<p>Ejecutar <code>ipconfig /release</code> y <code>ipconfig /renew</code> en Windows también renueva solo esta dirección privada.</p>

<h2>¿Se puede cambiar la dirección IP en línea?</h2>
<p>Ningún sitio web puede cambiar tu dirección IP por ti. Las páginas que prometen cambiarla en línea son o bien un proxy web, que cambia la dirección solo para las páginas que cargas a través de él, o bien un anuncio de una VPN. Para ver lo que cualquier sitio web ve ahora mismo, usa nuestra herramienta <a href="/">Mi IP</a>.</p>

<h2>Comprueba que ha funcionado</h2>
<ol>
<li>Antes de empezar, anota la dirección que te muestra <a href="/">Mi IP</a>. Si no sabes qué dirección anotar, <a href="/learn/what-is-my-ip-address">cuál es mi dirección IP</a> explica cuál es la que ven los sitios web y qué significa cada línea del comprobador.</li>
<li>Haz el cambio y vuelve a cargar la página. Mira tanto la línea de IPv4 como la de IPv6: una VPN que solo cubre IPv4 puede dejar visible tu dirección IPv6.</li>
<li>Comprueba la nueva dirección con la herramienta <a href="/reputation">Reputación de IP</a> para asegurarte de que no está en ninguna lista de bloqueo.</li>
</ol>

<h2>Preguntas frecuentes</h2>
<h3>¿Reiniciar el router cambia la dirección IP?</h3>
<p>A veces. Tu proveedor puede volver a dar al router la misma dirección cuando se reconecta, porque la concesión no ha caducado. Si lo dejas apagado más tiempo, aumentan las probabilidades de obtener una nueva.</p>
<h3>¿Por qué no cambia mi dirección IP?</h3>
<p>O tienes una dirección estática, o tu proveedor sigue asignando la misma dirección dinámica a tu router, o estás detrás de NAT de grado operador y compartes una dirección que no cambia cuando te reconectas. Una VPN o una solicitud a tu proveedor funcionan en los tres casos.</p>
<h3>¿Cambiar la dirección IP te hace anónimo?</h3>
<p>No. Las cookies, los inicios de sesión y las huellas digitales del navegador siguen identificándote. Una dirección nueva solo impide que los sitios te relacionen con la anterior. Lee <a href="/learn/can-someone-track-you-by-ip-address">¿pueden rastrearte por tu dirección IP?</a> para ver el panorama completo.</p>
<h3>¿Cada cuánto cambia sola una dirección IP?</h3>
<p>Depende de tu proveedor. Algunos mantienen la misma dirección durante meses, y otros la cambian cada vez que te reconectas. Nuestra <a href="/learn/static-vs-dynamic-ip-address">guía sobre IP estáticas y dinámicas</a> explica cómo saber cuál tienes.</p>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc2131.html" rel="noopener">RFC 2131: Dynamic Host Configuration Protocol, asignación dinámica y concesiones (IETF)</a></li><li><a href="https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows" rel="noopener">Soporte técnico de Microsoft: Essential network settings and tasks in Windows</a></li><li><a href="https://support.apple.com/guide/mac-help/renew-ip-address-dhcp-server-mac-mchlp1545/mac" rel="noopener">Soporte técnico de Apple: Renew the DHCP lease on Mac</a></li><li><a href="https://www.torproject.org/" rel="noopener">The Tor Project</a></li></ul>
`,

  "find-router-ip-address": `
<p>La dirección IP de tu router, también llamada <a href="/learn/what-is-my-default-gateway">puerta de enlace predeterminada</a>, es la dirección que escribes en un navegador para abrir la página de configuración del router. La necesitas para cambiar la contraseña del Wi-Fi, configurar la redirección de puertos o resolver un problema de conexión. Aquí tienes cómo encontrarla en cada dispositivo.</p>

<h2>Las direcciones de router más habituales</h2>
<p>Prueba primero con estas. Una de ellas funciona en la mayoría de los routers domésticos:</p>
<ul>
<li><code>192.168.0.1</code></li>
<li><code>192.168.1.1</code></li>
<li><code>10.0.0.1</code></li>
<li><code>192.168.1.254</code></li>
<li><code>192.168.100.1</code> (algunos módems de cable)</li>
</ul>
<p>La dirección exacta y los datos de acceso predeterminados suelen venir impresos en una etiqueta en la parte trasera o inferior del router.</p>

<h2>En Windows</h2>
<ol>
<li>Abre el Símbolo del sistema (pulsa la tecla Windows, escribe <code>cmd</code> y pulsa Enter).</li>
<li>Ejecuta <code>ipconfig</code>.</li>
<li>Busca <strong>Puerta de enlace predeterminada</strong> en tu conexión activa. Ese es tu router.</li>
</ol>

<h2>En un Mac</h2>
<p>Abre <strong>Ajustes del Sistema</strong>, elige <strong>Red</strong>, selecciona tu conexión y haz clic en <strong>Detalles</strong>, y después abre <strong>TCP/IP</strong>. El campo <strong>Router</strong> es la dirección. En Terminal, <code>route -n get default | grep gateway</code> también la muestra.</p>

<h2>En un iPhone o iPad</h2>
<p>Ve a <strong>Ajustes</strong>, toca <strong>Wi-Fi</strong>, toca el <strong>(i)</strong> junto a tu red y lee la línea <strong>Router</strong>.</p>

<h2>En Android</h2>
<p>Abre <strong>Ajustes</strong>, luego <strong>Wi-Fi</strong>, y toca la red a la que estás conectado. La entrada <strong>Puerta de enlace</strong> o <strong>Router</strong> es la dirección. En algunos teléfonos primero tienes que tocar <strong>Avanzado</strong>.</p>

<h2>En Linux</h2>
<p>Ejecuta <code>ip route | grep default</code>. La dirección que aparece después de <code>via</code> es la de tu router.</p>

<h2>Inicia sesión en tu router</h2>
<ol>
<li>Escribe la dirección en tu navegador, por ejemplo <code>http://192.168.1.1</code>.</li>
<li>Introduce el usuario y la contraseña de la etiqueta del router, o los que hayas configurado tú.</li>
<li>Cambia de inmediato la contraseña de administrador predeterminada. Los valores predeterminados sin cambiar son una vía habitual para comprometer un router.</li>
</ol>

<h2>IP del router frente a tu IP pública</h2>
<p>Son direcciones distintas. La dirección del router es privada y solo funciona dentro de tu red doméstica. Tu dirección pública es la que ve internet, y puedes consultarla en nuestra herramienta <a href="/">Mi IP</a>. Si quieres saber por qué son diferentes, lee <a href="/learn/public-vs-private-ip-address">direcciones IP públicas y privadas</a>.</p>

<h2>Qué hacer a continuación</h2>
<ul>
<li>Para abrir un puerto para un juego o un servidor, sigue la guía <a href="/learn/what-is-port-forwarding">qué es la redirección de puertos</a> y después confírmalo con el <a href="/port">Comprobador de puertos</a>.</li>
<li>Para encontrar otros dispositivos de tu red, como una impresora, consulta <a href="/learn/find-printer-ip-address">cómo encontrar la dirección IP de una impresora</a>.</li>
<li>Para comprobar el rendimiento de tu conexión, haz el <a href="/speed-test">Test de velocidad</a> o el <a href="/ping">Test de ping</a>.</li>
</ul>

<h2>Fuentes y lecturas adicionales</h2>
<ul><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft: referencia del comando ipconfig</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li></ul>
`,
};
