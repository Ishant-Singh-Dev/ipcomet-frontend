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
<p>O endereço de onde um e-mail veio está no cabeçalho da mensagem. <a href="/learn/find-ip-address-from-email">Como encontrar um endereço IP no cabeçalho de um e-mail</a> mostra onde procurar no Gmail, no Outlook e em outros apps de e-mail.</p>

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
<p>Seu endereço público aparece no topo da nossa <a href="/">página inicial</a>, com seu endereço IPv6 logo abaixo, se você tiver um. Nosso guia sobre <a href="/learn/what-is-my-ip-address">o que significa cada linha do resultado do seu IP</a> explica os dados de localização, ISP e rede que aparecem junto. Para descobrir o endereço privado de um dispositivo:</p>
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

  "what-is-my-ip-address": `
<p><strong>Seu endereço IP</strong> é o número público que a sua conexão de internet usa para se comunicar com sites e aplicativos. Ele é atribuído pelo seu provedor de internet, todo site que você visita o vê, e você pode <a href="/">ver qual é o seu endereço IP</a> no topo da página inicial do ipcomet em cerca de um segundo.</p>
<p>A resposta curta fica mais interessante quando você percebe que a maioria das pessoas tem mais de um endereço. Seu roteador tem um público, seu celular ou notebook tem um privado dentro da rede de casa, e muitas conexões hoje têm um endereço IPv6 além de um IPv4. Este guia explica qual deles conta como "meu IP", por que ferramentas diferentes podem discordar e como verificar cada um.</p>

<h2>Qual endereço IP é o "meu IP"?</h2>
<p>Quando alguém pergunta "qual é o meu endereço IP", quase sempre quer saber o endereço público que os sites veem. Os outros endereços importam para configurar uma rede doméstica ou resolver um problema, mas nunca saem da sua rede local.</p>
<div class="tw"><table><tbody>
<tr><th>Endereço</th><th>Exemplo</th><th>Quem vê</th><th>Onde encontrar</th></tr>
<tr><td>IPv4 público</td><td class="mono">203.0.113.42</td><td>Todos os sites e aplicativos que você usa</td><td>O número grande na <a href="/">página inicial do ipcomet</a></td></tr>
<tr><td>IPv6 público</td><td class="mono">2001:db8:4f2a::1c</td><td>Os sites que você acessa por IPv6</td><td>A linha do IPv6 logo abaixo, na mesma página</td></tr>
<tr><td>IPv4 privado (local)</td><td class="mono">192.168.1.23</td><td>Só os dispositivos da sua rede de casa ou do escritório</td><td>As configurações de rede do seu dispositivo</td></tr>
<tr><td>IPv6 link-local</td><td class="mono">fe80::1c</td><td>Só o segmento da rede local</td><td>As configurações de rede do seu dispositivo</td></tr>
</tbody></table></div>
<p>Os endereços de exemplo deste guia vêm de faixas reservadas para documentação (o <a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737</a> para IPv4 e o <a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849</a> para IPv6), então não pertencem a ninguém. Para entender melhor a diferença entre a primeira e a terceira linha da tabela, leia <a href="/learn/public-vs-private-ip-address">IP público e privado</a>.</p>

<h2>Qual é o meu endereço IP público?</h2>
<p>Seu endereço IP público é o que o seu provedor de internet dá à sua conexão. Em casa, ele pertence ao seu roteador, e todos os celulares, notebooks e TVs atrás desse roteador o compartilham. O roteador anota qual dispositivo pediu o quê, uma tarefa chamada <a href="/learn/what-is-nat">tradução de endereços de rede (NAT)</a>, então um site só vê o endereço público do roteador.</p>
<p>Nos dados móveis, o endereço público pertence à rede da operadora, e não só ao seu celular, e ele costuma mudar quando você alterna entre o Wi-Fi e os dados móveis. Por isso o seu IP no celular pode parecer completamente diferente do IP do computador de casa, mesmo com os dois no mesmo cômodo.</p>
<p>Alguns provedores vão além e dividem um único endereço IPv4 público entre muitos clientes. Se o endereço WAN do seu próprio roteador estiver entre 100.64.0.0 e 100.127.255.255, o bloco 100.64.0.0/10 que o <a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598</a> reserva para o NAT de nível de operadora, o endereço que os sites veem não é só seu. Nosso guia sobre <a href="/learn/what-is-cgnat">CGNAT</a> mostra como identificar isso e o que deixa de funcionar com ele.</p>

<h2>Qual é o meu endereço IPv4?</h2>
<p>Seu endereço IPv4 é aquele formato conhecido de quatro números separados por pontos, cada um entre 0 e 255. Endereços IPv4 têm 32 bits, como define o <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a>, a especificação original do Internet Protocol, de 1981, o que permite cerca de 4,3 bilhões de endereços no total. Esse limite é o motivo de as redes domésticas compartilharem um único endereço público e de os provedores usarem NAT de nível de operadora.</p>
<p>O ipcomet mostra seu endereço IPv4 público como o número principal, mesmo que o seu navegador tenha se conectado por IPv6. O IPv4 ainda é o endereço que jogos, ferramentas de acesso remoto e equipes de suporte costumam pedir. Seu endereço IPv6 aparece na linha logo abaixo.</p>

<h2>Qual é o meu endereço IPv6?</h2>
<p>Seu endereço IPv6 é o mais longo, escrito em grupos de letras e números separados por dois-pontos. Endereços IPv6 têm 128 bits, segundo o <a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200</a>, o suficiente para que cada dispositivo tenha o próprio endereço público, sem precisar compartilhar. Se a linha do IPv6 na página inicial disser que ele não foi detectado, o seu provedor ou a sua rede ainda não oferece IPv6, o que ainda é comum e não é algo que você precise corrigir.</p>
<p>Duas coisas fazem os endereços IPv6 parecerem instáveis:</p>
<ul>
<li><strong>Endereços temporários.</strong> A maioria dos celulares e computadores cria endereços IPv6 temporários aleatórios para as conexões de saída e os substitui com o tempo, para que os sites não consigam acompanhar um mesmo endereço por muito tempo. O <a href="https://www.rfc-editor.org/rfc/rfc8981.html" rel="noopener">RFC 8981</a> define como padrão um dia até que um novo endereço passe a ser o preferido e dois dias até que o antigo pare de funcionar.</li>
<li><strong>O IPv6 é tentado primeiro.</strong> Quando um site aceita as duas versões, navegadores e sistemas operacionais geralmente preferem o IPv6 e recorrem ao IPv4 se ele estiver lento. O <a href="https://www.rfc-editor.org/rfc/rfc8305.html" rel="noopener">RFC 8305</a>, o método "Happy Eyeballs", pressupõe essa preferência e recomenda esperar cerca de 250 milissegundos antes de tentar a outra versão.</li>
</ul>
<p>Assim, um site que mostra só um endereço pode exibir seu endereço IPv6 em uma visita e seu endereço IPv4 em outra. Nosso guia sobre <a href="/learn/what-is-ipv6">IPv6</a> explica em detalhes o formato e os tipos de endereço.</p>

<h2>Qual é o meu endereço IP privado?</h2>
<p>Seu endereço IP privado identifica seu dispositivo dentro da sua própria rede, e os sites nunca o veem. O <a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918</a> reserva três blocos para esse uso: de 10.0.0.0 a 10.255.255.255, de 172.16.0.0 a 172.31.255.255 e de 192.168.0.0 a 192.168.255.255. A maioria dos roteadores domésticos distribui endereços que começam com 192.168 ou 10.</p>
<p>Você precisa do endereço privado para configurar o redirecionamento de portas, conectar uma impressora ou acessar outro computador da casa. Os jeitos mais rápidos de vê-lo:</p>
<ul>
<li>Windows: abra o Prompt de Comando, rode <code>ipconfig</code> e leia a linha Endereço IPv4.</li>
<li>Mac: rode <code>ipconfig getifaddr en0</code> no Terminal para ver o do Wi-Fi.</li>
<li>Linux: rode <code>ip addr</code> e veja a linha <code>inet</code> da sua conexão ativa.</li>
</ul>
<p>Nos celulares, ele aparece nos detalhes da rede Wi-Fi à qual você está conectado. Nosso guia sobre <a href="/learn/how-to-find-your-ip-address">como descobrir seu endereço IP</a> tem os passos para cada dispositivo, e <a href="/learn/find-router-ip-address">como descobrir o endereço IP do seu roteador</a> trata do endereço do gateway.</p>

<h2>O que mais uma verificação de IP mostra?</h2>
<p>Um verificador de IP mostra mais do que o número. A <a href="/">página inicial do ipcomet</a> também informa a região de onde o endereço parece vir, a rede dona dele e um nome de DNS reverso. Cada dado é calculado para a requisição que o seu navegador acabou de fazer, e nada é guardado. Veja o quanto dá para confiar em cada um:</p>
<div class="tw"><table><tbody>
<tr><th>Campo</th><th>O que informa</th><th>Confiabilidade</th></tr>
<tr><td>Cidade, país, código postal e coordenadas</td><td>Onde um banco de dados de geolocalização situa o seu bloco de endereços</td><td>O país costuma estar certo; a cidade costuma ser o ponto de conexão mais próximo do seu provedor</td></tr>
<tr><td>Fuso horário</td><td>Um nome de fuso como America/Sao_Paulo, do <a href="https://www.iana.org/time-zones" rel="noopener">banco de dados de fusos horários da IANA</a></td><td>Correto sempre que o país e a região estiverem</td></tr>
<tr><td>ISP</td><td>A organização que detém o bloco de endereços</td><td>Confiável</td></tr>
<tr><td>ASN</td><td>O número da rede que roteia o endereço</td><td>Confiável</td></tr>
<tr><td>Tipo de rede</td><td>Nossa estimativa: provedor residencial ou móvel, empresa de hospedagem ou data center, ou VPN</td><td>Uma pista forte, não uma prova</td></tr>
<tr><td>Nome de host</td><td>O nome de DNS reverso que o seu provedor definiu para o endereço</td><td>Exato, e vazio em muitas conexões residenciais</td></tr>
</tbody></table></div>
<p>A localização vem de bancos de dados que associam blocos de endereços a lugares, não do GPS nem do seu dispositivo. Os blocos de endereços são registrados em nome de organizações de um país específico, então o país costuma estar certo. A cidade muitas vezes é aquela por onde o seu provedor encaminha o tráfego e, nos dados móveis, pode ficar a centenas de quilômetros. O código postal e as coordenadas marcam um ponto para a região inteira, não a sua casa. As redes podem publicar onde os seus endereços são usados em um geofeed, um formato definido no <a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805</a>, e os fornecedores de bancos de dados podem usá-lo para corrigir os seus dados.</p>
<p>A linha do ISP mostra quem detém o bloco de endereços. Em casa é o seu provedor de internet, mas numa VPN, numa rede corporativa ou num servidor na nuvem é o operador dessa rede, e por isso quem usa VPN costuma ver aqui uma empresa de hospedagem. O ASN é o número de sistema autônomo dessa rede: o <a href="https://www.rfc-editor.org/rfc/rfc1930.html" rel="noopener">RFC 1930</a> define um sistema autônomo como um grupo conectado de prefixos IP operado por um ou mais operadores de rede sob uma única política de roteamento. Um ASN pode cobrir milhões de clientes, então identifica o seu provedor, não você. A <a href="/asn-lookup">consulta de ASN</a> mostra quem detém qualquer número de AS, e <a href="/learn/what-is-my-isp">qual é o meu provedor</a> trata do lado do provedor.</p>
<p>O tipo de rede se baseia em quem é dono do bloco de endereços e em pistas do nome de host. Alguns sites pontuam os visitantes por esse dado, e esse é um dos motivos pelos quais uma VPN pode gerar verificações extras, e a <a href="/reputation">verificação de reputação de IP</a> também testa listas de bloqueio públicas. O nome de host é o registro de DNS reverso (PTR) do seu endereço. Muitas conexões residenciais não têm nenhum, o que é normal. Nosso guia sobre <a href="/learn/what-is-reverse-dns">DNS reverso</a> explica por que os servidores de e-mail o verificam.</p>

<h2>Por que sites diferentes mostram um endereço IP diferente?</h2>
<p>Dois verificadores de IP podem estar certos e mesmo assim discordar. Os motivos mais comuns, na ordem em que nós os verificaríamos:</p>
<div class="tw"><table><tbody>
<tr><th>O que você vê</th><th>Motivo provável</th><th>O que fazer</th></tr>
<tr><td>Um site mostra IPv4 e outro mostra IPv6</td><td>Sua conexão tem os dois, e cada site se conectou por um deles</td><td>Compare as linhas do IPv4 e do IPv6 na <a href="/">página inicial</a></td></tr>
<tr><td>O endereço mudou desde ontem</td><td>Seu provedor atribui um endereço dinâmico, ou o seu endereço IPv6 temporário foi trocado por outro</td><td>Leia <a href="/learn/why-does-my-ip-address-change">por que o seu endereço IP muda</a></td></tr>
<tr><td>O endereço de uma VPN em um site e o seu endereço real em outro</td><td>A VPN está desligada em um dos navegadores, ou uma extensão do navegador passa só algumas abas por um proxy</td><td>Faça o <a href="/webrtc">Teste de vazamento WebRTC</a> e veja <a href="/learn/is-my-vpn-working">se a sua VPN está funcionando</a></td></tr>
<tr><td>O celular e o notebook mostram endereços diferentes</td><td>Um está nos dados móveis e o outro no Wi-Fi</td><td>Coloque os dois na mesma rede e verifique de novo</td></tr>
<tr><td>O endereço WAN do seu roteador é diferente da resposta do site</td><td>Seu provedor usa NAT de nível de operadora</td><td>Leia <a href="/learn/what-is-cgnat">o que é CGNAT</a></td></tr>
<tr><td>Cada verificador, ou cada atualização da página, mostra um endereço IPv4 diferente</td><td>Seu roteador divide o tráfego entre mais de uma linha de internet (balanceamento de carga ou failover), ou a sua operadora móvel envia cada conexão por um endereço compartilhado diferente</td><td>Não há nada para corrigir: cada um deles é um endereço público real da sua conexão. A <a href="/">página inicial</a> avisa quando vê dois</td></tr>
</tbody></table></div>
<p>A localização ao lado do seu endereço também pode parecer errada, porque vem de um banco de dados de blocos de endereços, e não do GPS. Nosso guia sobre <a href="/learn/why-is-my-ip-location-wrong">por que a localização do seu IP está errada</a> explica por que ela muitas vezes aponta para o hub de rede mais próximo do seu provedor.</p>

<h2>Como ver meu endereço IP pelo terminal?</h2>
<p>Faça uma requisição à página inicial do ipcomet com o curl, por HTTPS, e ela responde com o seu endereço público em uma única linha de texto:</p>
<pre><code>curl https://ipcomet.com</code></pre>
<p>Rodamos esse comando em 30 de outubro de 2026 e recebemos de volta o endereço e mais nada. Adicione <code>-4</code> ou <code>-6</code> depois de <code>curl</code> para pedir uma versão específica. Inclua <code>https://</code>: uma requisição simples com <code>http://</code> é redirecionada, e o curl mostra a página de redirecionamento, a menos que você adicione <code>-L</code>. Para scripts, <code>https://ipcomet.com/api/ip</code> sempre retorna texto simples. A <a href="/developers">página da API de IP grátis</a> lista todos os endpoints, e nosso guia sobre <a href="/learn/get-public-ip-address-command-line">como ver seu IP público pela linha de comando</a> cobre o CMD, o PowerShell e o Terminal.</p>

<h2>É um problema os sites verem meu endereço IP?</h2>
<p>Para a maioria das pessoas, não. Seu endereço público mostra mais ou menos onde o seu provedor conecta você, muitas vezes sua cidade ou região, e qual provedor você usa. Ele não mostra seu nome, seu endereço residencial nem seu histórico de navegação. Só o seu provedor consegue associar um endereço a uma conta de cliente, e normalmente só faz isso por exigência legal.</p>
<p>Se você quer esconder seu endereço dos sites que visita, uma VPN ou um proxy o substitui pelo deles. Leia <a href="/learn/can-someone-track-you-by-ip-address">se alguém pode rastrear você pelo endereço IP</a> para entender os limites, e <a href="/learn/how-to-hide-your-ip-address">como esconder seu endereço IP</a> para ver as opções.</p>

<h2>Perguntas frequentes</h2>
<h3>Meu endereço IP é o mesmo que o endereço do meu Wi-Fi?</h3>
<p>Não exatamente. Seu dispositivo tem um endereço privado na sua rede Wi-Fi, como 192.168.1.23, e o roteador tem o endereço público que os sites veem. "Meu IP" geralmente quer dizer o público.</p>
<h3>Todos os dispositivos da minha casa têm o mesmo endereço IP?</h3>
<p>Eles compartilham um único endereço IPv4 público por meio do roteador, então os sites veem o mesmo endereço para todos eles. Mesmo assim, cada dispositivo tem o próprio endereço privado e, por IPv6, cada um geralmente também tem o próprio endereço público.</p>
<h3>Duas pessoas podem ter o mesmo endereço IP?</h3>
<p>Sim. Todo mundo na mesma rede doméstica compartilha um único endereço IPv4 público, e os provedores que usam NAT de nível de operadora dividem um endereço entre muitos clientes ao mesmo tempo.</p>
<h3>Qual é o meu endereço IP no celular?</h3>
<p>Abra a <a href="/">página inicial do ipcomet</a> no navegador do celular. No Wi-Fi, você vai ver o endereço público do seu roteador e, nos dados móveis, o da sua operadora.</p>
<h3>Meu endereço IP muda?</h3>
<p>A maioria das conexões residenciais e móveis recebe endereços dinâmicos, que podem mudar depois que o roteador é reiniciado, depois de uma reconexão ou ao fim de um tempo de concessão definido. Os endereços IPv6 temporários também mudam sozinhos. Um endereço fixo geralmente é uma opção paga do seu provedor.</p>
<h3>A localização do meu IP é a minha localização real?</h3>
<p>Não. É uma estimativa da região à qual o seu bloco de endereços pertence, muitas vezes a cidade onde o seu provedor conecta você. O código postal e as coordenadas são um ponto dessa região, não a sua casa.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc6598.html" rel="noopener">RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8981.html" rel="noopener">RFC 8981: Temporary Address Extensions for Stateless Address Autoconfiguration in IPv6 (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8305.html" rel="noopener">RFC 8305: Happy Eyeballs Version 2 (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc5737.html" rel="noopener">RFC 5737: IPv4 Address Blocks Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc3849.html" rel="noopener">RFC 3849: IPv6 Address Prefix Reserved for Documentation (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805: A Format for Self-Published IP Geolocation Feeds (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1930.html" rel="noopener">RFC 1930: Guidelines for creation, selection, and registration of an Autonomous System (IETF)</a></li><li><a href="https://www.iana.org/time-zones" rel="noopener">IANA: Time Zone Database</a></li></ul>
`,

  "can-someone-track-you-by-ip-address": `
<p>Resposta curta: alguém pode descobrir mais ou menos onde você está e qual é o seu provedor de internet, mas não consegue encontrar seu nome nem seu endereço residencial só pelo seu endereço IP. Veja o que é e o que não é possível.</p>

<h2>O que o seu endereço IP revela?</h2>
<ul>
<li><strong>Seu provedor de internet</strong> e a rede à qual o endereço pertence.</li>
<li><strong>Sua localização aproximada</strong>, geralmente o país e, muitas vezes, a cidade ou a região. A precisão varia, e com frequência ela aponta para o centro regional do seu provedor em vez da sua casa. Veja <a href="/learn/why-is-my-ip-location-wrong">por que um endereço IP mostra a localização errada</a> para entender as causas.</li>
<li><strong>Seu tipo de conexão</strong>, como residencial, móvel ou data center.</li>
</ul>
<p>Você pode ver exatamente o que os outros veem usando a nossa <a href="/lookup">Consulta de IP</a> no seu próprio endereço. Nosso guia sobre <a href="/learn/what-is-my-ip-address">o que um resultado de "meu IP" mostra</a> explica cada campo, da localização e do provedor até o ASN, e o quanto dá para confiar no resultado.</p>

<h2>O que o seu endereço IP não revela?</h2>
<ul>
<li>Seu nome, e-mail ou número de telefone.</li>
<li>Seu endereço residencial.</li>
<li>Os sites que você visita ou o conteúdo do seu tráfego.</li>
</ul>
<p>Só o seu provedor de internet sabe qual cliente usava um determinado endereço em um determinado momento, e ele entrega essa informação às autoridades mediante o devido processo legal, não ao público.</p>

<h2>Como as pessoas conseguem o seu endereço IP?</h2>
<p>Qualquer site, servidor ou par (peer) com que você se conecta vê o seu endereço. As formas mais comuns de coletá-lo incluem visitar um site, entrar em um lobby de jogo ou em um chat de voz, usar compartilhamento de arquivos P2P e clicar em um link para uma página controlada por outra pessoa. Normalmente, o e-mail não expõe o seu endereço ao destinatário se você usa um grande provedor de webmail, mas <a href="/learn/find-ip-address-from-email">alguns sistemas de e-mail o incluem nos cabeçalhos da mensagem</a>.</p>

<h2>O que alguém pode fazer com o seu endereço IP?</h2>
<ul>
<li><strong>Inundar a sua conexão</strong> com tráfego (um ataque de negação de serviço), algo visto com mais frequência em brigas de jogos online.</li>
<li><strong>Procurar portas abertas</strong> e serviços expostos, como área de trabalho remota ou câmeras.</li>
<li><strong>Localizar você de forma aproximada</strong> ou bloquear seu acesso a um serviço.</li>
</ul>
<p>Ter o seu endereço não permite que alguém leia os seus arquivos ou assuma o controle do seu computador. Para isso, é preciso uma falha, como um serviço exposto ou um phishing bem-sucedido.</p>

<h2>Como se proteger</h2>
<ol>
<li>Esconda o seu endereço dos sites que você visita com uma VPN confiável ou com outro método de <a href="/learn/how-to-hide-your-ip-address">como esconder seu endereço IP</a>.</li>
<li>Mantenha o firmware do roteador e os seus dispositivos atualizados e não exponha serviços de que você não precisa. Veja o que está aberto com o nosso <a href="/port">Verificador de portas</a>.</li>
<li>Evite clicar em links de desconhecidos, principalmente em jogos e chats.</li>
<li>Se o seu endereço estiver sendo atacado, peça ao seu provedor para <a href="/learn/how-to-change-your-ip-address">trocá-lo</a>.</li>
<li>Teste se há <a href="/learn/webrtc-leak-explained">vazamentos de WebRTC</a>, que podem expor o seu endereço real por trás de uma VPN.</li>
</ol>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc8805.html" rel="noopener">RFC 8805: A Format for Self-Published IP Geolocation Feeds (IETF)</a></li><li><a href="https://coveryourtracks.eff.org/" rel="noopener">EFF: Cover Your Tracks (teste de fingerprinting do navegador)</a></li></ul>
`,

  "how-to-hide-your-ip-address": `
<p>Para esconder seu endereço IP, envie seu tráfego por outro computador, para que os sites vejam o endereço desse computador em vez do seu. Uma VPN faz isso para todos os apps de um dispositivo. O Tor Browser e a Retransmissão Privada do iCloud fazem isso na navegação, um proxy faz isso para um app, e outra rede dá a você um endereço diferente enquanto você continuar conectado a ela. O modo anônimo, apagar os cookies e reiniciar o roteador não escondem o seu IP.</p>
<ul>
<li>Para o dispositivo inteiro, use uma VPN em que você confie e ative o kill switch ou a opção de conexão sempre ativa dela, para que nenhum app escape por fora quando o túnel cair.</li>
<li>Só para navegar, use o Tor Browser, ou a Retransmissão Privada no Safari, se você paga pelo iCloud+.</li>
<li>Para um app ou um teste, configure um proxy nesse app.</li>
<li>Não dá para bloquear nem criptografar o endereço em si. Todo pacote precisa de um endereço de retorno, então esconder o seu significa pegar emprestado o endereço de outro.</li>
</ul>

<h2>Esconder ou mudar seu endereço IP</h2>
<p>São coisas diferentes. <strong>Mudar o seu IP</strong> significa que seu provedor atribui a você um novo endereço, que continua ligado ao seu provedor e à sua região. <strong>Esconder o seu IP</strong> significa que seu tráfego sai para a internet por um endereço que não é o seu, então os sites nunca veem o seu. Se você só quer um novo endereço do seu provedor, leia <a href="/learn/how-to-change-your-ip-address">como mudar seu endereço IP</a>. Se quer o contrário, um endereço que pare de mudar, você precisa de um IP estático do seu provedor, como explicamos em <a href="/learn/static-vs-dynamic-ip-address">IP estático e dinâmico</a>.</p>

<h2>Os cinco métodos em resumo</h2>
<div class="tw"><table><tbody>
<tr><th>Método</th><th>Esconde o IP dos sites</th><th>Criptografa o tráfego</th><th>O que cobre</th></tr>
<tr><td><strong>VPN</strong></td><td>Sim</td><td>Sim</td><td>Todos os apps do dispositivo</td></tr>
<tr><td><strong>Tor Browser</strong></td><td>Sim</td><td>Sim, em camadas</td><td>Só o Tor Browser</td></tr>
<tr><td><strong>Proxy</strong></td><td>Sim</td><td>Geralmente não</td><td>Um app ou navegador</td></tr>
<tr><td><strong>Retransmissão Privada do iCloud</strong></td><td>Sim</td><td>Sim</td><td>Safari, consultas DNS e parte do tráfego dos apps</td></tr>
<tr><td><strong>Outra rede</strong></td><td>Troca pelo endereço dessa rede</td><td>Não</td><td>O dispositivo inteiro</td></tr>
</tbody></table></div>

<h2>Dá para bloquear ou criptografar seu endereço IP?</h2>
<p>Não. Seu endereço fica no campo de endereço de origem de todo pacote que você envia. O <a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200</a> define esse campo, no IPv6, como o endereço de quem originou o pacote, e o cabeçalho IPv4 do <a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791</a> tem o mesmo campo. O servidor envia a resposta para esse endereço. Uma requisição sem um endereço de origem utilizável não recebe resposta, então não há nada do seu lado para bloquear.</p>
<p>O que as pessoas chamam de criptografar um endereço IP é tunelamento. Uma VPN criptografa todo o seu pacote original, incluindo os endereços originais, e o coloca dentro de um novo pacote que vai de você até o servidor da VPN. O padrão IPsec, <a href="https://www.rfc-editor.org/rfc/rfc4301.html" rel="noopener">RFC 4301</a>, descreve esse modo túnel como um cabeçalho IP externo com a origem e o destino do túnel e um cabeçalho interno com a origem e o destino reais. O site só vê pacotes saindo do servidor da VPN, com o endereço do servidor neles. Seu provedor de internet continua vendo seu endereço real se comunicando com o servidor da VPN, porque o pacote externo precisa chegar até lá.</p>

<h2>1. Use uma VPN</h2>
<p>Uma VPN (rede privada virtual) envia todo o seu tráfego por um túnel criptografado até um servidor operado pela empresa da VPN. Os sites veem o endereço do servidor, e seu provedor de internet vê sua conexão com o servidor da VPN, mas não os sites dentro dela. Para a maioria das pessoas, esta é a opção mais prática, porque cobre todos os apps e funciona com qualquer navegador.</p>
<p>O problema é a confiança. A Federal Trade Commission (FTC) dos Estados Unidos <a href="https://web.archive.org/web/20260926112952/https://www.ftc.gov/business-guidance/blog/2018/02/market-vpn-app" rel="noopener">observa</a> que um app de VPN recebe permissão para interceptar todo o seu tráfego de internet e que ele transfere a confiança da sua rede para o provedor da VPN. Escolha com cuidado:</p>
<ul>
<li>Procure uma auditoria de segurança independente e uma política clara de não guardar registros (no-logs).</li>
<li>Confirme que ela tem kill switch, que corta sua conexão se o túnel cair, e proteção contra vazamentos de WebRTC, DNS e IPv6.</li>
<li>Leia a política de privacidade, seja a VPN gratuita ou paga, para ver o que a empresa guarda e com quem compartilha.</li>
</ul>

<h2>2. Use o Tor Browser</h2>
<p>O Tor envia o tráfego do seu navegador por três retransmissores operados por voluntários: um de guarda, um intermediário e um de saída (<a href="https://community.torproject.org/relay/types-of-relays/" rel="noopener">Tor Project: tipos de retransmissores</a>). Nenhum retransmissor sozinho sabe ao mesmo tempo quem você é e para onde você está indo, e o site vê o endereço do retransmissor de saída em vez do seu. O Tor é gratuito e, dos cinco métodos, é o que dá mais anonimato na navegação, mas só para o tráfego dentro do Tor Browser. Ele é lento, não serve para streaming nem para downloads grandes, e <a href="https://support.torproject.org/tor-browser/general/website-blocking-tor-exits/" rel="noopener">alguns sites bloqueiam usuários do Tor</a> porque não conseguem distingui-los de tráfego automatizado. Você pode ver como um endereço do Tor aparece para o mundo com a nossa ferramenta <a href="/reputation">Reputação de IP</a>.</p>

<h2>3. Use um proxy</h2>
<p>Um proxy encaminha as requisições de um app ou navegador por outro servidor. É simples e barato, e útil para tarefas específicas, como testar como um site aparece visto de outro país. Mas um proxy geralmente não criptografa seu tráfego, só cobre o app que você configura e é fácil de configurar errado. Um navegador também pode contorná-lo pelo WebRTC e revelar seu endereço real, então faça o <a href="/webrtc">Teste de vazamento WebRTC</a>. Você está confiando totalmente no operador do proxy. Nosso guia sobre <a href="/learn/proxy-anonymity-levels">níveis de anonimato de proxy</a> explica quais proxies repassam seu endereço real para o site mesmo assim.</p>

<h2>4. Use a Retransmissão Privada do iCloud (dispositivos Apple)</h2>
<p>Se você paga pelo iCloud+, a Retransmissão Privada envia o tráfego do Safari por dois retransmissores separados. A Apple opera o primeiro e outra empresa opera o segundo, então nenhuma das partes consegue ver ao mesmo tempo quem você é e quais sites você visita. O segundo retransmissor dá a você um endereço temporário, e a <a href="https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" rel="noopener">visão geral da Apple</a> diz que esses endereços correspondem ao seu país ou região. Ela cobre a navegação no Safari, as consultas DNS e o tráfego não criptografado dos apps, então o tráfego criptografado de outros apps continua usando seu endereço real. Ela não está disponível em todos os países ou regiões.</p>

<h2>5. Mude para outra rede</h2>
<p>Conectar-se pelo hotspot do celular ou por uma rede Wi-Fi pública dá a você um endereço público diferente enquanto você continuar conectado a ela. É gratuito e imediato, mas não protege mais nada. O dono da rede pode ver a quais sites você se conecta, mas não o conteúdo das páginas HTTPS.</p>

<h2>Como esconder seu endereço IP em um só navegador</h2>
<p>Para esconder seu endereço só enquanto navega, use um navegador com um retransmissor embutido ou aponte um navegador para um proxy. Todo o resto do dispositivo continua usando seu endereço normal.</p>
<ul>
<li>O Tor Browser, no computador ou no Android, envia o próprio tráfego pelo Tor e nada mais.</li>
<li>O Safari no Mac, no iPhone ou no iPad usa a Retransmissão Privada do iCloud depois que você a ativa.</li>
<li>Um navegador que tem a própria configuração de proxy pode usar um proxy que o resto do dispositivo ignora. Nosso guia sobre <a href="/learn/how-to-check-if-a-proxy-is-working">como verificar se um proxy está funcionando</a> mostra como confirmar.</li>
</ul>
<p>O Safari com a Retransmissão Privada e um navegador configurado para usar proxy têm o mesmo ponto fraco. O WebRTC, o recurso do navegador por trás das chamadas de vídeo, consegue encontrar endereços fora do proxy. O <a href="https://www.rfc-editor.org/rfc/rfc8828.html" rel="noopener">RFC 8828</a>, que define as regras de endereço do WebRTC, observa que uma página da web pode descobrir endereços que não estão expostos à internet e que, com algumas configurações de VPN, ela pode encontrar o endereço público do seu provedor além do da VPN. Depois de configurar qualquer método só para o navegador, faça o <a href="/webrtc">Teste de vazamento WebRTC</a> e, se ele mostrar seu endereço real, leia <a href="/learn/webrtc-leak-explained">como funcionam os vazamentos de WebRTC</a>.</p>

<h2>Como esconder seu endereço IP no iPhone</h2>
<p>O iPhone tem dois ajustes integrados que escondem seu endereço de alguns sites, e funciona com qualquer app de VPN para o resto.</p>
<ol>
<li>Ative a Retransmissão Privada do iCloud (só com iCloud+): abra os Ajustes, toque no seu nome, depois em iCloud e depois em Retransmissão Privada.</li>
<li>Confira se Limitar Rastreamento de Endereço IP está ativado: abra os Ajustes, depois Wi-Fi, e toque no botão Mais Informações ao lado da sua rede. Para dados móveis, o ajuste fica em Ajustes, depois Celular, abaixo do seu número de telefone (no iOS 18 ou anterior, em Opções de Dados Celulares). A <a href="https://support.apple.com/guide/mac-help/wi-fi-settings-on-mac-mh11935/mac" rel="noopener">Apple descreve o mesmo ajuste no Mac</a> como uma forma de esconder seu endereço de rastreadores conhecidos no Mail e no Safari, então ele não esconde o endereço por completo. Desativá-lo também desativa a Retransmissão Privada nessa rede.</li>
<li>Instale um app de VPN de boa reputação, permita que ele adicione uma configuração de VPN e conecte. Isso cobre todos os apps do celular.</li>
<li>Para o Tor, o Tor Project recomenda o Onion Browser no iOS, só para navegação.</li>
</ol>

<h2>Como esconder seu endereço IP no Android</h2>
<ol>
<li>Instale um app de VPN e conecte, ou adicione uma VPN em Configurações, depois Rede e Internet, depois VPN (os nomes variam conforme o fabricante do celular). Toque no ícone de configurações ao lado da VPN e ative VPN sempre ativa, se a opção aparecer. O <a href="https://support.google.com/android/answer/9089766?hl=en" rel="noopener">Google observa</a> que uma VPN configurada por um app pode não oferecer essa opção ali, então procure também uma opção de conexão sempre ativa ou de kill switch no próprio app.</li>
<li>Instale o Tor Browser para Android pelo Google Play, pelo F-Droid ou pelo site do Tor Project. Ele exige Android 8.0 ou mais recente e esconde seu endereço na navegação feita nesse app.</li>
<li>Troque o Wi-Fi pelos dados móveis. Você recebe um endereço diferente, mas ele não fica escondido da sua operadora.</li>
</ol>
<p>A configuração DNS particular do Android não esconde o IP. O Google diz que ela protege só as perguntas e respostas de DNS e não pode proteger mais nada, então os sites continuam vendo seu endereço.</p>

<h2>O que não esconde seu endereço IP?</h2>
<ul>
<li>O modo privado ou anônimo só impede que o navegador guarde os sites que você visitou depois que você fecha todas as janelas privadas. A <a href="https://support.google.com/chrome/answer/95464?hl=en" rel="noopener">página de ajuda do Chrome</a> diz que os sites que você visita e quem administra sua rede ainda podem ver sua atividade. Os sites continuam vendo seu endereço IP.</li>
<li>Apagar os cookies ou trocar de navegador não muda nada no seu IP.</li>
<li>Reiniciar o modem ou pedir um novo endereço ao seu provedor pode mudar o endereço, mas não o esconde. Ele continua sendo um endereço do seu provedor na sua região.</li>
<li>O NAT do seu roteador esconde da internet os endereços IPv4 privados dos seus dispositivos, mas seu endereço público continua visível. Veja <a href="/learn/public-vs-private-ip-address">IP público e privado</a>.</li>
</ul>

<h2>Como verificar se funcionou</h2>
<ol>
<li>Abra a nossa ferramenta <a href="/">Meu IP</a> com o método desligado e anote seu endereço, sua localização e sua rede.</li>
<li>Ligue o método e recarregue a página. O endereço, a localização e a rede devem ser todos diferentes, embora com a Retransmissão Privada a localização possa continuar perto da sua. Por exemplo, se antes a linha Rede mostrava seu provedor residencial e sua cidade, com a VPN ligada ela deve mostrar a rede de hospedagem da empresa da VPN e a cidade do servidor que você escolheu.</li>
<li>Olhe as linhas IPv4 e IPv6. Se uma delas ainda mostrar seu endereço real, essa parte do seu tráfego está vazando por fora do túnel.</li>
<li>Faça o <a href="/webrtc">Teste de vazamento WebRTC</a>.</li>
<li>Use a ferramenta <a href="/reputation">Reputação de IP</a> para ver como seu novo endereço aparece. Um endereço de VPN normalmente aparece como rede de hospedagem, e isso é esperado.</li>
</ol>

<h3>Verifique IPv4 e IPv6 separadamente pelo terminal</h3>
<p>Uma VPN que só cuida do IPv4 pode mandar seu tráfego IPv6 direto por fora do túnel. O <a href="https://www.rfc-editor.org/rfc/rfc7359.html" rel="noopener">RFC 7359</a> descreve esse vazamento: em uma conexão com IPv4 e IPv6, os pacotes para destinos IPv6 saem sem criptografia pelo seu roteador normal. Peça cada tipo de endereço separadamente:</p>
<pre><code>curl -4 https://ipcomet.com/api/ip
curl -6 https://ipcomet.com/api/ip</code></pre>
<p>Com a VPN ligada, as duas linhas devem mostrar endereços que pertencem à VPN. Se a segunda linha mostrar um endereço do seu próprio provedor, o IPv6 está vazando. Ative a proteção contra vazamento de IPv6 da VPN ou experimente outro provedor.</p>
<p>Esta verificação serve para VPN, que cobre o dispositivo inteiro. O Tor Browser, a Retransmissão Privada e um proxy configurado em um só navegador não levam o tráfego do curl, então, nesses casos, use a ferramenta Meu IP e o Teste de vazamento WebRTC dentro desse navegador.</p>
<p>Testamos os dois comandos em 2 de novembro de 2026 em um Mac (curl 8.7.1) com conexão cabeada, sem VPN e sem endereço IPv6 público. Os dois retornaram o mesmo endereço IPv4. Adicionar <code>-v</code> mostrou o motivo: o macOS respondeu à consulta IPv6 com um endereço IPv4 mapeado que começa com <code>::ffff:</code>, então a requisição <code>-6</code> saiu por IPv4 mesmo assim. Em um Mac, um endereço IPv4 na segunda linha significa que a conexão não tem IPv6 funcionando, e não que o IPv6 está vazando. Com IPv6 de verdade, a segunda linha mostra um endereço escrito com dois-pontos.</p>

<h2>O que esconder seu IP não faz?</h2>
<p>Não deixa você anônimo. Os sites ainda podem reconhecer você por logins, cookies e pela impressão digital (fingerprint) do seu navegador, que a nossa página <a href="/browser">Info do navegador</a> permite inspecionar. Também não protege você de malware nem de phishing. As leis sobre VPN e Tor variam de país para país, e nenhuma dessas ferramentas torna legal um ato ilegal, então confira as regras de onde você mora.</p>

<h2>Qual método escolher?</h2>
<ul>
<li>Privacidade no dia a dia em todos os seus dispositivos: uma VPN que passe na lista de verificação acima.</li>
<li>Máximo de anonimato na navegação: Tor Browser.</li>
<li>Uma troca rápida e pontual de endereço: o hotspot do celular.</li>
<li>Usuários de Apple que usam principalmente o Safari: Retransmissão Privada do iCloud.</li>
</ul>
<p>Para ver o quadro completo do que um endereço revela sobre você, leia <a href="/learn/can-someone-track-you-by-ip-address">alguém pode rastrear você pelo endereço IP?</a></p>

<h2>Perguntas frequentes</h2>
<h3>Uma VPN esconde meu endereço IP?</h3>
<p>Sim, dos sites e serviços que você acessa, que veem o endereço do servidor da VPN no lugar do seu. Ela não esconde seu endereço da empresa da VPN, que vê o real, e seu provedor de internet ainda consegue ver que você está conectado a uma VPN. Para confirmar que ela funciona na sua conexão, siga <a href="/learn/is-my-vpn-working">minha VPN está funcionando?</a></p>
<h3>Meu provedor de internet consegue ver meu endereço IP quando uso VPN?</h3>
<p>Sim. Seu provedor atribuiu o endereço e transporta todos os pacotes, inclusive o túnel até o servidor da VPN. Com a VPN ligada, ele vê a qual servidor de VPN você se conecta e quantos dados você envia, mas não os sites dentro do túnel.</p>
<h3>Como esconder meu endereço IP no celular?</h3>
<p>Instale um app de VPN e ative a opção de conexão sempre ativa ou de kill switch dele. No iPhone, você também pode usar a Retransmissão Privada com o iCloud+ e o Limitar Rastreamento de Endereço IP, e no Android o Tor Browser esconde seu endereço na navegação. As seções sobre iPhone e Android acima listam os passos.</p>
<h3>Esconder meu endereço IP impede que ele mude?</h3>
<p>Não. Seu provedor continua atribuindo seu endereço real e pode mudá-lo, esteja ele escondido ou não. Para ter um endereço que não muda, peça um IP estático ao seu provedor.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF, setembro de 1981)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc4301.html" rel="noopener">RFC 4301: Security Architecture for the Internet Protocol (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc7359.html" rel="noopener">RFC 7359: Layer 3 VPN Tunnel Traffic Leakages in Dual-Stack Hosts/Networks (IETF, agosto de 2014)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8828.html" rel="noopener">RFC 8828: WebRTC IP Address Handling Requirements (IETF)</a></li><li><a href="https://web.archive.org/web/20260926112952/https://www.ftc.gov/business-guidance/blog/2018/02/market-vpn-app" rel="noopener">Federal Trade Commission: In the market for a VPN app? (fevereiro de 2018)</a></li><li><a href="https://support.torproject.org/tor-browser/getting-started/about-tor-browser/" rel="noopener">Tor Project: About Tor Browser</a></li><li><a href="https://community.torproject.org/relay/types-of-relays/" rel="noopener">Tor Project: Types of relays on the Tor network</a></li><li><a href="https://support.torproject.org/tor-browser/getting-started/installing/" rel="noopener">Tor Project: Installing Tor Browser (Android e iOS)</a></li><li><a href="https://support.apple.com/en-us/102602" rel="noopener">Apple: About iCloud Private Relay</a></li><li><a href="https://support.apple.com/guide/icloud/set-up-icloud-private-relay-mm7dc25cb68f/icloud" rel="noopener">Apple: Set up iCloud Private Relay on all your devices</a></li><li><a href="https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf" rel="noopener">Apple: iCloud Private Relay Overview (dezembro de 2021, PDF)</a></li><li><a href="https://support.apple.com/en-us/102022" rel="noopener">Apple: Manage iCloud Private Relay for specific websites, networks or system settings</a></li><li><a href="https://support.apple.com/guide/mac-help/wi-fi-settings-on-mac-mh11935/mac" rel="noopener">Apple: Wi-Fi settings on Mac (Limitar Rastreamento de Endereço IP)</a></li><li><a href="https://support.google.com/android/answer/9089766?hl=en" rel="noopener">Android Help: Connect to a virtual private network (VPN) on Android</a></li><li><a href="https://support.google.com/android/answer/9654714?hl=en" rel="noopener">Android Help: Manage advanced network settings (DNS particular)</a></li><li><a href="https://support.google.com/chrome/answer/95464?hl=en" rel="noopener">Google Chrome Help: Browse in Incognito mode</a></li><li><a href="https://support.torproject.org/tor-browser/general/website-blocking-tor-exits/" rel="noopener">Tor Project: Website blocking access over Tor</a></li></ul>
`,

  "ipv4-vs-ipv6": `
<p>IPv4 e IPv6 são as duas versões do Internet Protocol (Protocolo de Internet). As duas dão aos dispositivos um <a href="/learn/what-is-an-ip-address">endereço IP</a> para que eles possam se comunicar. O IPv4 é o original e está ficando sem espaço. O IPv6 é o padrão mais novo, com um conjunto de endereços muito maior.</p>

<h2>As principais diferenças</h2>
<div class="tw"><table><tbody>
<tr><th>Característica</th><th>IPv4</th><th>IPv6</th></tr>
<tr><td>Tamanho do endereço</td><td>32 bits</td><td>128 bits</td></tr>
<tr><td>Total de endereços</td><td>Cerca de 4,3 bilhões</td><td>Cerca de 340 undecilhões (3,4 × 10<sup>38</sup>)</td></tr>
<tr><td>Como se escreve</td><td>Decimal, com pontos: <code>192.0.2.1</code></td><td>Hexadecimal, com dois-pontos: <code>2001:db8::1</code></td></tr>
<tr><td>Compartilhamento de endereços (NAT)</td><td>Muito comum</td><td>Raramente necessário</td></tr>
<tr><td>Sub-rede doméstica típica</td><td>/24</td><td>/64</td></tr>
</tbody></table></div>

<h2>Por que o IPv6 existe?</h2>
<p>Quando o IPv4 foi projetado, no início dos anos 1980, 4,3 bilhões de endereços pareciam mais do que suficientes. Depois vieram os celulares, os notebooks, as TVs e os sensores. O estoque central de endereços IPv4 livres acabou em 2011, e desde então os registros regionais também ficaram com poucos endereços. Os provedores lidam com isso dividindo um único endereço IPv4 público entre muitos clientes com NAT de nível de operadora (CGNAT) e negociando blocos que já existem. Um roteador doméstico faz o mesmo tipo de compartilhamento, e é por isso que um servidor de jogos ou uma câmera em casa geralmente precisa de <a href="/learn/what-is-port-forwarding">redirecionamento de portas</a> para que alguém na internet consiga acessá-los.</p>
<p>O IPv6 resolve a escassez de vez. Ele também simplifica o roteamento, elimina a necessidade da maior parte da tradução de endereços e foi projetado pensando nas redes modernas.</p>

<h2>IPv4 e IPv6 são compatíveis?</h2>
<p>Não diretamente. Um dispositivo que só fala IPv4 não consegue se comunicar com um que só fala IPv6. Na prática, a maioria das redes usa <strong>pilha dupla</strong> (dual stack), o que significa que o dispositivo tem um endereço IPv4 e um endereço IPv6 e usa o que funcionar melhor. Seu navegador geralmente tenta primeiro o IPv6 e volta para o IPv4 em uma fração de segundo.</p>

<h2>Qual deles eu estou usando?</h2>
<p>Abra a nossa ferramenta <a href="/">Meu IP</a>. O endereço grande no topo é o que o seu navegador usou, e as duas linhas logo abaixo mostram se você também tem um endereço IPv4 e um endereço IPv6. Se a linha do IPv6 disser &ldquo;Não detectado&rdquo;, provavelmente seu provedor ou seu roteador não o ativou.</p>

<h2>Isso faz diferença para a privacidade?</h2>
<p>Um pouco. Os endereços IPv6 são tão numerosos que cada dispositivo pode ter o próprio endereço público, o que poderia facilitar o rastreamento. Para limitar isso, os sistemas operacionais usam <em>extensões de privacidade</em>, que geram endereços temporários e rotativos para as conexões de saída. Se você usa uma VPN, confirme que ela cobre as duas versões; caso contrário, uma delas pode passar por fora do túnel. Nosso <a href="/webrtc">Teste de vazamento WebRTC</a> pode ajudar você a identificar problemas.</p>

<h2>Preciso fazer alguma coisa?</h2>
<p>Em geral, não. Se o seu provedor oferece IPv6, seu roteador provavelmente vai usá-lo automaticamente. Se você administra servidores, confirme que o seu DNS tem um registro A e um registro AAAA, e que as regras do seu firewall cobrem os dois. Veja <a href="/learn/dns-records-explained">registros DNS explicados</a>.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc791.html" rel="noopener">RFC 791: Internet Protocol (IETF)</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc8200.html" rel="noopener">RFC 8200: Internet Protocol, Version 6 (IPv6) Specification (IETF)</a></li><li><a href="https://www.google.com/intl/en/ipv6/statistics.html" rel="noopener">Google: estatísticas de adoção do IPv6</a></li></ul>
`,

  "how-to-change-your-ip-address": `
<p>Para <strong>mudar o seu endereço IP</strong>, reinicie o roteador, troque de rede, use uma VPN ou peça um novo endereço ao seu provedor de internet. O método que funciona depende de qual endereço você quer mudar: o endereço público que os sites veem pertence ao seu roteador e ao seu provedor, enquanto o endereço privado do seu computador vem do seu roteador. Este guia trata dos dois, e você pode conferir o resultado na nossa ferramenta <a href="/">Meu IP</a>.</p>

<h2>Comparação rápida</h2>
<div class="tw"><table><tbody>
<tr><th>Método</th><th>Muda o que os sites veem?</th><th>Tempo</th><th>Custo</th></tr>
<tr><td>Reiniciar o roteador</td><td>Às vezes</td><td>Minutos</td><td>Grátis</td></tr>
<tr><td>Trocar de rede (dados móveis, outro Wi-Fi)</td><td>Sim, enquanto estiver conectado</td><td>Segundos</td><td>Grátis</td></tr>
<tr><td>Ativar e desativar o modo avião (dados móveis)</td><td>Muitas vezes</td><td>Segundos</td><td>Grátis</td></tr>
<tr><td>VPN</td><td>Sim</td><td>Segundos</td><td>Geralmente paga</td></tr>
<tr><td>Proxy ou Tor</td><td>Sim, para aquele navegador ou app</td><td>Segundos</td><td>De grátis a pago</td></tr>
<tr><td>Pedir ao seu provedor</td><td>Sim</td><td>De horas a dias</td><td>Varia</td></tr>
<tr><td>Mudar o IP local nas configurações do dispositivo</td><td>Não</td><td>Minutos</td><td>Grátis</td></tr>
</tbody></table></div>

<h2>1. Reinicie o roteador</h2>
<p>A maioria das conexões domésticas recebe do provedor um endereço público dinâmico. O RFC 2131 chama isso de alocação dinâmica: o endereço é entregue por um tempo limitado, uma concessão (lease). Ao se reconectar, o roteador muitas vezes pede de novo o endereço anterior, e é por isso que uma reinicialização rápida com frequência devolve o mesmo endereço. Tire o modem e o roteador da tomada e deixe os dois desligados por mais tempo, uma hora ou a noite toda, para que a concessão possa expirar. Depois, ligue-os de novo e confira na nossa ferramenta <a href="/">Meu IP</a>. Nosso guia sobre <a href="/learn/why-does-my-ip-address-change">por que os endereços IP mudam</a> explica as concessões em mais detalhes.</p>

<h2>2. Troque de rede</h2>
<p>Cada rede tem o próprio endereço público. Desligar o Wi-Fi do celular e usar os dados móveis, entrar no Wi-Fi de um amigo ou em um hotspot dá a você um endereço diferente na hora, enquanto você continuar conectado.</p>

<h2>3. Mude o IP no celular</h2>
<p>Nos dados móveis, ativar o modo avião por alguns segundos e depois desativá-lo faz o celular se reconectar à operadora, que muitas vezes entrega um novo endereço. Muitas operadoras dividem endereços entre clientes por meio de <a href="/learn/what-is-cgnat">NAT de nível de operadora (CGNAT)</a>, então o endereço que você vê também pode estar sendo usado por outras pessoas. No Wi-Fi, o endereço público pertence ao roteador, então as configurações do celular não conseguem mudá-lo.</p>

<h2>4. Use uma VPN</h2>
<p>Uma VPN envia o seu tráfego pelo servidor da empresa de VPN, então os sites veem o endereço do servidor em vez do seu, e você pode escolher outro país em segundos. É também assim que você muda o seu IP para outro país. O provedor de VPN passa a ver o tráfego que antes o seu provedor de internet via, então escolha um em que você confie. Depois de conectar, faça o teste com o nosso <a href="/learn/is-my-vpn-working">guia para verificar a VPN</a> e com o <a href="/webrtc">Teste de vazamento WebRTC</a>.</p>

<h2>5. Use um proxy ou o Tor</h2>
<p>Um proxy encaminha as requisições de um navegador ou app por outro servidor, e o Tor Browser as envia por vários retransmissores mantidos por voluntários. Os dois mudam o endereço que os sites veem, mas só para o tráfego que você envia por eles. Alguns sites bloqueiam o Tor e muitos proxies gratuitos. Se você usa um proxy, o nosso <a href="/proxy-checker">Verificador de proxy</a> mostra qual endereço e qual localização ele dá a você.</p>

<h2>6. Peça ao seu provedor de internet</h2>
<p>O suporte muitas vezes consegue atribuir um novo endereço dinâmico e, se você tem um endereço estático, pode fornecer outro. Essa é a solução mais limpa quando você precisa de um endereço realmente novo, por exemplo depois de um ataque ao antigo ou quando ele foi parar em uma lista de bloqueio. Nosso <a href="/learn/is-my-ip-address-blacklisted">guia de listas de bloqueio</a> mostra como verificar.</p>

<h2>7. Mude o seu endereço IP local</h2>
<p>Às vezes, o endereço que você precisa mudar é o privado, que o roteador deu ao seu computador, por exemplo para dar a uma impressora ou a um console de videogame um endereço fixo para o redirecionamento de portas. Isso não muda o que os sites veem.</p>
<ul>
<li>Windows 11: abra Configurações, depois Rede e Internet, escolha Wi-Fi ou Ethernet e a sua rede, selecione Editar ao lado de Atribuição de IP e mude de Automático (DHCP) para Manual. Nosso <a href="/learn/change-ip-address-windows-11">guia do Windows 11</a> tem todos os passos.</li>
<li>Mac: abra os Ajustes do Sistema, depois Rede, escolha a sua conexão e clique em Detalhes e depois em TCP/IP. Clique em Renovar Concessão DHCP para receber um novo endereço do roteador, ou defina um manualmente.</li>
<li>Qualquer dispositivo: uma reserva de DHCP no seu roteador dá ao dispositivo o mesmo endereço todas as vezes, o que geralmente é melhor do que uma configuração manual.</li>
</ul>
<p>Rodar <code>ipconfig /release</code> e <code>ipconfig /renew</code> no Windows também só renova esse endereço privado.</p>

<h2>Dá para mudar o IP online?</h2>
<p>Nenhum site consegue mudar o seu endereço IP por você. As páginas que prometem mudar o IP online são um proxy web, que muda o endereço só das páginas carregadas por ele, ou um anúncio de VPN. Para ver o que qualquer site vê agora mesmo, use a nossa ferramenta <a href="/">Meu IP</a>.</p>

<h2>Confira se funcionou</h2>
<ol>
<li>Anote o seu endereço na ferramenta <a href="/">Meu IP</a> antes de começar. Se não tiver certeza de qual endereço anotar, <a href="/learn/what-is-my-ip-address">qual é o meu endereço IP</a> explica qual deles os sites veem e o que significa cada linha da ferramenta.</li>
<li>Faça a mudança e recarregue a página. Olhe as duas linhas, a do IPv4 e a do IPv6: uma VPN que só cobre IPv4 pode deixar o seu endereço IPv6 visível.</li>
<li>Verifique o novo endereço na nossa ferramenta <a href="/reputation">Reputação de IP</a> para ter certeza de que ele não está em uma lista de bloqueio.</li>
</ol>

<h2>Perguntas frequentes</h2>
<h3>Reiniciar o roteador muda o endereço IP?</h3>
<p>Às vezes. O seu provedor pode dar ao roteador o mesmo endereço de novo quando ele se reconecta, porque a concessão ainda não expirou. Deixar o roteador desligado por mais tempo aumenta a chance de receber um novo.</p>
<h3>Por que o meu endereço IP não muda?</h3>
<p>Ou você tem um endereço estático, ou o seu provedor continua atribuindo o mesmo endereço dinâmico ao seu roteador, ou você está atrás de NAT de nível de operadora e compartilha um endereço que não muda quando você se reconecta. Uma VPN ou um pedido ao seu provedor funciona nos três casos.</p>
<h3>Mudar o endereço IP deixa você anônimo?</h3>
<p>Não. Cookies, logins e a impressão digital do navegador (fingerprint) continuam identificando você. Um novo endereço só impede que os sites liguem você ao endereço antigo. Leia <a href="/learn/can-someone-track-you-by-ip-address">alguém pode rastrear você pelo endereço IP?</a> para ter o quadro completo.</p>
<h3>Com que frequência um endereço IP muda sozinho?</h3>
<p>Depende do seu provedor. Alguns mantêm o mesmo endereço por meses, outros o mudam toda vez que você se reconecta. Nosso <a href="/learn/static-vs-dynamic-ip-address">guia de IP estático e dinâmico</a> mostra como saber qual é o seu caso.</p>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://www.rfc-editor.org/rfc/rfc2131.html" rel="noopener">RFC 2131: Dynamic Host Configuration Protocol, alocação dinâmica e concessões (IETF)</a></li><li><a href="https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows" rel="noopener">Microsoft Support: Essential network settings and tasks in Windows</a></li><li><a href="https://support.apple.com/guide/mac-help/renew-ip-address-dhcp-server-mac-mchlp1545/mac" rel="noopener">Apple Support: Renew the DHCP lease on Mac</a></li><li><a href="https://www.torproject.org/" rel="noopener">The Tor Project</a></li></ul>
`,

  "find-router-ip-address": `
<p>O endereço IP do seu roteador, também chamado de <a href="/learn/what-is-my-default-gateway">gateway padrão</a>, é o endereço que você digita no navegador para abrir a página de configurações do roteador. Você precisa dele para mudar a senha do Wi-Fi, configurar o redirecionamento de portas ou resolver um problema de conexão. Veja como encontrá-lo em qualquer dispositivo.</p>

<h2>Os endereços de roteador mais comuns</h2>
<p>Tente estes primeiro. Um deles funciona na maioria dos roteadores domésticos:</p>
<ul>
<li><code>192.168.0.1</code></li>
<li><code>192.168.1.1</code></li>
<li><code>10.0.0.1</code></li>
<li><code>192.168.1.254</code></li>
<li><code>192.168.100.1</code> (alguns modems a cabo)</li>
</ul>
<p>O endereço exato e os dados de acesso padrão geralmente vêm impressos em uma etiqueta na parte de trás ou de baixo do roteador.</p>

<h2>No Windows</h2>
<ol>
<li>Abra o Prompt de Comando (pressione a tecla Windows, digite <code>cmd</code> e pressione Enter).</li>
<li>Rode <code>ipconfig</code>.</li>
<li>Procure <strong>Gateway Padrão</strong> na seção da sua conexão ativa. Esse é o seu roteador.</li>
</ol>

<h2>No Mac</h2>
<p>Abra os <strong>Ajustes do Sistema</strong>, escolha <strong>Rede</strong>, selecione sua conexão, clique em <strong>Detalhes</strong> e abra <strong>TCP/IP</strong>. O campo <strong>Roteador</strong> mostra o endereço. No Terminal, <code>route -n get default | grep gateway</code> também mostra o endereço.</p>

<h2>No iPhone ou iPad</h2>
<p>Vá em <strong>Ajustes</strong>, toque em <strong>Wi-Fi</strong>, toque no <strong>(i)</strong> ao lado da sua rede e leia a linha <strong>Roteador</strong>.</p>

<h2>No Android</h2>
<p>Abra as <strong>Configurações</strong>, depois <strong>Wi-Fi</strong>, e toque na rede conectada. O item <strong>Gateway</strong> ou <strong>Roteador</strong> é o endereço. Em alguns celulares, é preciso tocar em <strong>Avançado</strong> antes.</p>

<h2>No Linux</h2>
<p>Rode <code>ip route | grep default</code>. O endereço depois de <code>via</code> é o seu roteador.</p>

<h2>Faça login no seu roteador</h2>
<ol>
<li>Digite o endereço no navegador, por exemplo <code>http://192.168.1.1</code>.</li>
<li>Informe o nome de usuário e a senha da etiqueta do roteador, ou os que você definiu.</li>
<li>Troque a senha de administrador padrão imediatamente. Dados de acesso padrão que nunca foram trocados são uma forma comum de roteadores serem invadidos.</li>
</ol>

<h2>IP do roteador vs seu IP público</h2>
<p>São endereços diferentes. O endereço do roteador é privado e só funciona dentro da sua rede de casa. Seu endereço público é o que a internet vê, e você pode conferi-lo na nossa ferramenta <a href="/">Meu IP</a>. Se quiser saber por que eles são diferentes, leia <a href="/learn/public-vs-private-ip-address">IP público e privado</a>.</p>

<h2>O que fazer em seguida</h2>
<ul>
<li>Para abrir uma porta para um jogo ou servidor, siga o guia <a href="/learn/what-is-port-forwarding">o que é redirecionamento de portas</a> e depois confirme com o <a href="/port">Verificador de portas</a>.</li>
<li>Para encontrar outros dispositivos na sua rede, como uma impressora, veja <a href="/learn/find-printer-ip-address">como descobrir o endereço IP de uma impressora</a>.</li>
<li>Para ver o desempenho da sua conexão, faça o <a href="/speed-test">Teste de velocidade</a> ou o <a href="/ping">Teste de ping</a>.</li>
</ul>

<h2>Fontes e leituras adicionais</h2>
<ul><li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" rel="noopener">Microsoft: referência do comando ipconfig</a></li><li><a href="https://www.rfc-editor.org/rfc/rfc1918.html" rel="noopener">RFC 1918: Address Allocation for Private Internets (IETF)</a></li></ul>
`,
};
