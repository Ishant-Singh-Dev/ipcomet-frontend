/**
 * Brazilian Portuguese guide bodies (trusted HTML), keyed by slug. Same structure as the English body in bodies.ts. Links keep
 * their English paths; the page renderer points them at the Brazilian Portuguese version of a page when one exists.
 */
export const GUIDE_BODIES_PT: Record<string, string> = {
  "how-to-find-your-ip-address": `
<p>Todo dispositivo tem mais de um endereço IP, então &ldquo;qual é o meu endereço IP?&rdquo; tem duas respostas. Seu endereço <strong>público</strong> é o que os sites veem, e seu endereço <strong>privado</strong> é o que o seu dispositivo usa dentro da rede de casa. Veja como encontrar os dois em qualquer dispositivo.</p>

<h2>Descubra seu endereço IP público (qualquer dispositivo)</h2>
<p>Abra a nossa ferramenta <a href="/">Meu IP</a> em qualquer navegador. Seu endereço público aparece no topo em uma fração de segundo, junto com sua localização aproximada e seu provedor de internet. Funciona do mesmo jeito no celular, no tablet ou no computador. Se você estiver conectado a uma VPN, vai ver o endereço da VPN em vez do seu.</p>

<h2>Descubra seu endereço IP privado</h2>
<h3>No Windows 11 ou Windows 10</h3>
<ol>
<li>Pressione a tecla Windows, digite <code>cmd</code> e pressione Enter.</li>
<li>Digite <code>ipconfig</code> e pressione Enter.</li>
<li>Procure <strong>Endereço IPv4</strong> na seção da sua conexão ativa, Wi-Fi ou Ethernet.</li>
</ol>
<p>Você também pode abrir <strong>Configurações</strong>, depois <strong>Rede e Internet</strong>, escolher sua conexão e abrir as propriedades dela.</p>

<h3>No Mac</h3>
<p>Abra os <strong>Ajustes do Sistema</strong>, escolha <strong>Rede</strong>, selecione sua conexão ativa e clique em <strong>Detalhes</strong>. O endereço aparece em <strong>TCP/IP</strong>. No Terminal, você pode rodar <code>ipconfig getifaddr en0</code> para ver o do Wi-Fi na maioria dos Macs modernos.</p>

<h3>No iPhone ou iPad</h3>
<p>Abra os <strong>Ajustes</strong>, toque em <strong>Wi-Fi</strong> e depois no botão <strong>(i)</strong> ao lado da sua rede. O <strong>Endereço IP</strong> aparece nessa tela.</p>

<h3>No Android</h3>
<p>Abra as <strong>Configurações</strong>, vá em <strong>Rede e Internet</strong> (ou <strong>Conexões</strong>), toque em <strong>Wi-Fi</strong> e toque na rede conectada. O endereço IP aparece nos detalhes dela. Os nomes dos menus variam conforme o fabricante do celular.</p>

<h3>No Linux</h3>
<p>Rode <code>ip addr</code> ou <code>hostname -I</code> em um terminal.</p>

<h2>Descubra o endereço IP do seu roteador</h2>
<p>O endereço do seu roteador, também chamado de <a href="/learn/what-is-my-default-gateway">gateway padrão</a>, é outro endereço, diferente desses dois. Explicamos passo a passo em <a href="/learn/find-router-ip-address">como descobrir o endereço IP do seu roteador</a>. Para encontrar o endereço de uma impressora, veja <a href="/learn/find-printer-ip-address">como descobrir o endereço IP de uma impressora</a>.</p>

<h2>Descubra o endereço IP de um site</h2>
<p>Digite o domínio na nossa <a href="/lookup">Consulta de IP</a> e ela mostra o endereço do servidor por trás do site, com a localização e o dono. Para ver todos os registros de um domínio, use a <a href="/dns">Consulta DNS</a>.</p>

<h2>Por que você pode ver dois endereços</h2>
<p>Seu endereço público pode aparecer como IPv4 (como <code>203.0.113.7</code>) ou IPv6 (como <code>2001:db8::1</code>), ou os dois. Nossa página inicial mostra cada um em uma linha. Leia <a href="/learn/ipv4-vs-ipv6">IPv4 vs IPv6</a> para entender a diferença, e <a href="/learn/public-vs-private-ip-address">IP público e privado</a> para saber por que o endereço do seu celular nunca bate com o seu endereço público. Se dois verificadores de IP discordarem, <a href="/learn/what-is-my-ip-address">qual é o meu endereço IP</a> explica os motivos mais comuns.</p>

<h2>É seguro compartilhar meu endereço IP?</h2>
<p>Em geral, sim. Um endereço mostra mais ou menos onde você está e qual é o seu provedor, não o seu nome nem o seu endereço residencial. Veja <a href="/learn/can-someone-track-you-by-ip-address">alguém pode rastrear você pelo endereço IP?</a></p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft: referência do comando ipconfig</a></li></ul>
`,

  "what-is-an-ip-address": `
<p>Um <strong>endereço IP</strong> é o número que identifica um dispositivo ou uma rede na internet, para que os dados saibam para onde ir e de onde vieram. A sigla vem de Internet Protocol (Protocolo de Internet). Funciona como o endereço em um envelope: um site envia a página que você pediu para o seu endereço IP, e os roteadores pelo caminho leem esse endereço para passar os dados na direção certa. Você pode ver o seu na nossa ferramenta <a href="/">Meu IP</a>.</p>
<p>Resumindo:</p>
<ul>
<li>IP significa Internet Protocol, as regras que levam dados de uma rede a outra em pacotes endereçados.</li>
<li>Um endereço IPv4 tem 32 bits, escritos como quatro números de 0 a 255, como 192.168.1.10. Um endereço IPv6 tem 128 bits, escritos em hexadecimal, como 2001:db8::1.</li>
<li>Todo endereço tem uma parte de rede e uma parte de dispositivo. O comprimento do prefixo, como /24, diz onde uma termina e a outra começa.</li>
<li>Com IPv4, seu roteador geralmente divide um único endereço público entre todos os dispositivos da casa, e cada dispositivo tem um endereço privado.</li>
</ul>

<h2>Significado de endereço IP</h2>
<p>Um endereço IP é um rótulo numérico para uma conexão de rede. Todo pacote de dados na internet carrega dois deles: o endereço de onde veio e o endereço para onde vai. O <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a>, a especificação do Internet Protocol de 1981, descreve essa tarefa como levar blocos de dados chamados datagramas de origens a destinos identificados por endereços de tamanho fixo. Nomes como example.com são para pessoas; o <a href="/learn/what-is-a-dns-server">DNS</a> os transforma em endereços IP para os computadores.</p>
<p>O endereço pertence a uma conexão, não ao dispositivo para sempre. Um notebook recebe um endereço no Wi-Fi de casa e outro diferente em um café, e o identificador do hardware dele é outra coisa, chamada <a href="/learn/what-is-a-mac-address">endereço MAC</a>.</p>

<h2>O que significa IP?</h2>
<p>IP significa Internet Protocol, o conjunto de regras que divide os dados em pacotes e endereça cada um deles para que possam atravessar muitas redes. O <a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122</a> o define como um serviço de datagramas sem conexão e sem garantia de entrega de ponta a ponta: o IP leva cada pacote em direção ao seu endereço, e as camadas acima dele cuidam da entrega confiável quando ela é necessária. O TCP é o transporte que acrescenta essa confiabilidade, e os dois nomes juntos, TCP/IP, costumam ser usados para toda a família de protocolos. O IPv4 foi especificado no RFC 791 em setembro de 1981. O IPv6 é definido pelo RFC 8200, publicado em julho de 2017, que substituiu o RFC 2460, mais antigo.</p>

<h2>Como é um endereço IP?</h2>
<div class="tw"><table><tbody>
<tr><th>Versão</th><th>Exemplo</th><th>Tamanho</th><th>Endereços possíveis</th></tr>
<tr><td>IPv4</td><td class="mono">203.0.113.42</td><td>32 bits, quatro números de 0 a 255</td><td>Cerca de 4,3 bilhões</td></tr>
<tr><td>IPv6</td><td class="mono">2001:db8:85a3::8a2e:370:7334</td><td>128 bits, oito grupos em hexadecimal</td><td>2 elevado a 128</td></tr>
</tbody></table></div>
<p>Um endereço IPv4 tem quatro bytes. Cada byte guarda 8 bits, o que dá 256 valores possíveis, então cada um dos quatro números vai de 0 a 255, e algo como 192.168.1.300 não é um endereço válido. Um endereço IPv6 tem oito grupos de 16 bits, cada um escrito com até quatro dígitos hexadecimais. O <a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291</a> permite omitir os zeros à esquerda de um grupo e trocar uma sequência de grupos só de zeros por dois-pontos duplos, então 2001:0db8:0000:0000:0000:0000:0000:0001 e 2001:db8::1 são o mesmo endereço.</p>
<p>As duas versões fazem o mesmo trabalho, e um dispositivo pode ter um endereço de cada ao mesmo tempo. Leia <a href="/learn/what-is-ipv6">o que é IPv6</a> ou a comparação lado a lado <a href="/learn/ipv4-vs-ipv6">IPv4 vs IPv6</a>.</p>

<h2>Como ler um endereço IP: parte de rede e parte de dispositivo</h2>
<p>Um endereço IP tem duas partes. Os primeiros bits indicam a rede, e o restante indica um dispositivo nessa rede. Os roteadores da internet só olham a parte de rede para decidir para onde enviar um pacote; o último roteador usa a parte de dispositivo para fazer a entrega.</p>
<p>O <strong>comprimento do prefixo</strong> é o número depois da barra, e ele conta quantos bits pertencem à rede. O <a href="https://www.rfc-editor.org/rfc/rfc4632.html" rel="noopener">RFC 4632</a>, que descreve essa notação, dá como exemplo 192.168.99.0/24, em que os 24 bits mais significativos da máscara são uns e os últimos 8 são zeros. Uma <strong>máscara de sub-rede</strong> é a mesma divisão escrita como um endereço, então /24 vira 255.255.255.0. Para uma rede doméstica como 192.168.1.0/24:</p>
<div class="tw"><table><tbody>
<tr><th>Item</th><th>Valor</th><th>O que significa</th></tr>
<tr><td>Endereço</td><td class="mono">192.168.1.10/24</td><td>Um dispositivo na rede</td></tr>
<tr><td>Parte de rede</td><td class="mono">192.168.1</td><td>Os primeiros 24 bits, comuns a todos os dispositivos da casa</td></tr>
<tr><td>Parte de dispositivo</td><td class="mono">.10</td><td>Os últimos 8 bits, exclusivos deste dispositivo</td></tr>
<tr><td>Máscara de sub-rede</td><td class="mono">255.255.255.0</td><td>A mesma divisão /24 escrita como endereço</td></tr>
<tr><td>Endereços utilizáveis</td><td>254</td><td>8 bits dão 256 valores; os valores só de zeros e só de uns são reservados</td></tr>
</tbody></table></div>
<p>O RFC 1122 não permite uma parte de dispositivo só de zeros ou só de uns em um dispositivo comum, e usa só uns para broadcast, por isso uma rede /24 comporta 254 dispositivos, e não 256. Nossa <a href="/subnet">Calculadora de sub-rede</a> faz essa conta para qualquer prefixo, e <a href="/learn/cidr-subnet-mask-explained">CIDR e máscara de sub-rede explicados</a> mostra a matemática dos bits.</p>

<h2>Como funciona um endereço IP?</h2>
<p>Quando você abre um site, quatro coisas acontecem com os endereços:</p>
<ol>
<li>Seu dispositivo pergunta a um servidor DNS qual é o endereço IP do site.</li>
<li>Ele envia um pacote com o endereço do site como destino e o próprio endereço como origem.</li>
<li>Seu roteador troca o endereço de origem privado pelo endereço público dele (isso é o <a href="/learn/what-is-nat">NAT</a>), e os roteadores pela internet passam o pacote adiante pela parte de rede.</li>
<li>O site responde para o endereço público, e seu roteador entrega a resposta ao dispositivo que fez o pedido.</li>
</ol>
<p>Você mesmo pode observar o primeiro passo. Em 3 de novembro de 2026, rodei <code>dig +short example.com</code> e depois <code>dig +short example.com AAAA</code> em um Mac. O primeiro retornou dois endereços IPv4, 172.66.147.243 e 104.20.23.154, e o segundo retornou um endereço IPv6, 2606:4700:8395:72db:f20c:0:ef6b:ff98. A saída foi esta:</p>
<pre><code>$ dig +short example.com
172.66.147.243
104.20.23.154
$ dig +short example.com AAAA
2606:4700:8395:72db:f20c:0:ef6b:ff98</code></pre>
<p>Um nome pode apontar para vários endereços, e a resposta pode mudar com o tempo. Nossa <a href="/dns">Consulta DNS</a> mostra os mesmos registros no navegador.</p>

<h2>Tipos de endereço IP</h2>
<p>Os primeiros números de um endereço dizem de que tipo ele é. Estas faixas são reservadas nos registros de uso especial da IANA e nos RFCs indicados para cada uma:</p>
<div class="tw"><table><tbody>
<tr><th>Começa com</th><th>Tipo</th><th>Onde aparece</th></tr>
<tr><td class="mono">10., 172.16. a 172.31., 192.168.</td><td>Privado (RFC 1918)</td><td>Dispositivos em uma rede doméstica ou de escritório</td></tr>
<tr><td class="mono">100.64. a 100.127.</td><td>Espaço de endereços compartilhado (RFC 6598)</td><td>O endereço externo do seu roteador quando há <a href="/learn/what-is-cgnat">NAT de nível de operadora (CGNAT)</a></td></tr>
<tr><td class="mono">169.254.</td><td>Link-local (RFC 3927)</td><td>Um dispositivo que <a href="/learn/what-is-a-169-254-ip-address">não conseguiu obter um endereço</a> do roteador</td></tr>
<tr><td class="mono">127.</td><td>Loopback (RFC 1122)</td><td>O dispositivo falando consigo mesmo, geralmente 127.0.0.1</td></tr>
<tr><td class="mono">192.0.2., 198.51.100., 203.0.113.</td><td>Documentação (RFC 5737)</td><td>Exemplos em guias como este</td></tr>
<tr><td class="mono">fe80:</td><td>IPv6 link-local (RFC 4291)</td><td>IPv6 só no enlace local; os roteadores não podem encaminhá-lo</td></tr>
<tr><td class="mono">fc ou fd</td><td>IPv6 local único (RFC 4193)</td><td>O equivalente IPv6 de um endereço privado</td></tr>
<tr><td class="mono">::1</td><td>Loopback IPv6 (RFC 4291)</td><td>O dispositivo falando consigo mesmo por IPv6</td></tr>
<tr><td class="mono">2001:db8:</td><td>Documentação IPv6 (RFC 3849)</td><td>Só exemplos</td></tr>
<tr><td>A maioria dos outros endereços unicast</td><td>Público</td><td>Endereços acessíveis pela internet</td></tr>
</tbody></table></div>
<ul>
<li>Públicos e privados. Seu roteador tem um endereço público, que a internet vê, e dá a cada dispositivo da rede um endereço privado. O <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a> diz que pacotes com endereço privado de origem ou de destino não devem ser encaminhados entre organizações, e o <a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">registro de uso especial da IANA</a> marca essas faixas como não acessíveis globalmente. Veja <a href="/learn/public-vs-private-ip-address">IP público e privado</a>.</li>
<li>Dinâmicos e estáticos. A maioria das conexões residenciais recebe um endereço dinâmico, que pode mudar; empresas muitas vezes pagam por um estático. Veja <a href="/learn/static-vs-dynamic-ip-address">IP estático e dinâmico</a>.</li>
</ul>

<h2>Exemplo: os endereços público, privado e link-local de um Mac</h2>
<p>Para mostrar como essas peças se encaixam, verifiquei uma conexão real. Configuração do teste: um Mac com macOS 26.7.1 em uma rede cabeada, em 3 de novembro de 2026, usando os comandos do Terminal abaixo. Escondi os números exatos, porque um endereço público aponta para um provedor e uma região.</p>
<ul>
<li><code>curl -4 https://ipcomet.com/api/ip</code> retornou o endereço IPv4 público, que fica fora de todas as faixas privadas e especiais da tabela acima. É o endereço que os sites veem.</li>
<li><code>ifconfig en6</code> mostrou um endereço privado começando com 172.20, dentro do bloco 172.16.0.0/12 do RFC 1918, com netmask 0xfffffc00. Isso equivale a 255.255.252.0, ou /22: 22 bits para a rede e 10 para os dispositivos, o que dá 1.024 valores e 1.022 endereços utilizáveis.</li>
<li><code>route -n get default</code> mostrou o gateway, o endereço privado do próprio roteador, também começando com 172.20.</li>
<li>O único endereço IPv6 da interface começava com fe80, a faixa link-local. Essa rede não tinha IPv6 público, então o tráfego saía só por IPv4.</li>
</ul>
<p>Ou seja, havia três endereços em jogo: o endereço público do roteador, que o Mac compartilhava com tudo o que estava atrás dele, o endereço privado do Mac na rede local e um endereço IPv6 link-local que não sai da rede local. Para ler os seus do mesmo jeito, veja <a href="/learn/get-public-ip-address-command-line">como ver seu IP público pela linha de comando</a>.</p>

<h2>Quem atribui os endereços IP?</h2>
<p>Os endereços são repassados em blocos. A IANA (Internet Assigned Numbers Authority) aloca conjuntos de endereços a cinco registros regionais de internet:</p>
<ul>
<li>AFRINIC: África</li>
<li>APNIC: Ásia-Pacífico</li>
<li>ARIN: Estados Unidos, Canadá e muitas ilhas do Caribe e do Atlântico Norte</li>
<li>LACNIC: América Latina e Caribe</li>
<li>RIPE NCC: Europa, Oriente Médio e partes da Ásia Central</li>
</ul>
<p>Em 3 de fevereiro de 2011, a IANA distribuiu seus últimos cinco blocos IPv4 de tamanho /8, um para cada registro, e a <a href="https://www.arin.net/vault/announcements/20110203/" rel="noopener">ARIN anunciou</a> que o estoque central de endereços livres estava totalmente esgotado. Em abril de 2012, o RFC 6598 reservou 100.64.0.0/10 para o CGNAT, que permite a um provedor dividir um endereço IPv4 público entre muitos clientes. O IPv6 evita a escassez com seu conjunto muito maior. Os registros atribuem blocos a provedores de internet e grandes organizações, e o seu provedor dá ao seu roteador o endereço público, geralmente de forma automática. Nossa <a href="/asn-lookup">Consulta ASN</a> mostra qual rede anuncia qualquer endereço.</p>

<h2>O que o seu endereço IP revela?</h2>
<p>Um endereço IP público geralmente revela seu provedor de internet, seu país e, muitas vezes, sua cidade ou região. Ele não revela seu nome, seu endereço residencial nem o que você faz online. Ligar um endereço a uma pessoa exige os registros de assinantes do seu provedor, que os sites não têm. Nossa <a href="/lookup">Consulta de IP</a> mostra exatamente o que qualquer pessoa pode ver sobre um endereço, e <a href="/learn/can-someone-track-you-by-ip-address">alguém pode rastrear você pelo endereço IP?</a> vai mais a fundo.</p>

<h2>Como descobrir seu endereço IP</h2>
<p>Seu endereço público aparece no topo da nossa <a href="/">página inicial</a>, com seu endereço IPv6 logo abaixo, se você tiver um. Nosso guia sobre <a href="/learn/my-ip">o que significa cada linha do resultado do seu IP</a> explica os dados de localização, ISP e rede que aparecem junto. Para descobrir o endereço privado de um dispositivo:</p>
<ul>
<li>Windows: abra o Prompt de Comando e rode <code>ipconfig</code>. A <a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">referência da Microsoft</a> diz que, sem opções, ele mostra os endereços IPv4 e IPv6, a máscara de sub-rede e o gateway padrão de todos os adaptadores.</li>
<li>Mac: rode <code>ipconfig getifaddr en0</code> no Terminal. en0 costuma ser o Wi-Fi; no Mac cabeado do exemplo acima, o nome certo era en6, que o <code>ifconfig</code> lista.</li>
<li>Linux: rode <code>ip address show</code>, o comando do iproute2 para ver os endereços de protocolo.</li>
</ul>
<p>Os passos no celular variam conforme o modelo e a versão do sistema. Para iPhone, Android e qualquer outro dispositivo, veja <a href="/learn/how-to-find-your-ip-address">como descobrir seu endereço IP</a>.</p>

<h2>Perguntas frequentes</h2>
<h3>O que é um endereço IP, em palavras simples?</h3>
<p>É o endereço da sua conexão de internet. Os sites o usam para mandar dados de volta para você, do mesmo jeito que uma carta precisa de um endereço de remetente.</p>
<h3>192.168.1.1 é um endereço IP?</h3>
<p>Sim. É um endereço IPv4 privado do bloco 192.168.0.0/16, e muitos roteadores domésticos o usam para si mesmos. Ele só funciona dentro da sua própria rede; veja <a href="/learn/find-router-ip-address">como descobrir o endereço IP do seu roteador</a>.</p>
<h3>Dois dispositivos podem ter o mesmo endereço IP?</h3>
<p>Dois dispositivos em redes domésticas diferentes podem ter o mesmo endereço privado, como 192.168.1.10, porque endereços privados só importam dentro de cada rede. Na mesma rede, dois dispositivos nunca devem compartilhar um endereço; isso se chama conflito de endereço. Na internet, todos os dispositivos atrás de um roteador compartilham o único endereço público dele.</p>
<h3>Meu endereço IP muda?</h3>
<p>Muitas vezes, sim. A maioria das conexões residenciais tem um endereço dinâmico que o provedor pode mudar, e o seu endereço também muda quando você troca de rede. Você também pode <a href="/learn/how-to-change-your-ip-address">mudá-lo por conta própria</a>.</p>
<h3>Meu endereço IP é o mesmo no celular e no computador?</h3>
<p>No mesmo Wi-Fi, os dois compartilham o endereço IPv4 público do roteador. Se a sua rede tiver IPv6, cada dispositivo geralmente tem o próprio endereço IPv6. Nos dados móveis, o celular usa o endereço da operadora.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, setembro de 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122: Requirements for Internet Hosts, Communication Layers (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291: IP Version 6 Addressing Architecture (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4632.html" rel="noopener">RFC 4632: Classless Inter-domain Routing (CIDR) (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3927.html" rel="noopener">RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737: IPv4 Address Blocks Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193: Unique Local IPv6 Unicast Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849: IPv6 Address Prefix Reserved for Documentation (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">IANA IPv4 Special-Purpose Address Registry</a></li><li><a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">IANA IPv6 Special-Purpose Address Registry</a></li><li><a href="https://www.nro.net/about/rirs/" rel="noopener">Number Resource Organization: os cinco registros regionais de internet</a></li><li><a href="https://www.arin.net/vault/announcements/20110203/" rel="noopener">ARIN: IANA IPv4 free pool depleted (3 de fevereiro de 2011)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft Learn: ipconfig</a></li><li><a href="https://man7.org/linux/man-pages/man8/ip-address.8.html" rel="noopener">Página de manual ip-address(8) (iproute2)</a></li></ul>
`,

  "public-vs-private-ip-address": `
<p>Um <strong>endereço IP público</strong> é o endereço que o resto da internet vê e para o qual responde. Seu provedor de internet o atribui à sua conexão e, no IPv4, todos os dispositivos da casa o compartilham. Um <strong>endereço IP privado</strong> é o que seu roteador entrega a cada celular, notebook e TV, tirado de faixas que só funcionam dentro de uma rede local. Você pode ver seu endereço público na nossa ferramenta <a href="/">Meu IP</a>; as configurações do seu dispositivo mostram o privado.</p>
<p>Resumindo:</p>
<ul>
<li>Endereços IPv4 privados começam com 10., com 172.16. a 172.31. ou com 192.168. Esses são os três blocos reservados no RFC 1918.</li>
<li>Os provedores de internet devem filtrar os endereços privados, então milhões de casas podem reutilizar os mesmos endereços sem conflito.</li>
<li>Seu roteador faz a tradução entre os dois (NAT), por isso os sites só veem o endereço público.</li>
<li>Algumas outras faixas, como 100.64 a 100.127, 169.254 e 127, também não são públicas, mesmo que o RFC 1918 não as liste.</li>
</ul>

<h2>Qual é a diferença entre um endereço IP público e um privado?</h2>
<p>A diferença está em onde o endereço funciona. Um endereço público é acessível pela internet e é único nela a cada momento. Um endereço privado só tem sentido dentro da sua própria rede, então o mesmo endereço pode existir em inúmeras outras casas.</p>
<div class="tw"><table><tbody>
<tr><th>Pergunta</th><th>Endereço IP público</th><th>Endereço IP privado</th></tr>
<tr><td>Quem atribui</td><td>Seu provedor de internet</td><td>Seu roteador (por DHCP), ou você, manualmente</td></tr>
<tr><td>Onde funciona</td><td>Em toda a internet</td><td>Só na sua rede local</td></tr>
<tr><td>É único?</td><td>Sim, a cada momento</td><td>Só dentro da sua rede</td></tr>
<tr><td>Quem vê</td><td>Todos os sites e serviços aos quais você se conecta</td><td>Os dispositivos da mesma rede</td></tr>
<tr><td>Exemplo IPv4</td><td><code>8.8.8.8</code> (Google Public DNS)</td><td><code>192.168.1.23</code></td></tr>
<tr><td>Onde encontrar</td><td>Um <a href="/">verificador de IP</a>, ou a página de status da WAN no roteador</td><td>As configurações de rede do dispositivo, <code>ipconfig</code> ou <code>ifconfig</code></td></tr>
</tbody></table></div>
<p>A maioria das casas tem um endereço IPv4 público e vários privados. Se você não tem certeza de qual dos dois está vendo, <a href="/learn/what-is-my-ip-address">qual é o meu endereço IP</a> explica qual deles conta como o seu.</p>

<h2>Faixas de IP privado</h2>
<p>Existem três faixas IPv4 privadas. Elas vêm do <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a>, publicado em 1996 com o título "Address Allocation for Private Internets". Ele as reserva para redes que não precisam ser acessadas diretamente pela internet:</p>
<div class="tw"><table><tbody>
<tr><th>Faixa</th><th>CIDR</th><th>Endereços</th><th>Equivalente nas antigas classes (RFC 1918)</th></tr>
<tr><td class="mono">10.0.0.0 a 10.255.255.255</td><td>10.0.0.0/8</td><td>16.777.216</td><td>Uma rede de classe A</td></tr>
<tr><td class="mono">172.16.0.0 a 172.31.255.255</td><td>172.16.0.0/12</td><td>1.048.576</td><td>16 redes de classe B</td></tr>
<tr><td class="mono">192.168.0.0 a 192.168.255.255</td><td>192.168.0.0/16</td><td>65.536</td><td>256 redes de classe C</td></tr>
</tbody></table></div>
<p>A quantidade de endereços decorre do comprimento do prefixo: um /8 deixa 24 bits para os dispositivos, por isso o RFC 1918 chama a primeira faixa de "24-bit block" (bloco de 24 bits). Nosso <a href="/learn/cidr-subnet-mask-explained">guia de CIDR e máscara de sub-rede</a> mostra como calcular o tamanho de qualquer faixa, e a <a href="/subnet">Calculadora de sub-rede</a> faz isso por você.</p>
<p>O RFC 1918 diz que pacotes com endereço privado de origem ou de destino não devem ser encaminhados entre organizações, e que os provedores de internet devem filtrar as rotas para esses endereços. É isso que torna a reutilização segura.</p>

<h3>Como é um endereço IP privado?</h3>
<p>Ele é igual a qualquer outro endereço IPv4: quatro números de 0 a 255 separados por pontos. Só os primeiros números o denunciam. <code>192.168.0.10</code>, <code>192.168.1.23</code>, <code>10.0.0.5</code> e <code>172.20.4.17</code> são todos privados. <code>172.32.0.1</code> e <code>172.15.0.1</code> não são, porque a faixa 172 só vai de 172.16 a 172.31.</p>

<h2>Como saber se um endereço IP é público ou privado</h2>
<p>Leia o primeiro ou os dois primeiros números e compare com a tabela abaixo. Todas as faixas dela aparecem como "Globally Reachable: False" no <a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">registro de endereços IPv4 de uso especial da IANA</a>, o que significa que os pacotes enviados a elas não devem ser encaminhados para além da rede ou do provedor que as usa. Um endereço IPv4 fora de todas essas faixas normalmente é público. Por exemplo, <code>8.8.8.8</code> e <code>1.1.1.1</code> são públicos, enquanto <code>10.0.0.5</code> e <code>192.168.1.23</code> não são.</p>
<div class="tw"><table><tbody>
<tr><th>Se o endereço começa com</th><th>Ele é</th><th>Público?</th></tr>
<tr><td class="mono">10.</td><td>Privado (RFC 1918)</td><td>Não</td></tr>
<tr><td class="mono">172.16. a 172.31.</td><td>Privado (RFC 1918)</td><td>Não</td></tr>
<tr><td class="mono">192.168.</td><td>Privado (RFC 1918)</td><td>Não</td></tr>
<tr><td class="mono">100.64. a 100.127.</td><td>Espaço de endereços compartilhado para <a href="/learn/what-is-cgnat">NAT de nível de operadora (CGNAT)</a> (RFC 6598)</td><td>Não</td></tr>
<tr><td class="mono">169.254.</td><td>Link-local, <a href="/learn/what-is-a-169-254-ip-address">autoatribuído quando o DHCP falha</a> (RFC 3927)</td><td>Não</td></tr>
<tr><td class="mono">127.</td><td>Loopback, o próprio dispositivo (RFC 1122)</td><td>Não</td></tr>
<tr><td class="mono">0.</td><td>"Esta rede"</td><td>Não</td></tr>
<tr><td class="mono">192.0.0.</td><td>Atribuições de protocolo da IETF</td><td>Não</td></tr>
<tr><td class="mono">192.0.2., 198.51.100., 203.0.113.</td><td>Exemplos de documentação</td><td>Não</td></tr>
<tr><td class="mono">198.18. ou 198.19.</td><td>Testes de desempenho (benchmarking)</td><td>Não</td></tr>
<tr><td class="mono">224. a 239.</td><td>Multicast, para tráfego de um para muitos em vez de um único dispositivo (RFC 5771)</td><td>Não</td></tr>
<tr><td class="mono">240. em diante</td><td>Reservado, mais 255.255.255.255 para broadcast</td><td>Não</td></tr>
<tr><td>Qualquer outro</td><td>Geralmente um endereço público</td><td>Sim</td></tr>
</tbody></table></div>
<p>No IPv6, os primeiros caracteres fazem o mesmo papel. Endereços que começam com <code>fe80:</code> são link-local, e os que começam com <code>fc</code> ou <code>fd</code> são endereços locais únicos, a versão IPv6 de um endereço privado. <code>::1</code> é loopback, e os endereços que começam com <code>ff</code> são multicast. A IANA atribui os endereços globais, o equivalente IPv6 dos públicos, a partir de <code>2000::/3</code>, então eles começam com 2 ou 3. A única exceção comum é <code>2001:db8::/32</code>, que o <a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">registro de endereços IPv6 de uso especial da IANA</a> reserva para documentação.</p>
<p>Para verificar um endereço sem consultar tabelas, cole-o na nossa <a href="/lookup">Consulta de IP</a>. Um endereço público volta com uma localização e uma rede; um endereço privado, compartilhado ou de loopback volta com "Esse é um endereço privado ou reservado".</p>

<h2>Qual endereço IP é o meu IP público?</h2>
<p>Seu endereço IP público é o que um site externo informa para você, não o que aparece nas configurações do seu dispositivo. Abra a nossa ferramenta <a href="/">Meu IP</a>: o endereço IPv4 que ela mostra é o endereço público que a sua conexão está usando, e qualquer dispositivo no mesmo Wi-Fi vai mostrar o mesmo. O endereço que aparece nos detalhes do Wi-Fi do seu celular ou computador é o privado.</p>
<p>Seu roteador conhece os dois. Por exemplo, a página de administração dele geralmente mostra um endereço WAN ou de internet (o lado público) e um endereço LAN (o lado privado), como 192.168.1.1 na rede que testamos abaixo. Se o endereço WAN começar com 100.64 a 100.127, seu provedor está usando <a href="/learn/what-is-cgnat">CGNAT</a>. Se for um endereço privado como 192.168.x.x, há outro roteador na frente do seu, muitas vezes o modem do provedor, ou o seu provedor usa CGNAT com endereços privados. Em qualquer um dos casos, os sites veem um endereço diferente do que aparece na sua WAN. Nossos guias mostram como <a href="/learn/find-router-ip-address">abrir a página do seu roteador</a> e como <a href="/learn/how-to-find-your-ip-address">encontrar cada endereço em qualquer dispositivo</a>.</p>

<h2>Exemplo: o que uma conexão residencial mostra</h2>
<p>Fizemos estas verificações em 8 de novembro de 2026, em um Mac (macOS 26.7.1) conectado por Wi-Fi a um roteador doméstico. Os endereços estão parcialmente ocultos.</p>
<ul>
<li><code>ifconfig en0</code> mostrou um endereço privado, <code>192.168.x.x</code>, com netmask <code>0xffffff00</code> (uma /24), e um endereço IPv6 começando com <code>fe80::</code>. Não havia endereço IPv6 global, então essa conexão chega à internet só por IPv4.</li>
<li><code>route -n get default</code> retornou o endereço privado do roteador, <code>192.168.1.1</code>.</li>
<li><code>curl -4 https://ipcomet.com/api/ip</code> retornou o endereço público, que começa com 103. É o único endereço que os sites veem.</li>
<li><code>traceroute -n 1.1.1.1</code> mostrou o segundo salto respondendo de <code>100.64.x.x</code> e o quarto de um endereço <code>192.168.x.x</code>. Os provedores também usam endereços compartilhados e privados dentro das próprias redes, então ver um deles em um traceroute não significa que o seu endereço público é privado.</li>
<li>Nossa API de consulta respondeu a 192.168.1.1, 10.0.0.1, 172.20.0.1, 100.64.0.1 e 169.254.1.1 com "That is a private or reserved address, so it has no public location" (é um endereço privado ou reservado, então não tem localização pública), e retornou uma localização e uma rede para 8.8.8.8 e 1.1.1.1.</li>
</ul>

<h2>Como os endereços IP públicos e privados funcionam juntos?</h2>
<p>A <strong>tradução de endereços de rede (NAT)</strong> é o que permite ao seu roteador fazer muitos endereços privados compartilharem um único endereço público. O <a href="https://www.rfc-editor.org/rfc/rfc3022.html" rel="noopener">RFC 3022</a> descreve a forma mais comum, a Network Address Port Translation, como a tradução de muitos endereços e suas portas TCP e UDP em um único endereço e suas portas. Quando o seu notebook pede uma página da web, o roteador troca o endereço privado do notebook pelo público, anota qual dispositivo fez o pedido e envia a resposta de volta para ele.</p>
<p>O tráfego que chega da internet sem um registro correspondente não tem para onde ir, então o roteador o descarta. As <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">diretrizes de segurança de IPv6 do NIST</a> descrevem o mesmo limite: o NAT não permite que sessões sejam iniciadas por hosts com endereço global em direção a hosts com endereço privado. É por isso que você não consegue acessar de fora uma câmera ou um servidor de jogos na sua casa até configurar o <a href="/learn/what-is-port-forwarding">redirecionamento de portas</a>, e com CGNAT nem isso funciona sozinho. Nosso <a href="/learn/what-is-nat">guia de NAT</a> explica os detalhes.</p>

<h2>E o IPv6?</h2>
<p>O IPv6 tem endereços suficientes para que cada dispositivo receba o próprio endereço global. A <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">NIST Special Publication 800-119</a>, o guia de 2010 do NIST para implantar IPv6 com segurança, diz que isso torna o NAT desnecessário e que os endereços locais únicos substituíram os antigos endereços site-local. Em uma rede doméstica, é o firewall do roteador que decide qual tráfego de entrada passa. O IPv6 também tem faixas só locais. Os endereços locais únicos usam <code>fc00::/7</code>, e o <a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193</a> diz que não se espera que eles sejam roteáveis na internet global. Como o RFC 4193 define o bit "L" como 1 para prefixos atribuídos localmente, os que você encontra na prática começam com <code>fd</code>. Os endereços link-local (<code>fe80::/10</code>) funcionam em um único enlace, e o <a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291</a> diz que os roteadores não podem encaminhá-los. Veja <a href="/learn/what-is-ipv6">o que é IPv6</a> e <a href="/learn/ipv4-vs-ipv6">IPv4 vs IPv6</a>.</p>

<h2>Por que a diferença importa?</h2>
<ul>
<li>Para acessar de fora um dispositivo da sua casa, você precisa redirecionar uma porta do endereço público para o endereço privado desse dispositivo.</li>
<li>Os sites veem só o seu endereço público. Os endereços privados por trás dele não ficam diretamente visíveis para eles.</li>
<li>Um endereço privado no seu dispositivo é normal. Um endereço 169.254 significa que o dispositivo não recebeu um endereço do roteador, e um endereço 100.64 na WAN do roteador significa que você divide um endereço público com outros clientes.</li>
<li>Listas de bloqueio, limites de requisições e consultas de localização usam o endereço público, então afetam todo mundo na casa ao mesmo tempo. Nosso <a href="/learn/is-my-ip-address-blacklisted">guia de listas de bloqueio</a> mostra como verificar o seu.</li>
</ul>
<p>Para ver como os dois tipos se encaixam com os outros tipos de endereço, leia <a href="/learn/what-is-an-ip-address">o que é endereço IP</a>.</p>

<h2>Perguntas frequentes</h2>
<h3>192.168.1.1 é um endereço IP público ou privado?</h3>
<p>Privado. Tudo de 192.168.0.0 a 192.168.255.255 está na faixa privada do RFC 1918, e 192.168.1.1 era o endereço local do roteador na rede doméstica que testamos.</p>
<h3>100.64.x.x é um endereço IP privado?</h3>
<p>Não no sentido do RFC 1918, mas também não é público. O RFC 6598 reserva 100.64.0.0/10 como espaço de endereços compartilhado para provedores que usam CGNAT e diz que pacotes com esses endereços não podem ser encaminhados para além das fronteiras do provedor.</p>
<h3>Dois dispositivos podem ter o mesmo endereço IP privado?</h3>
<p>Sim, desde que estejam em redes diferentes. O seu notebook e o notebook de um vizinho podem ter, os dois, o endereço 192.168.1.23. Na mesma rede, cada dispositivo precisa do próprio endereço, por isso o roteador entrega um diferente para cada um.</p>
<h3>É seguro compartilhar meu endereço IP privado?</h3>
<p>Em geral, sim. Pacotes vindos da internet endereçados a ele não devem ser encaminhados, e o mesmo endereço existe em muitas outras casas, então, sozinho, ele não identifica você nem permite que alguém se conecte a você. O seu endereço público diz mais: veja <a href="/learn/can-someone-track-you-by-ip-address">alguém pode rastrear você pelo endereço IP?</a></p>
<h3>Todos os meus dispositivos compartilham um único endereço IP público?</h3>
<p>Na mesma rede doméstica e com IPv4, sim, porque o roteador traduz o endereço privado de cada dispositivo para o seu único endereço público. Por IPv6, cada dispositivo geralmente tem o próprio endereço global. Um celular nos dados móveis usa o endereço da operadora.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3927.html" rel="noopener">RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1122.html" rel="noopener">RFC 1122: Requirements for Internet Hosts, endereços de loopback (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv4-special-registry" rel="noopener">IANA IPv4 Special-Purpose Address Registry</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6890.html" rel="noopener">RFC 6890: Special-Purpose IP Address Registries (IETF)</a></li><li><a href="https://www.iana.org/assignments/iana-ipv6-special-registry" rel="noopener">IANA IPv6 Special-Purpose Address Registry</a></li><li><a href="https://www.iana.org/assignments/ipv6-unicast-address-assignments" rel="noopener">IANA IPv6 Global Unicast Address Assignments</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4193.html" rel="noopener">RFC 4193: Unique Local IPv6 Unicast Addresses (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4291.html" rel="noopener">RFC 4291: IP Version 6 Addressing Architecture (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5771.html" rel="noopener">RFC 5771: IANA Guidelines for IPv4 Multicast Address Assignments (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3022.html" rel="noopener">RFC 3022: Traditional IP Network Address Translator (IETF)</a></li><li><a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-119.pdf" rel="noopener">NIST SP 800-119: Guidelines for the Secure Deployment of IPv6 (PDF)</a></li><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft Learn: ipconfig</a></li><li><a href="https://support.apple.com/guide/mac-help/change-tcpip-settings-on-mac-mh14129/mac" rel="noopener">Apple Support: Change TCP/IP settings on Mac</a></li></ul>
`,
};
