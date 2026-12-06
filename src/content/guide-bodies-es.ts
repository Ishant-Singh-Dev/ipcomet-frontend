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
<p>Tu dirección pública aparece en la parte superior de nuestra <a href="/">página de inicio</a>, con tu dirección IPv6 debajo si tienes una. Nuestra guía sobre <a href="/learn/my-ip">qué significa cada línea de tu resultado de IP</a> explica los datos de ubicación, ISP y red que aparecen junto a ella. Para encontrar la dirección privada de un dispositivo:</p>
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
};
