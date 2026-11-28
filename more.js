/* Net Bible extras: deep dives, toolkit, sandbox, troubleshooting, flashcards and progress.
   Loaded before the main script so its data (icons, views, quiz questions) is ready first;
   the main script then calls NBX.init(NB) with its helpers once the page is built. */
window.NBX=(()=>{
'use strict';

/* ================= shared data ================= */
const icons={
 key:'M8 11a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M11 13l9-9 M17 7l3 3 M15 9l2 2',
 vpn:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12h6v4H9z M10 12v-2a2 2 0 0 1 4 0v2',
 proxy:'M2 12h5 M17 12h5 M7 7h10v10H7z M11 10l2 2-2 2',
 wlc:'M4 15h16v5H4z M7 17.5h2 M8.5 11a5 5 0 0 1 7 0 M6 8a9 9 0 0 1 12 0 M12 13.5v.01',
 ont:'M3 9h18v9H3z M7 13.5h2 M11 13.5h2 M15 13.5h2 M2 5c4 0 6 4 10 4',
 nas:'M6 3h12v18H6z M9 7h6 M9 11h6 M9 15h6 M12 18.5h.01',
 pbx:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2 M15 3a6 6 0 0 1 6 6 M15 7a2 2 0 0 1 2 2',
 cdn:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18 M5 6l2 2 M17 16l2 2',
 cell:'M12 11v10 M8 21h8 M12 9a1.5 1.5 0 1 0 0 .01 M8 5.5a6 6 0 0 0 0 7 M16 5.5a6 6 0 0 1 0 7 M5 3a10 10 0 0 0 0 12 M19 3a10 10 0 0 1 0 12',
 poe:'M3 7h18v10H3z M13 8.5l-4 4.5h4l-2 3.5',
 disk:'M4 6h16v12H4z M8 10h8 M8 14h4 M16.5 14h.01',
 mail:'M3 6h18v12H3z M3 7l9 6 9-6',
 image:'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M8.5 9.5h.01',
 dive:'M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v5',
 tools:'M3 8h18v12H3z M9 8V5h6v3 M3 13h18 M11 12h2v3h-2z',
 sandbox:'M4 4h6v6H4z M14 14h6v6h-6z M10 7h4a3 3 0 0 1 3 3v4',
 wrench:'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
 cards:'M3 8h13v12H3z M8 4h13v12',
 chart:'M4 20V11 M10 20V5 M16 20v-6 M2 20h20',
 check:'M5 12.5l4.5 4.5L19 7',plus:'M12 5v14 M5 12h14',
 trash:'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
 link:'M9 15l6-6 M10.5 6.5l1-1a4 4 0 0 1 5.7 5.7l-1 1 M13.5 17.5l-1 1a4 4 0 0 1-5.7-5.7l1-1',
 up:'M12 19V5 M6 11l6-6 6 6',lock:'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
 bolt:'M13 2 4 14h7l-1 8 9-12h-7z',clock:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2',
 cable:'M7 3v5 M11 3v5 M5 8h8v5a4 4 0 0 1-8 0z M9 17v4 M9 21h6a3 3 0 0 0 3-3V8',pcap:'M3 5h12 M3 9h8 M3 13h6 M15 11a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M18 18l3 3',abc:'M3 18l4-12 4 12 M4.5 14h5 M14 6h3.5a2.5 2.5 0 0 1 0 5H14z M14 11h4a3.5 3.5 0 0 1 0 7h-4z',
 bible:'M4 5h7v14H4z M13 5h7v14h-7z M6.5 9h2 M15.5 9h2',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'
};
const topics=[['all','All topics'],['dev','Devices & topologies'],['osi','OSI & protocols'],['addr','Addressing & subnets'],['sw','Switching & VLANs'],['rt','Routing'],['sec','Security & VPN'],['v6','IPv6'],['wl','Wireless'],['cab','Cabling & media'],['ts','Troubleshooting'],['auto','Services & automation']];
const topicName=k=>(topics.find(t=>t[0]===k)||['',''])[1];

/* extra quiz questions: [question, options, answer index, explanation, topic] */
const quiz=[
 ['What does an 802.1Q tag add to an Ethernet frame?',['A 4-byte header with a 12-bit VLAN ID','A new IP header','An encrypted payload','A second MAC address'],0,'The 802.1Q tag is 4 bytes and carries a 12-bit VLAN ID (1–4094) plus 3 priority bits.','sw'],
 ['A switch port that carries many VLANs between switches is called…',['An access port','A trunk port','A console port','A loopback'],1,'Trunks carry tagged frames for many VLANs; access ports belong to a single VLAN.','sw'],
 ['What problem does Spanning Tree Protocol prevent?',['IP address conflicts','Layer 2 loops and broadcast storms','Slow DNS','Wi-Fi interference'],1,'Ethernet frames have no TTL, so a loop would circulate broadcasts forever. STP blocks redundant ports.','sw'],
 ['How is the STP root bridge chosen?',['Highest MAC address','Lowest bridge ID (priority, then MAC)','Most ports','Fastest uplink'],1,'Lowest bridge ID wins. Set a low priority on the switch you want as root.','sw'],
 ['Two PCs in different VLANs need to talk. What is required?',['A hub','A router or Layer 3 switch','A longer cable','A repeater'],1,'Each VLAN is its own subnet, so traffic between them must be routed.','sw'],
 ['Untagged frames arriving on a trunk belong to the…',['Voice VLAN','Native VLAN','Management VLAN','Default gateway'],1,'The native VLAN (1 by default) is untagged on trunks. Match it on both ends.','sw'],
 ['Which feature lets PC-facing switch ports skip the STP listening and learning delay?',['PortFast','Trunking','EtherChannel','Jumbo frames'],0,'PortFast moves edge ports straight to forwarding. Pair it with BPDU Guard.','sw'],
 ['Which route wins when 10.1.1.0/24, 10.1.0.0/16 and 0.0.0.0/0 all match?',['0.0.0.0/0','10.1.0.0/16','10.1.1.0/24','The oldest route'],2,'Longest prefix match: the most specific route always wins first.','rt'],
 ['What is the default administrative distance of OSPF?',['1','20','110','120'],2,'Connected 0, static 1, eBGP 20, OSPF 110, RIP 120. Lower is more trusted.','rt'],
 ['How does OSPF choose the best path?',['Fewest hops','Lowest total cost, using Dijkstra SPF','Randomly','By router name'],1,'Each link has a cost (reference bandwidth ÷ link bandwidth); SPF finds the lowest total.','rt'],
 ['Which protocol exchanges routes between internet providers?',['OSPF','RIP','BGP','STP'],2,'BGP is the routing protocol between autonomous systems.','rt'],
 ['What does 0.0.0.0/0 mean in a routing table?',['A broadcast','The default route','Loopback','An error'],1,'It matches every destination, so it is used when nothing more specific matches.','rt'],
 ['OSPF neighbours discover each other with…',['Hello packets','ARP replies','DNS queries','Beacons'],0,'Hellos are sent every 10 s on Ethernet; missing them for the dead interval drops the neighbour.','rt'],
 ['In IPsec tunnel mode, what does ESP encrypt?',['Only the TCP port','The entire original IP packet','Only the MAC header','Nothing; it only signs'],1,'Tunnel mode encrypts the whole original packet and adds a new outer IP header.','sec'],
 ['Which UDP ports does IKE use?',['53 and 67','500 and 4500','80 and 443','161 and 162'],1,'IKE uses UDP 500, and 4500 when NAT traversal is needed.','sec'],
 ['How are firewall rules evaluated?',['Bottom up','Top down; the first match wins','In random order','Only for outbound traffic'],1,'Order matters. Anything that matches no rule hits the implicit deny at the end.','sec'],
 ['What is a DMZ?',['A wireless band','A zone for public-facing servers, separated from the LAN','A cable type','A routing protocol'],1,'Servers reachable from the internet sit in the DMZ so a breach does not land inside the LAN.','sec'],
 ['Which Cisco wildcard mask matches exactly one host?',['255.255.255.255','0.0.0.0','0.0.0.255','255.0.0.0'],1,'Wildcard 0.0.0.0 means every bit must match: a single host (the host keyword).','sec'],
 ['WireGuard runs over…',['TCP 443','UDP, commonly port 51820','ICMP','GRE only'],1,'WireGuard is a lean UDP-based VPN, default port 51820.','sec'],
 ['How long is an IPv6 address?',['32 bits','64 bits','128 bits','256 bits'],2,'128 bits, written as eight groups of four hex digits.','v6'],
 ['Which prefix is IPv6 link-local?',['2000::/3','fe80::/10','fc00::/7','ff00::/8'],1,'fe80::/10 exists on every IPv6 interface and never leaves the link.','v6'],
 ['What replaces ARP in IPv6?',['DHCPv6','Neighbor Discovery (NDP)','ICMP redirect','DNS AAAA records'],1,'NDP uses ICMPv6 Neighbor Solicitation and Advertisement messages.','v6'],
 ['Compress 2001:0db8:0000:0000:0000:0000:0000:0001',['2001:db8::1','2001:db8:0:1','2001::db8::1','2001:db8:::1'],0,'Drop leading zeros, then replace one run of zero groups with ::. Only one :: is allowed.','v6'],
 ['SLAAC lets a host…',['Encrypt traffic','Build its own global address from a router-advertised prefix','Find MAC addresses','Choose a Wi-Fi channel'],1,'The router advertises a /64; the host adds its own interface ID.','v6'],
 ['What is the standard prefix length for an IPv6 LAN?',['/24','/48','/64','/128'],2,'SLAAC needs a /64. Sites usually get a /48 or /56 to split into /64s.','v6'],
 ['IPv6 has no…',['Multicast','Broadcast','Loopback','Unicast'],1,'Broadcast is gone; multicast groups such as ff02::1 replace it.','v6'],
 ['Which 2.4 GHz channels do not overlap?',['1, 2, 3','1, 6, 11','2, 7, 12','Any channels'],1,'In most regions only 1, 6 and 11 are clear of each other.','wl'],
 ['Wi-Fi stations avoid collisions using…',['CSMA/CD','CSMA/CA','Token passing','STP'],1,'Radios cannot hear collisions while sending, so Wi-Fi avoids them with random backoff.','wl'],
 ['Which amendment speeds up roaming between access points?',['802.11r','802.3af','802.1Q','802.11b'],0,'802.11r (Fast Transition) pre-shares keys so the handover takes milliseconds.','wl'],
 ['Which is the strongest common Wi-Fi security for homes?',['WEP','WPA','WPA2-TKIP','WPA3-SAE'],3,'WPA3 Personal uses SAE, which resists offline password guessing.','wl'],
 ['A PC shows IP 169.254.10.20. What happened?',['It has a static IP','It never got a DHCP reply (APIPA)','It is on IPv6','DNS failed'],1,'169.254.x.x is self-assigned when no DHCP server answers.','ts'],
 ['ping 8.8.8.8 works but ping example.com fails. Most likely cause?',['Bad cable','A DNS problem','Wrong VLAN','Router down'],1,'Reaching an IP proves routing works; only name resolution is failing.','ts'],
 ['You can reach hosts in your own subnet but nothing outside it. Check first…',['The default gateway','The DNS TTL','The Wi-Fi channel','The MAC address'],0,'Everything off-subnet is sent to the gateway.','ts'],
 ['A Cisco interface shows “administratively down”. What fixes it?',['Replace the cable','no shutdown','Reboot the PC','Change DNS'],1,'Administratively down means someone shut it. A cable fault shows down/down instead.','ts'],
 ['Which troubleshooting method starts at the cable and works up the layers?',['Top-down','Bottom-up','Divide and conquer','Follow the path'],1,'Bottom-up checks Layer 1 first, then 2, 3 and up.','ts'],
 ['ARP shows one IP mapping to two different MACs over time. Suspect…',['A duplicate IP address','A DNS outage','An expired certificate','A routing loop'],0,'Two hosts are claiming the same address, so traffic flips between them.','ts'],
 ['How many usable hosts does a /30 give?',['1','2','4','6'],1,'4 addresses minus network and broadcast = 2, ideal for router-to-router links.','addr'],
 ['What is the wildcard mask for /20?',['0.0.15.255','255.255.240.0','0.0.0.255','0.0.31.255'],0,'The wildcard is the inverse of the mask 255.255.240.0.','addr'],
 ['What is the network address of 172.16.45.200/20?',['172.16.32.0','172.16.40.0','172.16.45.0','172.16.0.0'],0,'/20 blocks step by 16 in the third octet: 32–47, so the network is 172.16.32.0.','addr'],
 ['In VLSM, which subnet should you allocate first?',['The smallest','The largest','In alphabetical order','The WAN link'],1,'Biggest first keeps every block on a clean boundary with no gaps.','addr'],
 ['Which transport protocol is connectionless?',['TCP','UDP','TLS','SSH'],1,'UDP sends datagrams with no handshake or retransmission.','osi'],
 ['What does PoE provide?',['Encryption','Electrical power over the Ethernet cable','Faster DNS','VLAN tags'],1,'Power over Ethernet runs phones, APs and cameras from the switch port.','dev'],
 ['Which port does NTP use?',['UDP 123','TCP 23','UDP 69','TCP 179'],0,'NTP runs on UDP 123. Lower stratum numbers are closer to the reference clock.','auto'],
 ['SNMP traps are sent to the manager on…',['UDP 161','UDP 162','TCP 443','UDP 514'],1,'Managers poll agents on UDP 161; agents push traps to UDP 162. Use SNMPv3 for authentication and encryption.','auto'],
 ['Which syslog severity level is the most severe?',['0 Emergency','3 Error','5 Notice','7 Debugging'],0,'Levels run from 0 (emergency) to 7 (debugging). Lower numbers are more severe.','auto'],
 ['Which DSCP marking is standard for voice traffic?',['0 (best effort)','AF41','EF (46)','CS1'],2,'Expedited Forwarding, DSCP 46, goes into the priority queue.','auto'],
 ['What is the difference between policing and shaping?',['There is none','Policing drops or re-marks excess traffic; shaping buffers and delays it','Shaping drops; policing buffers','Both encrypt traffic'],1,'Shaping smooths bursts with a buffer; policing enforces a hard limit.','auto'],
 ['Which HTTP method normally creates a new resource in a REST API?',['GET','POST','DELETE','HEAD'],1,'CRUD maps to POST (create), GET (read), PUT/PATCH (update), DELETE (delete).','auto'],
 ['A REST call returns HTTP 401. What does it mean?',['Created','Not found','Unauthorized: missing or invalid credentials or token','Server error'],2,'401 means authenticate first; 403 means authenticated but not allowed.','auto'],
 ['Which tool is agentless and pushes configuration over SSH with YAML playbooks?',['Ansible','Puppet','Chef','SNMP'],0,'Ansible needs no agent. Terraform is declarative infrastructure as code; Puppet and Chef use agents.','auto'],
 ['In SDN, which API connects scripts and applications to the controller?',['Southbound','Northbound','Eastbound','Data plane'],1,'Northbound APIs (usually REST) face apps; southbound APIs (NETCONF, RESTCONF, OpenFlow) face devices.','auto'],
 ['Which plane builds the routing table by running protocols like OSPF?',['Data plane','Control plane','Management plane','Power plane'],1,'Control plane decides; data plane forwards; management plane is SSH, SNMP and APIs.','auto'],
 ['Which of these is valid JSON?',['{name: "R1"}','{"name": "R1", "ports": 24}',"{'name': 'R1'}",'&lt;name&gt;R1&lt;/name&gt;'],1,'JSON keys and strings use double quotes. The last option is XML.','auto'],
 ['Which cloud model gives you virtual machines whose OS you manage yourself?',['SaaS','PaaS','IaaS','None'],2,'IaaS: you manage the OS and up. PaaS: just your code. SaaS: you just use the app.','auto'],
 ['How does predictive AI/ML help network operations?',['It replaces cabling','It learns normal baselines from telemetry and flags anomalies before users notice','It assigns IP addresses','It encrypts traffic'],1,'Predictive AI spots and forecasts problems; generative AI helps draft configs and summarise incidents.','auto'],
 ['What does HSRP provide?',['Encryption','A shared virtual gateway IP, so a standby router takes over if the active one fails','Faster DNS','VLAN tagging'],1,'HSRP (Cisco), VRRP (standard) and GLBP are First Hop Redundancy Protocols.','rt'],
 ['HSRP routers have priorities 110 and 100. Which becomes Active?',['The one with 100','The one with 110','Both','Neither'],1,'The higher priority wins. Default priority is 100; preempt lets it reclaim the role.','rt'],
 ['What is the default administrative distance of a static route?',['0','1','90','110'],1,'Static routes have AD 1; only connected routes (0) are trusted more.','rt'],
 ['Which protocol negotiates EtherChannel as an open standard?',['PAgP','LACP','STP','VTP'],1,'LACP (802.3ad / 802.1AX) is the standard; PAgP is Cisco proprietary.','sw'],
 ['How does EtherChannel spread traffic across its links?',['Round robin per packet','A hash of addresses or ports, per flow','Randomly','Only the first link is used'],1,'Per-flow hashing keeps each flow on one link, so packets stay in order.','sw'],
 ['Which feature stops rogue DHCP servers on access ports?',['Port security','DHCP snooping','PortFast','NAT'],1,'Only trusted ports (uplinks) may send DHCP offers and acknowledgements.','sec'],
 ['Dynamic ARP Inspection validates ARP packets against…',['The routing table','The DHCP snooping binding table','DNS records','The MAC table only'],1,'DAI drops ARP replies whose IP-to-MAC pair is not in the snooping bindings.','sec'],
 ['Which standard makes a device authenticate before its switch port forwards traffic?',['802.1Q','802.1X','802.3af','802.11r'],1,'802.1X: supplicant, authenticator (switch) and a RADIUS authentication server.','sec'],
 ['What does AAA stand for?',['Access, Audit, Alert','Authentication, Authorization, Accounting','Address, Allocate, Assign','Always Allow Access'],1,'Who are you, what may you do, and what did you do. RADIUS and TACACS+ provide it.','sec'],
 ['What is the first step of the CompTIA troubleshooting methodology?',['Test the theory','Identify the problem','Document findings','Implement the solution'],1,'Gather information, question users, identify symptoms and what changed, and duplicate the problem.','ts'],
 ['What is the last step of the CompTIA troubleshooting methodology?',['Verify full functionality','Escalate','Document findings, actions, outcomes and lessons learned','Reboot everything'],2,'Documentation helps the next person and builds a knowledge base.','ts'],
 ['One end of a link shows CRC errors and runts; the other shows late collisions. Most likely?',['A duplex mismatch','A DNS failure','The wrong VLAN','An IP conflict'],0,'One side runs full duplex and the other half. Set both to auto, or both to the same fixed values.','ts'],
 ['Users on a 10.10.0.0/24 network get 192.168.0.x addresses. Suspect…',['A rogue DHCP server','An expired certificate','A routing loop','A failed fiber link'],0,'A consumer router plugged into the LAN is answering DHCP. DHCP snooping prevents it.','ts'],
 ['In T568B, which wires sit on pins 1 and 2?',['White-green, green','White-orange, orange','Blue, white-blue','White-brown, brown'],1,'T568B starts white-orange, orange. T568A swaps the orange and green pairs.','dev'],
 ['A cable wired T568A on one end and T568B on the other is…',['Straight-through','Crossover','Rollover','Coaxial'],1,'It swaps pins 1↔3 and 2↔6. Auto-MDIX makes crossovers mostly unnecessary today.','dev'],
 ['Which cable connects a laptop to a switch’s console port?',['Straight-through','Crossover','Rollover or USB console','Coax'],2,'A rollover reverses all eight pins; newer gear offers USB console ports.','dev'],
 ['Which fiber connector is small, push-pull and common on SFP modules?',['ST','LC','BNC','F-type'],1,'LC is the small-form-factor duplex connector most SFPs use.','dev'],
 ['Which fiber type reaches the farthest?',['Multimode','Single-mode','Plenum','Twinax'],1,'Single-mode has a ~9 µm core and uses lasers, reaching 10 km and beyond.','dev'],
 ['How much power can an 802.3at (PoE+) port supply at the switch?',['15.4 W','30 W','60 W','90 W'],1,'af 15.4 W, at 30 W, bt 60 W (Type 3) or 90 W (Type 4), measured at the switch.','dev'],
 ['An attacker sends frames from thousands of fake MACs to fill the switch table. This is…',['ARP poisoning','MAC flooding','VLAN hopping','DNS poisoning'],1,'With a full CAM table the switch floods frames like a hub. Port security stops it.','sec'],
 ['A fake access point that copies a real SSID is called…',['Rogue DHCP','An evil twin','A honeypot','A DMZ'],1,'Defend with 802.1X and certificate validation, WPA3 and wireless intrusion prevention.','sec'],
 ['Double tagging is a form of…',['VLAN hopping','DNS spoofing','Phishing','DoS'],0,'It abuses the native VLAN. Use an unused native VLAN and disable DTP.','sec'],
 ['Many compromised devices flood one target at once. This is…',['DoS','DDoS','An on-path attack','Brute force'],1,'Distributed denial of service, usually from a botnet.','sec'],
 ['Which Wireshark display filter shows only TCP retransmissions?',['tcp.retry','tcp.analysis.retransmission','retrans == 1','tcp.flags.retrans'],1,'Wireshark’s expert analysis fields live under tcp.analysis.','ts'],
 ['Which display filter shows new connection attempts?',['tcp.flags.syn == 1 && tcp.flags.ack == 0','tcp.syn','tcp.port == 0','syn and not fin'],0,'SYN set and ACK clear is the first packet of a handshake.','ts'],
 ['Which Wireshark display filter matches packets to OR from 10.0.0.5?',['ip.src == 10.0.0.5','ip.addr == 10.0.0.5','ip == 10.0.0.5','host 10.0.0.5'],1,'“host 10.0.0.5” is capture-filter (BPF) syntax, not a display filter.','ts'],
 ['What is the maximum length of a TIA-568 copper channel?',['55 m','90 m','100 m','185 m'],2,'100 m in total: a 90 m permanent link plus up to 10 m of patch cords.','cab'],
 ['Which cable category is the minimum for 10GBASE-T over the full 100 m?',['Cat5e','Cat6','Cat6a','Cat3'],2,'Cat6a (500 MHz) carries 10 Gb/s to 100 m. Plain Cat6 only manages about 55 m at 10G.','cab'],
 ['Cable run through the air space above a drop ceiling must be rated…',['CMX','CM','CMR','CMP (plenum)'],3,'Plenum spaces move building air, so the jacket must be low-smoke CMP (or OFNP for fiber).','cab'],
 ['Which fiber should link two buildings 8 km apart?',['OM3 multimode','OM4 multimode','OS2 single-mode','Cat8'],2,'Single-mode with LR optics reaches 10 km. Multimode tops out at a few hundred metres at 10G.','cab'],
 ['What colour is the jacket of OM3/OM4 multimode fiber?',['Yellow','Orange','Aqua','Black'],2,'Aqua for OM3/OM4 (OM4 sometimes violet), orange for OM1/OM2, lime for OM5, yellow for single-mode.','cab'],
 ['A green fiber connector means…',['UPC polish','APC (8° angled) polish','Multimode','Single-mode only at 850 nm'],1,'Green = APC. Never mate APC with UPC (blue): the angled faces leave a gap and high loss.','cab'],
 ['Which tool shows the distance to a break in a fiber run?',['Toner and probe','OTDR','Loopback plug','Punch-down tool'],1,'An Optical Time-Domain Reflectometer sends pulses and times the reflections from splices, connectors and breaks.','cab'],
 ['A copper cable passes a continuity test but fails with heavy crosstalk. Most likely fault?',['Open','Short','Split pair','Wrong category label'],2,'A split pair has the right pin-to-pin continuity but the wrong wires twisted together, so it fails NEXT.','cab'],
 ['What is the maximum untwist when terminating Cat5e/Cat6?',['13 mm (0.5 in)','5 cm','10 cm','No limit'],0,'Keep the twists to within 13 mm of the termination, or crosstalk rises.','cab'],
 ['RG-6 coax has an impedance of…',['50 Ω','75 Ω','100 Ω','120 Ω'],1,'RG-6 and RG-59 are 75 Ω (video, cable modems). RG-58 and RG-8 are 50 Ω (old Ethernet, radio).','cab'],
 ['Which transceiver carries 100 Gb/s as 4 × 25 Gb/s lanes?',['SFP+','SFP28','QSFP28','QSFP+'],2,'QSFP28 = 4 × 25G. QSFP+ = 4 × 10G (40G). SFP28 is a single 25G lane.','cab'],
 ['A 1 m link between two switches in the same rack at 25 Gb/s. Cheapest good choice?',['Cat6a with RJ45','SFP28 DAC (twinax)','OS2 with LR optics','RG-6'],1,'Passive DAC cables are the cheapest, lowest-power option for in-rack links up to a few metres.','cab'],
 ['The minimum bend radius for installed 4-pair UTP is…',['1 × cable diameter','4 × cable diameter','20 × cable diameter','There is none'],1,'4× diameter for UTP. Fiber needs 10× at rest and 20× while being pulled.','cab'],
 ['Which 802.3 standard powers a device that needs 60–90 W?',['802.3af','802.3at','802.3bt','802.3u'],2,'802.3bt (PoE++) Type 3 gives 60 W and Type 4 gives 90 W at the switch, using all four pairs.','cab'],
];

/* flashcards: [front, back, topic] */
const FC=[
 ['Hub','Layer 1. Repeats every bit out of every port. One shared collision domain.','dev'],
 ['Switch','Layer 2. Learns source MACs and forwards each frame only out of the port where the destination lives.','dev'],
 ['Router','Layer 3. Forwards packets between networks by longest-prefix match on the destination IP.','dev'],
 ['Stateful firewall','Tracks connections so return traffic is allowed automatically; everything else follows the rules.','sec'],
 ['IDS vs IPS','IDS watches a copy and alerts. IPS sits inline and blocks.','sec'],
 ['Load balancer','Spreads requests across a server pool behind one virtual IP and skips unhealthy servers.','dev'],
 ['OSI layers, top down','7 Application · 6 Presentation · 5 Session · 4 Transport · 3 Network · 2 Data Link · 1 Physical','osi'],
 ['PDU names','Data → Segment (TCP) / Datagram (UDP) → Packet → Frame → Bits','osi'],
 ['TCP vs UDP','TCP: handshake, ordered, reliable. UDP: no handshake, low latency, no retransmit.','osi'],
 ['DHCP steps','DORA: Discover, Offer, Request, Acknowledge. UDP 67 server, 68 client.','osi'],
 ['ARP','Asks “who has this IPv4 address?” by broadcast; the owner replies with its MAC.','osi'],
 ['DNS record types','A = IPv4 · AAAA = IPv6 · CNAME = alias · MX = mail · NS = name server · TXT = text/verification','osi'],
 ['Port 22 · 23 · 25','SSH · Telnet · SMTP','osi'],
 ['Port 53 · 67/68 · 123','DNS · DHCP · NTP','osi'],
 ['Port 80 · 443 · 3389','HTTP · HTTPS · RDP','osi'],
 ['Port 161 · 179 · 514','SNMP · BGP · Syslog','osi'],
 ['/24 /25 /26','254 · 126 · 62 usable hosts','addr'],
 ['/27 /28 /29 /30','30 · 14 · 6 · 2 usable hosts','addr'],
 ['RFC 1918 private ranges','10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16','addr'],
 ['169.254.0.0/16','APIPA / link-local. Self-assigned when DHCP gets no answer.','addr'],
 ['100.64.0.0/10','Carrier-grade NAT shared address space used by ISPs.','addr'],
 ['Wildcard mask','The inverse of the subnet mask. /24 → 0.0.0.255. Used in ACLs and OSPF.','addr'],
 ['VLAN','A logical Layer 2 network: one broadcast domain, usually one subnet.','sw'],
 ['802.1Q','Inserts a 4-byte tag with a 12-bit VLAN ID into frames on trunks.','sw'],
 ['Access vs trunk port','Access: one VLAN, untagged. Trunk: many VLANs, tagged.','sw'],
 ['Native VLAN','Carries untagged frames on a trunk. Default 1; change it to an unused VLAN.','sw'],
 ['STP root bridge','Lowest bridge ID (priority + MAC). All paths are measured toward it.','sw'],
 ['PortFast + BPDU Guard','Edge ports go straight to forwarding; the port shuts if a switch is plugged in.','sw'],
 ['EtherChannel / LACP','Bundles several links into one logical link for bandwidth and redundancy.','sw'],
 ['Administrative distance','Connected 0 · Static 1 · eBGP 20 · OSPF 110 · RIP 120 · iBGP 200','rt'],
 ['Route selection order','1. Longest prefix  2. Lowest administrative distance  3. Lowest metric','rt'],
 ['OSPF','Link-state IGP. Hellos find neighbours, LSAs build the map, Dijkstra picks lowest cost. Area 0 is the backbone.','rt'],
 ['BGP','Path-vector protocol between autonomous systems. TCP 179. Runs the internet.','rt'],
 ['Static route (Cisco)','ip route 10.2.0.0 255.255.255.0 10.12.0.2','rt'],
 ['ESP vs AH','ESP encrypts and authenticates. AH only authenticates (and breaks with NAT).','sec'],
 ['IKE ports','UDP 500, and UDP 4500 for NAT traversal.','sec'],
 ['Implicit deny','The invisible last rule in every ACL: anything not permitted is dropped.','sec'],
 ['DMZ','A separate zone for public-facing servers between the internet and the LAN.','sec'],
 ['IPv6 link-local','fe80::/10. Auto-created on every interface, never routed.','v6'],
 ['IPv6 ULA','fc00::/7 (in practice fd00::/8). The IPv6 version of private addressing.','v6'],
 ['IPv6 global unicast','2000::/3. Publicly routable addresses.','v6'],
 ['NDP','Neighbor Discovery: RS/RA find routers, NS/NA replace ARP, DAD checks uniqueness.','v6'],
 ['SLAAC','Host builds its address from the router’s /64 prefix plus its own interface ID.','v6'],
 ['IPv6 compression','Drop leading zeros in each group; replace one run of zero groups with ::.','v6'],
 ['2.4 GHz clean channels','1, 6 and 11','wl'],
 ['CSMA/CA','Wi-Fi listens before talking and waits a random backoff to avoid collisions.','wl'],
 ['802.11k / v / r','k: neighbour reports · v: steering hints · r: fast roaming','wl'],
 ['WPA3-SAE','Modern Wi-Fi password security; resists offline dictionary attacks.','wl'],
 ['“Destination host unreachable”','Usually from your own machine or gateway: ARP failed or no route. A local problem.','ts'],
 ['“Request timed out”','No reply at all. Often a firewall silently dropping, or the host is down.','ts'],
 ['Bottom-up troubleshooting','Start at Layer 1 (link lights, cables), then VLAN, IP, routing, DNS, application.','ts'],
 ['Ping IP works, name fails','DNS. Check the configured DNS server with nslookup.','ts'],
 ['HSRP','Cisco FHRP: Active and Standby routers share a virtual IP and MAC (0000.0c07.acXX). Hello 3 s, hold 10 s.','rt'],
 ['VRRP vs GLBP','VRRP: open-standard FHRP (master/backup). GLBP: Cisco FHRP that also load-balances across routers.','rt'],
 ['EtherChannel','Bundles up to 8 links into one logical port-channel. LACP is the standard, PAgP is Cisco.','sw'],
 ['LACP modes','active (sends LACPDUs) and passive (only responds). At least one side must be active.','sw'],
 ['DHCP snooping','Trusted ports may send DHCP server messages; untrusted user ports may not. Builds the IP–MAC binding table.','sec'],
 ['Dynamic ARP Inspection','Drops ARP packets that do not match the DHCP snooping bindings. Stops ARP spoofing.','sec'],
 ['Port security','Limits MACs per port. Violation modes: protect, restrict, shutdown (default, err-disabled).','sec'],
 ['802.1X roles','Supplicant (device) · Authenticator (switch or AP) · Authentication server (RADIUS)','sec'],
 ['AAA','Authentication · Authorization · Accounting. RADIUS (UDP, standard) or TACACS+ (TCP 49, encrypts the whole payload).','sec'],
 ['NTP','UDP 123. Stratum 0 = reference clock, 1 = server attached to it; higher numbers are further away.','auto'],
 ['SNMP','Agents listen on UDP 161, traps go to UDP 162. SNMPv3 adds authentication and encryption.','auto'],
 ['Syslog levels','0 Emergency · 1 Alert · 2 Critical · 3 Error · 4 Warning · 5 Notice · 6 Informational · 7 Debugging','auto'],
 ['QoS toolkit','Classify → mark (DSCP/CoS) → queue (LLQ/CBWFQ) → police or shape → avoid congestion (WRED)','auto'],
 ['Voice QoS targets','One-way delay ≤ 150 ms · jitter ≤ 30 ms · loss ≤ 1% · DSCP EF (46)','auto'],
 ['REST verbs (CRUD)','POST create · GET read · PUT/PATCH update · DELETE delete','auto'],
 ['HTTP status codes','200 OK · 201 Created · 204 No Content · 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 500 Server Error','auto'],
 ['SDN planes and APIs','Control plane decides, data plane forwards. Northbound API to apps; southbound (NETCONF, RESTCONF, OpenFlow) to devices.','auto'],
 ['Ansible vs Terraform','Ansible: agentless YAML playbooks over SSH. Terraform: declarative infrastructure as code that tracks state.','auto'],
 ['IaaS · PaaS · SaaS','You manage the OS and up · you manage only your app · you just use the software','auto'],
 ['CompTIA troubleshooting steps','1 Identify the problem · 2 Theory of probable cause · 3 Test the theory · 4 Plan of action · 5 Implement or escalate · 6 Verify and prevent · 7 Document','ts'],
 ['Duplex mismatch','Full-duplex side logs CRC errors and runts; half-duplex side logs late collisions. Pings work, transfers crawl.','ts'],
 ['T568B order','1 W-orange · 2 Orange · 3 W-green · 4 Blue · 5 W-blue · 6 Green · 7 W-brown · 8 Brown','dev'],
 ['T568A order','1 W-green · 2 Green · 3 W-orange · 4 Blue · 5 W-blue · 6 Orange · 7 W-brown · 8 Brown','dev'],
 ['Straight · crossover · rollover','Same standard both ends (PC–switch) · A one end, B the other (like devices, legacy) · all pins reversed (console)','dev'],
 ['Fiber connectors','LC small push-pull · SC square push-pull · ST bayonet twist · MPO multi-fiber for 40/100/400G','dev'],
 ['PoE standards','802.3af 15.4 W · 802.3at (PoE+) 30 W · 802.3bt 60 W (Type 3) / 90 W (Type 4), at the switch port','dev'],
 ['MAC flooding','Fill the switch CAM table so it floods frames. Defence: port security.','sec'],
 ['Evil twin','Fake AP copying a real SSID. Defence: 802.1X with certificate validation, WPA3, wireless IPS.','sec'],
 ['VLAN hopping','Switch spoofing (DTP) or double tagging. Defence: disable DTP, unused native VLAN, avoid VLAN 1.','sec'],
 ['On-path attack','Attacker relays traffic between two parties (formerly man-in-the-middle). Defence: TLS, VPNs, DAI, certificate checks.','sec'],
 ['Wireshark: retransmissions','tcp.analysis.retransmission','ts'],
 ['Wireshark: one conversation','tcp.stream eq N, or right-click → Follow → TCP Stream','ts'],
 ['Display vs capture filters','Display: ip.addr == 10.0.0.5 (after capture). Capture/BPF: host 10.0.0.5 (before capture).','ts'],
 ['Cat5e','100 MHz. 1 Gb/s (and 2.5G) to 100 m. The minimum for new Gigabit runs.','cab'],
 ['Cat6','250 MHz. 1 Gb/s to 100 m, 10 Gb/s to about 55 m.','cab'],
 ['Cat6a','500 MHz. 10 Gb/s to 100 m. Best choice for PoE++ and Wi-Fi 6/7 APs.','cab'],
 ['Cat8','2000 MHz, shielded. 25/40 Gb/s to 30 m. Data-centre top-of-rack only.','cab'],
 ['Copper channel','100 m = 90 m permanent link + 10 m of patch cords.','cab'],
 ['OS2','Single-mode, 9 µm core, yellow jacket, 1310/1550 nm lasers. 10–80 km.','cab'],
 ['OM4','Multimode, 50 µm core, aqua or violet jacket, 850 nm VCSEL. 10G to 400 m, 100G SR4 to 100 m.','cab'],
 ['UPC vs APC','UPC = blue, flat polish. APC = green, 8° angle, lower back-reflection. Never mate the two.','cab'],
 ['Plenum vs riser','CMP/OFNP for air-handling spaces, CMR/OFNR for vertical shafts between floors, CM/OFN everywhere else.','cab'],
 ['OTDR','Optical Time-Domain Reflectometer. Plots a fiber run and shows the distance to splices, bends and breaks.','cab'],
 ['Split pair','Wires on the right pins but from two different pairs. Passes continuity, fails crosstalk (NEXT).','cab'],
 ['SFP / SFP+ / SFP28','1G / 10G / 25G single-lane hot-swap transceivers.','cab'],
 ['QSFP+ / QSFP28 / QSFP-DD','40G (4×10) / 100G (4×25) / 400G (8×50 PAM4).','cab'],
 ['Fiber loss budget','Fiber dB/km × km + 0.75 dB per connector pair + 0.3 dB per splice must stay below the optic budget, with ~3 dB margin.','cab'],
];

/* ================= module state ================= */
let NB,$,$$,esc,store,el,ico,sleep,RM,C,ip2n,n2ip,maskOf;
let prog;
function loadProg(){const p=store.get('prog',{})||{};prog={done:p.done||{},lessons:p.lessons||{},solved:p.solved||{},quiz:p.quiz||{},fc:p.fc||{},pings:p.pings||0,chal:p.chal||{},drill:p.drill||{},exam:p.exam||0,cap:p.cap||{},cur:p.cur||{},emu:p.emu||{}}}
function saveProg(){store.set('prog',prog)}

/* ================= deep dive lessons ================= */
const LESSONS={
 vlan:{name:'VLANs & trunking',topic:'sw',intro:'Split one physical switch network into separate logical networks, then carry them all over a single cable.',
  nodes:[{id:'a1',x:40,y:60,kind:'pc',label:'Sales-1',sub:'VLAN 10',col:'o'},{id:'a2',x:40,y:205,kind:'pc',label:'Eng-1',sub:'VLAN 20',col:'v'},{id:'s1',x:150,y:132,kind:'switch',label:'SW1'},{id:'s2',x:300,y:132,kind:'switch',label:'SW2'},{id:'b1',x:405,y:60,kind:'pc',label:'Sales-2',sub:'VLAN 10',col:'o'},{id:'b2',x:405,y:205,kind:'pc',label:'Eng-2',sub:'VLAN 20',col:'v'},{id:'r',x:225,y:38,kind:'router',label:'Router',sub:'Gi0/0.10 + .20'}],
  links:[['a1','s1'],['a2','s1'],['s1','s2'],['s2','b1'],['s2','b2'],['r','s1']],
  texts:[['tr',225,124,'802.1Q trunk']],
  steps:[
   {c:'Four PCs share two switches. Each <b>access port</b> belongs to one VLAN: Sales is <b>VLAN 10</b> (orange), Engineering is <b>VLAN 20</b> (violet). Each VLAN is its own broadcast domain.',r:async D=>{D.ring('a1','o');D.ring('b1','o');await D.w(600);D.ring('a2','v');D.ring('b2','v');await D.w(700)}},
   {c:'Sales-1 sends a broadcast, such as an ARP request. The switches flood it only to VLAN 10 ports. The Eng PCs never see it.',r:async D=>{await D.mv('a1','s1',{c:'o',label:'broadcast'});D.x('a2');await D.mv('s1','s2',{c:'o',sq:1,label:'tag 10'});D.x('b2');await D.mv('s2','b1',{c:'o'});D.fl('b1')}},
   {c:'Eng-1 talks to Eng-2. One <b>trunk</b> carries both VLANs: each frame gets an <b>802.1Q tag</b> with its VLAN ID, and the far switch removes it at the access port. PCs never see tags.',r:async D=>{await D.mv('a2','s1',{c:'v'});await D.mv('s1','s2',{c:'v',sq:1,label:'tag 20'});await D.mv('s2','b2',{c:'v'});D.fl('b2')}},
   {c:'Sales-1 wants Eng-2. A different VLAN is a different subnet, so the frame goes to the gateway: a router on a trunk with subinterfaces .10 and .20. This is <b>router-on-a-stick</b>.',r:async D=>{await D.mv('a1','s1',{c:'o'});await D.mv('s1','r',{c:'o',sq:1,label:'tag 10'});D.fl('r');D.ring('r','b');await D.w(400);await D.mv('r','s1',{c:'v',sq:1,label:'tag 20'});await D.mv('s1','s2',{c:'v',sq:1});await D.mv('s2','b2',{c:'v'});D.fl('b2')}},
   {c:'A Layer 3 switch does the same job internally with <b>SVIs</b>, at wire speed. Security tip: untagged frames on a trunk join the <b>native VLAN</b>. Set it to an unused VLAN to block VLAN-hopping.',r:async D=>{D.ring('s1','b');await D.w(400);D.ring('s2','b');await D.w(700)}}],
  points:['<b>Access port</b>: one VLAN, untagged. <b>Trunk</b>: many VLANs, tagged.','802.1Q inserts a 4-byte tag holding a 12-bit VLAN ID (1–4094).','One VLAN = one broadcast domain = usually one IP subnet.','Traffic between VLANs needs a router or a Layer 3 switch.','The native VLAN crosses a trunk untagged: match it on both ends.'],
  cmds:'vlan 10\n name SALES\ninterface fa0/5\n switchport mode access\n switchport access vlan 10\ninterface gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20\nshow vlan brief\nshow interfaces trunk'},
 stp:{name:'Spanning Tree',topic:'sw',intro:'Redundant switch links are good until they form a loop. STP keeps the backup cable but blocks it until it is needed.',
  nodes:[{id:'s1',x:220,y:42,kind:'switch',label:'SW1',sub:'priority 4096'},{id:'s2',x:110,y:170,kind:'switch',label:'SW2',sub:'priority 32768'},{id:'s3',x:330,y:170,kind:'switch',label:'SW3',sub:'priority 32768'},{id:'p2',x:30,y:170,kind:'pc',label:'PC-1'},{id:'p3',x:410,y:170,kind:'pc',label:'PC-2'}],
  links:[['s1','s2'],['s1','s3'],['s2','s3'],['p2','s2'],['s3','p3']],
  steps:[
   {c:'Three switches in a triangle give a backup path, and also a <b>loop</b>. Ethernet frames have no TTL, so a broadcast would circle forever and multiply: a <b>broadcast storm</b>.',r:async D=>{await D.mv('p2','s2',{c:'r',label:'broadcast'});for(let k=0;k<2;k++){await Promise.all([D.path(['s2','s1','s3','s2'],{c:'r',dur:420}),D.path(['s2','s3','s1','s2'],{c:'r',dur:420})])}D.ring('s2','r');D.ring('s1','r');D.ring('s3','r');await D.w(500)}},
   {c:'STP fixes it. Switches exchange <b>BPDUs</b> and elect a <b>root bridge</b>: the lowest bridge ID (priority, then MAC). SW1 wins with priority 4096.',r:async D=>{await Promise.all([D.mv('s1','s2',{c:'g',label:'BPDU',r:5}),D.mv('s1','s3',{c:'g',label:'BPDU',r:5})]);D.ring('s1','g');D.txt('root',220,13,'ROOT BRIDGE');D.fl('s1')}},
   {c:'Every other switch picks a <b>root port</b> (RP), its cheapest path to the root. SW2 and SW3 both use their direct link to SW1.',r:async D=>{D.link('s1','s2','hot');D.link('s1','s3','hot');D.txt('rp2',134,124,'RP');D.txt('rp3',306,124,'RP');await D.w(800)}},
   {c:'On the SW2–SW3 link one end must block. SW2 has the lower MAC, so <b>SW3’s port is blocked</b>. The loop is broken logically while the cable stays plugged in.',r:async D=>{D.link('s2','s3','down');D.txt('blk',282,160,'BLOCKED');D.xat(286,170);await D.w(800)}},
   {c:'Now a broadcast reaches every switch exactly once.',r:async D=>{await D.path(['p2','s2','s1','s3','p3'],{c:'o',label:'broadcast'});D.fl('p3')}},
   {c:'SW1–SW3 fails. SW3 stops hearing BPDUs on its root port and unblocks the backup port. Classic STP takes 30–50 s; <b>Rapid STP</b> (802.1w) recovers in about a second.',r:async D=>{D.link('s1','s3','down');D.xat(275,106);D.txt('rp3',306,124,'');await D.w(700);D.link('s2','s3','hot');D.txt('blk',282,160,'RP now');await D.path(['p2','s2','s3','p3'],{c:'g'});D.fl('p3')}}],
  points:['Root bridge = lowest bridge ID. Set its priority on purpose (e.g. 4096).','Port roles: root port, designated port, blocked (alternate) port.','BPDUs every 2 s keep the tree alive.','Use Rapid PVST+ or MSTP; classic 802.1D is slow.','PortFast + BPDU Guard on ports that face PCs.'],
  cmds:'spanning-tree mode rapid-pvst\nspanning-tree vlan 10 priority 4096\ninterface fa0/5\n spanning-tree portfast\n spanning-tree bpduguard enable\nshow spanning-tree vlan 10'},
 routing:{name:'Routing & OSPF',topic:'rt',intro:'How routers learn paths, pick the best one, and recover when a link fails.',
  nodes:[{id:'A',x:30,y:130,kind:'pc',label:'Host A',sub:'10.1.0.10'},{id:'r1',x:115,y:130,kind:'router',label:'R1'},{id:'r2',x:220,y:45,kind:'router',label:'R2'},{id:'r3',x:220,y:215,kind:'router',label:'R3'},{id:'r4',x:325,y:130,kind:'router',label:'R4'},{id:'B',x:410,y:130,kind:'server',label:'Host B',sub:'10.4.0.20'}],
  links:[['A','r1'],['r1','r2'],['r1','r3'],['r2','r4'],['r3','r4'],['r4','B']],
  texts:[['c1',150,80,'cost 10'],['c2',292,80,'cost 10'],['c3',150,190,'cost 10'],['c4',292,190,'cost 50']],
  steps:[
   {c:'Each router starts knowing only its <b>connected</b> networks. You could type <b>static routes</b> on every router, but they never adapt when a link fails.',r:async D=>{for(const r of ['r1','r2','r3','r4']){D.ring(r,'b');await D.w(250)}}},
   {c:'With <b>OSPF</b>, routers send <b>Hello</b> packets on every link to discover neighbours.',r:async D=>{const L=[['r1','r2'],['r1','r3'],['r2','r4'],['r3','r4']];await Promise.all(L.flatMap(([a,b])=>[D.mv(a,b,{c:'g',r:4,dur:650}),D.mv(b,a,{c:'g',r:4,dur:650})]))}},
   {c:'Neighbours flood <b>LSAs</b> describing their links, so every router builds the same map: the link-state database.',r:async D=>{await Promise.all([D.mv('r1','r2',{c:'y',sq:1,r:5,label:'LSA'}),D.mv('r1','r3',{c:'y',sq:1,r:5})]);await Promise.all([D.mv('r2','r4',{c:'y',sq:1,r:5}),D.mv('r3','r4',{c:'y',sq:1,r:5})])}},
   {c:'Each router runs <b>Dijkstra’s SPF</b>. Cost = reference bandwidth ÷ link bandwidth. Via R2 the total is 20; via R3 it is 60. Best path: R1 → R2 → R4.',r:async D=>{D.link('r1','r2','hot');D.link('r2','r4','hot');D.link('A','r1','hot');D.link('r4','B','hot');await D.path(['A','r1','r2','r4','B'],{c:'b',label:'→ 10.4.0.20'});D.fl('B')}},
   {c:'The R2–R4 link fails. Hellos stop, the dead timer expires, new LSAs flood and SPF runs again. Traffic moves to R3 automatically.',r:async D=>{D.link('r2','r4','down');D.xat(272,88);D.link('r1','r2','');await D.w(600);D.link('r1','r3','hot');D.link('r3','r4','hot');await D.path(['A','r1','r3','r4','B'],{c:'g'});D.fl('B')}},
   {c:'When several routes match, the <b>longest prefix</b> wins first. Between protocols, lower <b>administrative distance</b> wins: connected 0, static 1, OSPF 110.',r:async D=>{D.txt('l1',220,113,'10.4.0.0/24 → R3  ✓ wins');D.txt('l2',220,130,'10.0.0.0/8  → R2');D.txt('l3',220,147,'0.0.0.0/0   → ISP');D.ring('r1','o');await D.w(900)}}],
  points:['Route choice: longest prefix, then lowest AD, then lowest metric.','Static routes are simple and predictable but never adapt.','OSPF: Hellos, LSAs, link-state database, SPF. Area 0 is the backbone.','Default route 0.0.0.0/0 catches everything else.','BGP connects organisations; OSPF runs inside one.'],
  cmds:'ip route 10.4.0.0 255.255.255.0 10.13.0.2\nrouter ospf 1\n network 10.0.0.0 0.255.255.255 area 0\nshow ip route\nshow ip ospf neighbor'},
 vpn:{name:'VPN & IPsec',topic:'sec',intro:'A private tunnel across the public internet: encrypted, authenticated, and invisible to anyone in between.',
  nodes:[{id:'pc',x:30,y:140,kind:'pc',label:'Branch PC',sub:'10.1.0.5'},{id:'g1',x:125,y:140,kind:'firewall',label:'Branch GW',sub:'198.51.100.2'},{id:'net',x:220,y:140,kind:'cloud',label:'Internet'},{id:'g2',x:315,y:140,kind:'firewall',label:'HQ GW',sub:'203.0.113.9'},{id:'srv',x:410,y:140,kind:'server',label:'HQ server',sub:'10.9.0.20'},{id:'spy',x:220,y:58,kind:'laptop',label:'Eavesdropper'}],
  links:[['pc','g1'],['g1','net'],['net','g2'],['g2','srv'],['net','spy','wl']],
  steps:[
   {c:'Branch and HQ connect over the public internet. First <b>IKE</b> (UDP 500, or 4500 through NAT) authenticates both gateways and agrees on encryption keys.',r:async D=>{D.txt('pkt',220,16,'IKE: authenticate + agree keys');await D.path(['g1','net','g2'],{c:'y',label:'IKE'});await D.path(['g2','net','g1'],{c:'y'});D.ring('g1','g');D.ring('g2','g')}},
   {c:'A branch PC sends a normal packet to an HQ server, 10.1.0.5 → 10.9.0.20, in plain form inside the branch LAN.',r:async D=>{D.txt('pkt',220,16,'IP 10.1.0.5→10.9.0.20 | TCP 443 | data');await D.mv('pc','g1',{c:'b',label:'plain'});D.fl('g1')}},
   {c:'The gateway encrypts the <b>whole</b> packet and wraps it in a new header between the two public IPs. This is <b>ESP tunnel mode</b>.',r:async D=>{D.txt('pkt',220,16,'IP 198.51.100.2→203.0.113.9 | ESP | ••••••••');await D.path(['g1','net','g2'],{c:'v',sq:1,label:'ESP'})}},
   {c:'An eavesdropper on the path sees only the two gateway addresses and random-looking bytes. Inner IPs, ports and data stay hidden.',r:async D=>{await D.mv('net','spy',{c:'v',sq:1,label:'????'});D.fl('spy','bad');D.x('spy',30,0)}},
   {c:'The HQ gateway checks the integrity tag, decrypts, and forwards the original packet to the server.',r:async D=>{D.txt('pkt',220,16,'IP 10.1.0.5→10.9.0.20 | TCP 443 | data');D.fl('g2');await D.mv('g2','srv',{c:'g',label:'plain'});D.fl('srv')}},
   {c:'Remote workers get the same protection with a <b>client VPN</b> (IPsec, SSL VPN or WireGuard) from their laptop straight to the HQ gateway.',r:async D=>{D.ring('g2','g');await D.w(800)}}],
  points:['Site-to-site joins networks; remote access joins one device.','IKE phase 1 builds a secure channel; phase 2 creates the IPsec SAs.','ESP encrypts and authenticates. AH only authenticates and breaks with NAT.','Tunnel mode wraps the whole packet; transport mode protects only the payload.','WireGuard is a lean modern VPN on UDP 51820.'],
  cmds:'crypto ikev2 proposal P1\n encryption aes-gcm-256\n prf sha384\n group 19\nshow crypto ikev2 sa\nshow crypto ipsec sa\n# WireGuard\nwg-quick up wg0\nwg show'},
 ipv6:{name:'IPv6 & SLAAC',topic:'v6',intro:'How an IPv6 host configures itself with no DHCP server, and how NDP replaces ARP.',
  nodes:[{id:'r',x:220,y:40,kind:'router',label:'Router',sub:'fe80::1'},{id:'sw',x:220,y:140,kind:'switch',label:'Switch'},{id:'a',x:70,y:205,kind:'laptop',label:'Laptop',sub:'no address'},{id:'b',x:370,y:205,kind:'pc',label:'PC-B',sub:'2001:db8:10::b'}],
  links:[['r','sw'],['sw','a'],['sw','b']],
  steps:[
   {c:'A laptop joins the LAN. First it gives itself a <b>link-local</b> address: fe80:: plus a 64-bit interface ID. Every IPv6 interface has one.',r:async D=>{D.sub('a','fe80::a1b2:3c4d');D.ring('a','b');await D.w(800)}},
   {c:'Is that address already taken? <b>Duplicate Address Detection</b>: the laptop sends a Neighbor Solicitation for its own address. Silence means it is unique.',r:async D=>{await D.mv('a','sw',{c:'o',label:'NS (DAD)'});await Promise.all([D.mv('sw','b',{c:'o'}),D.mv('sw','r',{c:'o'})]);await D.w(500)}},
   {c:'Next it sends a <b>Router Solicitation</b> to ff02::2, the all-routers multicast group. IPv6 has no broadcast at all.',r:async D=>{await D.mv('a','sw',{c:'b',label:'RS → ff02::2'});await D.mv('sw','r',{c:'b'});D.fl('r')}},
   {c:'The router replies with a <b>Router Advertisement</b>: “the prefix is 2001:db8:10::/64, and I (fe80::1) am your gateway”.',r:async D=>{await D.mv('r','sw',{c:'g',label:'RA'});await Promise.all([D.mv('sw','a',{c:'g'}),D.mv('sw','b',{c:'g'})])}},
   {c:'<b>SLAAC</b>: the laptop joins the /64 prefix to a random interface ID. Its global address is ready, with no DHCP server needed.',r:async D=>{D.sub('a','2001:db8:10::7e3a:91f');D.ring('a','g');D.fl('a');await D.w(800)}},
   {c:'To reach PC-B on the same link it uses <b>NDP</b>: a Neighbor Solicitation to B’s multicast group, then a Neighbor Advertisement with B’s MAC. This replaces ARP.',r:async D=>{await D.mv('a','sw',{c:'o',label:'NS'});await D.mv('sw','b',{c:'o'});D.fl('b');await D.mv('b','sw',{c:'g',label:'NA'});await D.mv('sw','a',{c:'g'});D.fl('a')}}],
  points:['128 bits, 8 groups of hex. Compress zeros with :: once.','Every LAN is a /64. Sites typically receive a /48 or /56.','fe80::/10 link-local · fc00::/7 ULA · 2000::/3 global · ff00::/8 multicast.','NDP (ICMPv6) does router discovery, address resolution and DAD.','SLAAC or DHCPv6 for addresses; most networks run dual-stack.'],
  cmds:'ipv6 unicast-routing\ninterface gi0/0\n ipv6 address 2001:db8:10::1/64\n# Linux\nip -6 addr\nip -6 neigh\nping -6 2001:db8:10::b'},
 wifi:{name:'Wi-Fi & roaming',topic:'wl',intro:'Sharing the air, choosing channels, and moving between access points without dropping a call.',
  nodes:[{id:'sw',x:220,y:30,kind:'switch',label:'',r:17},{id:'ap1',x:110,y:95,kind:'ap',label:'AP-1',sub:'channel 1'},{id:'ap2',x:330,y:95,kind:'ap',label:'AP-2',sub:'channel 6'},{id:'p',x:30,y:150,kind:'phone',label:'Phone'},{id:'l',x:110,y:205,kind:'laptop',label:'Laptop',sub:'-45 dBm'}],
  links:[['sw','ap1'],['sw','ap2'],['p','ap1','wl'],['l','ap1','wl'],['l','ap2','wl hide']],
  steps:[
   {c:'Wi-Fi is a shared, half-duplex medium. Before sending, each station listens and waits a random <b>backoff</b> (CSMA/CA). The phone waits while the laptop talks.',r:async D=>{D.txt('wait',40,124,'waiting…');await D.mv('l','ap1',{c:'b',label:'data'});D.txt('wait',40,124,'');await D.mv('p','ap1',{c:'v',label:'my turn'});D.fl('ap1')}},
   {c:'In 2.4 GHz only channels <b>1, 6 and 11</b> do not overlap. Neighbouring APs use different channels so they do not interfere with each other.',r:async D=>{for(let k=0;k<2;k++){D.ring('ap1','o');D.ring('ap2','v');await D.w(500)}}},
   {c:'You walk toward AP-2. The signal from AP-1 (RSSI) fades: -45, -62, -72 dBm…',r:async D=>{await D.moveTo('l',220,205,1300);D.sub('l','-62 dBm');await D.moveTo('l',320,205,1300);D.sub('l','-72 dBm');await D.w(400)}},
   {c:'Below about -70 dBm the client scans and <b>roams</b> to AP-2. With 802.11r fast transition the handover takes tens of milliseconds, so a call keeps going.',r:async D=>{D.link('l','ap1','wl hide');D.link('l','ap2','wl');D.sub('l','-48 dBm');await D.mv('l','ap2',{c:'g',label:'reassociate'});D.fl('ap2')}},
   {c:'Both APs bridge into the same VLAN, so the laptop keeps its IP address and open sessions survive the move.',r:async D=>{await D.mv('l','ap2',{c:'b'});await D.mv('ap2','sw',{c:'b',sq:1,label:'same VLAN'});D.fl('sw')}},
   {c:'Security: use <b>WPA3</b> (SAE) at home, or WPA2/3-Enterprise with 802.1X so every user has their own credentials. Isolate guests on their own SSID and VLAN.',r:async D=>{D.ring('ap1','g');D.ring('ap2','g');await D.w(800)}}],
  points:['Bands: 2.4 GHz (range), 5 GHz (speed), 6 GHz (clean spectrum, Wi-Fi 6E/7).','Wider channels are faster but leave fewer non-overlapping channels.','CSMA/CA: listen, back off, then send. Airtime is shared.','802.11k/v/r help clients roam quickly and to the right AP.','WPA3 or 802.1X Enterprise; never WEP or open networks for staff.'],
  cmds:'# Linux\niw dev wlan0 link\nnmcli dev wifi list\n# Windows\nnetsh wlan show interfaces\n# macOS\nsystem_profiler SPAirPortDataType'},
 fhrp:{name:'Gateway redundancy (HSRP)',topic:'rt',intro:'One default gateway is a single point of failure. First Hop Redundancy Protocols let two routers share one virtual gateway.',
  nodes:[{id:'pc',x:40,y:140,kind:'pc',label:'PC',sub:'gw 10.0.0.1'},{id:'sw',x:140,y:140,kind:'switch',label:'Switch'},{id:'r1',x:260,y:62,kind:'router',label:'R1',sub:'.2 · priority 110'},{id:'r2',x:260,y:212,kind:'router',label:'R2',sub:'.3 · priority 100'},{id:'net',x:390,y:140,kind:'cloud',label:'Internet'}],
  links:[['pc','sw'],['sw','r1'],['sw','r2'],['r1','net'],['r2','net']],
  texts:[['vip',232,144,'virtual IP 10.0.0.1']],
  steps:[
   {c:'The PC knows one gateway address, 10.0.0.1. If that router dies, the PC is stranded. A <b>First Hop Redundancy Protocol</b> shares one virtual IP and virtual MAC between two routers.',r:async D=>{D.ring('r1','b');D.ring('r2','b');await D.w(800)}},
   {c:'R1 and R2 swap <b>HSRP hellos</b> every 3 seconds. The higher priority wins: R1 (110) becomes <b>Active</b>, R2 (100) is <b>Standby</b>.',r:async D=>{await Promise.all([D.path(['r1','sw','r2'],{c:'g',r:5,label:'hello'}),D.path(['r2','sw','r1'],{c:'g',r:5})]);D.txt('st1',330,46,'ACTIVE');D.txt('st2',330,236,'STANDBY');D.ring('r1','g')}},
   {c:'The PC ARPs for 10.0.0.1 and gets the <b>virtual MAC</b> 0000.0c07.ac01. Only the Active router answers and forwards.',r:async D=>{D.link('sw','r1','hot');D.link('r1','net','hot');await D.path(['pc','sw','r1','net'],{c:'b',label:'to gateway'})}},
   {c:'R1 fails. R2 misses its hellos for the 10-second hold time and takes over the <b>same virtual IP and MAC</b>.',r:async D=>{D.link('sw','r1','down');D.link('r1','net','down');D.x('r1');D.txt('st1',330,46,'FAILED');await D.w(700);D.txt('st2',330,236,'ACTIVE');D.ring('r2','g')}},
   {c:'The PC changes nothing: same gateway IP, same gateway MAC. Its traffic simply flows through R2.',r:async D=>{D.link('sw','r2','hot');D.link('r2','net','hot');await D.path(['pc','sw','r2','net'],{c:'g',label:'same gateway'})}},
   {c:'With <b>preempt</b> on, R1 takes the Active role back when it recovers. <b>VRRP</b> is the open standard; <b>GLBP</b> also load-balances across routers.',r:async D=>{D.link('sw','r1','hot');D.link('r1','net','hot');D.link('sw','r2','');D.link('r2','net','');D.txt('st1',330,46,'ACTIVE (preempt)');D.txt('st2',330,236,'STANDBY');D.ring('r1','g');await D.w(800)}}],
  points:['HSRP (Cisco), VRRP (standard) and GLBP (Cisco, load balancing) are FHRPs.','Hosts use the virtual IP as their gateway; routers keep their own real IPs.','Highest priority becomes Active (default 100). Preempt lets it reclaim the role.','HSRP hello 3 s, hold 10 s. Virtual MAC 0000.0c07.acXX (XX = group).','Track the uplink so a router with a dead WAN link lowers its priority.'],
  cmds:'interface gi0/0\n ip address 10.0.0.2 255.255.255.0\n standby 1 ip 10.0.0.1\n standby 1 priority 110\n standby 1 preempt\nshow standby brief'},
 lacp:{name:'EtherChannel & LACP',topic:'sw',intro:'Bundle several cables into one logical link for more bandwidth and instant failover, without Spanning Tree blocking them.',
  nodes:[{id:'a',x:30,y:130,kind:'pc',label:'Users'},{id:'s1',x:120,y:130,kind:'switch',label:'SW1'},{id:'j1',x:220,y:70,kind:'j'},{id:'j2',x:220,y:110,kind:'j'},{id:'j3',x:220,y:150,kind:'j'},{id:'j4',x:220,y:190,kind:'j'},{id:'s2',x:320,y:130,kind:'switch',label:'SW2'},{id:'b',x:410,y:130,kind:'server',label:'Servers'}],
  links:[['a','s1'],['s1','j1'],['j1','s2'],['s1','j2'],['j2','s2'],['s1','j3'],['j3','s2'],['s1','j4'],['j4','s2'],['s2','b']],
  steps:[
   {c:'SW1 and SW2 are joined by four 1 Gbps cables. Without bundling, <b>Spanning Tree blocks three of them</b> to prevent a loop, so only 1 Gbps is usable.',r:async D=>{for(const j of ['j2','j3','j4']){D.link('s1',j,'down');D.link(j,'s2','down')}D.txt('bw',220,246,'1 of 4 links forwarding = 1 Gbps');await D.path(['a','s1','j1','s2','b'],{c:'b'})}},
   {c:'<b>EtherChannel</b> bundles the cables into one logical <b>port-channel</b>. STP sees a single link, so all four forward: up to 4 Gbps.',r:async D=>{for(const j of ['j1','j2','j3','j4']){D.link('s1',j,'hot');D.link(j,'s2','hot')}D.txt('po',220,40,'Port-channel 1');D.txt('bw',220,246,'4 links bundled = 4 Gbps');D.ring('s1','g');D.ring('s2','g');await D.w(700)}},
   {c:'<b>LACP</b> (802.3ad) negotiates the bundle. Both ends must match speed, duplex, VLANs and trunk settings, and at least one side must be in <b>active</b> mode.',r:async D=>{await Promise.all(['j1','j2','j3','j4'].map((j,k)=>D.path(['s1',j,'s2'],{c:'y',r:4,dur:500,label:k===0?'LACPDU':''})))}},
   {c:'Traffic is spread <b>per flow</b> by a hash of MACs, IPs or ports. One flow stays on one link, so packets never arrive out of order; many flows share all four.',r:async D=>{await Promise.all([['j1','b'],['j2','o'],['j3','v'],['j4','g']].map(([j,c])=>D.path(['s1',j,'s2'],{c,dur:550})))}},
   {c:'One cable fails. Its flows re-hash onto the remaining links within milliseconds, with no Spanning Tree recalculation.',r:async D=>{D.link('s1','j3','down');D.link('j3','s2','down');D.xat(220,150);D.txt('bw',220,246,'3 of 4 links = 3 Gbps, no outage');await D.w(500);await Promise.all([['j1','b'],['j2','o'],['j4','g'],['j2','v']].map(([j,c],k)=>D.w(k*150).then(()=>D.path(['s1',j,'s2'],{c,dur:550}))))}}],
  points:['Up to 8 active links in one port-channel.','LACP is the IEEE standard (active/passive); PAgP is Cisco (desirable/auto); “on” forces it with no negotiation.','All member ports must match speed, duplex, VLANs and trunk mode.','Load balancing is per flow, chosen by a hash, not per packet.','Works between switches, and to servers with NIC teaming or bonding.'],
  cmds:'interface range gi0/1 - 4\n channel-group 1 mode active\ninterface port-channel 1\n switchport mode trunk\nport-channel load-balance src-dst-ip\nshow etherchannel summary'},
 qos:{name:'Quality of Service',topic:'auto',intro:'When a link is congested, QoS decides which packets go first, so a voice call stays clear while a backup runs.',
  nodes:[{id:'ph',x:40,y:60,kind:'phone',label:'IP phone'},{id:'lp',x:40,y:200,kind:'laptop',label:'Backup PC'},{id:'sw',x:140,y:130,kind:'switch',label:'Switch'},{id:'r',x:260,y:130,kind:'router',label:'WAN router'},{id:'net',x:390,y:130,kind:'cloud',label:'Branch',sub:'10 Mbps WAN'}],
  links:[['ph','sw'],['lp','sw'],['sw','r'],['r','net']],
  steps:[
   {c:'A 10 Mbps WAN link carries a voice call and a large backup. Voice needs under <b>150 ms</b> one-way delay, under <b>30 ms</b> jitter and under <b>1%</b> loss. The backup only wants throughput.',r:async D=>{D.ring('ph','b');D.ring('lp','o');await D.w(800)}},
   {c:'Without QoS the queue is <b>first in, first out</b>. A burst of backup packets fills it and the voice packet waits behind them: choppy, robotic audio.',r:async D=>{D.txt('q',250,214,'FIFO queue: backup, backup, backup… voice');await Promise.all([0,1,2,3].map(i=>D.w(i*130).then(()=>D.path(['lp','sw','r'],{c:'o',sq:1,r:5,dur:380}))).concat([D.w(560).then(()=>D.path(['ph','sw','r'],{c:'b',r:5,dur:380}))]));for(let i=0;i<4;i++)await D.mv('r','net',{c:'o',sq:1,r:5,dur:280});await D.mv('r','net',{c:'r',r:5,label:'late!'})}},
   {c:'<b>Classify and mark</b>: the phone marks voice packets <b>DSCP EF (46)</b>. The switch trusts the phone port, the <b>trust boundary</b>, so the marking survives.',r:async D=>{await D.mv('ph','sw',{c:'b',label:'DSCP EF'});D.fl('sw');D.ring('sw','b')}},
   {c:'<b>Queue</b>: the router puts EF in a <b>priority queue</b> (LLQ) that is always sent first, but capped so it cannot starve the other classes.',r:async D=>{D.txt('q',250,214,'LLQ: voice first, then backup');await Promise.all([0,1,2,3].map(i=>D.w(i*130).then(()=>D.path(['lp','sw','r'],{c:'o',sq:1,r:5,dur:380}))).concat([D.w(560).then(()=>D.path(['ph','sw','r'],{c:'b',r:5,dur:380}))]));await D.mv('r','net',{c:'g',r:5,label:'voice first'});for(let i=0;i<4;i++)await D.mv('r','net',{c:'o',sq:1,r:5,dur:280})}},
   {c:'<b>Policing</b> drops or re-marks traffic above a rate; <b>shaping</b> buffers it to smooth bursts. <b>WRED</b> drops a few packets early so TCP flows slow down gently instead of all at once.',r:async D=>{D.x('r');D.ring('r','o');await D.w(900)}}],
  points:['Steps: classify → mark → queue → police or shape → avoid congestion.','DSCP (6 bits, Layer 3) and CoS (3 bits in the 802.1Q tag, Layer 2) carry markings.','Voice = EF 46 in a priority queue; interactive video ≈ AF41.','Shaping delays excess traffic; policing drops or re-marks it.','QoS only helps when a link is congested; it cannot create bandwidth.'],
  cmds:'class-map match-any VOICE\n match dscp ef\npolicy-map WAN-OUT\n class VOICE\n  priority percent 20\n class class-default\n  fair-queue\ninterface gi0/1\n service-policy output WAN-OUT'},
 l2sec:{name:'Layer 2 security',topic:'sec',intro:'Access switch ports are where attackers plug in. These features stop the classic tricks at the edge.',
  nodes:[{id:'u',x:40,y:60,kind:'pc',label:'User PC'},{id:'x',x:40,y:200,kind:'laptop',label:'Attacker',col:'r'},{id:'sw',x:170,y:130,kind:'switch',label:'Access switch'},{id:'r',x:300,y:130,kind:'router',label:'Gateway',sub:'real DHCP server'},{id:'net',x:405,y:130,kind:'cloud',label:'Internet'}],
  links:[['u','sw'],['x','sw'],['sw','r'],['r','net']],
  steps:[
   {c:'Three classic Layer 2 attacks start from a user port: <b>rogue DHCP</b>, <b>ARP spoofing</b> and <b>MAC flooding</b>.',r:async D=>{D.ring('x','r');await D.w(800)}},
   {c:'<b>Rogue DHCP</b>: the user broadcasts a Discover. The attacker answers first and names itself as the gateway, so it now sees all the user’s traffic.',r:async D=>{await D.mv('u','sw',{c:'o',label:'DISCOVER'});await Promise.all([D.mv('sw','x',{c:'o'}),D.mv('sw','r',{c:'o'})]);await D.mv('x','sw',{c:'r',label:'OFFER gw = me'});await D.mv('sw','u',{c:'r'});D.fl('u','bad')}},
   {c:'<b>DHCP snooping</b>: only the uplink is <b>trusted</b> for server messages. Offers arriving on user ports are dropped, so only the real server answers.',r:async D=>{D.txt('tr',235,120,'trusted');await D.mv('u','sw',{c:'o',label:'DISCOVER'});await Promise.all([D.mv('sw','x',{c:'o'}),D.mv('sw','r',{c:'o'})]);await D.mv('x','sw',{c:'r',label:'OFFER'});D.x('sw');await D.mv('r','sw',{c:'g',label:'OFFER'});await D.mv('sw','u',{c:'g'});D.fl('u')}},
   {c:'<b>ARP spoofing</b>: the attacker sends fake ARP replies saying “the gateway’s IP is at my MAC”, putting itself in the middle of the conversation.',r:async D=>{await D.mv('x','sw',{c:'r',label:'gateway = my MAC'});await D.mv('sw','u',{c:'r'});D.fl('u','bad')}},
   {c:'<b>Dynamic ARP Inspection</b> checks ARP on untrusted ports against the DHCP snooping bindings. The lie does not match, so it is dropped.',r:async D=>{await D.mv('x','sw',{c:'r',label:'gateway = my MAC'});D.x('sw');D.ring('sw','g')}},
   {c:'<b>Port security</b> caps MAC addresses per port, stopping MAC flooding, and can shut the port on a violation. <b>802.1X</b> makes devices log in through RADIUS before the port opens at all.',r:async D=>{for(let i=0;i<4;i++){D.mv('x','sw',{c:'r',r:4,dur:350});await D.w(110)}await D.w(400);D.link('x','sw','down');D.x('x',32,0);D.ring('sw','g')}}],
  points:['DHCP snooping: trusted (uplink) vs untrusted (user) ports; builds an IP–MAC binding table.','Dynamic ARP Inspection uses that table to drop forged ARP.','Port security: maximum MACs per port; violation modes protect, restrict, shutdown.','802.1X: supplicant, authenticator (switch), authentication server (RADIUS).','Also: disable unused ports, avoid VLAN 1, set an unused native VLAN.'],
  cmds:'ip dhcp snooping\nip dhcp snooping vlan 10\ninterface gi0/1\n ip dhcp snooping trust\nip arp inspection vlan 10\ninterface fa0/5\n switchport port-security\n switchport port-security maximum 2\n switchport port-security violation shutdown\n authentication port-control auto'},
 auto:{name:'Automation, APIs & AI',topic:'auto',intro:'Modern networks are configured by code and controllers, not by typing into one device at a time.',
  nodes:[{id:'e',x:40,y:130,kind:'laptop',label:'Engineer',sub:'Python / Ansible'},{id:'c',x:175,y:130,kind:'server',label:'Controller',sub:'SDN'},{id:'d1',x:330,y:55,kind:'router',label:'Router'},{id:'d2',x:330,y:130,kind:'switch',label:'Switch'},{id:'d3',x:330,y:205,kind:'ap',label:'AP'}],
  links:[['e','c'],['c','d1'],['c','d2'],['c','d3']],
  steps:[
   {c:'The old way: log in to every device over SSH and type CLI commands one by one. Slow, inconsistent and error-prone at scale.',r:async D=>{for(const d of ['d1','d2','d3']){await D.mv('e',d,{c:'o',label:'SSH',dur:650});D.fl(d)}}},
   {c:'<b>Controller-based networking</b> separates the <b>control plane</b> (decisions) from the <b>data plane</b> (forwarding). The controller holds the intent for the whole network.',r:async D=>{D.ring('c','b');for(const d of ['d1','d2','d3'])D.fl(d);await D.w(800)}},
   {c:'Your script calls the controller’s <b>northbound REST API</b> with JSON: POST creates, GET reads, PUT/PATCH update, DELETE removes. A token in the header authenticates the call.',r:async D=>{D.txt('nb',108,116,'northbound');D.txt('js',200,16,'POST /api/vlans  {"id": 30, "name": "IoT"}');await D.mv('e','c',{c:'b',label:'POST'});D.fl('c')}},
   {c:'<b>Southbound APIs</b> (NETCONF, RESTCONF, gNMI or OpenFlow) push the change to every device at once.',r:async D=>{D.txt('sb',255,122,'southbound');await Promise.all(['d1','d2','d3'].map((d,k)=>D.mv('c',d,{c:'v',sq:1,label:k===0?'NETCONF':''})));['d1','d2','d3'].forEach(d=>D.fl(d))}},
   {c:'The controller answers <b>201 Created</b>. With <b>Ansible</b> (agentless YAML playbooks over SSH) or <b>Terraform</b> (declarative), the configuration lives in Git: <b>infrastructure as code</b>.',r:async D=>{D.txt('js',200,16,'HTTP/1.1 201 Created');await D.mv('c','e',{c:'g',label:'201'});D.fl('e')}},
   {c:'Devices stream <b>telemetry</b> back. <b>Predictive AI/ML</b> learns the normal baseline and flags anomalies early; <b>generative AI</b> assistants help draft configs and summarise incidents.',r:async D=>{await Promise.all(['d1','d2','d3'].map(d=>D.mv(d,'c',{c:'y',r:4})));D.ring('c','v');await D.w(600)}}],
  points:['JSON: key/value pairs in double quotes, objects {}, arrays [].','REST is stateless HTTP. Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found.','Northbound API faces apps; southbound (NETCONF, RESTCONF, OpenFlow) faces devices.','Ansible: agentless, push, YAML. Terraform: declarative, keeps state.','AI/ML: anomaly detection and forecasting from telemetry; generative AI for configs and summaries.'],
  cmds:`curl -X POST https://controller/api/vlans \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"id": 30, "name": "IoT"}'
# Ansible
ansible-playbook -i inventory vlans.yml`},
 nat:{name:'NAT & PAT',topic:'addr',intro:'Private addresses cannot travel on the internet. NAT swaps them for a public address at the edge, and PAT lets thousands of devices share one.',
  nodes:[{id:'a',x:40,y:60,kind:'pc',label:'PC-A',sub:'192.168.1.10'},{id:'b',x:40,y:205,kind:'laptop',label:'PC-B',sub:'192.168.1.11'},{id:'r',x:200,y:132,kind:'router',label:'Edge router',sub:'public 203.0.113.5'},{id:'i',x:295,y:132,kind:'cloud',label:'Internet'},{id:'w',x:385,y:132,kind:'server',label:'Web server',sub:'93.184.215.14'}],
  links:[['a','r'],['b','r'],['r','i'],['i','w']],texts:[['t',200,40,'NAT table: empty']],
  steps:[
   {c:'PC-A opens a web page. Its packet leaves with source <b>192.168.1.10:51000</b>, a private address that internet routers would drop.',r:async D=>{await D.mv('a','r',{c:'b',label:'src .10:51000'});D.fl('r')}},
   {c:'The router performs <b>PAT</b> (NAT overload): it rewrites the source to its public IP and a free port, and remembers the mapping.',r:async D=>{D.txt('t',200,40,'NAT: .10:51000 ⇄ 203.0.113.5:62001');D.ring('r','v');await D.w(800);await D.path(['r','i','w'],{c:'o',label:'src 203.0.113.5:62001'});D.fl('w')}},
   {c:'PC-B browses at the same time. Same public IP, different port: <b>62002</b>. One address can carry about 64,000 sessions.',r:async D=>{await D.mv('b','r',{c:'g',label:'src .11:49200'});D.txt('t',200,40,'… .11:49200 ⇄ 203.0.113.5:62002');await D.path(['r','i','w'],{c:'g',label:':62002'})}},
   {c:'The reply comes back to <b>203.0.113.5:62001</b>. The router looks up port 62001, rewrites the destination to PC-A and delivers it.',r:async D=>{await D.path(['w','i','r'],{c:'o',label:'dst :62001'});D.ring('r','v');await D.mv('r','a',{c:'o',label:'dst .10:51000'});D.fl('a')}},
   {c:'Unsolicited traffic from the internet matches no NAT entry, so it is dropped. To host a server inside you need a <b>port forward</b> (static NAT).',r:async D=>{await D.path(['w','i','r'],{c:'r',label:'new conn → :3389'});D.x('r')}}],
  points:['<b>Static NAT</b>: one private ↔ one public (servers). <b>PAT / overload</b>: many private → one public, told apart by port.','Private ranges: 10/8, 172.16/12, 192.168/16 (RFC 1918).','NAT is not a firewall, but it blocks unsolicited inbound traffic as a side effect.','CGNAT puts a second layer of NAT at the ISP (100.64.0.0/10).','IPv6 has enough addresses that NAT is normally not needed.'],
  cmds:'interface gi0/1\n ip nat inside\ninterface gi0/0\n ip nat outside\naccess-list 1 permit 192.168.1.0 0.0.0.255\nip nat inside source list 1 interface gi0/0 overload\nip nat inside source static tcp 192.168.1.20 443 interface gi0/0 443\nshow ip nat translations',
  check:[['Many PCs share one public IP. Which NAT type?',['Static NAT','PAT (overload)','Dynamic NAT pool','None'],1],['How does the router tell replies for PC-A and PC-B apart?',['By MAC address','By the translated source port','By TTL','By VLAN'],1]]},
 acl:{name:'ACLs (access lists)',topic:'sec',intro:'An ordered list of permit and deny rules, checked top to bottom. The first match wins, and an invisible “deny everything” sits at the end.',
  nodes:[{id:'u',x:40,y:70,kind:'pc',label:'Staff PC',sub:'10.1.1.20'},{id:'g',x:40,y:195,kind:'laptop',label:'Guest',sub:'10.9.9.50'},{id:'r',x:200,y:135,kind:'router',label:'Router + ACL',sub:'inbound on Gi0/1'},{id:'w',x:385,y:90,kind:'server',label:'Web server',sub:'10.5.5.10:443'},{id:'d',x:385,y:195,kind:'server',label:'DB server',sub:'10.5.5.20:1433'}],
  links:[['u','r'],['g','r'],['r','w'],['r','d']],texts:[['a',200,30,'10 permit tcp 10.1.1.0/24 → 10.5.5.10 eq 443'],['b',200,46,'20 deny ip 10.9.9.0/24 any'],['c',200,62,'(implicit) deny any any']],
  steps:[
   {c:'Staff PC → web server on HTTPS. Rule <b>10</b> matches, so it is permitted and the router stops checking.',r:async D=>{await D.mv('u','r',{c:'g',label:'tcp 443'});D.txt('a',200,30,'▶ 10 permit tcp 10.1.1.0/24 → 10.5.5.10 eq 443');D.ring('r','g');await D.w(500);await D.mv('r','w',{c:'g'});D.fl('w');D.txt('a',200,30,'10 permit tcp 10.1.1.0/24 → 10.5.5.10 eq 443')}},
   {c:'Guest → web server. Rule 10 does not match (wrong source), rule <b>20</b> does: deny. The packet is dropped.',r:async D=>{await D.mv('g','r',{c:'o',label:'tcp 443'});D.txt('b',200,46,'▶ 20 deny ip 10.9.9.0/24 any');await D.w(400);D.x('r');D.txt('b',200,46,'20 deny ip 10.9.9.0/24 any')}},
   {c:'Staff PC → database on 1433. No rule matches, so the <b>implicit deny</b> at the end drops it. Anything not explicitly allowed is blocked.',r:async D=>{await D.mv('u','r',{c:'v',label:'tcp 1433'});D.txt('c',200,62,'▶ (implicit) deny any any');await D.w(400);D.x('r',0,30);D.txt('c',200,62,'(implicit) deny any any')}},
   {c:'Order matters: a broad <b>permit ip any any</b> placed first would let everything through before the deny is ever read. Put specific rules first.',r:async D=>{D.ring('r','r');await D.w(900)}}],
  points:['Processed top-down, first match wins, implicit <b>deny any</b> at the end.','<b>Standard</b> ACLs match source only (place near destination). <b>Extended</b> match source, destination, protocol and port (place near source).','One ACL per interface, per direction, per protocol.','Wildcard masks are inverted: 0.0.0.255 = /24.','Firewalls are stateful; router ACLs usually are not, so return traffic needs its own permit (or “established”).'],
  cmds:'ip access-list extended WEB-ONLY\n 10 permit tcp 10.1.1.0 0.0.0.255 host 10.5.5.10 eq 443\n 20 deny ip 10.9.9.0 0.0.0.255 any log\ninterface gi0/1\n ip access-group WEB-ONLY in\nshow access-lists',
  check:[['A packet matches no rule in an ACL. What happens?',['Permitted','Denied by the implicit deny','Sent to the CPU','Logged only'],1],['Where should an extended ACL usually be placed?',['Close to the destination','Close to the source','On the internet','Anywhere'],1]]},
 dns:{name:'DNS resolution',topic:'osi',intro:'How a name like www.example.com becomes an IP address, through a chain of servers and a lot of caching.',
  nodes:[{id:'c',x:40,y:135,kind:'laptop',label:'Your PC',sub:'stub resolver'},{id:'r',x:150,y:135,kind:'server',label:'Resolver',sub:'1.1.1.1 (cache)'},{id:'root',x:300,y:40,kind:'globe',label:'Root server',sub:'“.”'},{id:'tld',x:400,y:135,kind:'globe',label:'.com TLD'},{id:'auth',x:300,y:205,kind:'server',label:'Authoritative',sub:'ns1.example.com'}],
  links:[['c','r'],['r','root'],['r','tld'],['r','auth']],
  steps:[
   {c:'The browser needs <b>www.example.com</b>. The PC checks its own cache, then asks its configured resolver (a recursive query).',r:async D=>{await D.mv('c','r',{c:'b',label:'A www.example.com?'});D.fl('r')}},
   {c:'Not cached, so the resolver starts at the top: a <b>root server</b> replies “I don’t know, but ask the .com servers”.',r:async D=>{await D.mv('r','root',{c:'o',label:'?'});await D.mv('root','r',{c:'v',label:'refer → .com'})}},
   {c:'The <b>.com TLD</b> server refers it to the domain’s own name servers.',r:async D=>{await D.mv('r','tld',{c:'o',label:'?'});await D.mv('tld','r',{c:'v',label:'refer → ns1.example.com'})}},
   {c:'The <b>authoritative</b> server knows the answer: 93.184.215.14, valid (TTL) for one hour.',r:async D=>{await D.mv('r','auth',{c:'o',label:'?'});await D.mv('auth','r',{c:'g',label:'A 93.184.215.14 TTL 3600'});D.ring('r','g')}},
   {c:'The resolver caches the answer and returns it. The next person asking within the hour gets it instantly, without the walk.',r:async D=>{await D.mv('r','c',{c:'g',label:'93.184.215.14'});D.fl('c');await D.w(500);D.sub('r','1.1.1.1 (cached ✓)')}}],
  points:['Clients send <b>recursive</b> queries; resolvers walk the tree with <b>iterative</b> queries.','Records: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), TXT, NS, PTR (reverse), SOA.','TTL controls caching. Lower it before migrations.','UDP 53 normally, TCP 53 for large answers and zone transfers. DoH/DoT encrypt queries.','DNSSEC signs records so forged answers can be detected.'],
  cmds:'nslookup www.example.com\ndig www.example.com +trace\ndig example.com MX\nipconfig /displaydns\nipconfig /flushdns\nresolvectl status',
  check:[['Which server finally returns the IP address?',['Root','TLD','Authoritative','DHCP'],2],['Why is the second lookup much faster?',['The answer is cached until its TTL expires','DNS switches to TCP','The root server remembers you','The browser guesses'],0]]},
 bgp:{name:'BGP',topic:'rt',intro:'The routing protocol of the internet. Independent networks (autonomous systems) announce which IP prefixes they can reach and choose paths by policy.',
  nodes:[{id:'a',x:72,y:135,kind:'router',label:'AS 64500 (you)',sub:'203.0.113.0/24'},{id:'i1',x:200,y:50,kind:'router',label:'ISP-1',sub:'AS 64510'},{id:'i2',x:200,y:205,kind:'router',label:'ISP-2',sub:'AS 64520'},{id:'t',x:330,y:135,kind:'globe',label:'Transit',sub:'AS 3356'},{id:'s',x:395,y:50,kind:'server',label:'Remote site'}],
  links:[['a','i1'],['a','i2'],['i1','t'],['i2','t'],['t','s']],
  steps:[
   {c:'Your company (AS 64500) peers with two ISPs. BGP sessions run over <b>TCP 179</b> and are configured by hand.',r:async D=>{await Promise.all([D.mv('a','i1',{c:'v',label:'OPEN'}),D.mv('a','i2',{c:'v',label:'OPEN'})]);D.ring('a','g')}},
   {c:'You announce <b>203.0.113.0/24</b>. Each AS adds its number to the <b>AS path</b> as the route spreads.',r:async D=>{await Promise.all([D.mv('a','i1',{c:'o',label:'UPDATE 203.0.113.0/24'}),D.mv('a','i2',{c:'o',label:'UPDATE'})]);await Promise.all([D.mv('i1','t',{c:'o',label:'path 64510 64500'}),D.mv('i2','t',{c:'o',label:'path 64520 64520 64500'})])}},
   {c:'The transit network gets two paths and picks the <b>shortest AS path</b> (other tie-breakers: local preference, MED…). You pre-pended ISP-2’s path on purpose to make it the backup.',r:async D=>{D.ring('t','g');D.link('i2','t','wl');await D.w(800)}},
   {c:'Traffic to you flows via ISP-1. If ISP-1’s link fails, the route is <b>withdrawn</b> and traffic shifts to ISP-2 automatically.',r:async D=>{await D.path(['s','t','i1','a'],{c:'g',label:'to 203.0.113.0/24'});D.link('a','i1','down');D.x('i1',0,30);await D.w(500);D.link('i2','t','');await D.path(['s','t','i2','a'],{c:'b',label:'failover'})}}],
  points:['eBGP between different ASes; iBGP inside one AS. TCP 179, manually configured neighbours.','Path vector: decisions use attributes (weight, local pref, AS path, origin, MED), not just distance.','AS-path prepending and local preference steer traffic in and out.','The full internet table is about 1 million IPv4 routes.','RPKI and prefix filters protect against route hijacks and leaks.'],
  cmds:'router bgp 64500\n neighbor 198.51.100.1 remote-as 64510\n network 203.0.113.0 mask 255.255.255.0\n neighbor 192.0.2.1 route-map PREPEND out\nshow ip bgp summary\nshow ip bgp',
  check:[['On which transport and port does BGP run?',['UDP 520','TCP 179','IP protocol 89','UDP 179'],1],['Two paths reach the same prefix. By default, which wins (all else equal)?',['Longest AS path','Shortest AS path','Lowest router ID only','Random'],1]]},
 mpls:{name:'MPLS',topic:'rt',intro:'Service providers forward packets by short labels instead of full IP lookups, which lets them build private VPNs for many customers over one shared core.',
  nodes:[{id:'ca',x:40,y:135,kind:'router',label:'Customer A',sub:'site 1'},{id:'pe1',x:140,y:135,kind:'router',label:'PE1',sub:'push label'},{id:'p1',x:240,y:60,kind:'router',label:'P1',sub:'swap'},{id:'p2',x:240,y:205,kind:'router',label:'P2'},{id:'pe2',x:340,y:135,kind:'router',label:'PE2',sub:'pop label'},{id:'cb',x:420,y:135,kind:'router',label:'Customer A',sub:'site 2'}],
  links:[['ca','pe1'],['pe1','p1'],['pe1','p2'],['p1','pe2'],['p2','pe2'],['pe2','cb']],
  steps:[
   {c:'Customer A sends a normal IP packet to its provider edge router (<b>PE1</b>).',r:async D=>{await D.mv('ca','pe1',{c:'b',label:'IP 10.2.0.5'});D.fl('pe1')}},
   {c:'PE1 looks up the destination once, then <b>pushes</b> two labels: an outer transport label (where to go) and an inner VPN label (which customer).',r:async D=>{D.sub('pe1','push [17|42]');D.ring('pe1','o');await D.w(700);await D.mv('pe1','p1',{c:'o',sq:1,label:'L17 · L42 · IP'})}},
   {c:'Core routers (<b>P</b>) never look at the IP header: they just <b>swap</b> the outer label using a tiny table. Fast and simple.',r:async D=>{D.sub('p1','swap 17→23');D.ring('p1','v');await D.w(600);await D.mv('p1','pe2',{c:'v',sq:1,label:'L23 · L42 · IP'})}},
   {c:'PE2 <b>pops</b> the labels; the inner label 42 says “Customer A’s VPN”, so it forwards into the right customer site. Another customer could use the same 10.x addresses without clashing.',r:async D=>{D.sub('pe2','pop → VRF A');D.ring('pe2','g');await D.w(500);await D.mv('pe2','cb',{c:'b',label:'IP 10.2.0.5'});D.fl('cb')}},
   {c:'Traffic engineering can steer flows over the lower path (P2) to balance the core, regardless of the shortest IP route.',r:async D=>{await D.path(['ca','pe1','p2','pe2','cb'],{c:'y',sq:1,label:'TE tunnel'})}}],
  points:['Labels are 20-bit values in a 4-byte shim header between layer 2 and layer 3 (“layer 2.5”).','PE routers push/pop; P routers only swap.','L3VPN: each customer gets a VRF, kept apart by route distinguishers and route targets (MP-BGP).','Also carries L2VPNs (pseudowires, VPLS) and traffic engineering.','Segment Routing (SR-MPLS / SRv6) is the modern, simpler control plane.'],
  cmds:'mpls ip\nip vrf CUSTA\n rd 64500:1\n route-target both 64500:1\nshow mpls forwarding-table\nshow ip vrf\nshow bgp vpnv4 unicast all',
  check:[['What do core P routers do with labelled packets?',['Full IP lookup','Swap the outer label','Decrypt them','Remove the IP header'],1],['How can two customers use the same 10.x addresses over MPLS?',['NAT at every hop','Separate VRFs with VPN labels','Different MTU','They cannot'],1]]},
 vxlan:{name:'VXLAN & EVPN',topic:'auto',intro:'Data centres run routed fabrics but applications still want shared Layer 2 segments. VXLAN tunnels Ethernet frames over IP, and EVPN tells every switch where each MAC lives.',
  nodes:[{id:'s1',x:150,y:40,kind:'l3switch',label:'Spine 1'},{id:'s2',x:290,y:40,kind:'l3switch',label:'Spine 2'},{id:'l1',x:90,y:130,kind:'switch',label:'Leaf 1',sub:'VTEP 10.0.0.1'},{id:'l2',x:350,y:130,kind:'switch',label:'Leaf 2',sub:'VTEP 10.0.0.2'},{id:'v1',x:90,y:205,kind:'server',label:'VM-A',sub:'VNI 5010'},{id:'v2',x:350,y:205,kind:'server',label:'VM-B',sub:'VNI 5010'}],
  links:[['l1','s1'],['l1','s2'],['l2','s1'],['l2','s2'],['l1','v1'],['l2','v2']],
  steps:[
   {c:'VM-A and VM-B are in the same Layer 2 segment (<b>VNI 5010</b>) but sit in different racks across a routed fabric.',r:async D=>{D.ring('v1','v');D.ring('v2','v');await D.w(800)}},
   {c:'<b>EVPN</b> (BGP) advertises every learned MAC/IP: “VM-B’s MAC is behind VTEP 10.0.0.2”. No flooding is needed to find it.',r:async D=>{await D.mv('l2','s1',{c:'v',label:'EVPN type-2: MAC-B @ 10.0.0.2'});await D.mv('s1','l1',{c:'v'});D.ring('l1','g')}},
   {c:'VM-A sends a frame to VM-B. Leaf 1 (the <b>VTEP</b>) wraps it in a VXLAN header plus an outer UDP/IP header addressed to Leaf 2.',r:async D=>{await D.mv('v1','l1',{c:'b',label:'Ethernet frame'});D.sub('l1','encap UDP 4789');await D.w(500);await D.path(['l1','s2','l2'],{c:'o',sq:1,label:'IP→10.0.0.2 · VNI 5010'})}},
   {c:'The spines just route IP and use ECMP across all paths. Leaf 2 strips the outer headers and delivers the original frame.',r:async D=>{D.sub('l2','decap');await D.mv('l2','v2',{c:'b',label:'frame'});D.fl('v2')}},
   {c:'VM-A can even <b>live-migrate</b> to Leaf 2’s rack and keep its IP; EVPN simply updates where the MAC is.',r:async D=>{await D.moveTo('v1',260,205,1400);await D.mv('l2','s1',{c:'v',label:'MAC-A moved'})}}],
  points:['VXLAN: Ethernet inside UDP port 4789, with a 24-bit VNI (16 million segments vs 4094 VLANs).','VTEPs (usually leaf switches) do the encapsulation.','EVPN uses MP-BGP to distribute MAC/IP reachability: no flood-and-learn.','The underlay is a routed spine-leaf fabric with ECMP; the overlay is the virtual network.','Adds ~50 bytes: raise the fabric MTU (9000+).'],
  cmds:'interface nve1\n source-interface loopback1\n member vni 5010\n  ingress-replication protocol bgp\nrouter bgp 65001\n address-family l2vpn evpn\nshow nve peers\nshow bgp l2vpn evpn',
  check:[['How many segments can a 24-bit VNI identify?',['4094','65,535','About 16 million','Unlimited'],2],['What does EVPN add to VXLAN?',['Encryption','A BGP control plane advertising MAC/IP locations','Spanning tree','PoE'],1]]},
 mcast:{name:'Multicast',topic:'rt',intro:'Send one stream to many receivers without sending a copy per receiver: the network replicates packets only where paths split.',
  nodes:[{id:'src',x:40,y:135,kind:'server',label:'Video source',sub:'239.1.1.1'},{id:'r1',x:150,y:135,kind:'router',label:'R1',sub:'PIM'},{id:'r2',x:270,y:60,kind:'router',label:'R2'},{id:'r3',x:270,y:210,kind:'router',label:'R3'},{id:'a',x:400,y:30,kind:'pc',label:'Viewer A'},{id:'b',x:400,y:100,kind:'pc',label:'Viewer B'},{id:'c',x:400,y:210,kind:'pc',label:'Not watching'}],
  links:[['src','r1'],['r1','r2'],['r1','r3'],['r2','a'],['r2','b'],['r3','c']],
  steps:[
   {c:'Viewers A and B want the live stream. They send an <b>IGMP join</b> for group 239.1.1.1 to their local router.',r:async D=>{await Promise.all([D.mv('a','r2',{c:'v',label:'IGMP join'}),D.mv('b','r2',{c:'v'})]);D.ring('r2','v')}},
   {c:'R2 uses <b>PIM</b> to join the distribution tree back towards the source. R3 has no interested receivers, so it does not join.',r:async D=>{await D.mv('r2','r1',{c:'v',label:'PIM join'});D.link('r1','r3','wl')}},
   {c:'The source sends <b>one</b> packet. R1 forwards one copy to R2 only; R2 replicates it to both viewers.',r:async D=>{for(let k=0;k<2;k++){await D.mv('src','r1',{c:'o',label:k?'':'1 stream'});await D.mv('r1','r2',{c:'o'});await Promise.all([D.mv('r2','a',{c:'o'}),D.mv('r2','b',{c:'o'})])}}},
   {c:'Compare unicast: the source would send one copy per viewer. With 10,000 viewers, multicast saves enormous bandwidth.',r:async D=>{D.x('r3',0,-28);await D.w(800)}}],
  points:['Group addresses: 224.0.0.0/4 (IPv4), ff00::/8 (IPv6); 239.0.0.0/8 for private use.','IGMP (IPv4) / MLD (IPv6) between hosts and routers; PIM between routers.','IGMP snooping stops switches flooding multicast to every port.','Uses: IPTV, stock market feeds, broadcast studios (ST 2110), OSPF and other routing protocols.','Rarely routed across the public internet.'],
  cmds:'ip multicast-routing\ninterface gi0/1\n ip pim sparse-mode\nip pim rp-address 10.0.0.1\nip igmp snooping\nshow ip mroute\nshow ip igmp groups',
  check:[['Which protocol do hosts use to join an IPv4 multicast group?',['PIM','IGMP','ARP','OSPF'],1],['Why is multicast efficient for live video to many viewers?',['It compresses video','The network copies packets only where paths split','It uses TCP','It skips routers'],1]]},
 sdwan:{name:'SD-WAN',topic:'rt',intro:'Branches use cheap internet and 5G links alongside (or instead of) MPLS, and a central controller steers each application over the best path in real time.',
  nodes:[{id:'b',x:50,y:135,kind:'router',label:'Branch edge',sub:'SD-WAN'},{id:'mp',x:200,y:40,kind:'cloud',label:'MPLS',sub:'latency 20 ms'},{id:'in',x:200,y:135,kind:'cloud',label:'Broadband',sub:'latency 35 ms'},{id:'lte',x:200,y:215,kind:'cloud',label:'5G backup'},{id:'hq',x:340,y:135,kind:'router',label:'HQ / cloud',sub:'SD-WAN hub'},{id:'ctl',x:400,y:40,kind:'server',label:'Controller'}],
  links:[['b','mp'],['b','in'],['b','lte'],['mp','hq'],['in','hq'],['lte','hq'],['ctl','hq']],
  steps:[
   {c:'The controller pushes policy: <b>voice → lowest latency</b>, <b>backups → cheapest link</b>. The edge builds encrypted tunnels over every link.',r:async D=>{await D.mv('ctl','hq',{c:'v',label:'policy'});await D.path(['hq','in','b'],{c:'v'})}},
   {c:'Probes measure each tunnel’s latency, jitter and loss every second. Voice goes over MPLS (best right now); a big backup goes over broadband.',r:async D=>{await Promise.all([D.path(['b','mp','hq'],{c:'g',label:'voice'}),D.path(['b','in','hq'],{c:'b',label:'backup'})])}},
   {c:'MPLS starts dropping packets. Within a second the edge moves voice to broadband without dropping the call.',r:async D=>{D.sub('mp','loss 6% ✗');D.link('b','mp','down');await D.w(500);await D.path(['b','in','hq'],{c:'g',label:'voice moved'})}},
   {c:'If broadband dies too, the <b>5G</b> link takes over. Business apps keep running while the branch waits for repairs.',r:async D=>{D.link('b','in','down');await D.path(['b','lte','hq'],{c:'o',label:'all traffic → 5G'})}}],
  points:['Application-aware routing: per-app SLA policies (latency, jitter, loss).','Transport independent: MPLS, broadband, LTE/5G, satellite, all as encrypted (IPsec) tunnels.','Central controller and zero-touch provisioning: ship a box, plug it in.','Often combined with cloud security (SASE).','Hub-and-spoke or full-mesh tunnel topologies.'],
  cmds:'show sdwan control connections\nshow sdwan bfd sessions\nshow sdwan app-route statistics\nshow sdwan policy from-vsmart',
  check:[['What decides which link carries voice in SD-WAN?',['Always MPLS','Per-application SLA policy using live link measurements','Alphabetical order','The ISP'],1],['How are branch-to-hub tunnels usually protected?',['Not protected','IPsec encryption','WEP','VLAN tags'],1]]},
 tls:{name:'TLS & certificates',topic:'sec',intro:'How your browser knows it is really talking to your bank, and how the connection is kept private.',
  nodes:[{id:'br',x:50,y:135,kind:'laptop',label:'Browser',sub:'trusts root CAs'},{id:'sv',x:400,y:135,kind:'server',label:'bank.example',sub:'cert + private key'},{id:'ca',x:225,y:40,kind:'server',label:'Certificate authority',sub:'signed the cert'},{id:'mitm',x:225,y:205,kind:'pc',label:'Attacker',sub:'on café Wi-Fi'}],
  links:[['br','sv'],['ca','sv','wl'],['mitm','br','wl']],
  steps:[
   {c:'Earlier, the bank proved it owns bank.example to a <b>certificate authority</b>, which signed its certificate.',r:async D=>{await D.mv('ca','sv',{c:'v',label:'signed cert'});D.ring('sv','v')}},
   {c:'The browser sends <b>ClientHello</b> with its supported ciphers and a key share. The server answers with its certificate and its own key share.',r:async D=>{await D.mv('br','sv',{c:'b',label:'ClientHello + key share'});await D.mv('sv','br',{c:'o',label:'ServerHello + cert'})}},
   {c:'The browser checks the certificate: right name, not expired, and signed by a CA it trusts (the chain). Then both sides derive the same session key with <b>ECDHE</b>.',r:async D=>{D.ring('br','g');D.sub('br','cert ✓ chain ✓');await D.w(800)}},
   {c:'Everything is now encrypted with a symmetric cipher (AES-GCM or ChaCha20). The attacker can copy packets but cannot read or change them.',r:async D=>{await D.mv('br','sv',{c:'g',label:'🔒 GET /accounts'});await Promise.all([D.mv('sv','br',{c:'g',label:'🔒'}),D.mv('br','mitm',{c:'r',label:'gibberish'})]);D.x('mitm')}},
   {c:'If the attacker presents a fake certificate, the signature check fails and the browser shows a warning. Never click through it.',r:async D=>{await D.mv('mitm','br',{c:'r',label:'fake cert'});D.x('br',0,-30)}}],
  points:['TLS 1.3: one round trip, forward secrecy always (ECDHE), legacy ciphers removed.','Certificates bind a public key to a name, signed by a CA; browsers trust ~150 root CAs.','The chain: leaf → intermediate → root. Missing intermediates cause errors.','Asymmetric crypto for authentication and key exchange, symmetric (AES) for bulk data.','Let’s Encrypt issues free 90-day certificates; automate renewal (ACME).'],
  cmds:'openssl s_client -connect bank.example:443 -servername bank.example\nopenssl x509 -in cert.pem -noout -text\ncurl -v https://bank.example\ncertbot renew --dry-run',
  check:[['What does the browser verify in the server certificate?',['Only the colour','Name, validity dates and a trusted CA signature','The server’s MAC','Nothing'],1],['After the handshake, what encrypts the bulk data?',['RSA for every packet','A symmetric cipher such as AES-GCM','MD5','Base64'],1]]}
};
let ddKey='vlan',ddI=0,ddTok=0,ddPlaying=false,ddN=null,ddLinks=[],ddBusy=false;
function ddBuild(){const L=LESSONS[ddKey],svg=$('#ddStage');ddLinks=L.links.map(l=>[...l]);ddN=NB.stage(svg,L.nodes.map(n=>({...n})),ddLinks);
  {const d=document.createElementNS('http://www.w3.org/2000/svg','defs');d.innerHTML=`<linearGradient id="ddLk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="440" y2="260"><stop offset="0" stop-color="#3da5ff"/><stop offset=".35" stop-color="#b07cff"/><stop offset=".7" stop-color="#ff5cb8"/><stop offset="1" stop-color="#ffb020"/></linearGradient>`;svg.prepend(d);svg.classList.add('ddc')}
  L.nodes.forEach(n=>{if(n.col)ddN[n.id].g.querySelector('.nb').style.stroke=C[n.col]});(L.texts||[]).forEach(t=>NB.svgText(svg,t[0],t[1],t[2],t[3]))}
function ddD(tok){const svg=$('#ddStage'),N=ddN,links=ddLinks;const alive=()=>tok===ddTok&&NB.curView()==='deepdives';const n=id=>typeof id==='string'?N[id]:id;const col=o=>C[o.c]||o.color||C.b;
  /* every helper is a no-op once this run is cancelled (Reset, tab change, leaving the view) */
  const live=f=>(...a)=>{if(alive())return f(...a)};
  const D={alive,svg,
   mv:(a,b,o={})=>NB.movePacket(svg,n(a),n(b),{dur:800,...o,color:col(o),alive}),
   path:async(ids,o={})=>{for(let k=0;k<ids.length-1;k++){if(!alive())return;await NB.movePacket(svg,n(ids[k]),n(ids[k+1]),{dur:600,...o,color:col(o),label:k===0?(o.label||''):'',alive})}},
   w:ms=>sleep(RM?Math.min(ms,150):ms),
   ring:live((id,c='g')=>NB.fxRing(svg,n(id),C[c]||c)),
   x:live((id,dx=0,dy=-30)=>NB.fxX(svg,n(id),dx,dy)),
   xat:live((x,y)=>NB.fxX(svg,{x,y},0,0)),
   fl:live((id,cls)=>NB.flash(n(id),cls)),
   txt:live((k,x,y,t,cls)=>NB.svgText(svg,k,x,y,t,cls)),
   link:live((a,b,cls='')=>{const l=links.find(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a));if(l&&l.el)l.el.setAttribute('class','lk '+cls)}),
   sub:live((id,t)=>{const s=n(id).g.querySelector('text.ns');if(s)s.textContent=t}),
   moveTo:(id,x,y,dur=1200)=>new Promise(res=>{if(!alive())return res(false);const N0=n(id),x0=N0.x,y0=N0.y,t0=performance.now(),T=RM?1:dur;
     const f=now=>{if(!alive())return res(false);const p=Math.min(1,(now-t0)/T),e=p<.5?2*p*p:1-((-2*p+2)**2)/2;N0.x=x0+(x-x0)*e;N0.y=y0+(y-y0)*e;N0.g.setAttribute('transform',`translate(${N0.x},${N0.y})`);
       links.forEach(l=>{if(!l.el)return;if(l[0]===id){l.el.setAttribute('x1',N0.x);l.el.setAttribute('y1',N0.y)}if(l[1]===id){l.el.setAttribute('x2',N0.x);l.el.setAttribute('y2',N0.y)}});
       if(p<1)requestAnimationFrame(f);else res(true)};requestAnimationFrame(f)})};
  return D}
async function ddStep(){const L=LESSONS[ddKey];if(ddI>=L.steps.length)ddReset();const i=ddI++,s=L.steps[i],tok=ddTok;
  $('#ddCap').innerHTML=`<span class="badge">Step ${i+1} of ${L.steps.length}</span> ${s.c}<span class="ddprog">${L.steps.map((_,k)=>`<i class="${k<i?'d':k===i?'c':''}"></i>`).join('')}</span>`;$('#ddCap').style.setProperty('--sc',['#3da5ff','#b07cff','#ff5cb8','#ffb020','#22c55e','#06b6d4'][i%6]);
  try{await s.r(ddD(tok))}catch(e){console.error(e)}
  if(i===L.steps.length-1&&tok===ddTok&&!prog.lessons[ddKey]){prog.lessons[ddKey]=1;refresh();ddTabs();ddInfo()}}
async function ddPlay(){if(ddPlaying){ddStop();return}const L=LESSONS[ddKey];if(ddI>=L.steps.length)ddReset();ddPlaying=true;const tok=++ddTok;$('#ddPlay').innerHTML=ico('pause')+'Pause';
  while(ddPlaying&&tok===ddTok&&ddI<L.steps.length){await ddStep();await sleep(RM?300:1500)}if(tok===ddTok)ddStop()}
function ddStop(){ddPlaying=false;ddTok++;$('#ddPlay').innerHTML=ico('play')+'Play'}
function ddReset(){ddStop();ddI=0;ddBuild();$('#ddCap').innerHTML=`Press <b>Play</b> to watch, or <b>Step</b> to go one idea at a time.`;ddInfo()}
function ddTabs(){$('#ddTabs').innerHTML=Object.entries(LESSONS).map(([k,l])=>`<button class="chip${k===ddKey?' on':''}" data-l="${k}">${prog.lessons[k]?`<span class="ok">${ico('check')}</span>`:''}${l.name}</button>`).join('')}
function ddInfo(){const L=LESSONS[ddKey];$('#ddInfo').innerHTML=`<h3>${L.name}</h3><p class="muted" style="font-size:15px">${L.intro}</p>
  <h3 style="font-size:16px;margin:14px 0 4px">Key points</h3><ul class="clean kp">${L.points.map(p=>`<li>${p}</li>`).join('')}</ul>
  <h3 style="font-size:16px;margin:14px 0 4px">Commands you will meet</h3><pre class="cmd">${esc(L.cmds)}</pre>
  <div class="row" style="margin-top:14px"><button class="btn sm" id="ddQuiz">${ico('quiz')}Quiz me: ${topicName(L.topic)}</button>${prog.lessons[ddKey]?`<span class="chip"><span class="ok">${ico('check')}</span>Lesson completed</span>`:'<span class="muted" style="font-size:14px">Finish the last step to complete this lesson.</span>'}</div>${L.check?`<h3 style="font-size:16px;margin:16px 0 6px">Check yourself</h3><div class="ddck">${L.check.map((q,i)=>`<div class="ddq" data-q="${i}"><b>${i+1}. ${q[0]}</b><div class="ddo">${q[1].map((o,j)=>`<button class="chip" data-ck="${i}:${j}">${o}</button>`).join('')}</div><span class="ddfb"></span></div>`).join('')}</div>`:''}`}
function ddInit(){ddKey=store.get('dd','vlan');if(!LESSONS[ddKey])ddKey='vlan';ddTabs();ddReset();
  $('#ddTabs').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;ddKey=b.dataset.l;store.set('dd',ddKey);ddTabs();ddReset()};
  $('#ddPlay').onclick=ddPlay;$('#ddStep').onclick=async()=>{if(ddBusy)return;ddStop();ddBusy=true;try{await ddStep()}finally{ddBusy=false}};$('#ddReset').onclick=ddReset;
  $('#ddInfo').onclick=e=>{if(e.target.closest('#ddQuiz')){NB.showView('quiz');NB.quizTopic(LESSONS[ddKey].topic);return}const c=e.target.closest('[data-ck]');if(!c)return;const [i,j]=c.dataset.ck.split(':').map(Number),q=LESSONS[ddKey].check[i],box=c.closest('.ddq');if(box.dataset.done)return;box.dataset.done=1;const ok=j===q[2];box.querySelectorAll('[data-ck]').forEach((b,k)=>{b.disabled=true;if(k===q[2])b.classList.add('ckok');else if(b===c)b.classList.add('ckbad')});box.querySelector('.ddfb').innerHTML=ok?'✔ Correct':'✘ Answer: '+q[1][q[2]];box.querySelector('.ddfb').className='ddfb '+(ok?'ok':'bad')};
  NB.onLeave.deepdives=ddStop}

/* ================= toolkit ================= */
const parseCidr=s=>{const m=String(s).trim().match(/^([\d.]+)\s*\/\s*(\d{1,2})$/);if(!m)return null;const ip=ip2n(m[1]),c=+m[2];if(ip===null||c>32)return null;return {ip,c,net:(ip&maskOf(c))>>>0}};
const hostsOf=c=>c>=31?(c===32?1:2):2**(32-c)-2;
const PAL=['#1f6fe5','#e0680a','#15a34a','#7448d6','#d92d2d','#0e9aa7','#c38a00','#d6336c'];
function tkInit(){
  const tabs=[['vlsm','VLSM planner'],['v6','IPv6 calculator'],['mask','Masks & summaries'],['acl','Firewall rule tester']];
  let tk=store.get('tk','vlsm');if(!tabs.some(t=>t[0]===tk))tk='vlsm';
  const show=()=>{$('#tkTabs').innerHTML=tabs.map(([k,n])=>`<button class="chip${k===tk?' on':''}" data-k="${k}">${n}</button>`).join('');$$('.tkp').forEach(p=>p.hidden=p.dataset.k!==tk)};
  $('#tkTabs').onclick=e=>{const b=e.target.closest('[data-k]');if(b){tk=b.dataset.k;store.set('tk',tk);show()}};show();
  vlsmInit();v6Init();maskInit();aclInit()}

/* --- VLSM --- */
let vlRows;
function vlsmInit(){vlRows=store.get('vlsm',null)||[['Sales',50],['Engineering',25],['Servers',10],['Printers',5],['WAN link',2]];
  $('#vlBase').value=store.get('vlbase','192.168.10.0/24');
  const rowsHTML=()=>{$('#vlRows').innerHTML=vlRows.map((r,i)=>`<div class="vrow"><input class="inp" data-i="${i}" data-f="n" value="${esc(r[0])}" aria-label="Subnet name" maxlength="20"><input class="inp mono" data-i="${i}" data-f="h" type="number" min="1" max="16777214" value="${r[1]}" aria-label="Hosts needed"><button class="ib" data-del="${i}" aria-label="Remove subnet">${ico('trash')}</button></div>`).join('')};
  rowsHTML();vlsm();
  $('#vlRows').addEventListener('input',e=>{const t=e.target,i=+t.dataset.i;if(!vlRows[i])return;if(t.dataset.f==='n')vlRows[i][0]=t.value;else vlRows[i][1]=Math.max(0,parseInt(t.value)||0);vlsm()});
  $('#vlRows').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){vlRows.splice(+b.dataset.del,1);rowsHTML();vlsm()}});
  $('#vlAdd').onclick=()=>{vlRows.push(['Subnet '+(vlRows.length+1),10]);rowsHTML();vlsm();const ins=$$('#vlRows .inp');ins[ins.length-2]?.focus()};
  $('#vlBase').oninput=vlsm}
function vlsm(){store.set('vlsm',vlRows);const B=parseCidr($('#vlBase').value);$('#vlBase').classList.toggle('bad',!B);if(!B){$('#vlSum').textContent='Enter a block like 10.0.0.0/22.';return}store.set('vlbase',$('#vlBase').value.trim());
  const total=2**(32-B.c),end=B.net+total;let cur=B.net;const out=[];
  const reqs=vlRows.map((r,i)=>({name:r[0]||'Subnet '+(i+1),h:+r[1]||0})).filter(r=>r.h>0).sort((a,b)=>b.h-a.h);
  for(const r of reqs){const bits=Math.max(2,Math.ceil(Math.log2(r.h+2))),size=2**bits,c=32-bits;if(cur+size>end){out.push({...r,err:true,size,c});continue}out.push({...r,net:cur,size,c});cur+=size}
  const used=cur-B.net,fit=out.filter(o=>!o.err);
  $('#vlSum').innerHTML=`Using <b>${used.toLocaleString()}</b> of ${total.toLocaleString()} addresses in ${n2ip(B.net)}/${B.c} (${Math.round(used/total*100)}%).${out.some(o=>o.err)?` <span style="color:var(--red);font-weight:600">Some subnets do not fit. Use a bigger block.</span>`:` Free from ${n2ip(cur)}.`}`;
  $('#vlBar').innerHTML=fit.map((o,i)=>`<span style="width:${o.size/total*100}%;background:${PAL[i%PAL.length]}" title="${esc(o.name)} ${n2ip(o.net)}/${o.c}">${o.size/total>.08?esc(o.name):''}</span>`).join('');
  $('#vlOut').innerHTML=`<thead><tr><th>Subnet</th><th class="num">Needs</th><th>Network</th><th>Usable range</th><th>Broadcast</th><th>Mask</th><th class="num">Spare</th></tr></thead><tbody>${out.map((o,i)=>o.err?`<tr><td>${esc(o.name)}</td><td class="num">${o.h}</td><td colspan="5" style="color:var(--red)">Does not fit: needs a /${o.c} (${o.size} addresses)</td></tr>`:
   `<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${PAL[fit.indexOf(o)%PAL.length]};margin-right:6px"></span>${esc(o.name)}</td><td class="num">${o.h}</td><td class="mono">${n2ip(o.net)}/${o.c}</td><td class="mono">${n2ip(o.net+1)} – ${n2ip(o.net+o.size-2)}</td><td class="mono">${n2ip(o.net+o.size-1)}</td><td class="mono">${n2ip(maskOf(o.c))}</td><td class="num">${o.size-2-o.h}</td></tr>`).join('')||'<tr><td colspan="7" class="muted">Add a subnet with at least one host.</td></tr>'}</tbody>`}

/* --- IPv6 --- */
function v6parse(s){s=s.trim().toLowerCase();if(!/^[0-9a-f:]+$/.test(s)||s.includes(':::'))return null;const dbl=s.split('::');if(dbl.length>2)return null;
  const L=dbl[0]?dbl[0].split(':'):[],R=dbl.length>1&&dbl[1]?dbl[1].split(':'):[];
  if(dbl.length===1&&L.length!==8)return null;const fill=8-L.length-R.length;if(dbl.length===2&&fill<1)return null;
  const g=[...L,...Array(dbl.length===2?fill:0).fill('0'),...R];if(g.length!==8||g.some(x=>!/^[0-9a-f]{1,4}$/.test(x)))return null;return g.map(x=>parseInt(x,16))}
function v6comp(g){let bs=-1,bl=0;for(let i=0;i<8;){if(g[i]===0){let j=i;while(j<8&&g[j]===0)j++;if(j-i>bl&&j-i>1){bs=i;bl=j-i}i=j}else i++}
  const h=g.map(x=>x.toString(16));return bs<0?h.join(':'):h.slice(0,bs).join(':')+'::'+h.slice(bs+bl).join(':')}
const v6full=g=>g.map(x=>x.toString(16).padStart(4,'0')).join(':');
function v6mask(g,p,fillOnes){return g.map((x,i)=>{const lo=i*16,keep=Math.max(0,Math.min(16,p-lo));const m=keep===0?0:(0xffff<<(16-keep))&0xffff;return fillOnes?((x&m)|(~m&0xffff)):(x&m)})}
function v6type(g){const a=g[0];if(g.every(x=>x===0))return'Unspecified (::)';if(g.slice(0,7).every(x=>x===0)&&g[7]===1)return'Loopback (::1)';if((a&0xffc0)===0xfe80)return'Link-local';if((a&0xfe00)===0xfc00)return'Unique local (ULA, private)';if((a&0xff00)===0xff00)return'Multicast';if(a===0x2001&&g[1]===0xdb8)return'Documentation (2001:db8::/32)';if((a&0xe000)===0x2000)return'Global unicast';return'Reserved / other'}
const big=e=>e<=40?(2n**BigInt(e)).toLocaleString():`2^${e} ≈ ${Number(2n**BigInt(e)).toExponential(2)}`;
function eui64(mac){const h=mac.replace(/[^0-9a-f]/gi,'').toLowerCase();if(h.length!==12)return null;const b=h.match(/../g).map(x=>parseInt(x,16));b[0]^=2;return [(b[0]<<8)|b[1],(b[2]<<8)|0xff,(0xfe<<8)|b[3],(b[4]<<8)|b[5]]}
function v6Init(){$('#v6In').value=store.get('v6','2001:db8:acad:12::1/64');
  $('#v6Presets').innerHTML=[['Global /64','2001:db8:acad:12::1/64'],['Site /48','2001:db8:acad::/48'],['Link-local','fe80::1c2b:3ff:fe4a:5d6e/64'],['ULA','fd12:3456:789a:1::10/64'],['Loopback','::1/128']].map(([n,v])=>`<button class="chip" data-v="${v}">${n}</button>`).join('');
  $('#v6Presets').onclick=e=>{const b=e.target.closest('[data-v]');if(b){$('#v6In').value=b.dataset.v;v6()}};
  $('#v6In').oninput=v6;$('#macIn').oninput=v6;v6()}
function v6(){const raw=$('#v6In').value.trim(),m=raw.match(/^([^/\s]+)(?:\s*\/\s*(\d{1,3}))?$/);const g=m?v6parse(m[1]):null,p=m&&m[2]!==undefined?+m[2]:64;
  if(!g||p>128){$('#v6In').classList.add('bad');return}$('#v6In').classList.remove('bad');store.set('v6',raw);
  const net=v6mask(g,p),last=v6mask(g,p,true),iid=v6comp([0,0,0,0,...g.slice(4)]).replace(/^::/,'::');
  const mac=$('#macIn').value.trim(),eu=mac?eui64(mac):null;$('#macIn').classList.toggle('bad',!!mac&&!eu);
  const cell=(k,v,cls='')=>`<div class="${cls}"><small>${k}</small><b>${v}</b></div>`;
  $('#v6Out').innerHTML=cell('Network prefix',`${v6comp(net)}/${p}`,'big')+
   cell('Compressed',v6comp(g))+cell('Expanded',`<span style="font-size:14px">${v6full(g)}</span>`)+cell('Type',`<span style="font-size:15px">${v6type(g)}</span>`)+
   cell('First address',v6comp(net))+cell('Last address',v6comp(last))+
   cell('Addresses in prefix',`<span style="font-size:14px">${big(128-p)}</span>`)+(p<=64?cell('/64 subnets inside',`<span style="font-size:14px">${big(64-p)}</span>`):cell('Interface ID',iid))+
   (eu?cell('EUI-64 interface ID',v6comp([0,0,0,0,...eu]))+cell('EUI-64 link-local',v6comp([0xfe80,0,0,0,...eu]))+(p<=64?cell('EUI-64 global',v6comp([...net.slice(0,4),...eu])):''):'')}

/* --- masks, ranges, summaries --- */
const pop=n=>{let c=0;while(n){c+=n&1;n>>>=1}return c};
const contiguous=x=>{const inv=(~x)>>>0;return (inv&(inv+1))===0};
function maskParse(s){s=s.trim();let m=s.match(/^\/?(\d{1,2})$/);if(m){const c=+m[1];return c<=32?{c,from:'prefix'}:null}const n=ip2n(s);if(n===null)return null;
  if(contiguous(n))return {c:pop(n),from:'subnet mask'};const w=(~n)>>>0;if(contiguous(w))return {c:pop(w),from:'wildcard mask'};return {bad:1}}
function range2cidr(a,b){const out=[];while(a<=b&&out.length<64){let c=32;while(c>0){const size=2**(32-(c-1));if((a%size)!==0||a+size-1>b)break;c--}out.push(n2ip(a)+'/'+c);a+=2**(32-c)}return out}
function maskInit(){
  const mk=()=>{const r=maskParse($('#mkIn').value);$('#mkIn').classList.toggle('bad',!r||!!r.bad);if(!r||r.bad){$('#mkOut').innerHTML=`<div><small>Not valid</small><b style="font-size:15px">${r&&r.bad?'Mask bits must be continuous ones then zeros.':'Try /20, 255.255.240.0 or 0.0.15.255.'}</b></div>`;return}
    const c=r.c,m=maskOf(c),b=m.toString(2).padStart(32,'0');
    $('#mkOut').innerHTML=`<div class="big"><small>Read as ${r.from}</small><b>/${c}</b></div><div><small>Subnet mask</small><b>${n2ip(m)}</b></div><div><small>Wildcard</small><b>${n2ip(~m>>>0)}</b></div><div><small>Addresses</small><b>${(2**(32-c)).toLocaleString()}</b></div><div><small>Usable hosts</small><b>${hostsOf(c).toLocaleString()}</b></div><div style="grid-column:1/-1"><small>Binary</small><b style="font-size:14px">${b.match(/.{8}/g).join('.')}</b></div>`};
  $('#mkIn').oninput=mk;mk();
  const rg=()=>{const a=ip2n($('#rgA').value),b=ip2n($('#rgB').value);$('#rgA').classList.toggle('bad',a===null);$('#rgB').classList.toggle('bad',b===null);
    if(a===null||b===null){$('#rgOut').innerHTML='';return}if(a>b){$('#rgOut').innerHTML='<span class="muted">Start must be lower than end.</span>';return}
    const l=range2cidr(a,b);$('#rgOut').innerHTML=l.map(x=>`<span class="chip mono">${x}</span>`).join('')+`<span class="muted" style="font-size:14px">${l.length} prefix${l.length>1?'es':''}, ${(b-a+1).toLocaleString()} addresses</span>`};
  $('#rgA').oninput=rg;$('#rgB').oninput=rg;rg();
  const sm=()=>{const lines=$('#smIn').value.split(/\n|,/).map(s=>s.trim()).filter(Boolean);const nets=lines.map(parseCidr);
    if(!lines.length){$('#smOut').innerHTML='';return}const bad=lines.filter((l,i)=>!nets[i]);if(bad.length){$('#smOut').innerHTML=`<span style="color:var(--red)">Not a network: ${bad.map(esc).join(', ')}</span>`;return}
    const lo=Math.min(...nets.map(n=>n.net)),hi=Math.max(...nets.map(n=>n.net+2**(32-n.c)-1));let c=32;while(c>0&&((lo&maskOf(c))>>>0)!==((hi&maskOf(c))>>>0))c--;
    const sNet=(lo&maskOf(c))>>>0,size=2**(32-c);const seen=new Set();let cov=0;nets.forEach(n=>{const k=n.net+'/'+n.c;if(!seen.has(k)){seen.add(k);cov+=2**(32-n.c)}});
    $('#smOut').innerHTML=`<div class="sres"><div class="big"><small>Summary route</small><b>${n2ip(sNet)}/${c}</b></div></div><p style="font-size:14px;margin-top:8px">${cov>=size?'<span style="color:var(--green);font-weight:600">Exact summary</span>: it covers your networks and nothing else.':`<span style="color:var(--orange);font-weight:600">Covers extra space</span>: ${(size-cov).toLocaleString()} addresses in ${n2ip(sNet)}/${c} are not in your list. Traffic for them would also follow this route.`}</p><p class="muted mono" style="font-size:13px">ip route ${n2ip(sNet)} ${n2ip(maskOf(c))} &lt;next-hop&gt;</p>`};
  $('#smIn').oninput=sm;sm();
  $('#mkTable').innerHTML=`<thead><tr><th>Prefix</th><th>Mask</th><th>Wildcard</th><th class="num">Addresses</th><th class="num">Hosts</th></tr></thead><tbody>${Array.from({length:25},(_,k)=>k+8).map(c=>`<tr data-c="${c}" style="cursor:pointer"><td class="mono">/${c}</td><td class="mono">${n2ip(maskOf(c))}</td><td class="mono">${n2ip(~maskOf(c)>>>0)}</td><td class="num">${(2**(32-c)).toLocaleString()}</td><td class="num">${hostsOf(c).toLocaleString()}</td></tr>`).join('')}</tbody>`;
  $('#mkTable').onclick=e=>{const r=e.target.closest('[data-c]');if(r){$('#mkIn').value='/'+r.dataset.c;mk();$('#mkIn').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}}}

/* --- firewall rule tester --- */
const ACLP={
 web:{n:'Web server in a DMZ',r:[['permit','tcp','any','10.0.0.80/32','80'],['permit','tcp','any','10.0.0.80/32','443'],['permit','udp','any','10.0.0.53/32','53'],['deny','tcp','any','any','22'],['permit','icmp','any','any','']],p:['tcp','203.0.113.7','10.0.0.80','443']},
 guest:{n:'Guest Wi-Fi isolation',r:[['deny','ip','192.168.50.0/24','10.0.0.0/8',''],['deny','ip','192.168.50.0/24','172.16.0.0/12',''],['deny','ip','192.168.50.0/24','192.168.0.0/16',''],['permit','udp','192.168.50.0/24','any','53'],['permit','tcp','192.168.50.0/24','any','80'],['permit','tcp','192.168.50.0/24','any','443']],p:['tcp','192.168.50.23','10.1.0.10','445']},
 mgmt:{n:'Admin access only',r:[['permit','tcp','10.99.0.0/24','any','22'],['deny','tcp','any','any','22-23'],['deny','tcp','any','any','3389'],['permit','ip','any','any','']],p:['tcp','10.20.1.5','10.0.0.1','22']}
};
let acl,aclBusy=false;
const aclAddr=s=>{s=String(s).trim().toLowerCase();if(s==='any'||s==='')return {n:0,c:0,any:1};const m=s.match(/^([\d.]+)(?:\/(\d{1,2}))?$/);if(!m)return null;const n=ip2n(m[1]),c=m[2]===undefined?32:+m[2];if(n===null||c>32)return null;return {n:(n&maskOf(c))>>>0,c}};
const aclPort=s=>{s=String(s).trim().toLowerCase();if(s===''||s==='any')return {a:0,b:65535,any:1};const m=s.match(/^(\d{1,5})(?:\s*-\s*(\d{1,5}))?$/);if(!m)return null;const a=+m[1],b=m[2]?+m[2]:a;return a<=65535&&b<=65535&&a<=b?{a,b}:null};
const inNet=(ip,A)=>((ip&maskOf(A.c))>>>0)===A.n;
function aclInit(){const saved=store.get('acl',null);acl=saved&&saved.r?saved:{r:ACLP.web.r.map(x=>[...x]),p:[...ACLP.web.p]};
  $('#aclPreset').innerHTML='<option value="">Load an example…</option>'+Object.entries(ACLP).map(([k,p])=>`<option value="${k}">${p.n}</option>`).join('');
  $('#aclPreset').onchange=e=>{const p=ACLP[e.target.value];if(!p)return;acl={r:p.r.map(x=>[...x]),p:[...p.p]};e.target.value='';aclRender();aclPkt();aclSave()};
  $('#aclAdd').onclick=()=>{acl.r.push(['permit','tcp','any','any','']);aclRender();aclSave()};
  $('#aclTable').addEventListener('input',e=>{const t=e.target,i=+t.dataset.i,f=+t.dataset.f;if(!acl.r[i])return;acl.r[i][f]=t.value;if(!aclBusy)$$('#aclTable tr[data-r]').forEach(r=>r.className='');aclValid();aclCisco();aclSave()});
  $('#aclTable').addEventListener('click',e=>{const d=e.target.closest('[data-del]'),u=e.target.closest('[data-up]');if(d){acl.r.splice(+d.dataset.del,1);aclRender();aclSave()}if(u){const i=+u.dataset.up;if(i>0){[acl.r[i-1],acl.r[i]]=[acl.r[i],acl.r[i-1]];aclRender();aclSave()}}});
  ['#apProto','#apSrc','#apDst','#apPort'].forEach((s,k)=>$(s).addEventListener('input',()=>{acl.p[k]=$(s).value;aclSave()}));
  $('#apTest').onclick=aclTest;aclRender();aclPkt()}
function aclSave(){store.set('acl',acl)}
function aclPkt(){const [p,s,d,o]=acl.p;$('#apProto').value=p;$('#apSrc').value=s;$('#apDst').value=d;$('#apPort').value=o;$('#apCap').innerHTML='Fill in a packet and press <b>Send packet</b> to watch the firewall read the rules top down.'}
function aclRender(){const sel=(i,f,v,opts)=>`<select class="inp" data-i="${i}" data-f="${f}" aria-label="${f===0?'Action':'Protocol'}">${opts.map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('')}</select>`;
  $('#aclTable').innerHTML=`<thead><tr><th>#</th><th>Action</th><th>Protocol</th><th>Source</th><th>Destination</th><th>Dst port</th><th></th></tr></thead><tbody>${acl.r.map((r,i)=>`<tr data-r="${i}"><td class="mono">${(i+1)*10}</td><td style="min-width:96px">${sel(i,0,r[0],['permit','deny'])}</td><td style="min-width:84px">${sel(i,1,r[1],['ip','tcp','udp','icmp'])}</td><td><input class="inp mono" data-i="${i}" data-f="2" value="${esc(r[2])}" aria-label="Source" style="min-width:130px"></td><td><input class="inp mono" data-i="${i}" data-f="3" value="${esc(r[3])}" aria-label="Destination" style="min-width:130px"></td><td><input class="inp mono" data-i="${i}" data-f="4" value="${esc(r[4])}" placeholder="any" aria-label="Destination port" style="min-width:76px"></td><td style="white-space:nowrap"><button class="ib" data-up="${i}" aria-label="Move rule up"${i===0?' disabled':''}>${ico('up')}</button> <button class="ib" data-del="${i}" aria-label="Delete rule">${ico('trash')}</button></td></tr>`).join('')}
   <tr data-r="imp"><td class="mono">∞</td><td colspan="6"><b>deny</b> ip any any <span class="muted">(implicit, always last)</span></td></tr></tbody>`;aclValid();aclCisco()}
function aclValid(){$$('#aclTable tr[data-r]').forEach(tr=>{const i=tr.dataset.r;if(i==='imp')return;const r=acl.r[+i];const ins=tr.querySelectorAll('input');ins[0].classList.toggle('bad',!aclAddr(r[2]));ins[1].classList.toggle('bad',!aclAddr(r[3]));ins[2].classList.toggle('bad',!aclPort(r[4]))})}
function aclCisco(){const ad=s=>{const A=aclAddr(s);if(!A)return'?';if(A.any)return'any';if(A.c===32)return'host '+n2ip(A.n);return n2ip(A.n)+' '+n2ip(~maskOf(A.c)>>>0)};
  const pt=(r)=>{if(r[1]!=='tcp'&&r[1]!=='udp')return'';const P=aclPort(r[4]);if(!P||P.any)return'';return P.a===P.b?' eq '+P.a:` range ${P.a} ${P.b}`};
  $('#aclCisco').textContent='ip access-list extended OUTSIDE_IN\n'+acl.r.map((r,i)=>` ${(i+1)*10} ${r[0]} ${r[1]} ${ad(r[2])} ${ad(r[3])}${pt(r)}`).join('\n')+'\n ! implicit: deny ip any any\ninterface gi0/1\n ip access-group OUTSIDE_IN in'}
async function aclTest(){if(aclBusy)return;const [proto,s,d,po]=[$('#apProto').value,$('#apSrc').value,$('#apDst').value,$('#apPort').value];const S=ip2n(s),Dd=ip2n(d),P=+po;
  const portNeeded=proto==='tcp'||proto==='udp';
  $('#apSrc').classList.toggle('bad',S===null);$('#apDst').classList.toggle('bad',Dd===null);$('#apPort').classList.toggle('bad',portNeeded&&!(Number.isInteger(P)&&P>=0&&P<=65535&&po!==''));
  if(S===null||Dd===null||(portNeeded&&!(Number.isInteger(P)&&P>=0&&P<=65535&&po!==''))){$('#apCap').innerHTML='Fix the highlighted packet fields first.';return}
  aclBusy=true;$('#apTest').disabled=true;const rows=$$('#aclTable tr[data-r]');rows.forEach(r=>r.className='');
  let hit=-1;for(let i=0;i<acl.r.length;i++){const r=acl.r[i],tr=rows[i];tr.className='chk';await sleep(RM?60:380);
    const A=aclAddr(r[2]),B=aclAddr(r[3]),Pr=aclPort(r[4]);let why='';
    const ok=A&&B&&Pr&&(r[1]==='ip'||r[1]===proto)&&inNet(S,A)&&inNet(Dd,B)&&(!(r[1]==='tcp'||r[1]==='udp')||(P>=Pr.a&&P<=Pr.b));
    if(ok){tr.className=r[0]==='permit'?'hitA':'hitD';hit=i;break}tr.className='miss'}
  const desc=`${proto.toUpperCase()} ${s} → ${d}${portNeeded?':'+P:''}`;
  if(hit<0){const imp=rows[rows.length-1];imp.className='chk';await sleep(RM?60:380);imp.className='hitD';$('#apCap').innerHTML=`<b style="color:var(--red)">Dropped</b> by the implicit deny. ${desc} matched none of the ${acl.r.length} rules. To allow it, add a permit rule.`}
  else{const r=acl.r[hit];$('#apCap').innerHTML=`<b style="color:${r[0]==='permit'?'var(--green)':'var(--red)'}">${r[0]==='permit'?'Allowed':'Denied'}</b> by rule ${(hit+1)*10}: ${r.join(' ').replace(/\s+$/,'')}. ${desc}. Rules below it were never checked.`}
  aclBusy=false;$('#apTest').disabled=false}

/* ================= sandbox ================= */
const SBT={pc:{ic:'pc',name:'PC',label:'PC',host:1},server:{ic:'server',name:'Server',label:'Server',host:1},switch:{ic:'switch',name:'SW',label:'Switch'},router:{ic:'router',name:'R',label:'Router'}};
let sb,sbSel=null,sbMode='select',sbPick=null,sbDrag=null,sbBusy=false;
const sbN=id=>sb.nodes.find(n=>n.id===id);
const sbLinksOf=id=>sb.links.filter(l=>l.a===id||l.b===id);
const sbOther=(l,id)=>l.a===id?l.b:l.a;
const okIp=s=>ip2n(String(s||''))!==null;
const netOf=(ip,p)=>(ip&maskOf(p))>>>0;
const sameNet=(a,b,p)=>netOf(a,p)===netOf(b,p);
function sbSave(){store.set('sandbox',sb)}
function sbAdd(type,x,y,extra={}){const id='n'+(sb.seq++);let k=1;while(sb.nodes.some(n=>n.name===SBT[type].name+k))k++;
  const n={id,type,x,y,name:SBT[type].name+k};if(SBT[type].host)Object.assign(n,{ip:'',pfx:24,gw:''});if(type==='router')Object.assign(n,{ifs:{},routes:''});Object.assign(n,extra);sb.nodes.push(n);return n}
function sbLink(a,b){const l={id:'l'+(sb.seq++),a,b};sb.links.push(l);[a,b].forEach(id=>{const n=sbN(id);if(n.type==='router')n.ifs[l.id]={ip:'',pfx:24}});return l}
function sbSetIf(r,l,ip,pfx){r.ifs[l.id]={ip,pfx}}
const SBP={
 two:{n:'Two subnets + router',d:'Two LANs joined by a router. Every host already has an address and gateway. Ping across, then try breaking a gateway.',b:()=>{const s1=sbAdd('switch',240,230),s2=sbAdd('switch',560,230),r=sbAdd('router',400,230);
   const a=sbAdd('pc',90,110,{ip:'192.168.1.10',gw:'192.168.1.1'}),b=sbAdd('pc',90,350,{ip:'192.168.1.11',gw:'192.168.1.1'}),c=sbAdd('server',710,110,{ip:'192.168.2.100',gw:'192.168.2.1'}),d=sbAdd('pc',710,350,{ip:'192.168.2.10',gw:'192.168.2.1'});
   sbLink(a.id,s1.id);sbLink(b.id,s1.id);sbLink(c.id,s2.id);sbLink(d.id,s2.id);sbSetIf(r,sbLink(s1.id,r.id),'192.168.1.1',24);sbSetIf(r,sbLink(r.id,s2.id),'192.168.2.1',24)}},
 lan:{n:'Simple LAN',d:'Three hosts on one switch in the same subnet. No router needed. What happens if you change one prefix?',b:()=>{const s=sbAdd('switch',400,230);[sbAdd('pc',180,110,{ip:'192.168.1.10'}),sbAdd('pc',180,350,{ip:'192.168.1.11'}),sbAdd('server',620,230,{ip:'192.168.1.100'})].forEach(h=>sbLink(h.id,s.id))}},
 wan:{n:'Challenge: three routers',d:'Host A cannot reach Server B yet. R2 already knows both LANs. Add static routes on R1 and R3 (for example “10.3.0.0/24 via 10.12.0.2”), then ping 10.3.0.10 from A.',b:()=>{const a=sbAdd('pc',70,250,{name:'Host-A',ip:'10.1.0.10',gw:'10.1.0.1'}),r1=sbAdd('router',230,250),r2=sbAdd('router',400,120),r3=sbAdd('router',570,250),b=sbAdd('server',730,250,{name:'Server-B',ip:'10.3.0.10',gw:'10.3.0.1'});
   sbSetIf(r1,sbLink(a.id,r1.id),'10.1.0.1',24);const l12=sbLink(r1.id,r2.id);sbSetIf(r1,l12,'10.12.0.1',30);sbSetIf(r2,l12,'10.12.0.2',30);const l23=sbLink(r2.id,r3.id);sbSetIf(r2,l23,'10.23.0.1',30);sbSetIf(r3,l23,'10.23.0.2',30);sbSetIf(r3,sbLink(r3.id,b.id),'10.3.0.1',24);
   r2.routes='10.1.0.0/24 via 10.12.0.1\n10.3.0.0/24 via 10.23.0.2'}},
 empty:{n:'Empty canvas',d:'Start from scratch: add devices, cable them, address them.',b:()=>{}}
};
function sbLoad(k){sb={seq:1,nodes:[],links:[],preset:k};SBP[k].b();sbSel=null;sbPick=null;sbSave()}
function sbPt(e){const svg=$('#sbStage'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
function sbCap(t){$('#sbCap').innerHTML=t}
/* scale nodes and text up when the 800-unit canvas is drawn narrow (phones), so labels stay readable */
const sbK=()=>{const w=$('#sbStage').clientWidth||640;return Math.min(2.3,Math.max(1.1,620/w))};
const sbH=k=>Math.round(430+90*(k-1.1));
function sbRender(){const svg=$('#sbStage');svg.classList.toggle('connect',sbMode==='connect');let h='';const k=sbK();svg.setAttribute('viewBox',`0 0 800 ${sbH(k)}`);
  for(const l of sb.links){const A=sbN(l.a),B=sbN(l.b);if(!A||!B)continue;const sel=sbSel&&sbSel.t==='l'&&sbSel.id===l.id;
    h+=`<line class="lk${sel?' sel':''}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" style="stroke-width:${3*k}"/><line class="lhit" data-l="${l.id}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" style="stroke-width:${18*k}"/>`;
    for(const [R,O] of [[A,B],[B,A]]){if(R.type!=='router')continue;const i=R.ifs[l.id];if(!i||!i.ip)continue;const dx=O.x-R.x,dy=O.y-R.y,len=Math.hypot(dx,dy)||1,t=Math.min(.45,(40+34*k)/len);
      h+=`<text class="pl" x="${R.x+dx*t}" y="${R.y+dy*t-8*k}" style="font-size:${10.5*Math.min(k,1.5)}px;stroke-width:${3*Math.min(k,1.5)}px">${esc(i.ip)}/${i.pfx}</text>`}}
  for(const n of sb.nodes){const sel=sbSel&&sbSel.t==='n'&&sbSel.id===n.id;const sub=SBT[n.type].host?(n.ip?`${n.ip}/${n.pfx}`:'no IP yet'):'';
    h+=`<g class="nd${sel?' sel':''}${sbPick===n.id?' pick':''}" data-n="${n.id}" transform="translate(${n.x},${n.y}) scale(${k})"><circle r="22" class="nb"/><g class="ni" transform="translate(-11,-11) scale(.9167)"><path d="${NB.ICONS[SBT[n.type].ic]}"/></g><text y="38">${esc(n.name)}</text>${sub?`<text y="51" class="ns">${esc(sub)}</text>`:''}</g>`}
  if(!sb.nodes.length)h+=`<text x="400" y="${sbH(k)/2}" class="stx" text-anchor="middle" style="font-size:${12*k}px">Add a device with the buttons above</text>`;
  svg.innerHTML=h}
function sbProps(){const P=$('#sbProps');
  if(!sbSel){const pr=SBP[sb.preset];P.innerHTML=`${pr?`<span class="badge">${esc(pr.n)}</span><p style="margin:8px 0 14px">${pr.d}</p>`:''}<h3 style="font-size:17px">How to build</h3><ul class="clean" style="font-size:15px">
    <li><b>Add</b> devices with the buttons above, then drag them anywhere.</li><li><b>Connect</b>: turn it on and tap two devices to run a cable.</li>
    <li><b>Tap a device</b> to set addresses. Hosts need an IP, prefix and gateway; each router port gets its own address.</li><li><b>Ping</b> below and every decision is explained.</li></ul><p class="muted" style="font-size:14px">Your network is saved in this browser.</p>`;return}
  if(sbSel.t==='l'){const l=sb.links.find(x=>x.id===sbSel.id);if(!l){sbSel=null;return sbProps()}P.innerHTML=`<h3>Cable</h3><p>${esc(sbN(l.a).name)} ↔ ${esc(sbN(l.b).name)}</p><button class="btn sm" data-act="del">${ico('trash')}Delete cable</button>`;return}
  const n=sbN(sbSel.id);if(!n){sbSel=null;return sbProps()}
  let h=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><h3>${SBT[n.type].label}</h3><button class="btn sm" data-act="del">${ico('trash')}Delete</button></div><div class="fld"><label for="sbfName">Name</label><input id="sbfName" class="inp" data-f="name" value="${esc(n.name)}" maxlength="16"></div>`;
  if(SBT[n.type].host){h+=`<div class="fld"><label>IP address / prefix length</label><div class="fld2"><input class="inp mono${n.ip&&!okIp(n.ip)?' bad':''}" data-f="ip" value="${esc(n.ip)}" placeholder="192.168.1.10" aria-label="IP address"><input class="inp mono" data-f="pfx" type="number" min="0" max="32" value="${n.pfx}" aria-label="Prefix length"></div></div>
    <div class="fld"><label for="sbfGw">Default gateway</label><input id="sbfGw" class="inp mono${n.gw&&!okIp(n.gw)?' bad':''}" data-f="gw" value="${esc(n.gw)}" placeholder="192.168.1.1"></div>
    <p class="muted" style="font-size:14px">${sbLinksOf(n.id).length?'Cabled to '+esc(sbN(sbOther(sbLinksOf(n.id)[0],n.id)).name)+'.':'Not cabled yet: use Connect.'} The gateway must be a router address inside this host’s subnet.</p>`}
  else if(n.type==='switch'){h+=`<p class="muted">A switch joins everything cabled to it into one network (one broadcast domain). It forwards frames by MAC address and needs no IP address.</p><p>${sbLinksOf(n.id).length} cable${sbLinksOf(n.id).length===1?'':'s'} connected.</p>`}
  else{const ls=sbLinksOf(n.id);h+=`<h3 style="font-size:16px;margin:6px 0 8px">Ports</h3>`+(ls.length?ls.map(l=>{const i=n.ifs[l.id]||(n.ifs[l.id]={ip:'',pfx:24});return `<div class="fld"><label>Port to ${esc(sbN(sbOther(l,n.id)).name)}</label><div class="fld2"><input class="inp mono${i.ip&&!okIp(i.ip)?' bad':''}" data-f="ifip" data-l="${l.id}" value="${esc(i.ip)}" placeholder="10.0.0.1" aria-label="Port IP"><input class="inp mono" data-f="ifpfx" data-l="${l.id}" type="number" min="0" max="32" value="${i.pfx}" aria-label="Port prefix"></div></div>`}).join(''):'<p class="muted">Cable the router to switches or hosts. Each cable becomes a port you can address.</p>')+
    `<div class="fld" style="margin-top:6px"><label for="sbfRt">Static routes, one per line</label><textarea id="sbfRt" class="inp" data-f="routes" placeholder="10.3.0.0/24 via 10.12.0.2&#10;0.0.0.0/0 via 203.0.113.1">${esc(n.routes)}</textarea></div><div id="sbRtMsg" style="font-size:13px">${routeMsg(n)}</div>`}
  P.innerHTML=h}
function parseRoutes(txt){const ok=[],bad=[];String(txt||'').split('\n').map(s=>s.trim()).filter(Boolean).forEach(line=>{const m=line.match(/^(default|[\d.]+\s*\/\s*\d{1,2})\s+(?:via\s+)?([\d.]+)$/i);
  if(!m){bad.push(line);return}const C0=m[1].toLowerCase()==='default'?{net:0,c:0}:parseCidr(m[1]);const via=ip2n(m[2]);if(!C0||via===null){bad.push(line);return}ok.push({net:C0.net,pfx:C0.c,via,line})});return {ok,bad}}
function routeMsg(n){const r=parseRoutes(n.routes);if(!n.routes.trim())return'<span class="muted">Connected networks are known automatically. Add routes for networks behind other routers.</span>';
  return (r.ok.length?`<span style="color:var(--green)">${r.ok.length} route${r.ok.length>1?'s':''} OK.</span> `:'')+(r.bad.length?`<span style="color:var(--red)">Cannot read: ${r.bad.map(esc).join('; ')}. Use “network/prefix via next-hop”.</span>`:'')}
function sbFillPing(){const hosts=sb.nodes.filter(n=>SBT[n.type].host),f=$('#sbFrom'),prev=f.value;
  f.innerHTML=hosts.map(h=>`<option value="${h.id}">${esc(h.name)}${h.ip?' ('+esc(h.ip)+')':''}</option>`).join('')||'<option value="">No hosts yet</option>';if(hosts.some(h=>h.id===prev))f.value=prev;
  const ips=[];sb.nodes.forEach(n=>{if(SBT[n.type].host&&okIp(n.ip))ips.push([n.ip,n.name]);if(n.type==='router')Object.values(n.ifs).forEach(i=>{if(okIp(i.ip))ips.push([i.ip,n.name+' port'])})});
  $('#sbIps').innerHTML=ips.map(([ip,nm])=>`<option value="${esc(ip)}">${esc(nm)}</option>`).join('');
  if(!$('#sbTo').value||!ips.some(x=>x[0]===$('#sbTo').value)){const me=sbN(f.value);const t=ips.find(x=>!me||x[0]!==me.ip);$('#sbTo').value=t?t[0]:''}}
function sbDelete(){if(!sbSel)return;if(sbSel.t==='l'){sbDropLink(sbSel.id)}else{sbLinksOf(sbSel.id).map(l=>l.id).forEach(sbDropLink);sb.nodes=sb.nodes.filter(n=>n.id!==sbSel.id)}sbSel=null;sbSave();sbRender();sbProps();sbFillPing()}
function sbDropLink(id){sb.links=sb.links.filter(l=>l.id!==id);sb.nodes.forEach(n=>{if(n.ifs)delete n.ifs[id]})}
function sbConnectPick(id){if(!sbPick){sbPick=id;sbCap(`Cabling from <b>${esc(sbN(id).name)}</b>. Now tap the second device.`);sbRender();return}
  if(sbPick===id){sbPick=null;sbCap('Cancelled. Tap a device to start a cable.');sbRender();return}
  const a=sbN(sbPick),b=sbN(id);let err='';
  if(sb.links.some(l=>(l.a===a.id&&l.b===b.id)||(l.a===b.id&&l.b===a.id)))err='Those two are already cabled.';
  for(const n of [a,b])if(!err&&SBT[n.type].host&&sbLinksOf(n.id).length)err=`${esc(n.name)} has one network port and it is already in use. Delete that cable first.`;
  for(const n of [a,b])if(!err&&n.type!=='router'&&!SBT[n.type].host&&sbLinksOf(n.id).length>=12)err=`${esc(n.name)} has no free ports.`;
  sbPick=null;if(err){sbCap(err);sbRender();return}
  sbLink(a.id,b.id);sbCap(`Cabled <b>${esc(a.name)}</b> to <b>${esc(b.name)}</b>. Tap two more devices, or press Connect again to finish.`);sbSave();sbRender();sbProps();sbFillPing()}
function sbSegment(nid,lid){const out=[],seen=new Set(),l0=sb.links.find(l=>l.id===lid);if(!l0)return out;const q=[[sbOther(l0,nid),lid,[nid]]];
  while(q.length){const [id,via,path]=q.shift(),n=sbN(id),p=[...path,id];if(!n)continue;
    if(n.type==='switch'){if(seen.has(id))continue;seen.add(id);for(const l of sbLinksOf(id))if(l.id!==via)q.push([sbOther(l,id),l.id,p])}
    else if(id!==nid)out.push({nid:id,lid:via,path:p})}
  return out}
function sbEpIp(e){const n=sbN(e.nid);if(n.type==='router'){const i=n.ifs[e.lid];return i&&okIp(i.ip)?ip2n(i.ip):null}return okIp(n.ip)?ip2n(n.ip):null}
function sbLookup(r,dst){let best=null,unres=null;
  for(const l of sbLinksOf(r.id)){const i=r.ifs[l.id];if(!i||!okIp(i.ip))continue;const ip=ip2n(i.ip);if(sameNet(ip,dst,i.pfx)&&(!best||i.pfx>best.pfx))best={pfx:i.pfx,lid:l.id,nh:dst,how:'connected',net:netOf(ip,i.pfx)}}
  for(const rt of parseRoutes(r.routes).ok){if(!sameNet(rt.net,dst,rt.pfx)||(best&&best.pfx>=rt.pfx))continue;
    const out=sbLinksOf(r.id).find(l=>{const i=r.ifs[l.id];return i&&okIp(i.ip)&&sameNet(ip2n(i.ip),rt.via,i.pfx)});
    if(out)best={pfx:rt.pfx,lid:out.id,nh:rt.via,how:'static',net:rt.net};else unres=rt}
  return {best,unres}}
function sbTrace(startId,dst){const log=[],hops=[];const L=(t,c='')=>log.push([t,c]);const fail=(t,at)=>{L(t,'e');return {ok:false,log,hops,at}};
  let cur=sbN(startId),ttl=64;
  for(let g=0;g<24;g++){let outLid,nh;
    if(cur.type!=='router'){if(!okIp(cur.ip))return fail(`${cur.name} has no valid IP address.`,cur.id);const lk=sbLinksOf(cur.id)[0];if(!lk)return fail(`${cur.name} is not cabled to anything.`,cur.id);
      const me=ip2n(cur.ip);if(me===dst){L(`${cur.name}: that is my own address. Loopback reply.`,'p');return {ok:true,log,hops,end:cur}}outLid=lk.id;
      const sn=`${n2ip(netOf(me,cur.pfx))}/${cur.pfx}`;
      if(sameNet(me,dst,cur.pfx)){nh=dst;L(`${cur.name}: ${n2ip(dst)} is inside my subnet ${sn}, so I deliver it directly.`)}
      else{if(!okIp(cur.gw))return fail(`${cur.name}: ${n2ip(dst)} is outside my subnet ${sn} and I have no default gateway.`,cur.id);const gw=ip2n(cur.gw);
        if(!sameNet(me,gw,cur.pfx))return fail(`${cur.name}: my gateway ${cur.gw} is not inside my own subnet ${sn}, so I cannot reach it.`,cur.id);
        nh=gw;L(`${cur.name}: ${n2ip(dst)} is outside ${sn}, so I send it to my default gateway ${cur.gw}.`)}}
    else{const {best,unres}=sbLookup(cur,dst);if(!best)return fail(unres?`${cur.name}: route “${unres.line}” matches, but next hop ${n2ip(unres.via)} is not on any of my ports.`:`${cur.name}: no route to ${n2ip(dst)}. Add a static route or a default route (0.0.0.0/0 via …).`,cur.id);
      ttl--;if(ttl<=0)return fail(`TTL reached 0 at ${cur.name}: the packet is looping between routers. Check the static routes.`,cur.id);
      outLid=best.lid;nh=best.nh;L(`${cur.name}: best match ${n2ip(best.net)}/${best.pfx} (${best.how}${best.how==='static'?', next hop '+n2ip(best.nh):''}). TTL ${ttl}.`)}
    const eps=sbSegment(cur.id,outLid).filter(e=>sbEpIp(e)===nh);
    if(!eps.length)return fail(`ARP: nobody answered “who has ${n2ip(nh)}?” on that network. Check the address, the cabling, and that both ends share a subnet.`,cur.id);
    if(eps.length>1)L(`Warning: ${eps.length} devices answered ARP for ${n2ip(nh)}. Duplicate IP address!`,'e');
    const e=eps[0],en=sbN(e.nid);hops.push(e.path);const mids=e.path.slice(1,-1).map(id=>sbN(id).name);
    L(`ARP: ${n2ip(nh)} is ${en.name}.${mids.length?` ${mids.join(' and ')} forward${mids.length>1?'':'s'} the frame by MAC address.`:''}`);
    if(en.type==='router'){if(sbLinksOf(en.id).some(l=>{const i=en.ifs[l.id];return i&&okIp(i.ip)&&ip2n(i.ip)===dst}))return {ok:true,log,hops,end:en};cur=en;continue}
    if(sbEpIp(e)===dst)return {ok:true,log,hops,end:en};
    return fail(`${en.name} received the packet but it is not a router, so it will not forward it. Is a gateway pointing at a host?`,en.id)}
  return fail('Gave up after too many hops.')}
async function sbAnimate(hops,color){const svg=$('#sbStage'),alive=()=>NB.curView()==='sandbox';for(const p of hops)for(let k=0;k<p.length-1;k++){const a=sbN(p[k]),b=sbN(p[k+1]);if(!a||!b||!alive())return;await NB.movePacket(svg,a,b,{color,dur:420,alive,r:7*sbK()})}}
function sbLog(t,c=''){const d=document.createElement('div');d.className='o '+c;d.textContent=t;$('#sbLog').appendChild(d);$('#sbLog').scrollTop=$('#sbLog').scrollHeight}
async function sbPing(){if(sbBusy)return;const from=$('#sbFrom').value,to=$('#sbTo').value.trim(),dst=ip2n(to);$('#sbLog').innerHTML='';
  if(!from){sbLog('Add a PC or server first.','e');return}if(dst===null){sbLog('Enter a destination IP address, e.g. 192.168.2.100.','e');return}
  const src=sbN(from);sbBusy=true;$('#sbPing').disabled=true;sbSel=null;sbRender();
  try{sbLog(`${src.name}> ping ${to}`,'y');const f=sbTrace(from,dst);
    for(const [t,c] of f.log){sbLog(t,c)}await sbAnimate(f.hops,C.b);
    if(!f.ok){const n=sbN(f.at);if(n)NB.fxX($('#sbStage'),n,0,-34);sbLog('Request failed. 100% packet loss.','e');return}
    if(f.end.id===src.id){sbLog('Reply received.','p');return}
    sbLog(`${f.end.name} got the echo request and sends a reply to ${src.ip}.`,'b');
    const r=sbTrace(f.end.id,ip2n(src.ip));for(const [t,c] of r.log)sbLog(t,c);await sbAnimate(r.hops,C.g);
    if(r.ok){NB.fxRing($('#sbStage'),src,C.g);sbLog(`Reply from ${to}: TTL and path OK. 0% packet loss.`,'p');prog.pings++;
      if(sb.preset==='wan'&&src.name==='Host-A'&&to==='10.3.0.10'&&!prog.chal.wan){prog.chal.wan=1;sbLog('Challenge complete: you routed across three routers!','y')}refresh()}
    else{const n=sbN(r.at);if(n)NB.fxX($('#sbStage'),n,0,-34);sbLog('The request arrived, but the reply could not get back. Fix the return path too: routing must work in both directions.','e')}}
  finally{sbBusy=false;$('#sbPing').disabled=false}}
function sbInit(){sb=store.get('sandbox',null);if(!sb||!Array.isArray(sb.nodes))sbLoad('two');
  $('#sbPreset').innerHTML='<option value="">Load a network…</option>'+Object.entries(SBP).map(([k,p])=>`<option value="${k}">${p.n}</option>`).join('');
  $('#sbPreset').onchange=e=>{const k=e.target.value;e.target.value='';if(!SBP[k])return;if(sb.nodes.length&&!confirm('Replace the current network?'))return;sbLoad(k);sbRender();sbProps();$('#sbTo').value='';sbFillPing();$('#sbLog').innerHTML='';sbCap(SBP[k].d)};
  $('#sbTools').addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;const t=a.dataset.add;const n=sbAdd(t,330+Math.round(Math.random()*140),170+Math.round(Math.random()*120));sbSel={t:'n',id:n.id};sbSave();sbRender();sbProps();sbFillPing();sbCap(`Added <b>${esc(n.name)}</b>. Drag it into place, then use Connect to cable it.`)});
  $('#sbConnect').onclick=()=>{sbMode=sbMode==='connect'?'select':'connect';sbPick=null;$('#sbConnect').classList.toggle('on',sbMode==='connect');sbCap(sbMode==='connect'?'Connect mode: tap the first device, then the second.':'Connect mode off. Tap a device to edit it, or drag to move.');sbRender()};
  $('#sbDel').onclick=()=>{if(!sbSel){sbCap('Tap a device or cable first, then Delete.');return}sbDelete()};
  const svg=$('#sbStage');
  svg.addEventListener('pointerdown',e=>{if(sbBusy)return;const g=e.target.closest('[data-n]'),lh=e.target.closest('[data-l]');
    if(g){const id=g.dataset.n;if(sbMode==='connect'){sbConnectPick(id);return}sbSel={t:'n',id};const p=sbPt(e),n=sbN(id);sbDrag={id,dx:n.x-p.x,dy:n.y-p.y,moved:false};try{svg.setPointerCapture(e.pointerId)}catch(_){}sbRender();sbProps();return}
    if(lh){sbSel={t:'l',id:lh.dataset.l};sbRender();sbProps();return}
    sbSel=null;if(sbPick){sbPick=null;sbCap('Cancelled.')}sbRender();sbProps()});
  svg.addEventListener('pointermove',e=>{if(!sbDrag)return;const p=sbPt(e),n=sbN(sbDrag.id);if(!n)return;const k=sbK();n.x=Math.round(Math.max(26*k,Math.min(800-26*k,p.x+sbDrag.dx)));n.y=Math.round(Math.max(26*k,Math.min(sbH(k)-56*k,p.y+sbDrag.dy)));sbDrag.moved=true;sbRender()});
  const end=()=>{if(sbDrag){if(sbDrag.moved)sbSave();sbDrag=null}};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  $('#sbProps').addEventListener('input',e=>{const t=e.target,f=t.dataset.f;if(!f||!sbSel||sbSel.t!=='n')return;const n=sbN(sbSel.id);if(!n)return;
    if(f==='name')n.name=t.value.slice(0,16)||n.name;
    else if(f==='ip'||f==='gw'){n[f]=t.value.trim();t.classList.toggle('bad',!!n[f]&&!okIp(n[f]))}
    else if(f==='pfx'||f==='ifpfx'){const v=parseInt(t.value),ok=v>=0&&v<=32;t.classList.toggle('bad',!ok);if(ok){if(f==='pfx')n.pfx=v;else n.ifs[t.dataset.l].pfx=v}}
    else if(f==='ifip'){const i=n.ifs[t.dataset.l];i.ip=t.value.trim();t.classList.toggle('bad',!!i.ip&&!okIp(i.ip))}
    else if(f==='routes'){n.routes=t.value;$('#sbRtMsg').innerHTML=routeMsg(n)}
    sbSave();sbRender();sbFillPing()});
  $('#sbProps').addEventListener('click',e=>{if(e.target.closest('[data-act="del"]'))sbDelete()});
  $('#sbFrom').onchange=()=>{$('#sbTo').value='';sbFillPing()};
  $('#sbPing').onclick=sbPing;$('#sbTo').addEventListener('keydown',e=>{if(e.key==='Enter')sbPing()});
  sbRender();sbProps();sbFillPing();sbCap(SBP[sb.preset]?SBP[sb.preset].d:'Build a network, then ping across it.');
  NB.onEnter.sandbox=()=>{sbRender();sbFillPing()};
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(NB.curView()==='sandbox'&&!sbBusy)sbRender()},150)})}

/* ================= troubleshooting ================= */
const chain=(a)=>({nodes:[{id:'a',x:40,y:100,kind:'pc',...a},{id:'sw',x:150,y:100,kind:'switch',label:'Switch'},{id:'r',x:260,y:100,kind:'router',label:'Router'},{id:'i',x:380,y:100,kind:'cloud',label:'Internet'}],links:[['a','sw'],['sw','r'],['r','i']]});
const TS=[
 {id:'gw',t:'No internet on one PC',lvl:'Easy',sym:'Anna can print to the office printer, but no website loads. Everyone else is fine.',
  nodes:[{id:'a',x:40,y:55,kind:'pc',label:'Anna-PC'},{id:'p',x:40,y:150,kind:'pc',label:'Printer'},{id:'sw',x:150,y:100,kind:'switch',label:'Switch'},{id:'r',x:260,y:100,kind:'router',label:'Router'},{id:'i',x:380,y:100,kind:'cloud',label:'Internet'}],links:[['a','sw'],['p','sw'],['sw','r'],['r','i']],
  cfg:{a:[['IP address','192.168.1.50/24'],['Gateway','192.168.1.254'],['DNS','192.168.1.1']],p:[['IP address','192.168.1.20/24']],sw:[['Ports','all up, VLAN 1']],r:[['LAN port','192.168.1.1/24'],['WAN port','203.0.113.5'],['NAT','on']]},
  tests:[['ipconfig','IPv4 Address . . : 192.168.1.50\nSubnet Mask . . . : 255.255.255.0\nDefault Gateway . : 192.168.1.254',1],['ping 192.168.1.20','Reply from 192.168.1.20: time<1ms  (4 of 4)',1],['ping 192.168.1.1','Reply from 192.168.1.1: time=1ms  (4 of 4)',1],['ping 8.8.8.8','Request timed out.\nRequest timed out.\n4 sent, 0 received, 100% loss',0],['arp -a','192.168.1.1    00-a1-b2-00-00-01  dynamic\n192.168.1.20   00-c3-d4-00-00-20  dynamic\n(no entry for 192.168.1.254)',0]],
  opts:['The printer is causing a conflict','The default gateway points to an address that does not exist','The DNS server is down','The switch port is faulty'],ans:1,fault:'a',
  hint:'Local pings work, so the cable and switch are fine. Compare the gateway with the router’s address.',
  fix:'Set the gateway to <b>192.168.1.1</b> (or switch the PC back to DHCP). Hosts send everything outside their subnet to the gateway; if nobody answers ARP for it, nothing leaves the LAN.',win:['a','sw','r','i']},
 {id:'dns',t:'Websites fail, but ping 8.8.8.8 works',lvl:'Easy',sym:'Raj gets “This site can’t be reached” for every website, yet the network icon says connected.',...chain({label:'Raj-PC'}),
  cfg:{a:[['IP address','192.168.1.60/24'],['Gateway','192.168.1.1'],['DNS server','192.168.1.99']],r:[['LAN port','192.168.1.1/24'],['DNS forwarder','on, at 192.168.1.1']]},
  tests:[['ping 8.8.8.8','Reply from 8.8.8.8: time=14ms  (4 of 4)',1],['ping example.com','Ping request could not find host example.com.',0],['nslookup example.com','DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress: 192.168.1.99',0],['ping 192.168.1.99','Reply from 192.168.1.60: Destination host unreachable.',0]],
  opts:['The router’s internet link is down','The PC points to a DNS server (192.168.1.99) that does not exist','The websites are all offline','The cable is damaged'],ans:1,fault:'a',
  hint:'Reaching 8.8.8.8 proves routing and the internet link work. What turns names into addresses?',
  fix:'Set DNS to the router (<b>192.168.1.1</b>), a public resolver like 1.1.1.1, or use DHCP. Ping by IP worked, so only name resolution was broken.',win:['a','sw','r','i']},
 {id:'dhcp',t:'New laptops get no network',lvl:'Easy',sym:'Visitors’ laptops connect to the office network but show “No internet”. Staff PCs that have been on all week are fine.',...chain({kind:'laptop',label:'Visitor'}),
  cfg:{a:[['IP address','169.254.37.12'],['Mask','255.255.0.0'],['Gateway','(none)']],r:[['DHCP pool','192.168.1.100 – 192.168.1.150'],['Lease time','8 days'],['Leases in use','51 of 51']]},
  tests:[['ipconfig','Autoconfiguration IPv4 Address: 169.254.37.12\nSubnet Mask . . . : 255.255.0.0\nDefault Gateway . :',0],['ipconfig /renew','An error occurred while renewing interface Ethernet:\nunable to contact your DHCP server. Request has timed out.',0],['ping 192.168.1.1','PING: transmit failed. General failure.',0],['Router# show ip dhcp pool','Pool LAN:\n Leased addresses : 51\n Total addresses  : 51  (100% used)\n Lease time       : 8 days',0]],
  opts:['The visitor laptops have faulty network cards','The DHCP pool is exhausted, so new devices fall back to APIPA (169.254.x.x)','The DNS server is wrong','Spanning Tree is blocking the port'],ans:1,fault:'r',
  hint:'169.254.x.x is never handed out by a server. Look at how many leases are free.',
  fix:'Enlarge the pool (for example .100–.250) and shorten the lease to hours for visitor-heavy networks. <b>169.254.x.x always means no DHCP answer.</b>',win:['a','sw','r','i']},
 {id:'mask',t:'Internet works, file server does not',lvl:'Medium',sym:'Mia can browse the web but cannot open the file server at 192.168.2.10. Colleagues can.',
  nodes:[{id:'a',x:40,y:100,kind:'pc',label:'Mia-PC'},{id:'sw',x:150,y:100,kind:'switch',label:'Switch'},{id:'r',x:260,y:100,kind:'router',label:'Router'},{id:'i',x:380,y:50,kind:'cloud',label:'Internet'},{id:'f',x:380,y:150,kind:'server',label:'File server'}],links:[['a','sw'],['sw','r'],['r','i'],['r','f']],
  cfg:{a:[['IP address','192.168.1.40'],['Subnet mask','255.255.0.0 (/16)'],['Gateway','192.168.1.1']],r:[['Office port','192.168.1.1/24'],['Server port','192.168.2.1/24'],['WAN port','203.0.113.5']],f:[['IP address','192.168.2.10/24'],['Gateway','192.168.2.1']]},
  tests:[['ipconfig','IPv4 Address . . : 192.168.1.40\nSubnet Mask . . . : 255.255.0.0\nDefault Gateway . : 192.168.1.1',1],['ping 8.8.8.8','Reply from 8.8.8.8: time=15ms  (4 of 4)',1],['ping 192.168.2.10','Reply from 192.168.1.40: Destination host unreachable.',0],['arp -a','192.168.1.1    00-a1-b2-00-00-01  dynamic\n192.168.2.10   (incomplete)',0]],
  opts:['The file server is switched off','Mia’s mask is /16, so her PC thinks 192.168.2.10 is local and ARPs for it instead of using the gateway','DNS is wrong','The router has no route to the internet'],ans:1,fault:'a',
  hint:'Why would the PC try ARP for 192.168.2.10 at all? ARP is only used for addresses it believes are local.',
  fix:'Set the mask to <b>255.255.255.0 (/24)</b>. With /16 the server looks local, so the PC ARPs on its own LAN, where the server never answers. The internet worked because 8.8.8.8 is outside even a /16.',win:['a','sw','r','f']},
 {id:'vlan',t:'New desk, no connectivity',lvl:'Medium',sym:'Leo moved to a new desk. The link light is green, but he cannot reach anything, not even the printer next to him.',
  nodes:[{id:'a',x:40,y:55,kind:'pc',label:'Leo-PC'},{id:'b',x:40,y:150,kind:'pc',label:'Printer'},{id:'sw',x:150,y:100,kind:'switch',label:'SW1'},{id:'r',x:260,y:100,kind:'router',label:'Router'},{id:'i',x:380,y:100,kind:'cloud',label:'Internet'}],links:[['a','sw'],['b','sw'],['sw','r'],['r','i']],
  cfg:{a:[['IP address','192.168.10.33/24'],['Gateway','192.168.10.1'],['Switch port','Fa0/7']],b:[['IP address','192.168.10.34/24'],['Switch port','Fa0/8']],sw:[['Fa0/7','access, VLAN 20 (Voice)'],['Fa0/8','access, VLAN 10 (Staff)'],['Gi0/1','trunk to router']],r:[['Gi0/0.10','192.168.10.1/24'],['Gi0/0.20','192.168.20.1/24']]},
  tests:[['link status','Fa0/7 is up, line protocol is up. 1000 Mb/s full duplex.',1],['ping 192.168.10.34','Request timed out.  (0 of 4)',0],['ping 192.168.10.1','Request timed out.  (0 of 4)',0],['SW1# show vlan brief','VLAN Name    Ports\n10   STAFF   Fa0/1-6, Fa0/8\n20   VOICE   Fa0/7, Fa0/9-12',0]],
  opts:['The patch cable is broken','Port Fa0/7 is in VLAN 20 but Leo’s PC is addressed for VLAN 10','The router is down','The PC needs a static ARP entry'],ans:1,fault:'sw',
  hint:'A green light only proves Layer 1. Which broadcast domain is his port in?',
  fix:'<b>interface fa0/7 → switchport access vlan 10</b>. The VLAN decides which broadcast domain a port joins, so Leo was shouting into the Voice VLAN.',win:['a','sw','r','i']},
 {id:'shut',t:'The whole office is offline',lvl:'Medium',sym:'Monday morning: nobody can reach the internet, but internal file shares work.',...chain({label:'Any PC'}),
  cfg:{a:[['IP address','192.168.1.77/24'],['Gateway','192.168.1.1']],r:[['Gi0/0 (LAN)','192.168.1.1/24 · up/up'],['Gi0/1 (WAN)','203.0.113.5/30 · see show command'],['Default route','0.0.0.0/0 via 203.0.113.6']]},
  tests:[['ping 192.168.1.1','Reply from 192.168.1.1: time=1ms  (4 of 4)',1],['ping 8.8.8.8','Request timed out.  (0 of 4)',0],['tracert 8.8.8.8',' 1   <1 ms  192.168.1.1\n 2    *    *    *   Request timed out.\n 3    *    *    *   Request timed out.',0],['Router# show ip interface brief','Interface  IP-Address    Status                 Protocol\nGi0/0      192.168.1.1   up                     up\nGi0/1      203.0.113.5   administratively down  down',0]],
  opts:['An ISP outage','The router’s WAN interface Gi0/1 has been shut down','Every PC has the wrong gateway','A DNS failure'],ans:1,fault:'r',
  hint:'Traceroute dies right after the gateway. Read the Status column carefully.',
  fix:'<b>interface gi0/1 → no shutdown</b>. “Administratively down” means someone typed shutdown. A cable or ISP fault would show down/down instead.',win:['a','sw','r','i'],heal:[['r','i']],down:[['r','i']]},
 {id:'route',t:'Branch cannot reach HQ',lvl:'Hard',sym:'Users at the branch cannot open the HQ intranet at 10.2.0.10. HQ staff can reach branch printers.',
  nodes:[{id:'a',x:35,y:100,kind:'pc',label:'Branch PC'},{id:'r1',x:145,y:100,kind:'router',label:'R1 branch'},{id:'r2',x:285,y:100,kind:'router',label:'R2 HQ'},{id:'h',x:400,y:100,kind:'server',label:'HQ server'}],links:[['a','r1'],['r1','r2'],['r2','h']],
  cfg:{a:[['IP address','10.1.0.10/24'],['Gateway','10.1.0.1']],r1:[['LAN','10.1.0.1/24'],['WAN','10.12.0.1/30'],['Routes','connected only']],r2:[['WAN','10.12.0.2/30'],['LAN','10.2.0.1/24'],['Static route','10.1.0.0/24 via 10.12.0.1']],h:[['IP address','10.2.0.10/24'],['Gateway','10.2.0.1']]},
  tests:[['ping 10.1.0.1','Reply from 10.1.0.1: time=1ms  (4 of 4)',1],['ping 10.12.0.2','Reply from 10.12.0.2: time=9ms  (4 of 4)',1],['ping 10.2.0.10','Reply from 10.1.0.1: Destination net unreachable.',0],['R1# show ip route','C  10.1.0.0/24 is directly connected, Gi0/0\nC  10.12.0.0/30 is directly connected, Gi0/1\nGateway of last resort is not set',0]],
  opts:['A firewall on the HQ server','R1 has no route to 10.2.0.0/24','The branch PC has the wrong mask','R2 is missing its LAN interface'],ans:1,fault:'r1',
  hint:'“Destination net unreachable” came from 10.1.0.1. What does that router know?',
  fix:'On R1: <b>ip route 10.2.0.0 255.255.255.0 10.12.0.2</b> (or run OSPF on both routers). R2 already had the return route, which is why HQ could reach the branch.',win:['a','r1','r2','h']},
 {id:'acl',t:'Website down, yet the server answers ping',lvl:'Hard',sym:'Customers report the shop is down. The on-call engineer can ping the web server from outside.',
  nodes:[{id:'u',x:40,y:100,kind:'cloud',label:'Customers'},{id:'fw',x:170,y:100,kind:'firewall',label:'Firewall'},{id:'sw',x:280,y:100,kind:'switch',label:'DMZ switch'},{id:'w',x:395,y:100,kind:'server',label:'Web server'}],links:[['u','fw'],['fw','sw'],['sw','w']],
  cfg:{fw:[['Rule 10','permit icmp any any'],['Rule 20','permit tcp any host 10.0.0.80 eq 80'],['Implicit','deny ip any any']],w:[['IP address','10.0.0.80'],['Listening','TCP 80 (redirect) and 443 (shop)']]},
  tests:[['ping 10.0.0.80','Reply from 10.0.0.80: time=21ms  (4 of 4)',1],['curl -I http://shop.example','HTTP/1.1 301 Moved Permanently\nLocation: https://shop.example/',1],['curl -I https://shop.example','curl: (28) Connection timed out after 10001 ms',0],['FW# show access-lists','Extended IP access list OUTSIDE_IN\n 10 permit icmp any any (1204 matches)\n 20 permit tcp any host 10.0.0.80 eq www (5881 matches)\n implicit deny: 12409 matches',0]],
  opts:['The web server has crashed','The TLS certificate has expired','No rule allows TCP 443, so HTTPS hits the implicit deny','DNS points to the wrong IP'],ans:2,fault:'fw',
  hint:'Port 80 answers with a redirect to HTTPS. Which port does that redirect lead to, and is it permitted?',
  fix:'Add <b>permit tcp any host 10.0.0.80 eq 443</b> above the implicit deny. A timeout (not a refusal) is the classic sign of a silent firewall drop; an expired certificate would show a browser warning instead.',win:['u','fw','sw','w']},
 {id:'dup',t:'Two PCs keep dropping off',lvl:'Hard',sym:'Sam and Lee both lose their connection every few minutes. It comes back by itself, then drops again.',
  nodes:[{id:'a',x:40,y:55,kind:'pc',label:'Sam-PC'},{id:'b',x:40,y:150,kind:'pc',label:'Lee-PC'},{id:'sw',x:150,y:100,kind:'switch',label:'Switch'},{id:'r',x:260,y:100,kind:'router',label:'Router'},{id:'i',x:380,y:100,kind:'cloud',label:'Internet'}],links:[['a','sw'],['b','sw'],['sw','r'],['r','i']],
  cfg:{a:[['IP address','192.168.1.25/24 (static)'],['MAC','aa-aa-aa-11-11-11']],b:[['IP address','192.168.1.25/24 (static)'],['MAC','bb-bb-bb-22-22-22']],r:[['DHCP pool','192.168.1.100 – 200']]},
  tests:[['Event log (Sam)','Windows has detected an IP address conflict with another\nsystem on the network (bb-bb-bb-22-22-22).',0],['Router# show arp','192.168.1.25  aa-aa-aa-11-11-11  (changed 12 s ago,\n              was bb-bb-bb-22-22-22)',0],['ping 8.8.8.8 -t','Reply…  Reply…  Request timed out.  Request timed out.  Reply…',0]],
  opts:['Wi-Fi interference','Both PCs use the same static IP, 192.168.1.25','A failing switch','The DHCP pool is exhausted'],ans:1,fault:'b',
  hint:'One IP address, two MAC addresses taking turns in the router’s ARP table.',
  fix:'Give Lee a unique address, or move both to DHCP with reservations. The router’s ARP entry flips between the two MACs, so replies go to whichever PC answered ARP last.',win:['b','sw','r','i']},
 {id:'rogue',t:'Some users get the wrong network',lvl:'Medium',sym:'Since this morning, a few users get addresses like 192.168.0.105 and no access to anything. Others on the same switch are fine.',
  nodes:[{id:'a',x:40,y:55,kind:'pc',label:'User PC'},{id:'w',x:40,y:150,kind:'router',label:'Unknown box'},{id:'sw',x:150,y:100,kind:'switch',label:'SW1'},{id:'r',x:260,y:100,kind:'router',label:'Office router'},{id:'i',x:380,y:100,kind:'cloud',label:'Internet'}],links:[['a','sw'],['w','sw'],['sw','r'],['r','i']],
  cfg:{a:[['IP address','192.168.0.105/24'],['Gateway','192.168.0.1'],['DHCP server','192.168.0.1']],w:[['Found on','SW1 port Fa0/14'],['MAC vendor','consumer Wi-Fi router']],sw:[['DHCP snooping','disabled'],['Fa0/14','access, VLAN 10']],r:[['LAN port','10.10.0.1/24'],['DHCP pool','10.10.0.100 – 10.10.0.200']]},
  tests:[['ipconfig /all','IPv4 Address . . : 192.168.0.105\nDefault Gateway . : 192.168.0.1\nDHCP Server . . . : 192.168.0.1',0],['ping 10.10.0.1','Request timed out.  (0 of 4)',0],['SW1# show mac address-table int fa0/14','Vlan  Mac Address     Type     Ports\n 10   9c53.22aa.0101  DYNAMIC  Fa0/14\n 10   9c53.22aa.0102  DYNAMIC  Fa0/14',0],['SW1# show ip dhcp snooping','Switch DHCP snooping is disabled',0]],
  opts:['The office router’s DHCP pool is full','A rogue DHCP server: a consumer router plugged into Fa0/14 is handing out its own addresses','Those users typed static IPs','A broadcast storm'],ans:1,fault:'w',
  hint:'Which DHCP server gave the PC its lease, and is that the office router?',
  fix:'Unplug the device on Fa0/14, then enable <b>DHCP snooping</b> with only the uplink trusted. Users who renewed got the rogue box’s 192.168.0.x network and gateway, so they could not reach the real LAN.',win:['a','sw','r','i']},
 {id:'duplex',t:'Pings fine, file copies crawl',lvl:'Hard',sym:'Copying files to the server runs at about 2 Mbps on one workstation. Ping replies are instant and other PCs copy at full speed.',
  nodes:[{id:'a',x:50,y:100,kind:'pc',label:'Workstation'},{id:'sw',x:215,y:100,kind:'switch',label:'SW1'},{id:'s',x:380,y:100,kind:'server',label:'File server'}],links:[['a','sw'],['sw','s']],
  cfg:{a:[['NIC setting','auto-negotiate'],['Negotiated','100 Mb/s, half duplex']],sw:[['Fa0/3 (workstation)','speed 100, duplex full (hard-coded)'],['Gi0/1 (server)','auto: 1 Gb/s full']],s:[['Link','1 Gb/s full duplex']]},
  tests:[['ping 10.0.0.50','Reply from 10.0.0.50: time=1ms  (4 of 4)',1],['copy bigfile.iso \\\\fs\\share','Transfer rate: 1.8 Mb/s  (other PCs: ~95 Mb/s)',0],['SW1# show interfaces fa0/3','FastEthernet0/3 is up, line protocol is up\n  Full-duplex, 100Mb/s\n  2153 input errors, 2153 CRC, 1897 runts',0],['Workstation NIC status','Speed 100 Mb/s, half duplex\nLate collisions: 4,212',0]],
  opts:['The file server’s disk is slow','A duplex mismatch: the switch port is forced to full, so the auto-negotiating PC fell back to half','A routing loop','DNS is slow'],ans:1,fault:'sw',
  hint:'Connectivity is fine, so look at Layer 1–2 counters and compare duplex on both ends.',
  fix:'Set Fa0/3 back to <b>speed auto / duplex auto</b> (or hard-code both ends identically). When one side is forced, the other cannot negotiate and falls back to half duplex: the full side logs CRC errors and runts, the half side late collisions.',win:['a','sw','s']}
];
let tsI=0,tsN=null,tsLinks=[];
function tsp(t,c=''){const d=document.createElement('div');d.className='o '+c;d.textContent=t;$('#tsOut').appendChild(d);$('#tsOut').scrollTop=$('#tsOut').scrollHeight}
function tsTabs(){$('#tsTabs').innerHTML=TS.map((s,i)=>`<button class="chip${i===tsI?' on':''}" data-s="${i}">${prog.solved[s.id]?`<span class="ok">${ico('check')}</span>`:''}${i+1}. ${s.t}</button>`).join('')}
function tsRender(){const S=TS[tsI];tsTabs();$('#tsTitle').textContent=S.t;$('#tsLvl').textContent=S.lvl;$('#tsSym').innerHTML=`<b>Symptom:</b> ${S.sym}`;
  tsLinks=S.links.map(l=>{const dn=(S.down||[]).some(d=>d[0]===l[0]&&d[1]===l[1]);return [l[0],l[1],dn?'down':'']});
  tsN=NB.stage($('#tsStage'),S.nodes.map(n=>({...n})),tsLinks);
  S.nodes.forEach(n=>{if(!S.cfg[n.id])return;tsN[n.id].g.addEventListener('click',()=>tsCfg(n.id))});
  $('#tsCfg').innerHTML='<p class="muted" style="font-size:14px;margin:0">Tap a device in the diagram to see its settings.</p>';
  $('#tsTests').innerHTML=S.tests.map((t,i)=>`<button class="chip mono" data-k="${i}">${esc(t[0])}</button>`).join('');
  $('#tsOut').innerHTML='';tsp('Collect clues: tap a test above, or a device in the diagram.','y');
  $('#tsQ').innerHTML=`<h3 style="font-size:17px;margin-bottom:4px">What is the root cause?</h3>${S.opts.map((o,k)=>`<button class="qopt" data-o="${k}">${o}</button>`).join('')}<div id="tsExp"></div>`;
  if(prog.solved[S.id])$('#tsExp').innerHTML=`<div class="cap" style="border-color:var(--green)"><b>Solved before.</b> ${S.fix}</div>`}
function tsCfg(id){const S=TS[tsI],n=S.nodes.find(x=>x.id===id);NB.flash(tsN[id]);$('#tsCfg').innerHTML=`<h3 style="font-size:16px;margin-bottom:6px">${esc(n.label)} settings</h3><table class="kv">${S.cfg[id].map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`}
async function tsWin(S){const svg=$('#tsStage');(S.heal||[]).forEach(([a,b])=>{const l=tsLinks.find(l=>l[0]===a&&l[1]===b);if(l&&l.el)l.el.setAttribute('class','lk')});NB.flash(tsN[S.fault],'hit',1600);NB.fxRing(svg,tsN[S.fault],C.g);
  const alive=()=>NB.curView()==='troubleshoot'&&TS[tsI]===S;for(let k=0;k<S.win.length-1;k++)await NB.movePacket(svg,tsN[S.win[k]],tsN[S.win[k+1]],{color:C.g,dur:500,alive});if(alive())NB.fxRing(svg,tsN[S.win[S.win.length-1]],C.g)}
function tsInit(){tsI=Math.min(store.get('ts',0),TS.length-1);tsRender();
  $('#tsTabs').onclick=e=>{const b=e.target.closest('[data-s]');if(b){tsI=+b.dataset.s;store.set('ts',tsI);tsRender()}};
  $('#tsTests').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const t=TS[tsI].tests[+b.dataset.k];tsp('> '+t[0],'p');tsp(t[1],t[2]?'':'e')};
  $('#tsQ').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const S=TS[tsI],k=+b.dataset.o;
    if(k===S.ans){$$('#tsQ .qopt').forEach(o=>o.disabled=true);b.classList.add('ok');$('#tsExp').innerHTML=`<div class="cap" style="border-color:var(--green)"><b>Correct, fault found.</b> ${S.fix}</div>${tsI<TS.length-1?`<button class="btn pri" id="tsNext" style="margin-top:12px">Next scenario ${ico('arrow')}</button>`:''}`;
      if(!prog.solved[S.id]){prog.solved[S.id]=1;refresh();tsTabs()}tsWin(S)}
    else{b.classList.add('no');b.disabled=true;$('#tsExp').innerHTML=`<div class="cap" style="border-color:var(--red)"><b>Not quite.</b> Hint: ${S.hint}</div>`}};
  $('#tsQ').addEventListener('click',e=>{if(e.target.closest('#tsNext')){tsI++;store.set('ts',tsI);tsRender();$('#tsTitle').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}})}

/* ================= flashcards ================= */
let fcTopic='all',fcCur=-1,fcBusy=false;
function fcPool(){return FC.map((c,i)=>i).filter(i=>fcTopic==='all'||FC[i][2]===fcTopic)}
function fcPick(){const pool=fcPool();if(!pool.length)return -1;let tot=0;const w=pool.map(i=>{const x=(i===fcCur&&pool.length>1)?0:2**(5-Math.min(prog.fc[i]||0,5));tot+=x;return x});
  let r=Math.random()*tot;for(let k=0;k<pool.length;k++){r-=w[k];if(r<=0&&w[k]>0)return pool[k]}return pool.find(i=>i!==fcCur)??pool[0]}
async function fcShow(){const card=$('#fcCard');if(card.classList.contains('flip')){card.classList.remove('flip');await sleep(RM?0:260)}
  fcCur=fcPick();if(fcCur<0)return;const c=FC[fcCur],b=prog.fc[fcCur]||0;
  $('#fcFront').innerHTML=`<small>${topicName(c[2])} · ${b?'box '+b:'new'}</small><b>${c[0]}</b><span class="muted" style="font-size:14px">Tap to flip</span>`;
  $('#fcBack').innerHTML=`<small>${esc(c[0])}</small><div>${c[1]}</div>`;card.setAttribute('aria-label','Flashcard: '+c[0]+'. Tap to flip.');fcStats()}
function fcStats(){const pool=fcPool(),cnt=[0,0,0,0,0,0];pool.forEach(i=>cnt[Math.min(prog.fc[i]||0,5)]++);const mx=Math.max(1,...cnt);
  $('#fcBoxes').innerHTML=cnt.map((n,k)=>`<div><b>${n}</b><i style="height:${n/mx*100}%"></i><span>${k?'Box '+k:'New'}</span></div>`).join('');
  const m=pool.filter(i=>(prog.fc[i]||0)>=4).length;$('#fcSum').innerHTML=`<b>${m}</b> of ${pool.length} cards mastered (box 4 or higher) in ${fcTopic==='all'?'all topics':topicName(fcTopic)}.`}
function fcGrade(good){if(fcCur<0||fcBusy)return;fcBusy=true;const b=prog.fc[fcCur]||0;prog.fc[fcCur]=good?Math.min(5,Math.max(1,b)+1):1;refresh();fcShow().finally(()=>fcBusy=false)}
function fcInit(){const tps=topics.filter(([k])=>k==='all'||FC.some(c=>c[2]===k));
  $('#fcTopics').innerHTML=tps.map(([k,n])=>`<button class="chip${k===fcTopic?' on':''}" data-t="${k}">${n}</button>`).join('');
  $('#fcTopics').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;fcTopic=b.dataset.t;$$('#fcTopics .chip').forEach(c=>c.classList.toggle('on',c===b));fcCur=-1;fcShow()};
  $('#fcCard').onclick=()=>$('#fcCard').classList.toggle('flip');
  $('#fcAgain').onclick=()=>fcGrade(false);$('#fcGood').onclick=()=>fcGrade(true);
  addEventListener('keydown',e=>{if(NB.curView()!=='flashcards'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||!$('#helpModal').hidden)return;
    if(e.key===' '&&document.activeElement!==$('#fcCard')){e.preventDefault();$('#fcCard').classList.toggle('flip')}else if(e.key==='1')fcGrade(false);else if(e.key==='2')fcGrade(true)});
  fcShow()}


/* ================= subnet drill (90-second speed rounds) ================= */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const DRM=[['sub','Subnetting','Network, broadcast, host range, host counts and block sizes.'],['bin','Binary & hex','Convert octets between decimal, binary and hex.'],['mask','Masks & prefixes','Prefix ↔ subnet mask ↔ wildcard, and sizing a subnet for N hosts.']];
const DRL=[['e','Easy'],['m','Medium'],['h','Hard']];
let drMode='sub',drLvl='e',dr=null;
function drIp(l){if(l==='e')return ip2n(`192.168.${ri(0,255)}.${ri(1,254)}`);if(l==='m')return ip2n(pick([`10.${ri(0,255)}.${ri(0,255)}.${ri(0,255)}`,`172.${ri(16,31)}.${ri(0,255)}.${ri(0,255)}`]));let a;do{a=ri(1,223)}while(a===127);return ip2n(`${a}.${ri(0,255)}.${ri(0,255)}.${ri(0,255)}`)}
function drGen(){const l=drLvl;
  if(drMode==='sub'){const c=l==='e'?ri(24,30):l==='m'?ri(16,30):ri(8,30),ip=drIp(l),m=maskOf(c),net=(ip&m)>>>0,bc=(net|(~m>>>0))>>>0,size=2**(32-c),s=`<span class="mono">${n2ip(ip)}/${c}</span>`;
    const why=`Block size ${size.toLocaleString()}: network ${n2ip(net)}, broadcast ${n2ip(bc)}.`;const kinds=['net','bc','first','last','hosts'];if(l!=='e')kinds.push('block');if(l==='h')kinds.push('count');const k=pick(kinds);
    if(k==='net')return {q:`Network address of ${s}?`,t:'ip',a:net,why};
    if(k==='bc')return {q:`Broadcast address of ${s}?`,t:'ip',a:bc,why};
    if(k==='first')return {q:`First usable host in ${s}?`,t:'ip',a:net+1,why};
    if(k==='last')return {q:`Last usable host in ${s}?`,t:'ip',a:bc-1,why};
    if(k==='hosts')return {q:`How many usable hosts in a <span class="mono">/${c}</span>?`,t:'num',a:hostsOf(c),why:`2^${32-c} − 2 = ${hostsOf(c).toLocaleString()}.`};
    if(k==='block')return {q:`How many addresses (block size) in a <span class="mono">/${c}</span>?`,t:'num',a:size,why:`2^(32 − ${c}) = ${size.toLocaleString()}.`};
    const c1=ri(8,24),c2=c1+ri(1,6);return {q:`How many <span class="mono">/${c2}</span> subnets fit in one <span class="mono">/${c1}</span>?`,t:'num',a:2**(c2-c1),why:`2^(${c2} − ${c1}) = ${2**(c2-c1)}.`}}
  if(drMode==='bin'){const v=l==='e'?pick([0,128,192,224,240,248,252,254,255,1,2,4,8,16,32,64]):ri(0,255),b=v.toString(2).padStart(8,'0'),h=v.toString(16).toUpperCase().padStart(2,'0');
    const why=`${v} = ${b} = 0x${h}.`;const kinds=l==='e'?['d2b']:l==='m'?['d2b','b2d']:['d2b','b2d','d2h','h2d'];const k=pick(kinds);
    if(k==='d2b')return {q:`Write <b>${v}</b> as 8-bit binary.`,t:'bin',a:v,why};
    if(k==='b2d')return {q:`Convert <span class="mono">${b}</span> to decimal.`,t:'num',a:v,why};
    if(k==='d2h')return {q:`Write <b>${v}</b> in hexadecimal.`,t:'hex',a:v,why};
    return {q:`Convert hex <span class="mono">0x${h}</span> to decimal.`,t:'num',a:v,why}}
  const c=l==='e'?ri(24,30):l==='m'?ri(16,30):ri(8,30),m=maskOf(c),w=(~m)>>>0,why=`/${c} = ${n2ip(m)} = wildcard ${n2ip(w)}.`;
  const kinds=l==='e'?['p2m','m2p']:l==='m'?['p2m','m2p','p2w','w2p']:['p2m','m2p','p2w','w2p','need'];const k=pick(kinds);
  if(k==='p2m')return {q:`Subnet mask for <span class="mono">/${c}</span>?`,t:'ip',a:m,why};
  if(k==='m2p')return {q:`Prefix length of mask <span class="mono">${n2ip(m)}</span>?`,t:'pfx',a:c,why};
  if(k==='p2w')return {q:`Wildcard mask for <span class="mono">/${c}</span>?`,t:'ip',a:w,why};
  if(k==='w2p')return {q:`Prefix length of wildcard <span class="mono">${n2ip(w)}</span>?`,t:'pfx',a:c,why};
  const N=ri(3,60000),p=32-Math.ceil(Math.log2(N+2));return {q:`Smallest prefix that holds <b>${N.toLocaleString()}</b> hosts?`,t:'pfx',a:p,why:`/${p} gives ${hostsOf(p).toLocaleString()} usable hosts; /${p+1} gives only ${hostsOf(p+1).toLocaleString()}.`}}
function drCheck(Q,raw){const s=raw.trim().toLowerCase();if(!s)return false;
  if(Q.t==='ip')return ip2n(s)===Q.a;
  if(Q.t==='num')return /^[\d,\s]+$/.test(s)&&+s.replace(/[,\s]/g,'')===Q.a;
  if(Q.t==='pfx')return /^\/?\d{1,2}$/.test(s)&&+s.replace('/','')===Q.a;
  if(Q.t==='bin'){const b=s.replace(/[\s.]/g,'');return /^[01]{1,8}$/.test(b)&&parseInt(b,2)===Q.a}
  if(Q.t==='hex'){const h=s.replace(/^0x/,'');return /^[0-9a-f]{1,2}$/.test(h)&&parseInt(h,16)===Q.a}return false}
const drShow=Q=>Q.t==='ip'?n2ip(Q.a):Q.t==='pfx'?'/'+Q.a:Q.t==='bin'?Q.a.toString(2).padStart(8,'0'):Q.t==='hex'?Q.a.toString(16).toUpperCase().padStart(2,'0'):Q.a.toLocaleString();
const drPh={ip:'e.g. 10.0.0.0',num:'a number',pfx:'e.g. /24',bin:'8 bits, e.g. 11000000',hex:'e.g. C0'};
function drTabs(){$('#drMode').innerHTML=DRM.map(([k,n])=>`<button class="chip${k===drMode?' on':''}" data-m="${k}">${n}</button>`).join('');$('#drLvl').innerHTML=DRL.map(([k,n])=>`<button class="chip${k===drLvl?' on':''}" data-v="${k}">${n}</button>`).join('');drBest()}
function drBest(){$('#drBest').innerHTML=`<table><thead><tr><th>Mode</th>${DRL.map(l=>`<th class="num">${l[1]}</th>`).join('')}</tr></thead><tbody>${DRM.map(([k,n])=>`<tr><td>${n}</td>${DRL.map(([l])=>{const v=prog.drill[k+'-'+l]||0;return `<td class="num mono"${k===drMode&&l===drLvl?' style="color:var(--blue);font-weight:600"':''}>${v||'–'}</td>`}).join('')}</tr>`).join('')}</tbody></table>`}
function drIdle(){const M=DRM.find(x=>x[0]===drMode),L=DRL.find(x=>x[0]===drLvl);$('#drBox').innerHTML=`<h3>${M[1]} · ${L[1]}</h3><p class="muted">${M[2]}</p><ul class="clean" style="font-size:15px"><li>90 seconds. Type each answer and press Enter.</li><li>10 points per correct answer, plus up to 10 bonus for a streak.</li><li>Skip if stuck: the answer and the working are shown.</li></ul><button class="btn pri" id="drStart" style="margin-top:8px">${ico('play')}Start round</button>`}
function drStart(){if(dr)clearInterval(dr.timer);dr={score:0,streak:0,right:0,wrong:0,end:performance.now()+90000};
  $('#drBox').innerHTML=`<div class="row" style="justify-content:space-between"><span class="badge" id="drScore">Score 0</span><span class="muted" id="drStreak" style="font-size:14px"></span><b id="drTime" class="mono" style="font-size:20px">90s</b></div><div class="qbar"><i id="drBar" style="width:100%"></i></div>
   <p class="drq" id="drQ"></p><div class="row"><input id="drIn" class="inp mono" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 200px;width:auto;font-size:18px" aria-label="Your answer"><button class="btn pri" id="drGo">Check</button><button class="btn" id="drSkip">Skip</button></div><div class="cap" id="drFb" aria-live="polite">Type the answer and press Enter.</div>`;
  drNext();dr.timer=setInterval(drTick,200);$('#drIn').focus()}
function drNext(){dr.Q=drGen();$('#drQ').innerHTML=dr.Q.q;const i=$('#drIn');i.value='';i.placeholder=drPh[dr.Q.t]}
function drAnswer(skip){if(!dr||!dr.Q)return;const v=$('#drIn').value;if(!skip&&!v.trim())return;const ok=!skip&&drCheck(dr.Q,v);
  if(ok){dr.streak++;dr.right++;const pts=10+Math.min(dr.streak-1,5)*2;dr.score+=pts;$('#drFb').innerHTML=`<b style="color:var(--green)">Correct, +${pts}.</b> <span class="mono">${drShow(dr.Q)}</span>`}
  else{dr.streak=0;dr.wrong++;$('#drFb').innerHTML=`<b style="color:var(--red)">${skip?'Skipped.':'Not quite.'}</b> Answer: <b class="mono">${drShow(dr.Q)}</b>. ${dr.Q.why}`}
  $('#drScore').textContent='Score '+dr.score;$('#drStreak').textContent=dr.streak>1?`Streak ${dr.streak}`:'';drNext();$('#drIn').focus()}
function drTick(){if(!dr)return;const left=Math.max(0,dr.end-performance.now());$('#drTime').textContent=Math.ceil(left/1000)+'s';$('#drTime').style.color=left<10000?'var(--red)':'';$('#drBar').style.width=left/900+'%';if(left<=0)drFinish()}
function drFinish(){clearInterval(dr.timer);const k=drMode+'-'+drLvl,prev=prog.drill[k]||0,d=dr;dr=null;prog.drill[k]=Math.max(prev,d.score);refresh();const tot=d.right+d.wrong;
  $('#drBox').innerHTML=`<div style="text-align:center"><span class="badge">Time!</span><p style="font:700 56px var(--fh);margin:10px 0 0">${d.score}</p><p class="muted">points · ${d.right} right, ${d.wrong} wrong${tot?` · ${Math.round(d.right/tot*100)}% accuracy`:''}</p>
   <p style="font-weight:600;color:${d.score>prev?'var(--green)':'var(--muted)'}">${d.score>prev?(prev?`New best! Previous ${prev}.`:'First score recorded.'):`Best so far: ${prev}.`}</p><button class="btn pri" id="drStart">${ico('reset')}Play again</button></div>`;drBest()}
function drInit(){drTabs();drIdle();
  $('#drMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;drMode=b.dataset.m;if(dr){clearInterval(dr.timer);dr=null}drTabs();drIdle()};
  $('#drLvl').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;drLvl=b.dataset.v;if(dr){clearInterval(dr.timer);dr=null}drTabs();drIdle()};
  $('#drBox').addEventListener('click',e=>{if(e.target.closest('#drStart'))drStart();else if(e.target.closest('#drGo'))drAnswer(false);else if(e.target.closest('#drSkip'))drAnswer(true)});
  $('#drBox').addEventListener('keydown',e=>{if(e.target.id==='drIn'&&e.key==='Enter'){e.preventDefault();drAnswer(false)}});
  NB.onLeave.drill=()=>{if(dr){clearInterval(dr.timer);dr=null;drIdle()}}}

/* ================= mock exam ================= */
let ex=null;
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
function exIntro(){const best=prog.exam||0;$('#exBox').innerHTML=`<h3>Choose a length</h3><p class="muted">Questions are drawn from all ${NB.QZ.length} in the bank and spread across every topic. You can go back, change answers and flag questions before you submit.</p>
  <div class="row" style="margin-top:12px">${[[20,20],[40,40],[60,60]].map(([n,m],i)=>`<button class="btn${i===0?' pri':''}" data-n="${n}" data-min="${m}">${ico('clock')}${n} questions · ${m} min</button>`).join('')}</div>
  <p class="muted" style="font-size:14px;margin-top:12px">Pass mark in Net Bible: <b>80%</b>.${best?` Your best: <b>${best}%</b>.`:''} Real exams vary: CCNA and Network+ use scaled scores.</p>`}
function exStart(n,min){const by={};NB.QZ.forEach(q=>{(by[q[4]]=by[q[4]]||[]).push(q)});Object.values(by).forEach(a=>a.sort(()=>Math.random()-.5));const keys=Object.keys(by).sort(()=>Math.random()-.5),N=Math.min(n,NB.QZ.length),qs=[];
  while(qs.length<N)for(const k of keys){if(by[k].length&&qs.length<N)qs.push(by[k].pop())}
  qs.sort(()=>Math.random()-.5);if(ex)clearInterval(ex.t);ex={qs,ans:qs.map(()=>-1),flag:qs.map(()=>false),i:0,start:Date.now(),end:Date.now()+min*60000};ex.t=setInterval(exTick,1000);exRender()}
function exRender(){const q=ex.qs[ex.i],L=ex.qs.length,done=ex.ans.filter(a=>a>=0).length;
  $('#exBox').innerHTML=`<div class="row" style="justify-content:space-between"><span class="badge">Question ${ex.i+1} of ${L}</span><span class="muted" style="font-size:14px">${done} answered${ex.flag.some(Boolean)?` · ${ex.flag.filter(Boolean).length} flagged`:''}</span><b class="mono" id="exTime" style="font-size:20px"></b></div><div class="qbar"><i style="width:${done/L*100}%"></i></div>
   <p class="muted" style="font-size:13px;margin:0">${topicName(q[4])}</p><h3 style="font-size:21px;margin:4px 0 6px">${q[0]}</h3>${q[1].map((o,k)=>`<button class="qopt${ex.ans[ex.i]===k?' sel':''}" data-k="${k}" aria-pressed="${ex.ans[ex.i]===k}">${o}</button>`).join('')}
   <div class="row" style="margin-top:10px"><button class="btn sm" id="exPrev"${ex.i===0?' disabled':''}>Back</button><button class="btn sm${ex.flag[ex.i]?' on':''}" id="exFlag">${ex.flag[ex.i]?'Flagged':'Flag for review'}</button><button class="btn sm pri" id="exNext"${ex.i===L-1?' disabled':''}>Next ${ico('arrow')}</button><button class="btn sm acc" id="exSubmit" style="margin-left:auto">Submit exam</button></div>
   <div class="expal" aria-label="Jump to question">${ex.qs.map((_,j)=>`<button class="${ex.ans[j]>=0?'ans':''}${ex.flag[j]?' flag':''}${j===ex.i?' cur':''}" data-j="${j}" aria-label="Question ${j+1}">${j+1}</button>`).join('')}</div>`;exTick()}
function exTick(){if(!ex)return;const left=ex.end-Date.now(),t=$('#exTime');if(t){t.textContent=mmss(left);t.style.color=left<60000?'var(--red)':''}if(left<=0)exFinish(true)}
function exFinish(timeUp){clearInterval(ex.t);const E=ex;ex=null;const L=E.qs.length;let right=0;const per={};
  E.qs.forEach((q,j)=>{const t=q[4];per[t]=per[t]||[0,0];per[t][1]++;if(E.ans[j]===q[2]){right++;per[t][0]++}});
  const pct=Math.round(right/L*100),pass=pct>=80;prog.exam=Math.max(prog.exam||0,pct);refresh();
  const weak=Object.entries(per).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];const missed=E.qs.map((q,j)=>[q,E.ans[j]]).filter(([q,a])=>a!==q[2]);
  $('#exBox').innerHTML=`<div class="row" style="gap:18px;align-items:center"><div style="text-align:center"><p style="font:700 60px var(--fh);margin:0;color:${pass?'var(--green)':'var(--red)'}">${pct}%</p><span class="badge" style="background:${pass?'color-mix(in srgb,var(--green) 18%,transparent)':'color-mix(in srgb,var(--red) 15%,transparent)'};color:${pass?'var(--green)':'var(--red)'}">${pass?'PASS':'NOT YET'}</span></div>
    <div style="flex:1 1 220px"><h3>${right} of ${L} correct</h3><p class="muted">${timeUp?'Time ran out. ':''}Time used ${mmss(Math.min(Date.now(),E.end)-E.start)}. ${pass?'Exam-ready on this bank. Try a longer exam next.':`Focus next on <b>${topicName(weak[0])}</b>.`}</p>
    <div class="row"><button class="btn pri" id="exAgain">${ico('reset')}New exam</button>${weak?`<button class="btn" data-weak="${weak[0]}">${ico('quiz')}Practise ${topicName(weak[0])}</button>`:''}</div></div></div>
   <h3 style="font-size:17px;margin:18px 0 6px">By topic</h3>${Object.entries(per).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([t,[r,n]])=>{const v=Math.round(r/n*100);return `<div class="qrow"><span>${topicName(t)}</span><div class="pbar"><i style="width:${v}%;background:${v>=80?'var(--green)':v>=50?'var(--orange)':'var(--red)'}"></i></div><b>${r}/${n}</b></div>`}).join('')}
   ${missed.length?`<h3 style="font-size:17px;margin:18px 0 6px">Review your misses (${missed.length})</h3>${missed.map(([q,a])=>`<div class="cap" style="border-color:var(--red);margin-top:8px"><b>${q[0]}</b><br><span class="muted">Your answer:</span> ${a>=0?q[1][a]:'<i>none</i>'} · <span class="muted">Correct:</span> <b>${q[1][q[2]]}</b><br><span style="font-size:14px">${q[3]}</span></div>`).join('')}`:'<p style="color:var(--green);font-weight:600;margin-top:14px">Perfect score: nothing to review.</p>'}`}
function exInit(){exIntro();
  $('#exBox').addEventListener('click',e=>{const t=e.target;let b;
    if((b=t.closest('[data-n]')))return exStart(+b.dataset.n,+b.dataset.min);
    if(t.closest('#exAgain'))return exIntro();
    if((b=t.closest('[data-weak]'))){NB.showView('quiz');NB.quizTopic(b.dataset.weak);return}
    if(!ex)return;
    if((b=t.closest('.qopt[data-k]'))){ex.ans[ex.i]=+b.dataset.k;return exRender()}
    if((b=t.closest('[data-j]'))){ex.i=+b.dataset.j;return exRender()}
    if(t.closest('#exPrev')&&ex.i>0){ex.i--;return exRender()}
    if(t.closest('#exNext')&&ex.i<ex.qs.length-1){ex.i++;return exRender()}
    if(t.closest('#exFlag')){ex.flag[ex.i]=!ex.flag[ex.i];return exRender()}
    if(t.closest('#exSubmit')){const un=ex.ans.filter(a=>a<0).length;if(un&&!confirm(`${un} question${un>1?'s are':' is'} unanswered. Submit anyway?`))return;exFinish(false)}})}

/* ================= troubleshooting methodology (ordering exercise) ================= */
const TM=[['Identify the problem','Gather information, question users, identify symptoms, ask what changed, duplicate the problem, tackle one problem at a time.'],
 ['Establish a theory of probable cause','Question the obvious. Work top-down, bottom-up or divide and conquer through the OSI layers.'],
 ['Test the theory to determine the cause','If confirmed, plan the fix. If not, form a new theory or escalate.'],
 ['Establish a plan of action','Plan the fix and its possible effects on users and other systems.'],
 ['Implement the solution or escalate','Make the change in an approved window, or hand it to the right team.'],
 ['Verify full system functionality','Confirm users are working again and add preventive measures if needed.'],
 ['Document findings, actions, outcomes and lessons learned','So the next person solves it faster.']];
let tmDone=0,tmOrder=[];
function tmRender(){$('#tmDone').innerHTML=TM.slice(0,tmDone).map(([s,d])=>`<li class="done"><div><b style="font-family:inherit;font-size:15px">${s}</b><span>${d}</span></div></li>`).join('');
  $('#tmPool').innerHTML=tmDone>=TM.length?`<p style="color:var(--green);font-weight:600;margin:0">All seven steps in order. That is the method CompTIA Network+ expects.</p><button class="btn sm" id="tmReset">${ico('reset')}Shuffle again</button>`:tmOrder.filter(i=>i>=tmDone).map(i=>`<button class="btn sm" data-tm="${i}">${TM[i][0]}</button>`).join('')}
function tmInit(){const sh=()=>{tmDone=0;tmOrder=TM.map((_,i)=>i).sort(()=>Math.random()-.5);tmRender()};sh();
  $('#tmBox').addEventListener('click',e=>{if(e.target.closest('#tmReset'))return sh();const b=e.target.closest('[data-tm]');if(!b)return;
    if(+b.dataset.tm===tmDone){tmDone++;tmRender();if(tmDone>=TM.length&&!prog.chal.tm){prog.chal.tm=1;refresh()}}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('#tmHint').textContent=`Not yet. Step ${tmDone+1} comes before “${TM[+b.dataset.tm][0]}”.`}})}


/* ================= packet capture lab (Wireshark-style) ================= */
const CAPS=(()=>{const L='192.168.1.10',G='192.168.1.1',DN='1.1.1.1',S='198.51.100.80',LM='3c:22:fb:9a:10:4e',GM='00:a1:b2:00:00:01',BC='ff:ff:ff:ff:ff:ff';
  const P=[];let t=0;const add=o=>{t+=o.dt||0.012;P.push({ttl:o.src===L||o.src==='0.0.0.0'?64:o.src===G?64:57,...o,no:P.length+1,time:t.toFixed(3)})};
  const out=(o)=>({src:L,smac:LM,dmac:GM,...o}),inn=(o)=>({dst:L,smac:GM,dmac:LM,...o});
  const tcp=(dir,o)=>add({l4:'tcp',proto:'TCP',tl:0,...(dir?out(o):inn(o))});
  add({proto:'DHCP',src:'0.0.0.0',dst:'255.255.255.255',smac:LM,dmac:BC,l4:'udp',sp:68,dp:67,len:342,dhcp:1,info:'DHCP Discover - Transaction ID 0x3e1f0a2c',dt:0});
  add({proto:'DHCP',src:G,dst:'255.255.255.255',smac:GM,dmac:BC,l4:'udp',sp:67,dp:68,len:342,dhcp:2,info:'DHCP Offer - Your IP 192.168.1.10'});
  add({proto:'DHCP',src:'0.0.0.0',dst:'255.255.255.255',smac:LM,dmac:BC,l4:'udp',sp:68,dp:67,len:350,dhcp:3,info:'DHCP Request - Requested IP 192.168.1.10'});
  add({proto:'DHCP',src:G,dst:'255.255.255.255',smac:GM,dmac:BC,l4:'udp',sp:67,dp:68,len:342,dhcp:5,info:'DHCP ACK - 192.168.1.10, lease 24 h, gateway 192.168.1.1'});
  add({proto:'ARP',smac:LM,dmac:BC,len:42,arp:{op:1,spa:L,tpa:G},info:'Who has 192.168.1.1? Tell 192.168.1.10',dt:.2});
  add({proto:'ARP',smac:GM,dmac:LM,len:60,arp:{op:2,spa:G,tpa:L},info:'192.168.1.1 is at 00:a1:b2:00:00:01'});
  add(out({proto:'DNS',dst:DN,l4:'udp',sp:53412,dp:53,len:74,dns:{q:'shop.example',t:'A',id:'0x1a2b'},info:'Standard query 0x1a2b A shop.example',dt:.1}));
  add(inn({proto:'DNS',src:DN,l4:'udp',sp:53,dp:53412,len:90,dns:{q:'shop.example',t:'A',id:'0x1a2b',r:1,a:S},info:'Standard query response 0x1a2b A shop.example A 198.51.100.80',dt:.018}));
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['syn'],len:66,info:'51000 → 443 [SYN] Seq=0 Win=64240 Len=0 MSS=1460'});
  tcp(0,{src:S,sp:443,dp:51000,stream:0,fl:['syn','ack'],len:66,info:'443 → 51000 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0 MSS=1460',dt:.024});
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['ack'],len:54,info:'51000 → 443 [ACK] Seq=1 Ack=1 Win=64240 Len=0'});
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['psh','ack'],proto:'TLSv1.3',tl:517,len:571,tls:{hs:1,sni:'shop.example'},info:'Client Hello (SNI=shop.example)'});
  tcp(0,{src:S,sp:443,dp:51000,stream:0,fl:['psh','ack'],proto:'TLSv1.3',tl:1400,len:1454,tls:{hs:2},info:'Server Hello, Change Cipher Spec, Application Data',dt:.026});
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['psh','ack'],proto:'TLSv1.3',tl:583,len:637,tls:{},info:'Change Cipher Spec, Application Data'});
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['psh','ack'],tl:583,len:637,retrans:1,tls:{},info:'[TCP Retransmission] 51000 → 443 [PSH, ACK] Seq=518 Ack=1401 Len=583',dt:.3});
  tcp(0,{src:S,sp:443,dp:51000,stream:0,fl:['psh','ack'],proto:'TLSv1.3',tl:1380,len:1434,tls:{},info:'Application Data, Application Data',dt:.03});
  tcp(1,{dst:S,sp:51000,dp:443,stream:0,fl:['ack'],len:54,info:'51000 → 443 [ACK] Seq=1101 Ack=2781 Win=64240 Len=0'});
  add(out({proto:'ICMP',dst:'8.8.8.8',len:98,icmp:8,info:'Echo (ping) request  id=0x0001, seq=1/256, ttl=64',dt:.8}));
  add(inn({proto:'ICMP',src:'8.8.8.8',len:98,icmp:0,ttl:117,info:'Echo (ping) reply    id=0x0001, seq=1/256, ttl=117',dt:.014}));
  tcp(1,{dst:S,sp:51002,dp:8080,stream:1,fl:['syn'],len:66,info:'51002 → 8080 [SYN] Seq=0 Win=64240 Len=0 MSS=1460',dt:.5});
  tcp(0,{src:S,sp:8080,dp:51002,stream:1,fl:['rst','ack'],len:54,info:'8080 → 51002 [RST, ACK] Seq=1 Ack=1 Win=0 Len=0',dt:.023});
  tcp(1,{dst:S,sp:51004,dp:80,stream:2,fl:['syn'],len:66,info:'51004 → 80 [SYN] Seq=0 Win=64240 Len=0 MSS=1460',dt:.4});
  tcp(0,{src:S,sp:80,dp:51004,stream:2,fl:['syn','ack'],len:66,info:'80 → 51004 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0',dt:.023});
  tcp(1,{dst:S,sp:51004,dp:80,stream:2,fl:['ack'],len:54,info:'51004 → 80 [ACK] Seq=1 Ack=1 Win=64240 Len=0'});
  tcp(1,{dst:S,sp:51004,dp:80,stream:2,fl:['psh','ack'],proto:'HTTP',tl:78,len:132,http:{m:'GET',u:'/status',h:'shop.example'},info:'GET /status HTTP/1.1'});
  tcp(0,{src:S,sp:80,dp:51004,stream:2,fl:['psh','ack'],proto:'HTTP',tl:160,len:214,http:{c:301,loc:'https://shop.example/status'},info:'HTTP/1.1 301 Moved Permanently',dt:.025});
  tcp(1,{dst:S,sp:51004,dp:80,stream:2,fl:['fin','ack'],len:54,info:'51004 → 80 [FIN, ACK] Seq=79 Ack=161 Win=64240 Len=0'});
  tcp(0,{src:S,sp:80,dp:51004,stream:2,fl:['fin','ack'],len:54,info:'80 → 51004 [FIN, ACK] Seq=161 Ack=80 Win=65535 Len=0',dt:.022});
  tcp(1,{dst:S,sp:51004,dp:80,stream:2,fl:['ack'],len:54,info:'51004 → 80 [ACK] Seq=80 Ack=162 Win=64240 Len=0'});
  add(out({proto:'DNS',dst:DN,l4:'udp',sp:53419,dp:53,len:74,dns:{q:'shop.example',t:'AAAA',id:'0x5c7d'},info:'Standard query 0x5c7d AAAA shop.example',dt:.6}));
  add(inn({proto:'DNS',src:DN,l4:'udp',sp:53,dp:53419,len:102,dns:{q:'shop.example',t:'AAAA',id:'0x5c7d',r:1,aaaa:'2001:db8::80'},info:'Standard query response 0x5c7d AAAA shop.example AAAA 2001:db8::80',dt:.017}));
  return P})();
const DHCPT={1:'Discover',2:'Offer',3:'Request',5:'ACK'};
function capFields(p){const f={frame:1,'frame.number':p.no,'frame.len':p.len,'frame.time_relative':+p.time,eth:1,'eth.src':p.smac,'eth.dst':p.dmac,'eth.addr':[p.smac,p.dmac]};
  if(p.arp){f.arp=1;f['arp.opcode']=p.arp.op;f['arp.src.proto_ipv4']=p.arp.spa;f['arp.dst.proto_ipv4']=p.arp.tpa}
  else{f.ip=1;f['ip.src']=p.src;f['ip.dst']=p.dst;f['ip.addr']=[p.src,p.dst];f['ip.ttl']=p.ttl}
  if(p.l4==='tcp'){f.tcp=1;f['tcp.srcport']=p.sp;f['tcp.dstport']=p.dp;f['tcp.port']=[p.sp,p.dp];f['tcp.stream']=p.stream;f['tcp.len']=p.tl;
    for(const [k,n] of [['syn','syn'],['ack','ack'],['fin','fin'],['rst','reset'],['psh','push']])f['tcp.flags.'+n]=p.fl.includes(k)?1:0;if(p.retrans){f['tcp.analysis.retransmission']=1;f['tcp.analysis.flags']=1}}
  if(p.l4==='udp'){f.udp=1;f['udp.srcport']=p.sp;f['udp.dstport']=p.dp;f['udp.port']=[p.sp,p.dp]}
  if(p.icmp!==undefined){f.icmp=1;f['icmp.type']=p.icmp}
  if(p.dns){f.dns=1;f['dns.qry.name']=p.dns.q;f['dns.qry.type']=p.dns.t==='A'?1:28;f['dns.flags.response']=p.dns.r?1:0;f['dns.id']=p.dns.id;if(p.dns.a)f['dns.a']=p.dns.a;if(p.dns.aaaa)f['dns.aaaa']=p.dns.aaaa}
  if(p.dhcp){f.dhcp=1;f.bootp=1;f['dhcp.option.dhcp']=p.dhcp}
  if(p.tls){f.tls=1;f.ssl=1;if(p.tls.hs){f['tls.handshake']=1;f['tls.handshake.type']=p.tls.hs}if(p.tls.sni)f['tls.handshake.extensions_server_name']=p.tls.sni}
  if(p.http){f.http=1;if(p.http.m){f['http.request']=1;f['http.request.method']=p.http.m;f['http.request.uri']=p.http.u;f['http.host']=p.http.h}else{f['http.response']=1;f['http.response.code']=p.http.c}}
  return f}
const CAPF=CAPS.map(capFields);
const CAP_KNOWN=new Set(CAPF.flatMap(f=>Object.keys(f)));
function capCompile(src){src=src.trim();if(!src)return ()=>true;const toks=[];const re=/\s*(\(|\)|&&|\|\||!=|==|>=|<=|>|<|!|"[^"]*"|[A-Za-z0-9_.:\-\/]+)\s*/y;let i=0;
  while(i<src.length){re.lastIndex=i;const m=re.exec(src);if(!m)throw Error(`Unexpected “${src.slice(i,i+10)}”`);toks.push(m[1]);i=re.lastIndex}
  const OPS={'==':'eq',eq:'eq','!=':'ne',ne:'ne','>':'gt',gt:'gt','<':'lt',lt:'lt','>=':'ge',ge:'ge','<=':'le',le:'le',contains:'contains'};let p=0;const peek=()=>(toks[p]||'').toLowerCase(),next=()=>toks[p++];
  const orE=()=>{let a=andE();while(peek()==='||'||peek()==='or'){next();const b=andE(),x=a;a=f=>x(f)||b(f)}return a};
  const andE=()=>{let a=notE();while(peek()==='&&'||peek()==='and'){next();const b=notE(),x=a;a=f=>x(f)&&b(f)}return a};
  const notE=()=>{if(peek()==='!'||peek()==='not'){next();const a=notE();return f=>!a(f)}return prim()};
  const prim=()=>{const t=next();if(t===undefined)throw Error('The filter ends too early.');if(t==='('){const e=orE();if(next()!==')')throw Error('Missing a closing bracket.');return e}
    if(!/^[a-z][a-z0-9_.]*$/i.test(t))throw Error(`“${t}” is not a field name.`);const field=t.toLowerCase();if(!CAP_KNOWN.has(field))throw Error(`“${t}” is not a field this lab knows. Try ip.addr, tcp.port, dns, http.request…`);
    const op=OPS[peek()];if(!op)return f=>f[field]!==undefined;next();const v=next();if(v===undefined)throw Error(`Missing a value after the operator.`);const val=v.replace(/^"|"$/g,'').toLowerCase();
    const cmp=x=>{const xs=String(x).toLowerCase();if(op==='contains')return xs.includes(val);const xn=Number(x),vn=Number(val),num=val!==''&&!isNaN(xn)&&!isNaN(vn);
      if(op==='eq')return num?xn===vn:xs===val;if(op==='ne')return num?xn!==vn:xs!==val;if(!num)return false;return op==='gt'?xn>vn:op==='lt'?xn<vn:op==='ge'?xn>=vn:xn<=vn};
    return f=>{const x=f[field];if(x===undefined)return false;if(Array.isArray(x))return op==='ne'?x.every(cmp):x.some(cmp);return cmp(x)}};
  const e=orE();if(p<toks.length)throw Error(`Unexpected “${toks[p]}”.`);return e}
const CTASK=[
 ['Show only DNS traffic','dns',p=>!!p.dns],
 ['Show how the laptop got its IP address','dhcp',p=>!!p.dhcp],
 ['Show every new connection attempt: SYN set, ACK not set','tcp.flags.syn == 1 && tcp.flags.ack == 0',p=>p.l4==='tcp'&&p.fl.includes('syn')&&!p.fl.includes('ack')],
 ['Find the TCP retransmission','tcp.analysis.retransmission',p=>!!p.retrans],
 ['Find the connection that was refused (a TCP reset)','tcp.flags.reset == 1',p=>p.l4==='tcp'&&p.fl.includes('rst')],
 ['Show all traffic to or from 8.8.8.8','ip.addr == 8.8.8.8',p=>p.src==='8.8.8.8'||p.dst==='8.8.8.8'],
 ['Show ping requests only, not replies','icmp.type == 8',p=>p.icmp===8],
 ['Follow the plain-HTTP conversation (TCP stream 2)','tcp.stream eq 2',p=>p.stream===2&&p.l4==='tcp'],
 ['Show HTTPS packets that carry data (hide empty ACKs)','tcp.port == 443 && tcp.len > 0',p=>p.l4==='tcp'&&(p.sp===443||p.dp===443)&&p.tl>0]];
let capSel=1,capShown=CAPS.map(p=>p.no);
const capCls=p=>p.l4==='tcp'&&p.fl.includes('rst')?'c-rst':p.retrans?'c-bad':p.arp?'c-arp':p.dns?'c-dns':p.dhcp?'c-dhcp':p.icmp!==undefined?'c-icmp':p.http?'c-http':p.tls?'c-tls':p.l4==='tcp'?'c-tcp':'c-udp';
function capRun(){const raw=$('#cfIn').value;let fn;try{fn=capCompile(raw)}catch(e){$('#cfIn').classList.add('cf-bad');$('#cfIn').classList.remove('cf-ok');$('#cfMsg').innerHTML=`<span style="color:var(--red)">${esc(e.message)}</span>`;return}
  $('#cfIn').classList.toggle('cf-ok',!!raw.trim());$('#cfIn').classList.remove('cf-bad');
  const shown=CAPS.filter((p,i)=>fn(CAPF[i]));capShown=shown.map(p=>p.no);store.set('cf',raw);
  $('#cfTable').innerHTML=`<thead><tr><th class="num">No.</th><th class="num">Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th class="num">Length</th><th>Info</th></tr></thead><tbody>${shown.map(p=>`<tr class="${capCls(p)}${p.no===capSel?' sel':''}" data-no="${p.no}" tabindex="0"><td class="num">${p.no}</td><td class="num">${p.time}</td><td>${p.arp?p.smac:p.src}</td><td>${p.arp?(p.dmac===BCAST?'Broadcast':p.dmac):p.dst}</td><td>${p.proto}</td><td class="num">${p.len}</td><td>${esc(p.info)}</td></tr>`).join('')||'<tr><td colspan="7" class="muted">No packets match this filter.</td></tr>'}</tbody>`;
  const solvedNow=[];CTASK.forEach((t,i)=>{const exp=CAPS.filter(t[2]).map(p=>p.no);if(raw.trim()&&exp.length===capShown.length&&exp.every((n,k)=>n===capShown[k])&&!prog.cap[i]){prog.cap[i]=1;solvedNow.push(t[0])}});
  $('#cfMsg').innerHTML=solvedNow.length?`<b style="color:var(--green)">Challenge solved: ${esc(solvedNow.join(' · '))}</b>`:`Displayed: ${shown.length} of ${CAPS.length} packets`;
  if(solvedNow.length){refresh();capTasks()}}
const BCAST='ff:ff:ff:ff:ff:ff';
function capDetail(no){capSel=no;$$('#cfTable tr[data-no]').forEach(r=>r.classList.toggle('sel',+r.dataset.no===no));const p=CAPS[no-1];const L=[];
  L.push([`Frame ${p.no}: ${p.len} bytes on wire`,[['Arrival time','+'+p.time+' s'],['Frame length',p.len+' bytes']]]);
  L.push([`Ethernet II, Src: ${p.smac}, Dst: ${p.dmac}`,[['Destination',p.dmac+(p.dmac===BCAST?' (Broadcast)':'')],['Source',p.smac],['Type',p.arp?'ARP (0x0806)':'IPv4 (0x0800)']]]);
  if(p.arp)L.push([`Address Resolution Protocol (${p.arp.op===1?'request':'reply'})`,[['Opcode',p.arp.op===1?'request (1)':'reply (2)'],['Sender MAC',p.smac],['Sender IP',p.arp.spa],['Target MAC',p.arp.op===1?'00:00:00:00:00:00':p.dmac],['Target IP',p.arp.tpa]]]);
  else L.push([`Internet Protocol Version 4, Src: ${p.src}, Dst: ${p.dst}`,[['Version','4'],['Time to Live',p.ttl],['Protocol',p.l4==='tcp'?'TCP (6)':p.l4==='udp'?'UDP (17)':'ICMP (1)'],['Source address',p.src],['Destination address',p.dst]]]);
  if(p.l4==='tcp'){const fl=['syn','ack','fin','rst','psh'].filter(k=>p.fl.includes(k)).map(k=>k.toUpperCase()).join(', ');L.push([`Transmission Control Protocol, Src Port: ${p.sp}, Dst Port: ${p.dp}`,[['Source port',p.sp],['Destination port',p.dp],['Stream index',p.stream],['Flags',fl],['TCP payload',p.tl+' bytes'],...(p.retrans?[['[Analysis]','This frame is a (suspected) retransmission: the original was not acknowledged in time.']]:[])]])}
  if(p.l4==='udp')L.push([`User Datagram Protocol, Src Port: ${p.sp}, Dst Port: ${p.dp}`,[['Source port',p.sp],['Destination port',p.dp]]]);
  if(p.icmp!==undefined)L.push(['Internet Control Message Protocol',[['Type',p.icmp===8?'8 (Echo (ping) request)':'0 (Echo (ping) reply)'],['Identifier','0x0001'],['Sequence','1']]]);
  if(p.dns)L.push([`Domain Name System (${p.dns.r?'response':'query'})`,[['Transaction ID',p.dns.id],['Query',`${p.dns.q}: type ${p.dns.t}, class IN`],...(p.dns.a?[['Answer',`${p.dns.q}: type A, addr ${p.dns.a}`]]:[]),...(p.dns.aaaa?[['Answer',`${p.dns.q}: type AAAA, addr ${p.dns.aaaa}`]]:[])]]);
  if(p.dhcp)L.push(['Dynamic Host Configuration Protocol',[['Message type',`DHCP ${DHCPT[p.dhcp]} (${p.dhcp})`],['Client MAC',p.smac===BCAST?'':'3c:22:fb:9a:10:4e'],...(p.dhcp===2||p.dhcp===5?[['Your (client) IP','192.168.1.10'],['Router','192.168.1.1'],['DNS server','1.1.1.1'],['Lease time','86400 s (24 h)']]:[])]]);
  if(p.tls)L.push(['Transport Layer Security',p.tls.hs?[['Handshake type',p.tls.hs===1?'Client Hello (1)':'Server Hello (2)'],...(p.tls.sni?[['Server Name (SNI)',p.tls.sni]]:[]),['Note','The server name is visible in the Client Hello; everything after the handshake is encrypted.']]:[['Content','Application Data (encrypted)']]]);
  if(p.http)L.push(['Hypertext Transfer Protocol',p.http.m?[['Request',`${p.http.m} ${p.http.u} HTTP/1.1`],['Host',p.http.h],['Note','Plain HTTP: anyone on the path can read this.']]:[['Response',`HTTP/1.1 ${p.http.c} Moved Permanently`],['Location',p.http.loc]]]);
  $('#cfDetail').innerHTML=`<h3 style="margin-bottom:8px">Packet ${p.no} details</h3>`+L.map(([h,rows],i)=>`<details class="pd"${i>=2?' open':''}><summary>${esc(h)}</summary><table class="kv">${rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></details>`).join('')}
function capTasks(){$('#cfTasks').innerHTML=CTASK.map((t,i)=>`<div class="ctask${prog.cap[i]?' done':''}"><span class="ok">${prog.cap[i]?ico('check'):(i+1)+'.'}</span><span>${t[0]}</span>${prog.cap[i]?`<code>${esc(t[1])}</code>`:`<button class="btn sm" data-hint="${i}">Hint</button>`}</div>`).join('')+`<p class="muted" style="font-size:13px;margin-top:8px">A challenge is solved when your filter shows exactly the right packets.</p>`}
const CHINT=['Protocol names work as filters on their own.','Older captures call it bootp; newer Wireshark uses dhcp.','Combine two flag fields with &&.','Wireshark’s expert analysis fields start with tcp.analysis.','Look at the tcp.flags.* fields.','ip.addr matches source or destination.','Echo request is ICMP type 8.','tcp.stream eq N follows one conversation.','Combine tcp.port with a test on tcp.len.'];
function capInit(){$('#cfIn').value=store.get('cf','');
  $('#cfChips').innerHTML=['dns','tcp','udp','arp','http','tls','icmp','ip.addr == 8.8.8.8','tcp.port == 443','!(arp or dhcp)'].map(c=>`<button class="chip mono" data-f="${esc(c)}">${esc(c)}</button>`).join('');
  let tm=0;$('#cfIn').addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(capRun,250)});$('#cfIn').addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(tm);capRun()}});
  $('#cfApply').onclick=capRun;$('#cfClear').onclick=()=>{$('#cfIn').value='';capRun()};
  $('#cfChips').onclick=e=>{const b=e.target.closest('[data-f]');if(b){$('#cfIn').value=b.dataset.f;capRun()}};
  $('#cfTable').addEventListener('click',e=>{const r=e.target.closest('tr[data-no]');if(r)capDetail(+r.dataset.no)});
  $('#cfTable').addEventListener('keydown',e=>{const r=e.target.closest('tr[data-no]');if(!r)return;let n=null;if(e.key==='Enter')n=r;else if(e.key==='ArrowDown')n=r.nextElementSibling;else if(e.key==='ArrowUp')n=r.previousElementSibling;if(n&&n.dataset.no){e.preventDefault();n.focus();capDetail(+n.dataset.no)}});
  $('#cfTasks').addEventListener('click',e=>{const b=e.target.closest('[data-hint]');if(b){b.outerHTML=`<span class="muted" style="font-size:13px">${CHINT[+b.dataset.hint]}</span>`}});
  capRun();capDetail(1);capTasks()}

/* ================= cabling lab ================= */
const WIRES={wo:['White-orange','#f08a24',1],o:['Orange','#f08a24',0],wg:['White-green','#2e9d4a',1],g:['Green','#2e9d4a',0],bl:['Blue','#2f6fd6',0],wbl:['White-blue','#2f6fd6',1],br:['Brown','#8b5a2b',0],wbr:['White-brown','#8b5a2b',1]};
const STD={B:['wo','o','wg','bl','wbl','g','wbr','br'],A:['wg','g','wo','bl','wbl','o','wbr','br']};
const wireBg=k=>{const [,c,w]=WIRES[k];return w?`linear-gradient(90deg,#fff 0 30%,${c} 30% 70%,#fff 70%)`:c};
let wStd='B',wPins=[],wChecked=false;
function wRender(){$('#wStd').innerHTML=['B','A'].map(s=>`<button class="chip${s===wStd?' on':''}" data-s="${s}">T568${s}</button>`).join('');
  const target=STD[wStd];$('#wPlug').innerHTML=Array.from({length:8},(_,i)=>{const k=wPins[i],st=wChecked&&k?(k===target[i]?' good':' wrong'):'';return `<div class="pin${st}"><span class="wire" style="background:${k?wireBg(k):'transparent'}"></span><b>${i+1}</b><small>${k?WIRES[k][0]:''}</small></div>`}).join('');
  $('#wPal').innerHTML=Object.keys(WIRES).map(k=>`<button class="wbtn" data-w="${k}"${wPins.includes(k)?' disabled':''}><span class="wire" style="background:${wireBg(k)}"></span>${WIRES[k][0]}</button>`).join('');
  const full=wPins.length===8,ok=full&&wPins.every((k,i)=>k===target[i]);
  $('#wMsg').innerHTML=!wPins.length?`Hold the plug clip-down, pins facing you, pin 1 on the left. Tap the wires in order for <b>T568${wStd}</b>.`:!full?`Pin ${wPins.length+1} next.`:!wChecked?'All eight placed. Press <b>Check</b>.':ok?`<b style="color:var(--green)">Perfect T568${wStd} termination.</b> Same standard on both ends makes a straight-through cable.`:`<b style="color:var(--red)">${wPins.filter((k,i)=>k!==target[i]).length} pins are wrong.</b> Red pins need a different wire. Tip: the blue pair always sits in the middle (pins 4 and 5).`}
function wDiag(kind){const svg=$('#wDiag');const map=kind==='straight'?[1,2,3,4,5,6,7,8]:kind==='cross'?[3,6,1,4,5,2,7,8]:[8,7,6,5,4,3,2,1];const L=STD.B;
  let h=`<text x="70" y="18" class="stx" text-anchor="middle">End 1 (T568B)</text><text x="290" y="18" class="stx" text-anchor="middle">End 2 (${kind==='cross'?'T568A':kind==='roll'?'reversed':'T568B'})</text>`;
  for(let i=0;i<8;i++){const y=38+i*24,j=map[i]-1,y2=38+j*24,[,c,w]=WIRES[L[i]];
    h+=`<line x1="96" y1="${y}" x2="264" y2="${y2}" stroke="${c}" stroke-width="3.2"${w?' stroke-dasharray="7 4"':''}/>`;
    h+=`<rect x="52" y="${y-8}" width="40" height="16" rx="4" fill="${c}"${w?` fill-opacity=".35"`:''}/><text x="40" y="${y+4}" class="stx" text-anchor="end">${i+1}</text>`;
    h+=`<rect x="268" y="${y2-8}" width="40" height="16" rx="4" fill="${c}"${w?` fill-opacity=".35"`:''}/><text x="320" y="${y2+4}" class="stx">${j+1}</text>`}
  svg.innerHTML=h;const D={straight:'<b>Straight-through</b>: the same standard on both ends, pin 1 to pin 1. Use it for unlike devices: PC to switch, switch to router.',cross:'<b>Crossover</b>: T568A on one end, T568B on the other, which swaps pins 1↔3 and 2↔6, the pairs 10/100 Mbps uses. A full gigabit crossover also swaps 4↔7 and 5↔8. Historically for like devices, such as switch to switch; Auto-MDIX now fixes this automatically.',roll:'<b>Rollover</b> (console): pin order fully reversed, 1↔8. Connects a laptop’s serial adapter to a router or switch console port; most new gear uses USB console instead.'};
  $('#wDiagCap').innerHTML=D[kind];$$('#wKinds .chip').forEach(c=>c.classList.toggle('on',c.dataset.k===kind))}
function cabInit(){wRender();
  $('#wStd').onclick=e=>{const b=e.target.closest('[data-s]');if(b){wStd=b.dataset.s;wChecked=false;wRender()}};
  $('#wPal').onclick=e=>{const b=e.target.closest('[data-w]');if(!b||wPins.length>=8)return;wPins.push(b.dataset.w);wChecked=false;wRender()};
  $('#wUndo').onclick=()=>{wPins.pop();wChecked=false;wRender()};$('#wClear').onclick=()=>{wPins=[];wChecked=false;wRender()};
  $('#wCheck').onclick=()=>{if(wPins.length<8){$('#wMsg').innerHTML='Place all eight wires first.';return}wChecked=true;wRender();if(wPins.every((k,i)=>k===STD[wStd][i])&&!prog.chal.wire){prog.chal.wire=1;refresh()}};
  $('#wShow').onclick=()=>{wPins=[...STD[wStd]];wChecked=true;wRender()};
  $('#wKinds').onclick=e=>{const b=e.target.closest('[data-k]');if(b)wDiag(b.dataset.k)};wDiag('straight');
  const tb=(id,h,rows)=>{$(id).innerHTML=`<thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${h[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody>`};
  tb('#conTable',['Connector','Media','Where you meet it'],[['RJ45 (8P8C)','Twisted-pair copper','Ethernet on Cat5e/6/6a'],['RJ11','Copper, 2–4 wires','Phone lines, DSL'],['F-type','Coax, screw-on','Cable modems, TV'],['BNC','Coax, bayonet','Legacy 10BASE2, CCTV, test gear'],['LC','Fiber, small push-pull duplex','SFP/SFP+ modules, data centres'],['SC','Fiber, square push-pull','Older switches, FTTH (often green APC)'],['ST','Fiber, round bayonet twist','Legacy multimode runs'],['MPO/MTP','Fiber, 12–24 fibers in one ferrule','40/100/400G parallel optics'],['SFP / SFP+','Hot-swap transceiver','1 Gb / 10 Gb ports'],['QSFP+ / QSFP28','4-lane transceiver','40 Gb / 100 Gb ports'],['DAC (twinax)','Copper with fixed transceiver ends','Short in-rack links, up to ~7 m']]);
  
  spInit();
  tb('#poeTable',['Standard','Name','At the switch (PSE)','At the device (PD)','Pairs'],[['802.3af','PoE (Type 1)','15.4 W','12.95 W','2'],['802.3at','PoE+ (Type 2)','30 W','25.5 W','2'],['802.3bt','PoE++ (Type 3)','60 W','51 W','4'],['802.3bt','PoE++ (Type 4)','90 W','71.3 W','4']]);
  tb('#whichTable',['Connecting','Cable'],[['PC → switch','Straight-through'],['Switch → router','Straight-through'],['Switch → switch','Crossover (or straight with Auto-MDIX)'],['PC → PC','Crossover (or straight with Auto-MDIX)'],['Laptop → router console','Rollover / USB console'],['Switch → switch, 50 m+ at 10G','Fiber with SFP+ (or Cat6a)']])}

/* ================= cable specifications, link picker, fiber loss budget ================= */
const SPEC={
 copper:{t:'Copper categories',h:['Category','Bandwidth','Speed and reach','Build','Notes'],r:[
  ['Cat3','16 MHz','10 Mb/s to 100 m','UTP','Voice and 10BASE-T. Obsolete for data.'],
  ['Cat5','100 MHz','100 Mb/s to 100 m','UTP','Fast Ethernet. No longer recognised for new installs.'],
  ['Cat5e','100 MHz','1 Gb/s and 2.5 Gb/s to 100 m','UTP, 24 AWG','The minimum for new Gigabit runs. Tighter crosstalk specs than Cat5.'],
  ['Cat6','250 MHz','1 Gb/s to 100 m; 10 Gb/s to ~55 m; 5 Gb/s to 100 m','UTP, often with a spline, 23–24 AWG','Common office standard.'],
  ['Cat6a','500 MHz','10 Gb/s to 100 m','UTP or F/UTP, 23 AWG, thicker','Recommended for Wi-Fi 6/7 APs and PoE++ (runs cooler in bundles).'],
  ['Cat7 / 7a','600 / 1000 MHz','10 Gb/s to 100 m','S/FTP, every pair foiled','ISO class F/FA only. Not a TIA category; uses GG45 or TERA plugs.'],
  ['Cat8 (8.1 / 8.2)','2000 MHz','25 / 40 Gb/s to 30 m','F/UTP or S/FTP, shielded','Data-centre switch-to-server only. 8.1 uses RJ45.']],
  note:'Shielding names read outer/pair: U/UTP = no shield, F/UTP = overall foil, S/FTP = overall braid plus foil per pair. Shielded cable only helps if the whole channel is bonded to ground.'},
 eth:{t:'Ethernet standards',h:['Standard','Speed','Media','Max reach','Connector'],r:[
  ['10BASE-T','10 Mb/s','Cat3+ UTP','100 m','RJ45'],['100BASE-TX','100 Mb/s','Cat5+ UTP','100 m','RJ45'],['100BASE-FX','100 Mb/s','Multimode, 1300 nm','2 km','SC / ST / LC'],
  ['1000BASE-T','1 Gb/s','Cat5e+ UTP, all 4 pairs','100 m','RJ45'],['1000BASE-SX','1 Gb/s','Multimode, 850 nm','275 m OM1 · 550 m OM2+','LC (SFP)'],['1000BASE-LX','1 Gb/s','Single-mode, 1310 nm','5 km (10 km LX10)','LC (SFP)'],['1000BASE-ZX','1 Gb/s','Single-mode, 1550 nm','~70 km (vendor)','LC (SFP)'],
  ['2.5GBASE-T','2.5 Gb/s','Cat5e+ UTP','100 m','RJ45'],['5GBASE-T','5 Gb/s','Cat6 (often Cat5e)','100 m','RJ45'],
  ['10GBASE-T','10 Gb/s','Cat6a (Cat6 to 55 m)','100 m','RJ45'],['10GBASE-SR','10 Gb/s','Multimode, 850 nm','300 m OM3 · 400 m OM4','LC (SFP+)'],['10GBASE-LR','10 Gb/s','Single-mode, 1310 nm','10 km','LC (SFP+)'],['10GBASE-ER','10 Gb/s','Single-mode, 1550 nm','40 km','LC (SFP+)'],['10GBASE-CR (DAC)','10 Gb/s','Twinax copper','~7 m passive','SFP+ ends'],
  ['25GBASE-SR','25 Gb/s','Multimode, 850 nm','70 m OM3 · 100 m OM4','LC (SFP28)'],['25GBASE-LR','25 Gb/s','Single-mode','10 km','LC (SFP28)'],['25GBASE-T','25 Gb/s','Cat8','30 m','RJ45'],
  ['40GBASE-SR4','40 Gb/s','Multimode, 4 × 10G lanes','100 m OM3 · 150 m OM4','MPO-12 (QSFP+)'],['40GBASE-LR4','40 Gb/s','Single-mode, 4 wavelengths','10 km','LC (QSFP+)'],['40GBASE-T','40 Gb/s','Cat8','30 m','RJ45'],
  ['100GBASE-SR4','100 Gb/s','Multimode, 4 × 25G lanes','70 m OM3 · 100 m OM4','MPO-12 (QSFP28)'],['100GBASE-DR','100 Gb/s','Single-mode, 1 lane PAM4','500 m','LC (QSFP28)'],['100GBASE-LR4','100 Gb/s','Single-mode, 4 wavelengths','10 km','LC (QSFP28)'],['100GBASE-ER4','100 Gb/s','Single-mode','40 km','LC (QSFP28)'],['100GBASE-CR4 (DAC)','100 Gb/s','Twinax copper','~5 m','QSFP28 ends'],
  ['400GBASE-SR8','400 Gb/s','Multimode, 8 × 50G','100 m OM4','MPO-16 (QSFP-DD / OSFP)'],['400GBASE-DR4','400 Gb/s','Single-mode, 4 × 100G','500 m','MPO-12'],['400GBASE-FR4','400 Gb/s','Single-mode, 4 wavelengths','2 km','LC'],['400GBASE-LR4-10','400 Gb/s','Single-mode','10 km','LC'],['400ZR','400 Gb/s','Single-mode, coherent DWDM','80–120 km','LC']],
  note:'Read the name: speed, BASE (baseband), then media. T = twisted pair, S/SR = short (multimode), L/LR = long (single-mode), E/ER = extended, C/CR = copper twinax, a trailing number = lanes.'},
 fiber:{t:'Fiber',h:['Type','Core / cladding','Jacket','1G reach','10G reach','100G reach','Use'],r:[
  ['OM1','62.5 / 125 µm','Orange','275 m','33 m','—','Legacy multimode with LED sources.'],['OM2','50 / 125 µm','Orange','550 m','82 m','—','Legacy multimode.'],
  ['OM3','50 / 125 µm, laser-optimised','Aqua','550 m','300 m','70 m (SR4)','Data centres and campus backbones.'],['OM4','50 / 125 µm, laser-optimised','Aqua or violet','550 m (1 km vendor)','400 m','100 m (SR4)','The default multimode today.'],
  ['OM5','50 / 125 µm, wideband','Lime green','550 m','400 m','150 m (SWDM4)','Carries several short wavelengths (850–950 nm) on one fiber pair.'],
  ['OS1','9 / 125 µm','Yellow','10 km','10 km','10 km','Indoor tight-buffered single-mode.'],['OS2','9 / 125 µm, low water peak','Yellow','70 km+','40–80 km','40 km+','Outdoor loose-tube single-mode; any distance with the right optic.']],
  more:[['Light and polish',['Item','Detail'],[['850 nm','Multimode VCSEL window, ~3 dB/km.'],['1310 nm','Single-mode short to medium reach, ~0.35 dB/km.'],['1550 nm','Single-mode long haul, lowest loss ~0.25 dB/km.'],['CWDM','Up to 18 wavelengths 1270–1610 nm, 20 nm apart.'],['DWDM','40–96 channels around 1550 nm, 0.8 nm (100 GHz) apart; amplifiable.'],['PC / UPC (blue)','Flat-polished ferrule. The standard for Ethernet optics.'],['APC (green)','8° angled ferrule, very low back-reflection. PON/FTTH and RF video. Never mate it with UPC.'],['Simplex / duplex / BiDi','Most optics use a pair (Tx + Rx). BiDi optics use two wavelengths over one strand.']]]],
  note:'Multimode reach is limited by modal dispersion, not loss, so a short run can fail even with plenty of light. Never look into a fiber end: the infrared laser is invisible.'},
 xcvr:{t:'Transceivers',h:['Form factor','Speed','Lanes','Typical use'],r:[
  ['SFP','1 Gb/s','1','Access uplinks, 1G fiber or 1000BASE-T copper modules.'],['SFP+','10 Gb/s','1','10G server and uplink ports. Many accept 1G SFPs too.'],['SFP28','25 Gb/s','1 × 25G NRZ','Server ports in modern data centres.'],['SFP56','50 Gb/s','1 × 50G PAM4','Next-gen server ports.'],
  ['QSFP+','40 Gb/s','4 × 10G','Older spine/leaf; breaks out to 4 × 10G.'],['QSFP28','100 Gb/s','4 × 25G','Current spine/leaf; breaks out to 4 × 25G.'],['QSFP56','200 Gb/s','4 × 50G PAM4','200G links.'],['QSFP-DD','400 Gb/s','8 × 50G PAM4','400G switches; backward-compatible with QSFP28.'],['OSFP','400–800 Gb/s','8 lanes','Larger, cooler module for 400/800G.'],
  ['DAC','10–400 Gb/s','—','Passive twinax with fixed modules, ~1–7 m. Cheapest, lowest power.'],['AOC','10–400 Gb/s','—','Active optical cable with fixed modules, up to ~100 m.'],['Media converter','Any','—','Joins copper to fiber where a switch has no fiber port.']],
  note:'Both ends must match: same speed, same standard (SR to SR, LR to LR) and same wavelength. Some switches only accept their vendor’s coded optics.'},
 coax:{t:'Coax & twinax',h:['Cable','Impedance','Gauge','Connector','Use'],r:[
  ['RG-6','75 Ω','18 AWG','F-type','Cable TV, DOCSIS modems, satellite. The usual drop cable.'],['RG-59','75 Ω','20 AWG','F-type, BNC','Analog CCTV and short video runs.'],['RG-11','75 Ω','14 AWG','F-type','Long low-loss drops and trunks.'],
  ['RG-58','50 Ω','20 AWG','BNC','10BASE2 “thinnet” (185 m). Radio patch leads.'],['RG-8','50 Ω','10 AWG','N-type, vampire tap','10BASE5 “thicknet” (500 m). Legacy.'],['LMR-400','50 Ω','~10 AWG equivalent','N-type, SMA','Low-loss antenna feed lines for Wi-Fi and cellular.'],['Twinax','100 Ω','—','SFP/QSFP fixed ends','DAC data-centre cables.']],
  note:'Match impedance end to end: mixing 50 Ω and 75 Ω parts causes reflections and signal loss.'},
 fire:{t:'Jacket & fire ratings',h:['Rating','Fiber equivalent','Where it is allowed','Notes'],r:[
  ['CMP (plenum)','OFNP / OFCP','Air-handling spaces: above drop ceilings, under raised floors used for air','Low smoke and flame spread. Can replace any lower rating.'],
  ['CMR (riser)','OFNR / OFCR','Vertical shafts between floors','Stops fire travelling up the building. Not allowed in plenums.'],
  ['CM (general)','OFN / OFC','In walls, trays and rooms on one floor','The common office rating.'],['CMX (limited)','—','Residential, short exposed runs','Lowest indoor rating.'],
  ['LSZH / LS0H','LSZH','Europe, tunnels, ships, data centres','Low Smoke Zero Halogen: no toxic, corrosive halogen gas when burning. EU CPR classes Eca … B2ca.'],
  ['Outdoor / OSP','OSP loose-tube','Conduit and aerial runs between buildings','UV-resistant, water-blocked. Must change to an indoor rating within ~15 m (50 ft) of entering a building.'],
  ['Direct burial','Armoured OSP','Buried without conduit','Gel-filled or dry water-blocking, often with steel armour against rodents.']],
  note:'Ratings stack: CMP > CMR > CM > CMX. A higher rating may always replace a lower one, never the reverse. N = non-conductive fiber cable, C = conductive (has metal).'},
 install:{t:'Installation rules',h:['Rule','Value','Why'],r:[
  ['Channel length','100 m = 90 m permanent link + 10 m patch cords','Beyond it, attenuation and delay break Ethernet timing.'],
  ['Untwist at termination','≤ 13 mm (0.5 in)','The twists cancel crosstalk; untwisting lets it in.'],
  ['UTP bend radius','≥ 4 × cable diameter','Kinks change the pair geometry and impedance.'],
  ['Fiber bend radius','10 × diameter at rest, 20 × while pulling','Tight bends leak light (macrobend loss) or crack the glass.'],
  ['Pulling tension','≤ 110 N (25 lbf) for 4-pair UTP','Stretching untwists pairs and thins conductors.'],
  ['Separation from power','Cross power at 90°; keep ~30 cm (12 in) from fluorescent lights and motors','EMI induces noise, especially in UTP.'],
  ['Cable ties','Hook-and-loop (Velcro), never crushed','Crushing deforms the cable and fails certification.'],
  ['PoE bundles','Smaller bundles, Cat6a for PoE++ (TIA TSB-184-A)','Current heats large bundles and raises loss.'],
  ['Labelling','TIA-606: unique ID on both ends, panels and outlets','Makes moves, adds and troubleshooting fast.'],
  ['Bonding','TIA-607: bond racks, trays and shielded cable to the telecom ground bar','Protects people and equipment; shielding needs it to work.'],
  ['Spaces','Demarc/entrance → MDF → IDF per floor → work-area outlets','Backbone cabling links rooms; horizontal cabling feeds outlets.'],
  ['Termination hardware','Patch panels, keystone jacks, 110 blocks (data/voice), 66 blocks (legacy voice)','Punch down solid cable at panels; patch cords use stranded cable.'],
  ['Fiber care','Inspect and clean every end before mating; keep dust caps on','A single dust particle can add several dB of loss.']],
  note:'Standards: TIA-568 (cabling), TIA-569 (pathways and spaces), TIA-606 (labelling), TIA-607 (bonding), ISO/IEC 11801 internationally.'},
 test:{t:'Test tools',h:['Tool','What it does','Use it when'],r:[
  ['Cable tester (wiremap)','Checks continuity pin by pin: opens, shorts, reversed and crossed pairs','A newly crimped patch cord or a dead outlet.'],
  ['Cable certifier','Measures NEXT, return loss, insertion loss, delay and length against TIA limits','Signing off new Cat6/6a installs for warranty.'],
  ['TDR','Time-Domain Reflectometer: distance to a copper fault','A cable is broken somewhere inside a wall.'],
  ['Toner & probe','Puts a tone on a pair so you can find that cable in a bundle','Tracing an unlabelled run to the patch panel.'],
  ['Light source + power meter','Measures actual fiber link loss in dB','Checking a run against its loss budget.'],
  ['OTDR','Optical TDR: graphs the run, showing splices, connectors, bends and breaks with distances','Finding where a long fiber run is damaged.'],
  ['Visual fault locator','Red laser that glows at breaks and tight bends','Short fiber runs and patch cords.'],
  ['Fiber inspection scope','Magnifies the connector end face','Before every connection; dirt is the top fiber fault.'],
  ['Loopback plug','Sends a port’s transmit back to its receive','Proving whether a NIC or switch port works.'],
  ['Punch-down tool','Seats and trims wire in 110/66 blocks and keystones','Terminating horizontal cable.'],
  ['Crimper & stripper','Attaches RJ45 plugs','Making patch cords.'],
  ['PoE tester / multimeter','Reads PoE class and voltage; checks continuity and voltage','A camera or AP will not power up.']]},
 faults:{t:'Cable faults',h:['Fault','Symptom','Find it with','Fix'],r:[
  ['Open','No link, or link at lower speed (1G needs all 4 pairs)','Wiremap tester, TDR','Re-terminate or replace the run.'],
  ['Short','No link; tester shows two pins connected','Wiremap tester','Re-terminate; check for crushed cable.'],
  ['Reversed pair','Tip and ring swapped within a pair','Wiremap tester','Re-terminate the swapped pair.'],
  ['Crossed / transposed pair','A pair lands on the wrong pins (e.g. T568A one end, B the other by mistake)','Wiremap tester','Use one standard on both ends.'],
  ['Split pair','Continuity passes but errors and crosstalk are high','Certifier (NEXT)','Re-terminate using the correct colour pairs.'],
  ['Attenuation / too long','Errors and slow speeds over long runs','Certifier, length test','Keep within 100 m; add a switch or use fiber.'],
  ['Crosstalk (NEXT/FEXT)','CRC errors, link drops at higher speeds','Certifier','Reduce untwist, use the right category of jacks.'],
  ['EMI','Errors near motors, lights or power cables','Interface error counters','Re-route, cross power at 90°, use shielded cable or fiber.'],
  ['Bad connector / dirty fiber','High loss, flapping link, low receive power','Inspection scope, power meter, show interfaces transceiver','Clean, re-polish or replace the connector.'],
  ['Wrong fiber or optic','No link: SR optic on single-mode, or mismatched wavelengths','Labels, show interfaces transceiver','Match fiber type and optics on both ends.'],
  ['Tx/Rx reversed','No light at receive on a duplex fiber','Visual fault locator, power meter','Swap the two strands at one end (A to B polarity).'],
  ['Duplex mismatch','Late collisions, slow transfers (not a cable fault, but looks like one)','show interfaces counters','Auto-negotiate both ends, or hard-set both.']]}
};
const SPT=['copper','eth','fiber','xcvr','coax','fire','install','test','faults'];
let spTab='copper';
function spTable(h,rows){return `<div class="sptw"><table class="stack sptab"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${h[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function spRender(){const q=($('#spSearch').value||'').trim().toLowerCase();
  const tabs=q?SPT.filter(k=>SPEC[k].r.some(r=>r.join(' ').toLowerCase().includes(q))||(SPEC[k].more||[]).some(m=>m[2].some(r=>r.join(' ').toLowerCase().includes(q)))):SPT;
  $('#spTabs').innerHTML=SPT.map(k=>`<button class="chip${k===spTab&&!q?' on':''}${q&&!tabs.includes(k)?' dim':''}" data-t="${k}">${SPEC[k].t}</button>`).join('');
  const show=q?tabs:[spTab];const f=r=>!q||r.join(' ').toLowerCase().includes(q);
  $('#spBody').innerHTML=show.length?show.map(k=>{const S=SPEC[k],rows=S.r.filter(f);
    return `${q?`<h4 class="sph">${S.t}</h4>`:''}${rows.length?spTable(S.h,rows):''}${(S.more||[]).map(([t,h,r])=>{const rr=r.filter(f);return rr.length?`<h4 class="sph">${t}</h4>${spTable(h,rr)}`:''}).join('')}${!q&&S.note?`<p class="spnote">${S.note}</p>`:''}`}).join(''):`<p class="muted" style="margin-top:12px">No rows match “${esc(q)}”.</p>`}

/* link picker */
const MMR={1:[550,'1000BASE-SX','SFP'],2.5:[400,'10GBASE-SR (on a multi-rate port)','SFP+'],5:[400,'10GBASE-SR (on a multi-rate port)','SFP+'],10:[400,'10GBASE-SR','SFP+'],25:[100,'25GBASE-SR','SFP28'],40:[150,'40GBASE-SR4','QSFP+'],100:[100,'100GBASE-SR4','QSFP28'],400:[100,'400GBASE-SR8','QSFP-DD / OSFP']};
const SMR={1:[[10000,'1000BASE-LX10'],[40000,'1000BASE-EX'],[70000,'1000BASE-ZX']],2.5:[[10000,'10GBASE-LR (multi-rate port)'],[40000,'10GBASE-ER']],5:[[10000,'10GBASE-LR (multi-rate port)'],[40000,'10GBASE-ER']],10:[[10000,'10GBASE-LR'],[40000,'10GBASE-ER'],[80000,'10GBASE-ZR']],25:[[10000,'25GBASE-LR'],[40000,'25GBASE-ER']],40:[[10000,'40GBASE-LR4'],[40000,'40GBASE-ER4']],100:[[500,'100GBASE-DR'],[10000,'100GBASE-LR4'],[40000,'100GBASE-ER4'],[120000,'100G ZR (coherent)']],400:[[500,'400GBASE-DR4'],[2000,'400GBASE-FR4'],[10000,'400GBASE-LR4-10'],[120000,'400ZR (coherent DWDM)']]};
const XC={1:'SFP',2.5:'SFP+',5:'SFP+',10:'SFP+',25:'SFP28',40:'QSFP+',100:'QSFP28',400:'QSFP-DD / OSFP'};
function spPick(){const sp=+$('#spSpeed').value,d=Math.max(1,+$('#spDist').value||1),env=$('#spEnv').value,poe=+$('#spPoe').value;
  const warn=[],why=[];let cable,conn,kind,fiberJ=false;
  const dacMax=sp>=400?3:sp>=40?5:7;
  const copperOK=(sp<=5&&d<=100)||(sp===10&&d<=100)||((sp===25||sp===40)&&d<=30);
  if(env==='outdoor'){fiberJ=true;kind='fiber';
    const o=(SMR[sp]||[]).find(x=>d<=x[0]);
    cable='OS2 single-mode, outdoor loose-tube';conn=o?`LC duplex UPC · ${o[1]} optics (${XC[sp]})`:'Carrier circuit or DWDM system';
    why.push('Between buildings, copper is never used: different ground potentials and lightning can travel along it and destroy equipment. Fiber does not conduct.');
    if(d<=MMR[sp][0])why.push(`Multimode (OM4) would reach ${MMR[sp][0]} m at this speed, but single-mode costs about the same in cable, never runs out of reach and survives speed upgrades.`);
    if(!o)warn.push(`At ${(d/1000).toFixed(1)} km no plain optic reaches. Lease a carrier circuit or use amplified DWDM.`);
  }else if(env==='rack'&&sp>=10&&d<=dacMax){kind='dac';
    cable=`Passive DAC (twinax), ${d} m`;conn=`${XC[sp]} ends fixed to the cable`;
    why.push(`Inside one rack, a direct-attach copper cable is the cheapest and lowest-power option. Passive DACs reach about ${dacMax} m at ${sp}G; use an AOC for longer.`)}
  else if(copperOK&&!(env==='emi'&&sp>=10&&d>30)){kind='copper';
    let cat=sp<=2.5?'Cat6 (Cat5e is the minimum)':sp<=5?'Cat6':sp===10?(d<=55?'Cat6a (Cat6 works up to 55 m)':'Cat6a'):'Cat8';
    if(poe>=60&&sp<=10)cat='Cat6a';
    cable=cat+(sp>=25?' (always shielded)':env==='emi'?', shielded (F/UTP or S/FTP)':' U/UTP');conn=sp>=25?'RJ45 (Cat8.1) — rare; a DAC or fiber is usually better':`RJ45 · ${sp>=10?'10GBASE-T':sp>=2.5?sp+'GBASE-T (NBASE-T)':'1000BASE-T'}`;
    why.push(`Copper reaches ${sp>=25?30:100} m at ${sp} Gb/s and can carry power to the far end.`);
    if(sp===10&&d>55)why.push('Plain Cat6 only carries 10G to about 55 m because of alien crosstalk, so Cat6a it is.');
    if(env==='emi')why.push('Shielded cable resists interference from motors and drives, but only if the shield is bonded to ground through shielded jacks and panels. In the worst areas, use fiber.');
    if(poe>=60)why.push('PoE++ heats bundled cable; Cat6a’s thicker 23 AWG conductors run cooler and lose less power.');
    if(d>90)warn.push('Over 90 m leaves no room for the 10 m of patch cords in the 100 m channel. Measure the full path.');
    if(sp>=25)warn.push('25/40GBASE-T is barely used. In practice use DAC/AOC in the rack or multimode fiber.')}
  else{kind='fiber';fiberJ=true;const mm=MMR[sp];
    if(d<=mm[0]){cable='OM4 multimode (aqua)';conn=`${sp>=40?(sp>=400?'MPO-16':'MPO-12'):'LC duplex'} · ${mm[1]} optics (${mm[2]})`;why.push(`Multimode optics are cheaper and reach ${mm[0]} m on OM4 at this speed.`);if(env==='rack')why.push('An active optical cable (AOC) with fixed ends is a tidy alternative inside a row.')}
    else{const o=(SMR[sp]||[]).find(x=>d<=x[0]);cable='OS2 single-mode (yellow)';conn=o?`LC duplex UPC · ${o[1]} optics (${XC[sp]})`:'Carrier circuit or DWDM system';
      why.push(`Beyond ${mm[0]} m, multimode modal dispersion blurs the signal, so single-mode is required.`);if(!o)warn.push(`At ${(d/1000).toFixed(1)} km no plain optic reaches. Lease a carrier circuit or use amplified DWDM.`)}
    if(d<=100&&sp<=10&&env==='emi')why.push('Fiber is immune to electrical interference, which makes it the safest choice on a factory floor.');
    else if(sp>=25&&d<=100)why.push(`Copper cannot carry ${sp}G this far${env==='rack'?` (a DAC tops out near ${dacMax} m)`:''}.`);
    else if(d>100&&sp<=10)why.push('Copper Ethernet stops at 100 m.')}
  if(poe&&kind!=='copper')warn.push(kind==='dac'?'DAC links between switches do not carry PoE.':'Fiber carries no power. Power the far end locally, use a PoE media converter or switch there, or run hybrid copper-fiber cable.');
  const jacket=env==='plenum'?(fiberJ?'OFNP (plenum)':'CMP (plenum)'):env==='riser'?(fiberJ?'OFNR (riser)':'CMR (riser)'):env==='outdoor'?'OSP outdoor-rated, UV-resistant and water-blocked; armoured for direct burial. Switch to indoor-rated within ~15 m of entry.':env==='rack'?(kind==='dac'?'Factory-made DAC (CM/LSZH)':fiberJ?'OFN or LSZH patch cords':'CM or LSZH patch cords'):(fiberJ?'OFN (general), or LSZH':'CM (general), or LSZH where required');
  if(poe)why.push(poe>=60?'802.3bt Type 3/4 (60–90 W at the switch) uses all four pairs.':'802.3af/at (15.4–30 W) works on any Cat5e or better.');
  $('#spOut').innerHTML=`<div class="spres sp-${kind}"><div class="spk"><span>Cable</span><b>${cable}</b></div><div class="spk"><span>Connector / optic</span><b>${conn}</b></div><div class="spk"><span>Jacket rating</span><b>${jacket}</b></div></div>
    <ul class="spwhy">${why.map(w=>`<li>${w}</li>`).join('')}</ul>${warn.map(w=>`<p class="spwarn">${ico('info')}${w}</p>`).join('')}`}

/* fiber loss budget: [name, fiber, wavelength, budget dB (IEEE max channel insertion loss unless noted), max reach m, att max, att typ] */
const LB=[['1000BASE-SX (OM2, 550 m)','mm',850,3.56,550],['1000BASE-LX (SMF, 5 km)','sm',1310,4.57,5000],['1000BASE-ZX (vendor, ~70 km)','sm',1550,23,70000],['10GBASE-SR (OM3, 300 m)','mm',850,2.6,300],['10GBASE-SR (OM4, 400 m)','mm',850,2.9,400],['10GBASE-LR (SMF, 10 km)','sm',1310,6.2,10000],['10GBASE-ER (SMF, 40 km)','sm',1550,11,40000],['25GBASE-SR (OM4, 100 m)','mm',850,1.9,100],['100GBASE-SR4 (OM4, 100 m)','mm',850,1.9,100],['100GBASE-LR4 (SMF, 10 km)','sm',1310,6.3,10000],['Custom budget','sm',1310,null,null]];
const ATT={mm:{max:3.5,typ:3.0},sm:{max:0.5,typ:0.35},sm1550:{max:0.5,typ:0.25}};const PART={max:[0.75,0.3],typ:[0.3,0.1]};
let lbMode='max',lbCustom=7;
function lbAttFor(o){return ATT[o[1]==='sm'&&o[2]===1550?'sm1550':o[1]][lbMode]}
function lbCalc(){const o=LB[+$('#lbStd').value],L=Math.max(0,+$('#lbLen').value||0),att=Math.max(0,+$('#lbAtt').value||0),nc=Math.max(0,Math.round(+$('#lbCon').value||0)),ns=Math.max(0,Math.round(+$('#lbSpl').value||0));
  const [cl,sl]=PART[lbMode],fl=L*att,c=nc*cl,s=ns*sl,tot=fl+c+s;const bud=o[3]===null?lbCustom:o[3],mar=bud-tot;
  const st=mar<0?'bad':mar<3?'warn':'good',pct=Math.min(100,tot/Math.max(bud,.01)*100);
  const seg=(v,cls)=>`<span class="${cls}" style="width:${Math.min(100,v/Math.max(bud,tot,.01)*100)}%"></span>`;
  const over=o[4]&&L*1000>o[4];
  $('#lbOut').innerHTML=`${o[3]===null?`<div class="fld" style="margin-top:10px"><label for="lbBud">Optic power budget (dB, from the datasheet)</label><input id="lbBud" class="inp" type="number" step="0.1" min="0" value="${lbCustom}"></div>`:''}
   <div class="lbbar" role="img" aria-label="Loss ${tot.toFixed(2)} dB of ${bud} dB budget">${seg(fl,'f')}${seg(c,'c')}${seg(s,'s')}<i style="left:${Math.min(100,bud/Math.max(bud,tot,.01)*100)}%"></i></div>
   <div class="lbleg"><span><b class="f"></b>Fiber ${fl.toFixed(2)} dB</span><span><b class="c"></b>Connectors ${c.toFixed(2)} dB</span><span><b class="s"></b>Splices ${s.toFixed(2)} dB</span></div>
   <div class="lbres ${st}"><b>${tot.toFixed(2)} dB</b> total loss · budget <b>${bud} dB</b> · margin <b>${mar>=0?'+':''}${mar.toFixed(2)} dB</b><br>${mar<0?'Fails: the receiver will not get enough light. Shorten the run, remove connections or use a longer-reach optic.':mar<3?'Works today, but under 3 dB of margin leaves nothing for ageing, dirty connectors or a future repair splice.':'Passes with a healthy margin.'}</div>
   ${over?`<p class="spwarn">${ico('info')}${(L*1000).toFixed(0)} m is beyond this standard’s ${o[4]} m reach. ${o[1]==='mm'?'On multimode, dispersion limits the distance even when the loss fits.':'Dispersion and receiver specs make this unreliable even if the loss fits.'}</p>`:''}
   <p class="spnote">${lbMode==='max'?'TIA-568 maximums':'Typical values'}: ${lbAttFor(o)} dB/km fiber, ${cl} dB per connector pair, ${sl} dB per splice. Budgets are IEEE maximum channel loss (ZX is a vendor figure); check your optic’s datasheet.</p>`;
  const bi=$('#lbBud');if(bi)bi.oninput=()=>{lbCustom=Math.max(0,+bi.value||0);const p=bi.selectionStart;lbCalc();const n=$('#lbBud');n.focus();try{n.setSelectionRange(p,p)}catch(e){}}}
function lbPreset(){const o=LB[+$('#lbStd').value];$('#lbAtt').value=lbAttFor(o);if(o[4])$('#lbLen').value=+(o[4]*0.75/1000).toFixed(o[4]<1000?3:1);lbCalc()}

function spInit(){
  spRender();
  $('#spTabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;spTab=b.dataset.t;$('#spSearch').value='';spRender()};
  $('#spSearch').oninput=spRender;
  ['#spSpeed','#spDist','#spEnv','#spPoe'].forEach(s=>$(s).addEventListener('input',spPick));spPick();
  $('#lbStd').innerHTML=LB.map((o,i)=>`<option value="${i}"${i===4?' selected':''}>${o[0]}</option>`).join('');
  $('#lbStd').onchange=lbPreset;['#lbLen','#lbAtt','#lbCon','#lbSpl'].forEach(s=>$(s).addEventListener('input',lbCalc));
  $('#lbMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;lbMode=b.dataset.m;$$('#lbMode .chip').forEach(x=>x.classList.toggle('on',x===b));$('#lbAtt').value=lbAttFor(LB[+$('#lbStd').value]);lbCalc()};
  lbPreset()}

/* ================= device encyclopedia ================= */
/* entry: [id, name, layer, icon, what it does, [use cases], where it sits, examples, animated demo id?] */
const DVCAT=[
 ['route','Routing & WAN','route',[
  ['c-router','Router','L3','router','Forwards packets between different IP networks using a routing table.',['Joining a LAN to the internet','Linking branch offices','Routing between VLANs'],'At the edge of every network and between subnets.','Cisco ISR, Juniper SRX/MX, MikroTik','router'],
  ['c-edge','Edge / border router','L3','router','Connects an organisation to its ISPs and runs BGP to advertise its address space.',['Multi-homing to two ISPs','Public IP announcement with BGP','Internet failover'],'Between the firewall and the ISP circuits.','Cisco ASR 1000, Juniper MX, Arista 7280R'],
  ['c-core','Core / backbone router','L3','router','Very high-capacity router that moves huge traffic volumes between regions or PoPs.',['ISP and cloud backbones','Internet exchange points','Interconnecting data centres'],'In carrier and hyperscaler cores.','Cisco 8000/NCS, Juniper PTX, Nokia 7750'],
  ['c-mpls','MPLS PE / P router','L2.5','route','Label-switching routers: PE routers face customers, P routers swap labels in the provider core.',['Carrier L3VPN and L2VPN services','Traffic engineering','Enterprise WAN from a telco'],'Inside a service provider network.','Cisco ASR 9000, Juniper MX, Nokia 7750 SR'],
  ['c-l3sw','Layer 3 / multilayer switch','L2–L3','l3switch','A switch that also routes in hardware at wire speed, usually between VLANs.',['Inter-VLAN routing on a campus','Distribution and core layers','Leaf-spine data centre fabrics'],'Distribution/core of a campus, or leaf/spine in a data centre.','Cisco Catalyst 9300/9500, Aruba CX, Arista 7050','l3switch'],
  ['c-sdwan','SD-WAN edge','L3–L7','route','Router that builds encrypted tunnels over several WAN links and steers each application over the best one.',['Replacing MPLS with broadband + 5G','Branch-to-cloud access','Per-app path selection'],'At each branch, managed from a cloud controller.','Fortinet, Cisco Catalyst SD-WAN, VMware VeloCloud, Palo Alto Prisma'],
  ['c-wanopt','WAN optimizer','L4–L7','bolt','Speeds up traffic over slow WAN links with deduplication, compression and TCP tweaks.',['Backups across a slow WAN','File access from branches','Satellite links'],'A pair, one at each end of a WAN link.','Riverbed SteelHead, Silver Peak'],
  ['c-csu','CSU/DSU','L1','modem','Terminates a digital leased line (T1/E1) and converts it for a router serial port.',['Legacy T1/E1 circuits','Old point-to-point WANs'],'At the customer premises, between the telco line and router.','Adtran, built into router WIC cards'],
  ['c-rr','BGP route reflector','L3 control','globe','Server or router that reflects BGP routes so routers need not peer with every other router.',['Scaling iBGP in large networks','Carrier and cloud cores'],'In the control plane, often virtual.','Cisco IOS-XRv, Juniper vRR, BIRD, FRRouting']]],
 ['sw','Switching & Layer 1–2','switch',[
  ['c-switch','Managed switch','L2','switch','Learns MAC addresses and forwards frames only to the right port. Supports VLANs, STP, SNMP and more.',['Connecting office PCs and printers','Separating traffic with VLANs','Port security'],'Access layer: in every wiring closet.','Cisco Catalyst, Aruba, Juniper EX, Ubiquiti','switch'],
  ['c-unman','Unmanaged switch','L2','switch','Plug-and-play switch with no configuration at all.',['Home and desk port expansion','Small labs'],'On desks, in homes and small rooms.','Netgear GS series, TP-Link'],
  ['c-poesw','PoE switch','L2','bolt','Switch that also powers devices over the Ethernet cable (802.3af/at/bt).',['Powering APs, IP phones and cameras','Smart lighting and sensors'],'Access layer, near APs and cameras.','Cisco Catalyst 9200, Aruba CX 6100, Ubiquiti'],
  ['c-stack','Stackable / chassis switch','L2–L3','layers','Several switches act as one (stack) or one chassis holds line cards and redundant supervisors.',['Large wiring closets','Core switching with no single point of failure'],'Distribution and core.','Catalyst 9400/9600, Arista 7500, Juniper EX9200'],
  ['c-leaf','Leaf / spine (ToR) switch','L2–L3','l3switch','Data-centre switches: every leaf connects to every spine for equal, predictable paths.',['Server racks (top of rack)','VXLAN/EVPN fabrics','AI/HPC clusters'],'Top of every rack (leaf) and the fabric core (spine).','Arista 7050/7800, Cisco Nexus 9000, NVIDIA Spectrum'],
  ['c-indsw','Industrial / ruggedised switch','L2','switch','Hardened switch for heat, vibration and dust, often DIN-rail mounted with ring redundancy.',['Factories and utilities','Railways and traffic systems','Oil and gas sites'],'In control cabinets on the plant floor.','Cisco IE, Siemens SCALANCE, Moxa, Hirschmann'],
  ['c-hub','Hub','L1','hub','Repeats every bit out of every port. One shared collision domain.',['Legacy networks only','Rarely, passive monitoring'],'Obsolete: replaced by switches.','Old 10/100 hubs','hub'],
  ['c-bridge','Bridge','L2','bridge','Joins two LAN segments and filters frames by MAC address.',['Splitting an old shared segment','Software bridges in hypervisors'],'Between two segments; today mostly virtual.','Linux bridge, Windows network bridge','bridge'],
  ['c-repeater','Repeater','L1','repeater','Regenerates a weakening signal so it can travel further.',['Extending copper or fiber runs','Signal boosting on long links'],'In the middle of a long cable run.','Ethernet extenders, optical repeaters','repeater'],
  ['c-mconv','Media converter','L1','cable','Converts between copper and fiber (or different fiber types).',['Fiber run to a building with copper-only devices','Extending beyond 100 m'],'At each end of a fiber run.','TP-Link MC series, Startech, Planet'],
  ['c-taps','Network TAP','L1','link','Passive or active device that copies every packet on a link for monitoring without affecting it.',['Feeding IDS and packet capture','Forensics','Performance monitoring'],'Inline on a critical link.','Garland, Gigamon, Profitap'],
  ['c-npb','Network packet broker','L2–L4','layers','Aggregates TAP/SPAN feeds, filters and load-balances them to monitoring tools.',['Feeding many security tools','Removing duplicate packets','Decrypting for inspection'],'Between TAPs and monitoring tools.','Gigamon, Keysight (Ixia), cPacket']]],
 ['wl','Wireless & mobile','ap',[
  ['c-ap','Wireless access point','L2','ap','Bridges Wi-Fi clients onto the wired LAN.',['Office and home Wi-Fi','Guest SSIDs','Warehouse scanners'],'Ceilings and walls, cabled to a PoE switch.','Cisco Meraki, Aruba, Ubiquiti UniFi, Ruckus','ap'],
  ['c-wlc','Wireless LAN controller','L2–L7','ap','Centrally configures, monitors and roams users across many APs.',['Campus Wi-Fi with hundreds of APs','Seamless roaming','RF management'],'Data centre or cloud, controlling APs.','Cisco Catalyst 9800, Aruba Mobility Controller, cloud dashboards'],
  ['c-mesh','Mesh Wi-Fi node','L2','ap','APs that link to each other wirelessly so only one needs a cable.',['Large homes','Outdoor areas','Events'],'Spread through the coverage area.','Eero, Google Nest Wi-Fi, Deco, Orbi'],
  ['c-ext','Range extender','L1–L2','repeater','Receives Wi-Fi and rebroadcasts it to fill a dead spot (halves throughput on the same radio).',['Fixing a dead zone at home'],'Halfway between the router and the dead spot.','TP-Link RE, Netgear EX'],
  ['c-ptp','Point-to-point wireless bridge','L1–L2','ap','Directional radio pair that links two buildings, often kilometres apart.',['Linking buildings without trenching','Backhaul to remote sites','CCTV backhaul'],'On rooftops or masts with line of sight.','Ubiquiti airFiber/NanoBeam, Cambium, Siklu'],
  ['c-cell','4G/5G cellular router','L3','phone','Router that uses a mobile network as its WAN link.',['Backup internet','Pop-up sites and vehicles','IoT and kiosks'],'At the site edge, often as a second WAN.','Cradlepoint, Peplink, Teltonika, Sierra Wireless'],
  ['c-mifi','Mobile hotspot','L3','phone','Pocket router that shares a cellular connection over Wi-Fi.',['Travel','Field workers','Temporary internet'],'Carried by the user.','Netgear Nighthawk M, phone hotspot'],
  ['c-gnb','Cell site (eNodeB / gNodeB)','L1–L3','globe','Mobile base station radio that connects phones to the 4G/5G core network.',['Mobile coverage','Private 5G in factories and ports'],'On towers and rooftops, linked by fiber backhaul.','Ericsson, Nokia, Samsung, Huawei'],
  ['c-small','Small cell / DAS','L1–L3','ap','Low-power cellular radios or a distributed antenna system for indoor coverage.',['Stadiums, malls, offices','Fixing poor indoor signal'],'Inside large buildings.','CommScope, Corning, Ericsson Dot'],
  ['c-sat','Satellite terminal','L1–L3','globe','Dish and modem that reach the internet via GEO or LEO satellites.',['Rural and remote sites','Ships and aircraft','Disaster recovery'],'Outdoors with a clear view of the sky.','Starlink, Viasat, HughesNet, OneWeb'],
  ['c-lora','LoRaWAN / IoT gateway','L1–L7','gateway','Receives low-power radio from sensors (LoRa, Zigbee, BLE) and forwards it over IP.',['Smart metering','Agriculture sensors','Asset tracking'],'High up, covering a site or a city.','Kerlink, MultiTech, Milesight','gateway']]],
 ['isp','ISP & access','modem',[
  ['c-modem','Cable / DSL modem','L1–L2','modem','Converts the ISP signal (coax or phone line) into Ethernet.',['Home and small-business internet'],'Customer premises, before the router.','Arris, Netgear, Motorola','modem'],
  ['c-ont','ONT / ONU','L1–L2','modem','Optical terminal that turns fiber (GPON/XGS-PON) into Ethernet at the customer site.',['Fiber to the home (FTTH)','Business fiber'],'On the wall where the fiber enters.','Nokia, Huawei, Zyxel, Calix'],
  ['c-olt','OLT','L2','switch','ISP-side head end for a passive optical network, serving up to 64–128 homes per port.',['FTTH roll-outs'],'In the ISP exchange or cabinet.','Nokia Lightspan, Huawei MA5800, Calix'],
  ['c-cmts','CMTS','L1–L3','server','Cable operator head end that talks DOCSIS to thousands of cable modems.',['Cable broadband'],'In the cable operator hub site.','Cisco cBR-8, Harmonic, Casa'],
  ['c-dslam','DSLAM','L1–L2','switch','Aggregates many DSL lines from telephone copper onto a high-speed uplink.',['ADSL/VDSL broadband'],'Telephone exchange or street cabinet.','Nokia, Huawei, Zyxel'],
  ['c-bng','BNG / BRAS','L3','router','Broadband network gateway: authenticates subscribers, assigns IPs and enforces speed plans.',['ISP subscriber management','PPPoE and IPoE sessions'],'ISP aggregation layer.','Cisco ASR 9000, Juniper MX, Nokia 7750'],
  ['c-cgnat','CGNAT appliance','L3–L4','router','Carrier-grade NAT: many customers share each public IPv4 address.',['Coping with IPv4 shortage','Mobile networks'],'ISP edge.','A10 Thunder CGN, F5, Juniper'],
  ['c-dwdm','DWDM / optical transport','L1','cable','Multiplexes dozens of wavelengths, each a separate link, onto one fiber pair.',['Long-haul and metro backbones','Data-centre interconnect'],'Between cities and data centres.','Ciena, Nokia, Infinera, Cisco'],
  ['c-edfa','Optical amplifier (EDFA)','L1','bolt','Boosts the light on a long fiber span without converting it to electricity.',['Long-haul and subsea fiber'],'Every 80–100 km along a fiber route.','Ciena, Nokia, II-VI'],
  ['c-ixp','Internet exchange switch','L2','globe','Big shared switch where ISPs, CDNs and clouds connect and peer directly.',['Cheaper, faster routes between networks'],'In carrier-neutral data centres.','DE-CIX, AMS-IX, LINX (run on Arista/Nokia/Juniper)']]],
 ['sec','Security','firewall',[
  ['c-fw','Firewall','L3–L4','firewall','Allows or blocks traffic by IP, port and connection state.',['Protecting a network edge','Separating internal zones'],'Between trust zones and at the internet edge.','pfSense, OPNsense, Cisco ASA','firewall'],
  ['c-ngfw','Next-generation firewall','L3–L7','firewall','Firewall that also identifies applications and users, decrypts TLS and runs IPS and URL filtering.',['Enterprise perimeter','Data-centre segmentation','Branch security'],'Internet edge and internal segmentation points.','Palo Alto, Fortinet FortiGate, Check Point, Cisco Firepower'],
  ['c-utm','UTM appliance','L3–L7','firewall','All-in-one box: firewall, VPN, antivirus, web filter and IPS for small sites.',['Small business security','Retail branches'],'Single box at a small site edge.','Sophos XGS, WatchGuard, FortiGate small models'],
  ['c-waf','Web application firewall','L7','lock','Inspects HTTP to block SQL injection, XSS and bots before they reach a web app.',['Protecting websites and APIs','PCI DSS compliance'],'In front of web servers, often in the cloud.','Cloudflare, F5 Advanced WAF, AWS WAF, Imperva'],
  ['c-ids','IDS / IPS','L3–L7','ids','IDS watches a copy of traffic and alerts; IPS sits inline and blocks attacks.',['Detecting exploits and scans','Compliance monitoring'],'Behind the firewall or on a TAP/SPAN.','Snort, Suricata, Zeek, Cisco Firepower','ids'],
  ['c-vpnc','VPN concentrator','L3','lock','Terminates thousands of encrypted remote-access and site-to-site VPN tunnels.',['Remote workers','Branch VPNs'],'At the HQ or data-centre edge.','Cisco ASA/FTD, Palo Alto GlobalProtect, Fortinet'],
  ['c-proxy','Forward proxy / secure web gateway','L7','globe','Makes web requests for users, filtering URLs and scanning downloads.',['Web filtering at work and school','Malware blocking','Caching'],'Between users and the internet; often cloud-based now.','Zscaler, Squid, Netskope, Cisco Umbrella'],
  ['c-nac','NAC / RADIUS server','L2–L7','key','Checks who and what a device is before it gets network access (802.1X).',['Staff vs guest vs IoT access','Assigning VLANs per user','Device posture checks'],'Central server that switches and APs query.','Cisco ISE, Aruba ClearPass, FreeRADIUS, Microsoft NPS'],
  ['c-ddos','DDoS mitigation','L3–L7','firewall','Detects floods and scrubs attack traffic so real users still get through.',['Protecting online services','ISP and hosting protection'],'Upstream at the ISP or a cloud scrubbing service.','Cloudflare, Akamai Prolexic, Arbor (NETSCOUT), Radware'],
  ['c-siem','SIEM / log collector','L7','chart','Collects logs from every device and correlates them to spot attacks.',['Security monitoring','Incident investigation','Compliance reports'],'Central server or cloud service.','Splunk, Microsoft Sentinel, Elastic, QRadar, Wazuh'],
  ['c-mailgw','Email security gateway','L7','lock','Filters spam, phishing and malware before mail reaches users.',['Phishing protection','Attachment sandboxing'],'In front of the mail server, usually cloud.','Proofpoint, Mimecast, Microsoft Defender for Office 365'],
  ['c-bastion','Bastion / jump host','L7','term','Hardened server that admins must log in through to reach sensitive systems.',['Admin access to servers','Audit of admin sessions'],'In a management network.','CyberArk, Teleport, AWS Systems Manager, a hardened Linux host'],
  ['c-hsm','HSM','L7','key','Tamper-resistant hardware that stores cryptographic keys and does signing.',['Certificate authorities','Banking and payments','Cloud key management'],'In secure data-centre racks.','Thales Luna, Entrust nShield, AWS CloudHSM'],
  ['c-honey','Honeypot','L3–L7','ids','Decoy system that attracts attackers so their activity can be detected and studied.',['Early breach detection','Threat research'],'Inside or at the edge of the network.','T-Pot, Thinkst Canary, Cowrie']]],
 ['svc','Servers & services','server',[
  ['c-server','Server','L7','server','Computer that provides services (web, files, apps) to clients.',['Hosting websites and apps','Databases','File sharing'],'Data centre, server room or cloud.','Dell PowerEdge, HPE ProLiant, cloud VMs','server'],
  ['c-dns','DNS server','L7','globe','Turns names like example.com into IP addresses.',['Name resolution for every device','Internal domains','Filtering malicious domains'],'On-site and/or in the cloud.','BIND, Windows DNS, Unbound, Pi-hole, Cloudflare 1.1.1.1'],
  ['c-dhcp','DHCP server','L7','server','Hands out IP addresses, gateway and DNS settings automatically.',['Every client network','IP phone and AP provisioning'],'Router, firewall or a central server with relays.','Windows Server, ISC Kea, router built-ins'],
  ['c-ntp','NTP / PTP time server','L7','clock','Keeps every device clock in sync, often from GPS.',['Accurate logs and certificates','Trading and telecom (PTP)'],'Central, with a GPS antenna on the roof.','Meinberg, Microchip SyncServer, chrony'],
  ['c-dc','Directory server / domain controller','L7','key','Stores users, groups and policies and authenticates logins.',['Single sign-on','Group policy','RADIUS/LDAP back end'],'Data centre, plus replicas at sites.','Microsoft Active Directory, Entra ID, OpenLDAP, FreeIPA'],
  ['c-nas','NAS','L7','server','File storage appliance shared over the network (SMB/NFS).',['Shared folders','Backups','Media libraries'],'Office or home LAN.','Synology, QNAP, TrueNAS, NetApp'],
  ['c-san','SAN storage & FC switch','L1–L4','layers','Block storage over a dedicated network (Fibre Channel or iSCSI) that servers see as local disks.',['Databases and virtualisation','High-performance storage'],'Data centre, on its own fabric.','Dell PowerStore, Pure Storage, Brocade/Cisco MDS switches'],
  ['c-mail','Mail server','L7','server','Sends and receives email using SMTP, IMAP and POP3.',['Company email'],'Data centre or (usually) cloud.','Microsoft Exchange, Postfix, Google Workspace'],
  ['c-pbx','IP PBX / call manager','L7','phone','Runs phone calls over IP: extensions, voicemail, call routing.',['Office phone systems','Call centres'],'Server room or cloud.','Cisco CUCM, Asterisk, 3CX, Microsoft Teams Phone'],
  ['c-sbc','Session border controller','L3–L7','firewall','Firewall for VoIP: secures and translates SIP calls between networks.',['SIP trunks to a carrier','Teams Direct Routing'],'At the voice network edge.','Ribbon, AudioCodes, Oracle'],
  ['c-hyper','Hypervisor host','L2–L7','server','Server running many virtual machines, each with virtual NICs and switches.',['Server consolidation','Private cloud','VDI'],'Data centre racks.','VMware ESXi, Proxmox, Hyper-V, KVM'],
  ['c-print','Print server','L7','server','Queues and manages print jobs for shared printers.',['Office printing','Secure pull printing'],'Server room or cloud.','Windows Print Server, PaperCut, CUPS']]],
 ['app','Application delivery','lb',[
  ['c-lb','Load balancer','L4–L7','lb','Spreads requests across a pool of servers and removes failed ones.',['High-traffic websites','Scaling APIs','Zero-downtime updates'],'In front of server pools.','HAProxy, NGINX, F5 BIG-IP, AWS ELB','lb'],
  ['c-adc','Application delivery controller','L4–L7','lb','Advanced load balancer with TLS offload, caching, compression and a WAF.',['Enterprise apps','Offloading TLS from servers'],'In front of application tiers.','F5 BIG-IP, Citrix NetScaler, A10'],
  ['c-rproxy','Reverse proxy','L7','route','Receives requests for servers behind it: TLS termination, routing by URL, caching.',['Hosting many sites on one IP','API gateways','Kubernetes ingress'],'In front of web servers.','NGINX, Traefik, Envoy, Caddy'],
  ['c-cdn','CDN edge server','L7','globe','Caches content close to users so websites and video load fast.',['Video streaming','Software downloads','Website speed and DDoS absorption'],'Hundreds of PoPs worldwide, inside ISP networks.','Cloudflare, Akamai, Fastly, Netflix Open Connect'],
  ['c-gslb','Global server load balancer (GSLB)','L7 (DNS)','globe','Uses DNS to send users to the nearest or healthiest data centre.',['Multi-region apps','Disaster recovery'],'DNS layer, across sites.','F5 DNS, NS1, AWS Route 53, Cloudflare LB'],
  ['c-apigw','API gateway','L7','lock','Front door for APIs: authentication, rate limiting, routing and metrics.',['Microservices','Mobile app back ends','Partner APIs'],'In front of API services.','Kong, Apigee, AWS API Gateway, Azure APIM']]],
 ['end','Endpoints & IoT','pc',[
  ['c-pc','PC / laptop','L1–L7','laptop','General-purpose computer with a NIC or Wi-Fi card.',['Office work','Development','Remote work'],'Desks and homes.','Dell, Lenovo, HP, Apple'],
  ['c-phone','Smartphone / tablet','L1–L7','phone','Mobile device using Wi-Fi and cellular.',['Mobile work','BYOD','Scanning and payments'],'Everywhere.','iPhone, Android devices'],
  ['c-nic','NIC','L1–L2','nic','Network interface card: the port that gives a device its MAC address.',['Every networked device','Fast server uplinks (25–400G)','SmartNIC/DPU offload'],'Inside every host.','Intel, Broadcom, NVIDIA ConnectX/BlueField','nic'],
  ['c-ipphone','IP phone','L7','phone','Desk phone that makes calls over the network, usually powered by PoE.',['Office telephony','Call centres'],'Desks, plugged into a PoE switch (PC passes through).','Cisco, Poly, Yealink'],
  ['c-cam','IP camera & NVR','L7','search','Network cameras stream video to a network video recorder.',['Security CCTV','Traffic monitoring','Retail analytics'],'Walls and ceilings, PoE-powered, on their own VLAN.','Axis, Hikvision, Hanwha, Ubiquiti Protect'],
  ['c-printer','Network printer','L7','server','Printer with its own IP address, shared by everyone.',['Office printing and scanning'],'Office floors, on a printer VLAN.','HP, Canon, Brother, Xerox'],
  ['c-iot','IoT sensor / smart device','L1–L7','sensor','Small device that measures or controls something and reports over Wi-Fi, Zigbee, BLE or LoRa.',['Smart buildings','Temperature and air monitoring','Smart homes'],'Everywhere, on an isolated IoT network.','Shelly, Philips Hue, Nest, Milesight'],
  ['c-plc','PLC / HMI (OT)','L2–L7','tools','Industrial controllers and operator panels that run machines, using Modbus, PROFINET or EtherNet/IP.',['Factory automation','Water and power utilities'],'Plant floor, separated from IT by a firewall/DMZ.','Siemens S7, Rockwell Allen-Bradley, Schneider'],
  ['c-pos','POS terminal','L7','lock','Card payment and checkout device.',['Retail and hospitality'],'Shop counters, on a PCI-isolated network.','Verifone, Ingenico, Square'],
  ['c-thin','Thin client','L7','pc','Lightweight device that displays a desktop running on a server (VDI).',['Call centres','Hospitals','Secure kiosks'],'Desks, connected to VDI servers.','Dell Wyse, IGEL, HP thin clients'],
  ['c-media','Smart TV / streamer / console','L7','home','Consumer devices that stream video and games.',['Home entertainment','Digital signage'],'Homes, hotels and offices.','Roku, Apple TV, Chromecast, PlayStation, Xbox']]],
 ['ops','Management & infrastructure','tools',[
  ['c-console','Console / terminal server','L1–L7','term','Gives remote serial-console access to many devices, even when the network is down.',['Out-of-band management','Recovering locked-out devices'],'In each rack, on a separate management network or 4G link.','Opengear, Lantronix, Cisco 8000 Series terminal servers'],
  ['c-kvm','KVM over IP','L7','pc','Remote keyboard, video and mouse for servers, including BIOS screens.',['Remote data-centre administration'],'Server racks.','Raritan, Vertiv Avocent, server iDRAC/iLO'],
  ['c-pdu','Smart PDU / UPS card','L7','bolt','Networked power strips and UPS that can be monitored and power-cycled remotely.',['Rebooting hung devices','Power monitoring','Graceful shutdown on outage'],'In racks and server rooms.','APC by Schneider, Eaton, Vertiv'],
  ['c-inj','PoE injector / splitter','L1','bolt','Adds power to one Ethernet cable (injector) or separates it at the far end (splitter).',['Powering one AP or camera without a PoE switch'],'Between a normal switch port and the device.','TP-Link, Ubiquiti, Phihong'],
  ['c-panel','Patch panel','L1','cable','Rack panel where building cables terminate so ports can be patched to switches.',['Structured cabling in every comms room'],'In racks next to the switches.','Panduit, CommScope, Leviton'],
  ['c-nms','Network monitoring system','L7','chart','Polls devices with SNMP, flows and telemetry and alerts on problems.',['Uptime monitoring','Capacity planning','Alerting'],'Central server or SaaS.','Zabbix, PRTG, LibreNMS, SolarWinds, Datadog'],
  ['c-analyzer','Protocol analyzer','L1–L7','pcap','Captures and decodes packets for troubleshooting.',['Debugging slow apps','Security investigations'],'Laptop or appliance on a SPAN/TAP.','Wireshark, tcpdump, Fluke'],
  ['c-tester','Cable / Wi-Fi tester','L1–L2','cable','Handheld tools that certify cables or survey Wi-Fi.',['Installing and fixing cabling','Wi-Fi site surveys'],'In the technician’s toolbag.','Fluke Networks, NetAlly, Ekahau']]],
 ['virt','Virtual & cloud','cloud',[
  ['c-vswitch','Virtual switch','L2','switch','Software switch inside a hypervisor linking VMs to each other and to the physical NIC.',['VM networking','Micro-segmentation'],'Inside every hypervisor host.','VMware vDS, Open vSwitch, Hyper-V switch'],
  ['c-vrouter','Virtual router / firewall','L3–L7','router','Router or firewall running as a VM or container (NFV) instead of a hardware box.',['Cloud and branch virtualisation','Labs'],'On servers or in the cloud.','Cisco Catalyst 8000V, VyOS, pfSense VM, Palo Alto VM-Series'],
  ['c-vpc','Cloud VPC / VNet router','L3','cloud','The built-in router and route tables of a private cloud network.',['Isolating cloud workloads','Subnets per tier'],'Inside AWS, Azure or Google Cloud.','AWS VPC, Azure VNet, Google VPC'],
  ['c-natgw','Cloud NAT / internet gateway','L3','cloud','Managed gateways that give cloud subnets internet access (NAT outbound, IGW for public IPs).',['Private servers reaching updates','Public web tiers'],'At the edge of a cloud VPC.','AWS NAT/Internet Gateway, Azure NAT Gateway, Cloud NAT'],
  ['c-tgw','Transit gateway / cloud router','L3','route','Hub that connects many VPCs, VPNs and on-prem links.',['Hub-and-spoke cloud networks','Hybrid cloud'],'Cloud region hub.','AWS Transit Gateway, Azure Virtual WAN, GCP Cloud Router'],
  ['c-sg','Security group / cloud firewall','L3–L7','firewall','Stateful virtual firewall rules attached to cloud instances or subnets.',['Allowing only needed ports to VMs','Zero-trust segmentation'],'Attached to every cloud resource.','AWS Security Groups/Network Firewall, Azure NSG/Firewall'],
  ['c-sdn','SDN controller','Control plane','topo','Central brain that programs switches and routers through APIs.',['Data-centre fabrics','Campus automation','Intent-based networking'],'Data centre or cloud, managing the fabric.','Cisco ACI/Catalyst Center, VMware NSX, OpenDaylight, Juniper Apstra'],
  ['c-vtep','VXLAN VTEP','L2 over L3','layers','Wraps Layer 2 frames inside UDP so VLANs can stretch across a routed fabric.',['Multi-tenant data centres','Stretching networks between sites'],'In leaf switches or hypervisors.','Arista, Cisco Nexus, NSX, Linux'],
  ['c-k8s','Kubernetes networking (CNI / service mesh)','L3–L7','sandbox','Gives every container an IP, plus load balancing, policies and encrypted service-to-service traffic.',['Microservices','Cloud-native apps'],'Inside Kubernetes clusters.','Calico, Cilium, Istio, Linkerd']]]
];
const DVALL=DVCAT.flatMap(([k,n,ic,items])=>items.map(d=>({id:d[0],name:d[1],layer:d[2],ic:d[3],what:d[4],uses:d[5],sits:d[6],ex:d[7],anim:d[8],cat:k,catName:n})));
const DVPAIRS=[
 ['Hub vs switch vs router','A hub repeats bits to every port (L1). A switch forwards frames to one port by MAC (L2). A router forwards packets between networks by IP (L3).'],
 ['Modem vs router','The modem converts the ISP signal into Ethernet. The router connects your network to that link and does NAT, DHCP and firewalling. Home boxes often combine both.'],
 ['Router vs Layer 3 switch','Both route. A L3 switch routes between VLANs at wire speed with many Ethernet ports; a router has WAN features: NAT, VPN, BGP at the edge and many interface types.'],
 ['Access point vs extender vs mesh','An AP is cabled to the LAN. An extender repeats Wi-Fi over the air and halves throughput. Mesh nodes form a managed system, often with a dedicated backhaul radio.'],
 ['Firewall vs IDS vs IPS','A firewall allows or blocks by rules. An IDS watches a copy of traffic and alerts. An IPS sits inline and blocks attacks it recognises.'],
 ['Forward proxy vs reverse proxy vs load balancer','A forward proxy acts for users going out. A reverse proxy acts for servers taking requests in. A load balancer is a reverse proxy that spreads load across many servers.'],
 ['NAS vs SAN','A NAS shares files over the LAN (SMB/NFS). A SAN presents block storage on its own network (Fibre Channel/iSCSI) that servers see as local disks.'],
 ['ONT vs OLT','The OLT sits at the ISP and serves many homes. The ONT sits at each home and turns fiber into Ethernet.']];
let dvCat='all',dvOpen=null;
function dvCard(d){return `<article class="card dvc${dvOpen===d.id?' open':''}" id="${d.id}"><button class="dvh" data-dv="${d.id}" aria-expanded="${dvOpen===d.id}">${window.NBArt?`<span class="dvart">${NBArt.svg(d.id,{still:true,alt:d.name})}</span>`:`<span class="dico">${ico(d.ic)}</span>`}<span class="dvt"><b>${d.name}</b><small>${d.what}</small></span><span class="badge">${d.layer}</span></button>
  ${dvOpen===d.id?`<div class="dvb${window.NBArt?' wart':''}">${window.NBArt?`<div class="dvbig">${NBArt.svg(d.id,{alt:d.name})}</div>`:''}<h4>Use cases</h4><ul class="clean">${d.uses.map(u=>`<li>${u}</li>`).join('')}</ul><p><b>Where it sits:</b> ${d.sits}</p><p class="muted"><b>Examples:</b> ${d.ex}</p><div class="row">${d.anim?`<button class="btn sm pri" data-anim="${d.anim}">${ico('play')}Watch it work</button>`:''}${INSIDE[d.anim||d.ic]?`<button class="btn sm" data-dxo="in" data-base="${d.anim||d.ic}">${ico('search')}See inside</button><button class="btn sm" data-dxo="ts" data-base="${d.anim||d.ic}">${ico('wrench')}Troubleshoot</button>`:''}<span class="badge">${d.catName}</span></div></div>`:''}</article>`}
function dvRender(){const q=($('#devSearch').value||'').trim().toLowerCase();
  const m=d=>!q||[d.name,d.what,d.uses.join(' '),d.sits,d.ex,d.layer,d.catName].join(' ').toLowerCase().includes(q);
  const cnt=k=>DVALL.filter(d=>(k==='all'||d.cat===k)&&m(d)).length;
  $('#dvTabs').innerHTML=[['all','All','layers'],...DVCAT.map(c=>[c[0],c[1],c[2]])].map(([k,n])=>`<button class="chip${k===dvCat?' on':''}" data-c="${k}">${n} <small>${cnt(k)}</small></button>`).join('');
  const groups=DVCAT.filter(c=>dvCat==='all'||c[0]===dvCat).map(c=>[c,DVALL.filter(d=>d.cat===c[0]&&m(d))]).filter(g=>g[1].length);
  $('#dvGrid').innerHTML=groups.length?groups.map(([c,ds])=>`<h3 class="dvgh">${ico(c[2])}${c[1]} <small>${ds.length}</small></h3><div class="dvgrid">${ds.map(dvCard).join('')}</div>`).join(''):`<p class="muted" style="margin-top:12px">No device types match.</p>`;
  $('#dvCount').textContent=DVALL.length;if(window.NBArt){NBArt.watch($('#dvGrid'));NBArt.watch($('#devGrid'))}}
function dvShow(id){if(!DVALL.some(x=>x.id===id))return;dvOpen=id;dvCat='all';$('#devSearch').value='';$('#devSearch').dispatchEvent(new Event('input'));
  if(NB.curView()!=='devices')NB.showView('devices');
  setTimeout(()=>{const e=document.getElementById(id);if(e){e.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});e.querySelector('.dvh').focus({preventScroll:true})}},400)}
function dvInit(){
  $('#dvPairs').innerHTML=DVPAIRS.map(([t,d])=>`<details class="dvp"><summary>${t}</summary><p>${d}</p></details>`).join('');
  dvRender();
  $('#devSearch').addEventListener('input',dvRender);
  $('#dvTabs').onclick=e=>{const b=e.target.closest('[data-c]');if(b){dvCat=b.dataset.c;dvRender()}};
  $('#dvGrid').onclick=e=>{const a=e.target.closest('[data-anim]');if(a){NB.openDevice(a.dataset.anim);return}const x=e.target.closest('[data-dxo]');if(x){dxPending=x.dataset.dxo;NB.openDevice(x.dataset.base);return}
    const b=e.target.closest('[data-dv]');if(b){dvOpen=dvOpen===b.dataset.dv?null:b.dataset.dv;dvRender();const el=document.getElementById(b.dataset.dv);el&&el.querySelector('.dvh').focus()}}}

/* extra use cases: chain item [label, icon, encyclopedia id or animated device id] */
const UC2=[
 {t:'Hospital & healthcare',ic:'sensor',d:'Clinical devices, patient Wi-Fi and medical records share one building but must be strictly separated. Downtime can harm patients, so everything is redundant.',ch:[['Infusion pumps, monitors','sensor','c-iot'],['Medical-grade Wi-Fi','ap','c-ap'],['NAC (802.1X)','key','c-nac'],['Redundant core','l3switch','c-l3sw'],['NGFW segmentation','firewall','c-ngfw'],['EHR servers','server','c-server']],k:['Segmentation','802.1X','HA everywhere','HIPAA/GDPR']},
 {t:'School & university',ic:'book',d:'Thousands of students bring their own devices. Content filtering, high-density Wi-Fi in lecture halls and separate admin, student and guest networks.',ch:[['Student BYOD','phone','c-phone'],['High-density APs','ap','c-ap'],['Wireless controller','ap','c-wlc'],['Web filter proxy','globe','c-proxy'],['Campus core','l3switch','c-l3sw'],['Internet / NREN','globe','c-edge']],k:['eduroam','Content filtering','BYOD','High density']},
 {t:'Retail store chain',ic:'brief',d:'Hundreds of small shops each run tills, cameras and guest Wi-Fi, all managed centrally from the cloud with SD-WAN back to HQ.',ch:[['POS terminals','lock','c-pos'],['PoE switch','switch','c-poesw'],['IP cameras','search','c-cam'],['SD-WAN / UTM','route','c-sdwan'],['4G backup','phone','c-cell'],['HQ & payment cloud','cloud','c-vpc']],k:['PCI DSS','Zero-touch deploy','4G failover','Cloud managed']},
 {t:'Factory & industrial (OT)',ic:'tools',d:'Machines controlled by PLCs on rugged industrial Ethernet, kept apart from office IT by a DMZ firewall following the Purdue model.',ch:[['Sensors and drives','sensor','c-iot'],['PLC / HMI','tools','c-plc'],['Industrial switch ring','switch','c-indsw'],['OT firewall / DMZ','firewall','c-ngfw'],['IT network','l3switch','c-l3sw'],['Historian & MES','server','c-server']],k:['Purdue model','PROFINET/Modbus','Ring redundancy','IEC 62443']},
 {t:'Stadium & high-density Wi-Fi',ic:'ap',d:'60,000 people uploading video at once. Hundreds of directional APs under seats, small cells for mobile and massive uplinks.',ch:[['Fans’ phones','phone','c-phone'],['Under-seat APs','ap','c-ap'],['Small cells / DAS','ap','c-small'],['Wireless controllers','ap','c-wlc'],['Core switches','l3switch','c-stack'],['Multi-10G internet','globe','c-edge']],k:['Wi-Fi 6E/7','Directional antennas','DAS','Capacity planning']},
 {t:'Mobile 4G/5G network',ic:'phone',d:'Phones attach to cell sites, which backhaul over fiber to the mobile core, where gateways route traffic to the internet through carrier NAT.',ch:[['Phones and IoT','phone','c-phone'],['Cell site (gNodeB)','globe','c-gnb'],['Fiber backhaul','cable','c-dwdm'],['Mobile core (5GC)','server','c-vrouter'],['CGNAT','router','c-cgnat'],['Internet','globe','c-ixp']],k:['5G SA/NSA','Network slicing','Backhaul','CGNAT']},
 {t:'Video streaming & CDN',ic:'globe',d:'A film is stored once, then copied to CDN caches inside ISPs so millions can stream it without crossing the whole internet.',ch:[['Origin storage','server','c-san'],['Global load balancing','globe','c-gslb'],['CDN edge caches','globe','c-cdn'],['ISP network','router','c-bng'],['Home router','router','c-router'],['Smart TV','home','c-media']],k:['Caching','Anycast','Adaptive bitrate','Peering']},
 {t:'Remote worker',ic:'home',d:'An employee at home reaches company apps securely through a VPN or zero-trust service, with identity checked on every request.',ch:[['Laptop','laptop','c-pc'],['Home Wi-Fi router','router','c-router'],['Fiber ONT','modem','c-ont'],['ZTNA / VPN gateway','lock','c-vpnc'],['Identity provider','key','c-dc'],['SaaS and HQ apps','cloud','c-rproxy']],k:['MFA','ZTNA','Split tunnelling','Endpoint security']},
 {t:'Bank branch & ATMs',ic:'lock',d:'Heavily regulated: encrypted links to the data centre, isolated ATM and card networks, HSMs for PIN keys and full logging to a SIEM.',ch:[['ATMs and tellers','lock','c-pos'],['Branch router','router','c-router'],['Encrypted WAN','route','c-mpls'],['Data-centre firewall','firewall','c-ngfw'],['HSM','key','c-hsm'],['SIEM','chart','c-siem']],k:['PCI DSS','Encryption','HSM','Audit logging']},
 {t:'Remote site via satellite',ic:'globe',d:'Mines, ships and rural clinics with no cables connect through satellite terminals, with 4G as a backup where coverage exists.',ch:[['Site devices','pc','c-pc'],['Local switch & AP','switch','c-switch'],['SD-WAN router','route','c-sdwan'],['Satellite terminal','globe','c-sat'],['Satellite / ground station','globe','c-gnb'],['Internet & HQ','cloud','c-vpc']],k:['LEO vs GEO latency','WAN optimisation','Dual WAN','Solar power']},
 {t:'Smart home',ic:'home',d:'One ISP router serves phones, TVs, voice assistants and dozens of smart plugs and bulbs, ideally with IoT on a separate network.',ch:[['Bulbs and sensors','sensor','c-iot'],['Zigbee/Matter hub','gateway','c-lora'],['Mesh Wi-Fi','ap','c-mesh'],['Home router','router','c-router'],['Cable modem','modem','c-modem'],['Cloud apps','cloud','c-cdn']],k:['Matter/Thread','IoT VLAN','WPA3','UPnP off']},
 {t:'Cloud-native application',ic:'sandbox',d:'An app split into containers on Kubernetes, behind a cloud load balancer and WAF, with service mesh encryption between services.',ch:[['Users','globe','c-cdn'],['WAF / DDoS','lock','c-waf'],['Cloud load balancer','lb','c-lb'],['Ingress / API gateway','lock','c-apigw'],['Kubernetes pods','sandbox','c-k8s'],['Managed database','server','c-server']],k:['Kubernetes','Service mesh','Autoscaling','Infrastructure as code']}];
function ucExtra(){const g=$('#ucGrid');if(!g)return;const base=g.children.length;
  g.insertAdjacentHTML('beforeend',UC2.map((u,i)=>`<article class="card uc" id="uc-${base+i}"><h3><span class="dico" style="width:40px;height:40px">${ico(u.ic)}</span>${u.t}</h3><p class="muted" style="margin-top:10px">${u.d}</p>
   <div class="chain">${u.ch.map((c,k)=>(k?'<span class="cl"></span>':'')+`<button class="cn" data-cat="${c[2]}" data-ic="${c[1]}">${ico(c[1])}${c[0]}</button>`).join('')}</div>
   <div class="row">${u.k.map(k=>`<span class="badge">${k}</span>`).join('')}</div></article>`).join(''));
  g.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)dvShow(b.dataset.cat)})}

/* ================= device emulators ================= */
const EC={g:'#22e36b',a:'#ffb020',b:'#3da5ff',r:'#ff4d5e',v:'#b07cff',c:'#22d3ee',p:'#ff5cb8'};
const emEsc=v=>esc(String(v??''));
const fI=(k,l,v,o={})=>`<label class="emf"><span>${l}</span><input class="inp" data-k="${k}" value="${emEsc(v)}"${o.type?` type="${o.type}"`:''}${o.ph?` placeholder="${o.ph}"`:''}${o.ro?' readonly':''} autocomplete="off" spellcheck="false"></label>`;
const fS=(k,l,v,opts)=>`<label class="emf"><span>${l}</span><select class="inp" data-k="${k}">${opts.map(o=>{const [a,t]=Array.isArray(o)?o:[o,o];return `<option value="${a}"${String(a)===String(v)?' selected':''}>${t}</option>`}).join('')}</select></label>`;
const fT=(k,l,v)=>`<label class="emt"><input type="checkbox" data-k="${k}"${v?' checked':''}><span>${l}</span></label>`;
const rv=(root,k)=>{const e=root.querySelector(`[data-k="${k}"]`);return !e?undefined:e.type==='checkbox'?e.checked:e.value.trim()};
const tile=(t,v,c='')=>`<div class="emtile ${c}"><span>${t}</span><b>${v}</b></div>`;
const badge=(t,c)=>`<span class="embadge ${c}">${t}</span>`;
const ipIn=(ip,net,mask)=>{const a=ip2n(ip),b=ip2n(net),m=ip2n(mask);return a!==null&&b!==null&&m!==null&&((a&m)>>>0)===((b&m)>>>0)};
const tsNow=()=>new Date().toTimeString().slice(0,8);
/* front-panel LED / port helpers (SVG) */
const pLed=(x,y,c,st='on',lbl)=>`<g>${st!=='off'?`<circle cx="${x}" cy="${y}" r="6" fill="${c}" opacity=".22"/>`:''}<circle class="${st==='blink'?'led':st==='fast'?'led fast':''}" cx="${x}" cy="${y}" r="3.2" fill="${st==='off'?'#2a313b':c}" style="${st==='blink'?`animation-duration:${(.4+Math.random()*.9).toFixed(2)}s`:''}"/>${lbl?`<text x="${x}" y="${y+13}" class="pl">${lbl}</text>`:''}</g>`;
function pPort(x,y,n,label,o={}){const up=o.up,c=o.cable;
  return `<g class="pport${o.sel?' sel':''}" data-port="${n}" tabindex="0" role="button" aria-label="${label}${o.plug?' connected':' empty'}"><rect x="${x-4}" y="${y-14}" width="34" height="${c?62:44}" fill="transparent"/>
   ${o.vc?`<rect x="${x}" y="${y+26}" width="26" height="4" rx="2" fill="${o.vc}"/>`:''}
   <rect x="${x}" y="${y}" width="26" height="22" rx="3" fill="#0b0f15" stroke="${o.frame||'#8b95a3'}" stroke-width="1.4"/><rect x="${x+8}" y="${y+13}" width="10" height="7" fill="#26303c"/>
   ${o.plug?`<rect x="${x+3}" y="${y+3}" width="20" height="14" rx="2" fill="${c||'#3da5ff'}"/><path class="${o.flow?'flowp':''}" d="M${x+13} ${y+17}V${y+60}" stroke="${c||'#3da5ff'}" stroke-width="5" stroke-linecap="round"/>`:''}
   ${pLedMini(x+4,y-6,o.led||'off',up)}${o.poe?pLedMini(x+22,y-6,o.poe,1):''}
   <text x="${x+13}" y="${o.plug?y+74:y+42}" class="pl">${label}</text></g>`}
function pLedMini(x,y,st,on){const c=st==='amber'?EC.a:st==='poe'?'#facc15':st==='red'?EC.r:st==='storm'?EC.a:EC.g;return `<circle class="${st==='blink'?'led':st==='storm'?'led fast':''}" cx="${x}" cy="${y}" r="2.6" fill="${st==='off'?'#2a313b':c}" style="${st==='blink'?`animation-duration:${(.3+Math.random()*.8).toFixed(2)}s`:''}"/>`}
const pBody=(w,h,c1,c2,label,model)=>`<defs><linearGradient id="emb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="4" y="4" width="${w-8}" height="${h}" rx="10" fill="url(#emb)" stroke="#0008"/><rect x="6" y="6" width="${w-12}" height="3" rx="1.5" fill="#fff" opacity=".2"/><text x="20" y="26" class="pb">${label}</text><text x="20" y="38" class="pm">${model}</text>`;

/* ---------------- 1. home router ---------------- */
const ISP={user:'nb1234@isp.net',pass:'Learn-2-Route'};
const RCL=[{n:'Desktop',mac:'3C:52:82:11:A0:01',via:'lan1'},{n:'NAS',mac:'00:11:32:7B:9E:20',via:'lan2',ip:'192.168.0.20',svc:[443,5000,22]},{n:'Laptop',mac:'A4:83:E7:2C:10:5B',via:'5'},{n:'Phone',mac:'F0:99:B6:44:3D:8E',via:'5'},{n:'Smart-TV',mac:'7C:64:56:AA:12:9F',via:'2.4'},{n:'Unknown-7F',mac:'DE:AD:BE:EF:00:7F',via:'2.4',bad:1}];
const NB24=[{s:'Cafe-Free',ch:1,r:-62,c:EC.c},{s:'Flat-2B',ch:6,r:-55,c:EC.p},{s:'ZyXEL-88',ch:6,r:-67,c:EC.v},{s:'Office-24',ch:4,r:-71,c:EC.a},{s:'Printer-Direct',ch:9,r:-75,c:EC.b}];
const chLoad=ch=>NB24.reduce((a,n)=>{const d=Math.abs(ch-n.ch);return d<5?a+(100+n.r)*(1-d/5):a},0);
const rInet=S=>S.booted&&S.cfg.wanPlug&&S.cfg.wan.mode==='pppoe'&&S.cfg.wan.user===ISP.user&&S.cfg.wan.pass===ISP.pass;
function rClients(S){const c=S.cfg,out=[];let k=0;const s=ip2n(c.lan.start),e=ip2n(c.lan.end);
  RCL.forEach(x=>{let on=true;if(x.via==='lan1')on=c.lan1;if(x.via==='lan2')on=c.lan2;if(x.via!=='lan1'&&x.via!=='lan2')on=!S.rt.wifiDown&&(!x.bad||c.wifi.pass==='password');if(c.blocked.includes(x.mac))on=false;
   let ip=x.ip;if(!ip){ip=s!==null&&e!==null&&s+k<=e?n2ip(s+k):'169.254.'+(20+k)+'.7';k++}
   if(on&&S.booted)out.push({...x,ip,rssi:x.via==='lan1'||x.via==='lan2'?null:x.via==='5'?-48-(Math.random()*8|0):-61-(Math.random()*10|0)})});return out}
function rSpectrum(S){const W=420,H=120,X=c=>20+(c-1)*31,Y=r=>H-18-(100+r)*1.9;const bell=(ch,r,col,me)=>{const x=X(ch),y=Y(r),w=62;return `<path d="M${x-w} ${H-18}C${x-w/2} ${H-18} ${x-w/2} ${y} ${x} ${y}S${x+w/2} ${H-18} ${x+w} ${H-18}" fill="${col}" fill-opacity="${me?.18:.12}" stroke="${col}" stroke-width="${me?3:1.6}"${me?' stroke-dasharray="6 4"':''}/>`};
  return `<svg class="emspec" viewBox="0 0 ${W} ${H}" role="img" aria-label="2.4 GHz spectrum">${[1,6,11].map(c=>`<rect x="${X(c)-3}" y="4" width="6" height="${H-22}" fill="#22e36b" opacity=".12"/>`).join('')}${NB24.map(n=>bell(n.ch,n.r,n.c)).join('')}${bell(+S.cfg.wifi.ch24,-45,'#22e36b',1)}
   ${Array.from({length:13},(_,i)=>`<text x="${X(i+1)}" y="${H-4}" class="sx">${i+1}</text>`).join('')}${NB24.map(n=>`<text x="${X(n.ch)}" y="${Y(n.r)-4}" class="sx" fill="${n.c}">${n.s}</text>`).join('')}<text x="${X(+S.cfg.wifi.ch24)}" y="${Y(-45)-5}" class="sx" font-weight="700">YOU</text></svg>`}
const EMU_RTR={id:'rtr',name:'Home Wi-Fi router',model:'NB-AX3000',art:'router',ip:'192.168.0.1',http:true,
 desc:'A home router with modem uplink, Wi-Fi, DHCP and port forwarding. ISP letter: PPPoE user <b>nb1234@isp.net</b>, password <b>Learn-2-Route</b>.',
 series:[['Download',EC.b],['Upload',EC.g],['Wi-Fi',EC.p]],
 init:()=>({admin:'admin',wanPlug:false,lan1:true,lan2:true,wan:{mode:'dhcp',user:'',pass:''},wifi:{ssid:'NB-Home-3F2A',sec:'wpa2',pass:'password',ch24:'3',ch5:'36',w5:'80',guest:false},lan:{ip:'192.168.0.1',mask:'255.255.255.0',start:'192.168.0.100',end:'192.168.0.199',lease:'24'},pf:[],blocked:[],fw:'1.0.2'}),
 boot:['U-Boot 2023.04 (NB-AX3000)','DRAM: 512 MiB · Flash: 128 MiB','Starting kernel 5.15.137 …','Mounting rootfs … ok','Starting network: br-lan 192.168.0.1/24','Starting dnsmasq (DHCP + DNS) … ok','Wi-Fi: 2.4 GHz radio up · 5 GHz radio up','Web admin listening on http://192.168.0.1'],
 panel(S){const c=S.cfg,on=S.booted,inet=rInet(S),wifi=on&&!S.rt.wifiDown,cl=rClients(S);
  return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#3b82f6','#1e3a8a','NB-AX3000','Wi-Fi 6 router')}
   ${pLed(150,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(180,30,inet?EC.g:EC.a,on?(inet?'blink':c.wanPlug?'on':'off'):'off','NET')}${pLed(210,30,EC.c,wifi?'blink':'off','2.4G')}${pLed(240,30,EC.v,wifi?'blink':'off','5G')}
   ${pPort(276,24,'wan','WAN',{plug:c.wanPlug,cable:'#facc15',frame:'#60a5fa',led:on&&c.wanPlug?(inet?'blink':'on'):'off',flow:inet})}
   ${pPort(318,24,'lan1','LAN1',{plug:c.lan1,cable:EC.b,frame:'#facc15',led:on&&c.lan1?'blink':'off',flow:on})}${pPort(354,24,'lan2','LAN2',{plug:c.lan2,cable:EC.v,frame:'#facc15',led:on&&c.lan2?'blink':'off',flow:on})}${pPort(390,24,'lan3','LAN3',{frame:'#facc15'})}
   <text x="20" y="72" class="pm">${on?`${cl.length} clients · ${inet?'online':'no internet'}`:''}</text></svg>`},
 port(S,p){const c=S.cfg;if(p==='wan'){c.wanPlug=!c.wanPlug;emLog(S,c.wanPlug?'WAN: link up 1000 Mb/s full duplex (cable to modem)':'WAN: link down',c.wanPlug?'g':'r');if(c.wanPlug&&S.booted)rConnect(S)}
  else if(p==='lan1'||p==='lan2'){c[p]=!c[p];emLog(S,`${p.toUpperCase()}: link ${c[p]?'up':'down'} (${p==='lan1'?'Desktop':'NAS'})`,c[p]?'g':'a')}else emLog(S,'LAN3: nothing to plug in here yet.','m')},
 tick(S){const inet=rInet(S),wifi=!S.rt.wifiDown;if(S.rt.wifiDown&&--S.rt.wifiDown===0){emLog(S,'Wi-Fi: radios back up','g');rClients(S).filter(x=>!/lan/.test(x.via)).forEach(x=>emLog(S,`${x.n} associated on ${x.via} GHz (${S.cfg.wifi.sec.toUpperCase()})`,'b'))}
  if(S.rt.fwu!=null){S.rt.fwu+=20;if(S.rt.fwu>=100){S.rt.fwu=null;S.cfg.fw='1.1.0';emSave(S);emLog(S,'Firmware 1.1.0 written. Rebooting…','v');emReboot(S);return [0,0,0]}}
  if(Math.random()<.08&&inet)emLog(S,pick(['Laptop: DNS query youtube.com','Phone: HTTPS to api.weather.example','Smart-TV: streaming 8 Mb/s','Desktop: Windows Update download']),'m');
  if(S.cfg.wifi.pass==='password'&&!S.cfg.blocked.includes('DE:AD:BE:EF:00:7F')&&wifi&&Math.random()<.12)emLog(S,'Unknown-7F: scanning 192.168.0.0/24 …','r');
  return inet?[30+Math.random()*60,5+Math.random()*15,wifi?20+Math.random()*40:0]:[0,0,wifi?5+Math.random()*10:0]},
 pages:[
  {id:'dash',t:'Status',live:1,html(S){const c=S.cfg,inet=rInet(S),cl=rClients(S),w=c.wifi;
   const warn=[];if(c.admin==='admin')warn.push('The admin password is still the default <b>admin</b>.');if(w.sec==='open')warn.push('Wi-Fi is <b>open</b>: anyone nearby can join and sniff traffic.');if(w.sec==='wep')warn.push('<b>WEP</b> can be cracked in minutes.');if(w.pass==='password'||w.pass.length<12)warn.push('The Wi-Fi passphrase is weak.');if(c.fw!=='1.1.0'&&inet)warn.push('A firmware update with security fixes is available.');if(cl.some(x=>x.bad))warn.push('An <b>unknown device</b> is connected.');
   const why=!c.wanPlug?'No cable in the WAN port':c.wan.mode!=='pppoe'?'ISP expects PPPoE, not '+c.wan.mode.toUpperCase():(c.wan.user!==ISP.user||c.wan.pass!==ISP.pass)?'PPPoE authentication failed':'';
   return `<div class="emtiles">${tile('Internet',inet?'Connected':'Offline',inet?'ok':'bad')}${tile('WAN IP',inet?'203.0.113.45':'—')}${tile('Wi-Fi',emEsc(w.ssid))}${tile('Security',w.sec.toUpperCase(),w.sec==='wpa3'||w.sec==='wpa23'?'ok':w.sec==='wpa2'?'':'bad')}${tile('Clients',cl.length)}${tile('Firmware',c.fw)}</div>
    ${why?`<p class="emnote bad">${ico('info')} ${why}.</p>`:''}<h4>Security check</h4>${warn.length?`<ul class="emwarn">${warn.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<p class="emnote ok">${ico('check')} No problems found.</p>`}`}},
  {id:'wan',t:'Internet',html(S){const w=S.cfg.wan;return `<p class="muted">How the router reaches your ISP. Your ISP letter says: PPPoE, user <code>${ISP.user}</code>, password <code>${ISP.pass}</code>.</p><div class="emform">${fS('mode','Connection type',w.mode,[['dhcp','Dynamic IP (DHCP)'],['pppoe','PPPoE'],['static','Static IP']])}${fI('user','PPPoE username',w.user)}${fI('pass','PPPoE password',w.pass,{type:'password'})}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save &amp; connect</button></div><div class="emmsg"></div>`},
   act:{save(S,R){Object.assign(S.cfg.wan,{mode:rv(R,'mode'),user:rv(R,'user'),pass:rv(R,'pass')});rConnect(S);return rInet(S)?['Connected. Public IP 203.0.113.45 assigned by the ISP.','ok']:['Saved, but the connection is not up yet. Check the console log.','bad']}}},
  {id:'wifi',t:'Wireless',html(S){const w=S.cfg.wifi;const L=[1,6,11,3].map(c=>`ch ${c}: <b>${chLoad(c).toFixed(0)}</b>`).join(' · ');
   return `<div class="emform">${fI('ssid','Network name (SSID)',w.ssid)}${fS('sec','Security',w.sec,[['open','Open (none)'],['wep','WEP'],['wpa2','WPA2-Personal'],['wpa23','WPA2/WPA3 mixed'],['wpa3','WPA3-Personal']])}${fI('pass','Passphrase',w.pass,{type:'text'})}${fS('ch24','2.4 GHz channel',w.ch24,Array.from({length:13},(_,i)=>String(i+1)))}${fS('ch5','5 GHz channel',w.ch5,['36','40','44','48','149','153','157','161'])}${fS('w5','5 GHz width',w.w5,['20','40','80','160'])}</div>${fT('guest','Guest network (isolated from your devices)',w.guest)}
    <h4>2.4 GHz neighbours</h4>${rSpectrum(S)}<p class="muted" style="font-size:13px">Interference score (lower is better): ${L}. Only 1, 6 and 11 do not overlap.</p><div class="row"><button class="btn pri" data-act="save">${ico('check')}Apply</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const p=rv(R,'pass'),sec=rv(R,'sec');if(sec!=='open'&&p.length<8)return ['WPA passphrases must be at least 8 characters.','bad'];const w=S.cfg.wifi;const changed=['ssid','sec','pass'].some(k=>w[k]!==rv(R,k));Object.assign(w,{ssid:rv(R,'ssid')||w.ssid,sec,pass:p,ch24:rv(R,'ch24'),ch5:rv(R,'ch5'),w5:rv(R,'w5'),guest:rv(R,'guest')});
    S.rt.wifiDown=3;emLog(S,`Wi-Fi: applying settings (SSID ${w.ssid}, ${sec.toUpperCase()}, 2.4 GHz ch ${w.ch24}, 5 GHz ch ${w.ch5}/${w.w5} MHz) — radios restarting`,'a');if(changed&&w.pass!=='password')emLog(S,'Clients without the new passphrase will not be able to reconnect.','m');
    return [sec==='wep'||sec==='open'?'Applied, but this security mode is unsafe.':'Applied. Wireless clients reconnect in a few seconds.',sec==='wep'||sec==='open'?'bad':'ok']}}},
  {id:'lan',t:'LAN & DHCP',html(S){const l=S.cfg.lan;return `<div class="emform">${fI('ip','Router LAN IP',l.ip,{ro:1})}${fI('mask','Subnet mask',l.mask,{ro:1})}${fI('start','DHCP pool start',l.start)}${fI('end','DHCP pool end',l.end)}${fS('lease','Lease time (hours)',l.lease,['1','8','24','168'])}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const s=rv(R,'start'),e=rv(R,'end'),l=S.cfg.lan;if(!ipIn(s,l.ip,l.mask)||!ipIn(e,l.ip,l.mask))return ['The pool must be inside 192.168.0.0/24.','bad'];if(ip2n(s)>ip2n(e))return ['Pool start must come before pool end.','bad'];if(ip2n(s)<=ip2n(l.ip)&&ip2n(e)>=ip2n(l.ip))return ['The pool must not include the router’s own address.','bad'];Object.assign(l,{start:s,end:e,lease:rv(R,'lease')});emLog(S,`dnsmasq: DHCP range ${s} – ${e}, lease ${l.lease}h`,'b');return ['Saved. Clients get new addresses when they renew.','ok']}}},
  {id:'clients',t:'Clients',live:1,html(S){const cl=rClients(S);const bl=S.cfg.blocked;
   return `<table class="emtab"><thead><tr><th>Device</th><th>IP</th><th>MAC</th><th>Link</th><th></th></tr></thead><tbody>${cl.map(x=>`<tr class="${x.bad?'bad':''}"><td><b>${x.n}</b></td><td class="mono">${x.ip}</td><td class="mono">${x.mac}</td><td>${x.rssi?`${x.via} GHz · ${x.rssi} dBm <span class="rssi">${'▮'.repeat(x.rssi>-55?4:x.rssi>-65?3:2)}</span>`:'Ethernet '+x.via.toUpperCase()}</td><td><button class="btn sm" data-act="block" data-mac="${x.mac}">Block</button></td></tr>`).join('')}</tbody></table>
    ${bl.length?`<h4>Blocked</h4><p>${bl.map(m=>`<span class="chip">${m} <button class="linkbtn" data-act="unblock" data-mac="${m}">unblock</button></span>`).join(' ')}</p>`:''}`},
   act:{block(S,R,b){S.cfg.blocked.push(b.dataset.mac);emLog(S,`MAC filter: ${b.dataset.mac} denied`,'a')},unblock(S,R,b){S.cfg.blocked=S.cfg.blocked.filter(m=>m!==b.dataset.mac)}}},
  {id:'pf',t:'Port forwarding',html(S){const pf=S.cfg.pf;return `<p class="muted">Send connections arriving at your public IP to a device inside. The NAS (192.168.0.20) serves HTTPS on 443.</p>
   <table class="emtab"><thead><tr><th>Name</th><th>Protocol</th><th>External port</th><th>Internal IP</th><th>Internal port</th><th></th></tr></thead><tbody>${pf.map((r,i)=>`<tr><td>${emEsc(r.name)}</td><td>${r.proto.toUpperCase()}</td><td class="mono">${r.ext}</td><td class="mono">${emEsc(r.ip)}</td><td class="mono">${r.int}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="6" class="muted">No rules yet.</td></tr>'}</tbody></table>
   <div class="emform">${fI('name','Name','NAS web')}${fS('proto','Protocol','tcp',['tcp','udp'])}${fI('ext','External port','',{ph:'443'})}${fI('ip','Internal IP','',{ph:'192.168.0.20'})}${fI('int','Internal port','',{ph:'443'})}</div><div class="row"><button class="btn" data-act="add">${ico('plus')}Add rule</button></div>
   <h4>Test from the internet</h4><div class="row">${fS('tproto','','tcp',['tcp','udp'])}${fI('tport','','443',{ph:'port'})}<button class="btn pri" data-act="test">Test 203.0.113.45</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const ext=+rv(R,'ext'),int=+rv(R,'int'),ip=rv(R,'ip');if(!(ext>0&&ext<65536&&int>0&&int<65536))return ['Ports must be 1–65535.','bad'];if(!ipIn(ip,'192.168.0.0','255.255.255.0'))return ['The internal IP must be on 192.168.0.0/24.','bad'];S.cfg.pf.push({name:rv(R,'name')||'Rule',proto:rv(R,'proto'),ext,ip,int});emLog(S,`NAT: forward ${rv(R,'proto')}/${ext} → ${ip}:${int}`,'v')},
    del(S,R,b){S.cfg.pf.splice(+b.dataset.i,1)},
    test(S,R){const pr=rv(R,'tproto'),p=+rv(R,'tport');if(!rInet(S))return ['Timed out: the router is not online.','bad'];const r=S.cfg.pf.find(x=>x.proto===pr&&x.ext===p);if(!r)return [`Closed: no forwarding rule for ${pr}/${p}, so the router drops it.`,'bad'];const d=rClients(S).find(x=>x.ip===r.ip);if(!d)return [`Forwarded to ${r.ip}:${r.int}, but no device answers there.`,'bad'];if(!(d.svc||[]).includes(r.int))return [`${d.n} is reachable but nothing listens on port ${r.int}.`,'bad'];S.rt.pfOk=1;emLog(S,`NAT: 198.51.100.9:${50000+(Math.random()*999|0)} → ${r.ip}:${r.int} (${d.n}) OK`,'g');return [`Open! ${pr}/${p} reaches ${d.n} at ${r.ip}:${r.int}.`,'ok']}}},
  {id:'admin',t:'Administration',html(S){return `<h4>Admin password</h4><div class="emform">${fI('cur','Current password','',{type:'password'})}${fI('npw','New password','',{type:'password'})}</div><div class="row"><button class="btn pri" data-act="pw">Change password</button></div>
   <h4>Firmware</h4><p>Installed: <b>${S.cfg.fw}</b>${S.rt.fwu!=null?` · installing… ${S.rt.fwu}%`:''}</p><div class="row"><button class="btn" data-act="check">Check for updates</button>${S.rt.fwAvail&&S.cfg.fw!=='1.1.0'?`<button class="btn acc" data-act="upd">Install 1.1.0</button>`:''}</div>
   <h4>System</h4><div class="row"><button class="btn" data-act="reboot">${ico('reset')}Reboot</button><button class="btn" data-act="factory">Factory reset</button></div><div class="emmsg"></div>`},
   act:{pw(S,R){if(rv(R,'cur')!==S.cfg.admin)return ['Current password is wrong.','bad'];const n=rv(R,'npw');if(n.length<8||['admin','password','12345678'].includes(n))return ['Use at least 8 characters, and not a common password.','bad'];S.cfg.admin=n;emLog(S,'Admin password changed','g');return ['Password changed. Remember it: you need it to log in.','ok']},
    check(S){if(!rInet(S))return ['Cannot reach the update server: the router is offline.','bad'];S.rt.fwAvail=1;return ['Firmware 1.1.0 is available: fixes CVE-2024-NB01 (remote code execution in the web admin).','ok']},
    upd(S){S.rt.fwu=0;emLog(S,'Downloading firmware 1.1.0 … verifying signature … ok','v');return ['Installing. Do not switch off the router.','ok']},
    reboot(S){emReboot(S);return false},factory(S){S.cfg=EMU_RTR.init();emSave(S);emLog(S,'Factory reset: all settings restored to defaults','r');emReboot(S);return false}}}],
 tasks:[['wan','Plug the WAN cable into the modem (tap the WAN port).',S=>S.cfg.wanPlug],['pppoe','Get online using the ISP’s PPPoE details.',S=>rInet(S)],['admin','Change the default admin password.',S=>S.cfg.admin!=='admin'],
  ['wifi','Secure Wi-Fi with WPA3 (or WPA2/WPA3) and a passphrase of 12+ characters.',S=>['wpa3','wpa23'].includes(S.cfg.wifi.sec)&&S.cfg.wifi.pass.length>=12],['chan','Move 2.4 GHz to the least crowded non-overlapping channel.',S=>S.cfg.wifi.ch24==='11'],
  ['intruder','Get the unknown device off your network.',S=>S.cfg.blocked.includes('DE:AD:BE:EF:00:7F')||S.cfg.wifi.pass!=='password'],['pf','Forward TCP 443 to the NAS and test it from the internet.',S=>!!S.rt.pfOk||S.cfg.pf.some(r=>r.proto==='tcp'&&r.ext===443&&r.ip==='192.168.0.20'&&r.int===443)],['fw','Install the firmware security update.',S=>S.cfg.fw==='1.1.0']]};
function rConnect(S){const c=S.cfg;if(!S.booted)return;if(!c.wanPlug){emLog(S,'WAN: no cable','r');return}
 if(c.wan.mode==='dhcp'){emLog(S,'WAN DHCP: DISCOVER sent … no offer (this ISP uses PPPoE)','r');return}
 if(c.wan.mode==='static'){emLog(S,'WAN static: gateway unreachable (the ISP has not assigned you a static IP)','r');return}
 emLog(S,'PPPoE: PADI → PADO from BRAS-LON-04 → PADR → PADS session 0x2a1','b');
 if(c.wan.user!==ISP.user||c.wan.pass!==ISP.pass){emLog(S,'PPPoE: CHAP authentication failed (wrong username or password)','r');return}
 emLog(S,'PPPoE: authenticated. IP 203.0.113.45, DNS 198.51.100.53, MTU 1492','g')}

/* ---------------- 2. managed switch ---------------- */
const SWD=[{dev:'PC-Sales-1',mac:'00:50:56:A1:00:11'},{dev:'PC-Sales-2',mac:'00:50:56:A1:00:12'},{dev:'PC-HR',mac:'00:50:56:A1:00:21'},{dev:'Printer',mac:'00:1B:A9:4C:2E:10'},{dev:'Access point',mac:'D8:B3:70:11:22:33',need:12.9},{dev:'IP camera',mac:'AC:CC:8E:44:55:66',need:6.5},{dev:'Router',mac:'00:1A:2B:3C:4D:01',rtr:1},{dev:null}];
const VCOL={1:'#94a3b8',10:EC.b,20:EC.p,30:EC.g,40:EC.a};const vcol=v=>VCOL[v]||EC.v;
function swUp(S,i){const p=S.cfg.ports[i],d=SWD[i];if(!S.booted||!p.en)return false;if(i===7)return S.cfg.loop;if(d.need&&!p.poe)return false;if(d.need&&!swPow(S).ok.includes(i))return false;return true}
function swPow(S){let used=0;const ok=[];S.cfg.ports.forEach((p,i)=>{const n=SWD[i].need||0;if(p.poe&&p.en&&n){if(used+n<=S.cfg.budget){used+=n;ok.push(i)}}});return {used,ok}}
const swStorm=S=>S.booted&&S.cfg.loop&&S.cfg.ports[7].en&&!S.cfg.stp;
const swV=(S,i)=>{const p=S.cfg.ports[i];return p.mode==='access'?[+p.vlan]:p.allowed.map(Number)};
const EMU_SW={id:'sw',name:'Managed PoE switch',model:'NB-SW8P',art:'switch',ip:'10.0.0.2',
 desc:'An 8-port managed PoE switch. Port 7 goes to the router, port 5 is an access point, port 6 an IP camera. Port 8 has a loose cable from the meeting room.',
 series:[['Unicast',EC.b],['Broadcast',EC.a],['CPU %',EC.r]],
 init:()=>({vlans:{1:'default'},ports:SWD.map((d,i)=>({en:true,mode:'access',vlan:1,allowed:[1],poe:i===4,desc:d.dev||''})),stp:false,loop:false,budget:20,iso:false}),
 boot:['NB-SW8P Boot ROM 1.04','Loading switch OS 9.3.2 …','Initialising ASIC: 8 × 1G ports, 2 MB packet buffer','PoE controller: budget 20 W','Loading startup-config … done','Management VLAN 1, IP 10.0.0.2/24','Web server started on https://10.0.0.2'],
 panel(S){const on=S.booted,st=swStorm(S),pw=swPow(S);let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#475569','#0f172a','NB-SW8P','8 × 1G PoE')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(158,30,EC.r,st?'fast':'off','LOOP')}${pLed(186,30,'#facc15',on&&pw.used?'on':'off','PoE')}`;
  S.cfg.ports.forEach((p,i)=>{const up=swUp(S,i),d=SWD[i],blk=i===7&&S.cfg.loop&&S.cfg.stp&&on;s+=pPort(212+i*28,24,i+1,String(i+1),{plug:i<7||S.cfg.loop,cable:i===7?EC.a:vcol(swV(S,i)[0]),led:!up?'off':st?'storm':blk?'amber':'blink',poe:pw.ok.includes(i)&&on?'poe':null,vc:on?vcol(swV(S,i)[0]):null,sel:S.rt.sel===i+1,flow:up&&!blk,up})});
  return s+`<text x="20" y="72" class="pm">${on?(st?'BROADCAST STORM':`${S.cfg.ports.filter((p,i)=>swUp(S,i)).length} ports up · PoE ${pw.used.toFixed(1)}/${S.cfg.budget} W`):''}</text></svg>`},
 port(S,n){n=+n;S.rt.sel=S.rt.sel===n?null:n;if(n===8){S.cfg.loop=!S.cfg.loop;emLog(S,S.cfg.loop?'Port 8: link up. (The meeting-room desk switch is also cabled to port 4: a loop!)':'Port 8: link down',S.cfg.loop?'a':'m')}},
 sel(S){const i=S.rt.sel;if(!i)return '';const p=S.cfg.ports[i-1],d=SWD[i-1];return `<b>Port ${i}</b> · ${d.dev||(S.cfg.loop?'Meeting-room desk switch':'empty')} · ${swUp(S,i-1)?'up':'down'} · ${p.mode==='access'?'access VLAN '+p.vlan:'trunk '+p.allowed.join(',')}${d.need?` · needs ${d.need} W PoE`:''}`},
 tick(S){const st=swStorm(S);S.rt.mac=S.rt.mac||{};
  if(S.booted)S.cfg.ports.forEach((p,i)=>{if(swUp(S,i)&&SWD[i].mac&&Math.random()<.5)S.rt.mac[SWD[i].mac]={port:i+1,vlan:swV(S,i)[0],age:0}});
  Object.values(S.rt.mac).forEach(e=>e.age++);
  if(st){emLog(S,pick(['%SW-4-MACFLAP: 00:1B:A9:4C:2E:10 moving between port 4 and port 8','Broadcast rate on port 8: 148,000 pps','%SW-2-CPU: CPU 100%, management plane unresponsive','ARP request from 00:50:56:A1:00:11 seen 9,312 times in 1 s']),'r');S.cpu=99}
  else if(S.booted&&S.cfg.loop&&S.cfg.stp&&!S.rt.stpLog){S.rt.stpLog=1;emLog(S,'STP: port 8 is Alternate/BLOCKING — loop prevented','g')}
  if(!S.cfg.loop)S.rt.stpLog=0;
  const ups=S.cfg.ports.filter((p,i)=>swUp(S,i)).length;return st?[5,95+Math.random()*5,99]:[ups*(6+Math.random()*6),2+Math.random()*4,4+Math.random()*8]},
 pages:[
  {id:'dash',t:'Dashboard',live:1,html(S){const st=swStorm(S),pw=swPow(S);
   return `<div class="emtiles">${tile('Ports up',S.cfg.ports.filter((p,i)=>swUp(S,i)).length+' / 8')}${tile('VLANs',Object.keys(S.cfg.vlans).join(', '))}${tile('PoE',pw.used.toFixed(1)+' / '+S.cfg.budget+' W',pw.used>S.cfg.budget*.9?'bad':'')}${tile('STP',S.cfg.stp?'On':'Off',S.cfg.stp?'ok':'')}${tile('CPU',Math.round(S.cpu)+'%',S.cpu>80?'bad':'')}</div>
    ${st?`<p class="emnote bad">${ico('info')} Broadcast storm! Port 8 created a loop and Spanning Tree is off. Unplug port 8 or turn STP on.</p>`:''}
    <div class="swgrid">${S.cfg.ports.map((p,i)=>`<div class="swp ${swUp(S,i)?'up':''}" style="--vc:${vcol(swV(S,i)[0])}"><b>${i+1}</b><span>${SWD[i].dev||(S.cfg.loop?'Desk switch':'—')}</span><small>${p.mode==='access'?'VLAN '+p.vlan:'Trunk '+p.allowed.join(',')}</small></div>`).join('')}</div>`}},
  {id:'ports',t:'Ports',html(S){return `<table class="emtab"><thead><tr><th>Port</th><th>Enabled</th><th>Device</th><th>Status</th></tr></thead><tbody>${S.cfg.ports.map((p,i)=>`<tr><td><b>${i+1}</b></td><td><input type="checkbox" data-act="en" data-i="${i}"${p.en?' checked':''} aria-label="Enable port ${i+1}"></td><td>${SWD[i].dev||(S.cfg.loop?'Desk switch':'—')}</td><td>${swUp(S,i)?badge('up','ok'):badge('down','bad')}</td></tr>`).join('')}</tbody></table>`},
   act:{en(S,R,b){const p=S.cfg.ports[+b.dataset.i];p.en=b.checked;emLog(S,`Interface Gi0/${+b.dataset.i+1}: ${p.en?'no shutdown':'administratively down'}`,p.en?'g':'a')}}},
  {id:'vlans',t:'VLANs',html(S){const V=Object.entries(S.cfg.vlans);
   return `<div class="row" style="flex-wrap:wrap;gap:6px">${V.map(([id,n])=>`<span class="chip" style="border-color:${vcol(id)}"><b style="color:${vcol(id)}">${id}</b> ${emEsc(n)}${id!=='1'?` <button class="linkbtn" data-act="delv" data-v="${id}" aria-label="Delete VLAN ${id}">×</button>`:''}</span>`).join('')}</div>
    <div class="row" style="margin-top:8px">${fI('vid','VLAN ID','',{ph:'10'})}${fI('vname','Name','',{ph:'Sales'})}<button class="btn" data-act="addv">${ico('plus')}Create VLAN</button></div><div class="emmsg"></div>
    <h4>Port membership</h4><table class="emtab"><thead><tr><th>Port</th><th>Device</th><th>Mode</th><th>Access VLAN</th><th>Trunk allowed</th></tr></thead><tbody>${S.cfg.ports.map((p,i)=>`<tr><td><b>${i+1}</b></td><td>${SWD[i].dev||'—'}</td><td><select class="inp sm" data-act="mode" data-i="${i}"><option${p.mode==='access'?' selected':''}>access</option><option${p.mode==='trunk'?' selected':''}>trunk</option></select></td>
     <td>${p.mode==='access'?`<select class="inp sm" data-act="vlan" data-i="${i}">${V.map(([id])=>`<option${+id===+p.vlan?' selected':''}>${id}</option>`).join('')}</select>`:'—'}</td><td>${p.mode==='trunk'?V.map(([id])=>`<label class="emck"><input type="checkbox" data-act="allow" data-i="${i}" data-v="${id}"${p.allowed.map(String).includes(id)?' checked':''}>${id}</label>`).join(''):'—'}</td></tr>`).join('')}</tbody></table>`},
   act:{addv(S,R){const id=+rv(R,'vid');if(!(id>=2&&id<=4094))return ['VLAN IDs are 2–4094 (1 is the default VLAN).','bad'];S.cfg.vlans[id]=rv(R,'vname')||'VLAN'+id;emLog(S,`vlan ${id} name ${S.cfg.vlans[id]}`,'b')},
    delv(S,R,b){const v=b.dataset.v;delete S.cfg.vlans[v];S.cfg.ports.forEach(p=>{if(String(p.vlan)===v)p.vlan=1;p.allowed=p.allowed.filter(x=>String(x)!==v);if(!p.allowed.length)p.allowed=[1]});emLog(S,`no vlan ${v} (ports moved to VLAN 1)`,'a')},
    mode(S,R,b){const p=S.cfg.ports[+b.dataset.i];p.mode=b.value;if(p.mode==='trunk'&&!p.allowed.length)p.allowed=[1];emLog(S,`Gi0/${+b.dataset.i+1}: switchport mode ${p.mode}`,'b')},
    vlan(S,R,b){const p=S.cfg.ports[+b.dataset.i];p.vlan=+b.value;emLog(S,`Gi0/${+b.dataset.i+1}: switchport access vlan ${p.vlan}`,'b')},
    allow(S,R,b){const p=S.cfg.ports[+b.dataset.i],v=+b.dataset.v;p.allowed=b.checked?[...new Set([...p.allowed.map(Number),v])].sort((a,c)=>a-c):p.allowed.map(Number).filter(x=>x!==v);emLog(S,`Gi0/${+b.dataset.i+1}: trunk allowed vlan ${p.allowed.join(',')||'none'}`,'b')}}},
  {id:'poe',t:'PoE',html(S){const pw=swPow(S);return `<p>Budget <b>${S.cfg.budget} W</b>, in use <b>${pw.used.toFixed(1)} W</b></p><div class="embar"><i style="width:${Math.min(100,pw.used/S.cfg.budget*100)}%"></i></div>
   <table class="emtab"><thead><tr><th>Port</th><th>Device</th><th>PoE</th><th>Draw</th></tr></thead><tbody>${S.cfg.ports.map((p,i)=>`<tr><td>${i+1}</td><td>${SWD[i].dev||'—'}</td><td><input type="checkbox" data-act="poe" data-i="${i}"${p.poe?' checked':''} aria-label="PoE on port ${i+1}"></td><td>${p.poe?(SWD[i].need?(pw.ok.includes(i)?SWD[i].need+' W':badge('denied: budget','bad')):'0 W (not a PoE device)'):'—'}</td></tr>`).join('')}</tbody></table>`},
   act:{poe(S,R,b){const i=+b.dataset.i;S.cfg.ports[i].poe=b.checked;const d=SWD[i];emLog(S,b.checked?(d.need?`PoE Gi0/${i+1}: ${d.dev} detected, class ${d.need>7?3:2}, powering ${d.need} W`:`PoE Gi0/${i+1}: no powered device detected`):`PoE Gi0/${i+1}: power off`,b.checked&&d.need?'g':'m')}}},
  {id:'mac',t:'MAC table',live:1,html(S){const E=Object.entries(S.rt.mac||{}).sort((a,b)=>a[1].port-b[1].port);return `<p class="muted">Learned from the source address of each frame. Entries age out after 300 s.</p><table class="emtab"><thead><tr><th>VLAN</th><th>MAC address</th><th>Port</th><th>Age</th></tr></thead><tbody>${E.map(([m,e])=>`<tr><td><span class="vdot" style="background:${vcol(e.vlan)}"></span>${e.vlan}</td><td class="mono">${m}</td><td>${e.port}</td><td>${e.age}s</td></tr>`).join('')||'<tr><td colspan="4" class="muted">Empty: no frames seen yet.</td></tr>'}</tbody></table><div class="row"><button class="btn sm" data-act="clr">Clear table</button></div>`},
   act:{clr(S){S.rt.mac={};emLog(S,'clear mac address-table dynamic','m')}}},
  {id:'stp',t:'Spanning tree',live:1,html(S){const on=S.cfg.stp;return `${fT('stp','Enable Rapid Spanning Tree (802.1w)',on)}<div class="row"><button class="btn pri" data-act="save">Apply</button></div>
   <table class="emtab"><thead><tr><th>Port</th><th>Role</th><th>State</th></tr></thead><tbody>${S.cfg.ports.map((p,i)=>swUp(S,i)?`<tr><td>${i+1}</td><td>${!on?'—':i===6?'Root':i===7?'Alternate':'Designated'}</td><td>${!on?'Forwarding (STP off)':i===7?badge('Blocking','warn'):badge('Forwarding','ok')}</td></tr>`:'').join('')}</tbody></table>`},
   act:{save(S,R){S.cfg.stp=rv(R,'stp');emLog(S,`spanning-tree mode rapid-pvst: ${S.cfg.stp?'enabled':'disabled'}`,S.cfg.stp?'g':'a');S.rt.stpLog=0}}},
  {id:'ping',t:'Ping tool',html(S){const opts=SWD.slice(0,7).map((d,i)=>[i,`Port ${i+1} · ${d.dev}`]);return `<p class="muted">Ping between devices plugged into this switch. Devices in different VLANs need a router to talk.</p><div class="emform">${fS('src','From',S.rt.ps??0,opts)}${fS('dst','To',S.rt.pd??2,opts)}</div><div class="row"><button class="btn pri" data-act="ping">Ping</button></div><pre class="emout">${S.rt.pout||''}</pre>`},
   act:{ping(S,R){const a=+rv(R,'src'),b=+rv(R,'dst');S.rt.ps=a;S.rt.pd=b;const ok=(()=>{if(a===b)return [false,'Pick two different devices.'];if(swStorm(S))return [false,'Request timed out (×4) — the switch is drowning in a broadcast storm.'];if(!swUp(S,a)||!swUp(S,b))return [false,`Destination unreachable: port ${!swUp(S,a)?a+1:b+1} is down.`];
     const va=swV(S,a),vb=swV(S,b),sh=va.filter(v=>vb.includes(v));if(SWD[a].rtr||SWD[b].rtr){const h=SWD[a].rtr?b:a;const vh=swV(S,h)[0];return swV(S,SWD[a].rtr?a:b).includes(vh)?[true,`Reply from gateway for VLAN ${vh}: time=1ms (×4)`]:[false,`Request timed out: the uplink to the router does not carry VLAN ${vh}.`]}
     return sh.length?[true,`Reply from ${SWD[b].dev}: bytes=32 time<1ms TTL=128 (×4) — same VLAN ${sh[0]}`]:[false,`Request timed out: ${SWD[a].dev} is in VLAN ${va[0]} and ${SWD[b].dev} is in VLAN ${vb[0]}. Different VLANs need a router.`]})();
     S.rt.pout=`> ping ${SWD[b].dev}\n${ok[1]}`;emLog(S,`ping ${SWD[a].dev} → ${SWD[b].dev}: ${ok[0]?'success':'failed'}`,ok[0]?'g':'r');
     S.rt.pr=S.rt.pr||{};S.rt.pr[a+'-'+b]=ok[0];const p=S.cfg.ports;if(S.rt.pr['0-2']===false&&S.rt.pr['0-1']===true&&+p[0].vlan===10&&+p[1].vlan===10&&+p[2].vlan===20)S.cfg.iso=true}}}],
 tasks:[['vlans','Create VLAN 10 (Sales) and VLAN 20 (HR).',S=>!!S.cfg.vlans[10]&&!!S.cfg.vlans[20]],['access','Put ports 1–2 in VLAN 10 and port 3 in VLAN 20 (access mode).',S=>{const p=S.cfg.ports;return p[0].mode==='access'&&+p[0].vlan===10&&p[1].mode==='access'&&+p[1].vlan===10&&p[2].mode==='access'&&+p[2].vlan===20}],
  ['trunk','Make port 7 (router) a trunk allowing VLANs 1, 10 and 20.',S=>{const p=S.cfg.ports[6];return p.mode==='trunk'&&[1,10,20].every(v=>p.allowed.map(Number).includes(v))}],['poe','Power the IP camera on port 6 within the PoE budget.',S=>swPow(S).ok.includes(5)&&swPow(S).ok.includes(4)],
  ['iso','Prove isolation with the ping tool: PC-Sales-1 reaches PC-Sales-2 but not PC-HR.',S=>!!S.cfg.iso],['stp','Turn on Spanning Tree, then plug in port 8 without causing a storm.',S=>S.cfg.stp&&S.cfg.loop&&S.cfg.ports[7].en]]};

/* ---------------- 3. firewall ---------------- */
const FWS={any:'any',http:'TCP 80',https:'TCP 443',dns:'UDP 53',ssh:'TCP 22',telnet:'TCP 23',smb:'TCP 445',rdp:'TCP 3389',icmp:'ICMP'};
const FWF=[{k:'web',f:'LAN',t:'WAN',s:'https',src:'192.168.1.23',dst:'142.250.74.46',w:5,d:'Staff browsing (HTTPS)'},{k:'http',f:'LAN',t:'WAN',s:'http',src:'192.168.1.31',dst:'93.184.215.14',w:2,d:'Staff browsing (HTTP)'},{k:'dns',f:'LAN',t:'WAN',s:'dns',src:'192.168.1.23',dst:'1.1.1.1',w:4,d:'DNS lookups'},
 {k:'telnet',f:'LAN',t:'WAN',s:'telnet',src:'192.168.1.77',dst:'198.51.100.7',w:1,d:'Legacy Telnet session',bad:1},{k:'pub',f:'WAN',t:'DMZ',s:'https',src:'198.51.100.',dst:'203.0.113.10',w:4,d:'Customers visiting the website'},{k:'rdp',f:'WAN',t:'LAN',s:'rdp',src:'185.220.101.',dst:'203.0.113.10',w:2,d:'Internet RDP brute force',bad:1},
 {k:'sshscan',f:'WAN',t:'DMZ',s:'ssh',src:'45.155.205.',dst:'203.0.113.10',w:2,d:'Internet SSH scanner',bad:1},{k:'admin',f:'LAN',t:'DMZ',s:'ssh',src:'192.168.1.5',dst:'172.16.0.10',w:1,d:'Admin SSH to web server'},{k:'smb',f:'DMZ',t:'LAN',s:'smb',src:'172.16.0.10',dst:'192.168.1.40',w:1,d:'DMZ server opening SMB to LAN',bad:1}];
let fwUid=1;
function fwDecide(S,fl){const c=S.cfg;let to=fl.t,dst=fl.dst;
 if(fl.f==='WAN'){const n=c.dnat.find(d=>d.svc===fl.s);if(!n)return {act:'deny',rule:'NAT',why:'no port forward for '+FWS[fl.s]};dst=n.to;to=n.to.startsWith('192.168.1.')?'LAN':n.to.startsWith('172.16.0.')?'DMZ':'?'}
 if(fl.f==='LAN'&&to==='WAN'&&!c.snat)return {act:'deny',rule:'NAT',why:'outbound NAT is off: private source cannot be routed'};
 for(let i=0;i<c.rules.length;i++){const r=c.rules[i];if(!r.en)continue;if((r.from==='any'||r.from===fl.f)&&(r.to==='any'||r.to===to)&&(r.svc==='any'||r.svc===fl.s))return {act:r.act,rule:i,to,dst}}
 return {act:'deny',rule:'default',to,dst}}
const fwOut=(S,k)=>fwDecide(S,FWF.find(f=>f.k===k)).act;
const EMU_FW={id:'fw',name:'Next-gen firewall',model:'NB-FW200',art:'firewall',ip:'192.168.1.1',
 desc:'A zone-based firewall between the internet (WAN), staff LAN (192.168.1.0/24) and a DMZ web server (172.16.0.10). The last admin left a temporary "allow all" rule and an RDP port forward.',
 series:[['Allowed',EC.g],['Denied',EC.r],['Attacks let in',EC.a]],
 init:()=>({rules:[{id:fwUid++,en:true,name:'Allow all (temporary)',from:'any',to:'any',svc:'any',act:'allow'}],dnat:[{svc:'rdp',to:'192.168.1.40'}],snat:true}),
 boot:['NB-FW200 BIOS 2.1','Loading NB-OS 7.4.1 …','Crypto engine: AES-NI ok','Zones: WAN (port 1) · LAN (port 2) · DMZ (port 3) · MGMT (port 4)','Loading policy: 1 rule, 1 NAT rule','IPS signatures 2024.11 loaded (38,212)','Web UI on https://192.168.1.1'],
 panel(S){const on=S.booted,f=S.rt.flash||{};let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#ef4444','#7f1d1d','NB-FW200','Next-gen firewall')}${pLed(150,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(178,30,EC.a,on&&(S.rt.atk||0)>0?'fast':'off','ALERT')}`;
  [['WAN','#60a5fa'],['LAN','#22e36b'],['DMZ','#ffb020'],['MGMT','#94a3b8']].forEach(([z,c],i)=>s+=pPort(222+i*50,24,z,z,{plug:true,cable:c,led:on?(f[z]==='r'?'red':f[z]?'blink':'on'):'off',flow:on&&i<3}));
  return s+`<text x="20" y="72" class="pm">${on?`${S.rt.ok||0} allowed · ${S.rt.no||0} denied`:''}</text></svg>`},
 port(S,p){emLog(S,`${p}: cables stay connected on this lab firewall.`,'m')},
 tick(S){if(!S.booted)return [0,0,0];S.rt.hits=S.rt.hits||{};S.rt.ev=S.rt.ev||[];const fl={};let a=0,d=0,x=0;const W=FWF.flatMap(f=>Array(f.w).fill(f));
  for(let n=0;n<3+(Math.random()*3|0);n++){const F=pick(W),r=fwDecide(S,F),src=F.src.endsWith('.')?F.src+(2+Math.random()*250|0):F.src;const key=r.rule==='default'||r.rule==='NAT'?r.rule:S.cfg.rules[r.rule].id;S.rt.hits[key]=(S.rt.hits[key]||0)+1;
   if(r.act==='allow'){a++;S.rt.ok=(S.rt.ok||0)+1}else{d++;S.rt.no=(S.rt.no||0)+1}if(r.act==='allow'&&F.bad){x++;S.rt.atk=(S.rt.atk||0)+1}
   fl[F.f]=r.act==='allow'?'g':'r';fl[r.to||F.t]=fl[r.to||F.t]||(r.act==='allow'?'g':'r');
   S.rt.ev.unshift({t:tsNow(),F,src,r});if(S.rt.ev.length>60)S.rt.ev.pop();
   if(F.bad&&r.act==='allow'&&Math.random()<.5)emLog(S,`ALERT: ${F.d} ALLOWED (${src} → ${r.dst||F.dst} ${FWS[F.s]})`,'r')}
  S.rt.flash=fl;S.cpu=10+Math.random()*15;return [a*12,d*12,x*25]},
 pages:[
  {id:'dash',t:'Dashboard',live:1,html(S){const bad=FWF.filter(f=>f.bad&&fwOut(S,f.k)==='allow'),good=FWF.filter(f=>!f.bad&&fwOut(S,f.k)!=='allow');
   return `<div class="emtiles">${tile('Allowed',S.rt.ok||0,'ok')}${tile('Denied',S.rt.no||0)}${tile('Attacks let in',S.rt.atk||0,(S.rt.atk||0)?'bad':'')}${tile('Rules',S.cfg.rules.length)}${tile('Port forwards',S.cfg.dnat.length)}</div>
    <h4>Policy check</h4><ul class="emwarn">${bad.map(f=>`<li class="bad">${f.d} is <b>allowed</b>.</li>`).join('')}${good.map(f=>`<li>${f.d} is <b>blocked</b>.</li>`).join('')}</ul>${!bad.length&&!good.length?`<p class="emnote ok">${ico('check')} Every flow does what the business wants.</p>`:''}`}},
  {id:'rules',t:'Security rules',html(S){const R=S.cfg.rules,Z=['any','LAN','DMZ','WAN'],h=S.rt.hits||{};const sel=(i,k,v,o)=>`<select class="inp sm" data-act="set" data-i="${i}" data-f="${k}">${o.map(x=>`<option value="${x}"${x===v?' selected':''}>${k==='svc'?(x==='any'?'any':x+' ('+FWS[x]+')'):x}</option>`).join('')}</select>`;
   return `<p class="muted">Rules are checked top to bottom; the first match wins. Anything that matches no rule hits the default deny.</p><div class="emscroll"><table class="emtab rules"><thead><tr><th>#</th><th>On</th><th>Name</th><th>From</th><th>To</th><th>Service</th><th>Action</th><th>Hits</th><th></th></tr></thead><tbody>
    ${R.map((r,i)=>`<tr class="${r.act}${r.en?'':' off'}"><td>${i+1}</td><td><input type="checkbox" data-act="en" data-i="${i}"${r.en?' checked':''} aria-label="Enable rule ${i+1}"></td><td><input class="inp sm" data-act="name" data-i="${i}" value="${emEsc(r.name)}" aria-label="Rule name"></td><td>${sel(i,'from',r.from,Z)}</td><td>${sel(i,'to',r.to,Z)}</td><td>${sel(i,'svc',r.svc,Object.keys(FWS))}</td><td>${sel(i,'act',r.act,['allow','deny'])}</td><td class="mono">${h[r.id]||0}</td><td class="nowrap"><button class="ib sm" data-act="up" data-i="${i}" aria-label="Move up">${ico('up')}</button><button class="ib sm" data-act="del" data-i="${i}" aria-label="Delete">${ico('trash')}</button></td></tr>`).join('')}
    <tr class="deny def"><td>∞</td><td></td><td>Default deny</td><td>any</td><td>any</td><td>any</td><td>deny</td><td class="mono">${h.default||0}</td><td></td></tr></tbody></table></div><div class="row"><button class="btn" data-act="add">${ico('plus')}Add rule</button></div>`},
   act:{en(S,R,b){S.cfg.rules[+b.dataset.i].en=b.checked},name(S,R,b){S.cfg.rules[+b.dataset.i].name=b.value;return false},set(S,R,b){S.cfg.rules[+b.dataset.i][b.dataset.f]=b.value;emLog(S,`Policy: rule ${+b.dataset.i+1} ${b.dataset.f} = ${b.value}`,'b')},
    up(S,R,b){const i=+b.dataset.i;if(i>0){const r=S.cfg.rules;[r[i-1],r[i]]=[r[i],r[i-1]]}},del(S,R,b){const r=S.cfg.rules.splice(+b.dataset.i,1)[0];emLog(S,`Policy: deleted rule “${r.name}”`,'a')},
    add(S){S.cfg.rules.push({id:fwUid++,en:true,name:'New rule',from:'LAN',to:'WAN',svc:'https',act:'allow'});emLog(S,'Policy: rule added','b')}}},
  {id:'nat',t:'NAT',html(S){return `${fT('snat','Outbound source NAT (LAN → WAN uses the public IP 203.0.113.10)',S.cfg.snat)}<div class="row"><button class="btn pri" data-act="snat">Apply</button></div>
   <h4>Port forwards (destination NAT)</h4><table class="emtab"><thead><tr><th>Public 203.0.113.10</th><th>Forward to</th><th></th></tr></thead><tbody>${S.cfg.dnat.map((d,i)=>`<tr><td>${d.svc} (${FWS[d.svc]})</td><td class="mono">${emEsc(d.to)}</td><td><button class="btn sm" data-act="deld" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">None.</td></tr>'}</tbody></table>
   <div class="row">${fS('dsvc','',`https`,Object.keys(FWS).filter(k=>k!=='any'&&k!=='icmp'))}${fI('dto','','172.16.0.10',{ph:'internal IP'})}<button class="btn" data-act="addd">${ico('plus')}Add port forward</button></div><div class="emmsg"></div>`},
   act:{snat(S,R){S.cfg.snat=rv(R,'snat');emLog(S,`Outbound NAT ${S.cfg.snat?'on':'off'}`,'b')},deld(S,R,b){const d=S.cfg.dnat.splice(+b.dataset.i,1)[0];emLog(S,`NAT: removed ${d.svc} → ${d.to}`,'a')},
    addd(S,R){const to=rv(R,'dto'),svc=rv(R,'dsvc');if(!/^(192\.168\.1|172\.16\.0)\.\d{1,3}$/.test(to))return ['Forward to a LAN (192.168.1.x) or DMZ (172.16.0.x) address.','bad'];S.cfg.dnat=S.cfg.dnat.filter(d=>d.svc!==svc);S.cfg.dnat.push({svc,to});emLog(S,`NAT: 203.0.113.10 ${FWS[svc]} → ${to}`,'v')}}},
  {id:'log',t:'Traffic log',live:1,html(S){const ev=(S.rt.ev||[]).slice(0,30);return `<div class="emscroll"><table class="emtab log"><thead><tr><th>Time</th><th>From → To</th><th>Source</th><th>Destination</th><th>Service</th><th>Action</th><th>Rule</th></tr></thead><tbody>${ev.map(e=>`<tr class="${e.r.act}${e.F.bad&&e.r.act==='allow'?' alarm':''}"><td class="mono">${e.t}</td><td>${e.F.f} → ${e.r.to||e.F.t}</td><td class="mono">${e.src}</td><td class="mono">${e.r.dst||e.F.dst}</td><td>${FWS[e.F.s]}</td><td>${badge(e.r.act,e.r.act==='allow'?'ok':'bad')}</td><td>${typeof e.r.rule==='number'?'#'+(e.r.rule+1):e.r.rule}</td></tr>`).join('')}</tbody></table></div>`}},
  {id:'test',t:'Policy tester',html(S){const Z=['LAN','DMZ','WAN'];return `<p class="muted">Trace how one connection is matched.</p><div class="emform">${fS('tf','From zone',S.rt.tf||'LAN',Z)}${fS('tt','To zone',S.rt.tt||'WAN',Z)}${fS('ts','Service',S.rt.ts||'https',Object.keys(FWS).filter(k=>k!=='any'))}</div><div class="row"><button class="btn pri" data-act="trace">Trace</button></div><pre class="emout">${S.rt.tout||''}</pre>`},
   act:{trace(S,R){const F={f:rv(R,'tf'),t:rv(R,'tt'),s:rv(R,'ts'),dst:'test'};Object.assign(S.rt,{tf:F.f,tt:F.t,ts:F.s});const L=[];
    if(F.f==='WAN'){const n=S.cfg.dnat.find(d=>d.svc===F.s);L.push(n?`NAT: public ${FWS[F.s]} → ${n.to}`:`NAT: no port forward for ${FWS[F.s]} → DROP`)}
    const r=fwDecide(S,F);S.cfg.rules.forEach((x,i)=>{if(r.rule==='NAT')return;const m=x.en&&(x.from==='any'||x.from===F.f)&&(x.to==='any'||x.to===(r.to||F.t))&&(x.svc==='any'||x.svc===F.s);L.push(`#${i+1} ${x.name}: ${!x.en?'disabled':m?'MATCH → '+x.act.toUpperCase():'no match'}`)});
    L.push(`Result: ${r.act.toUpperCase()} (${typeof r.rule==='number'?'rule #'+(r.rule+1):r.rule})${r.to&&r.to!==F.t?` — note: that port forward lands in ${r.to}, not ${F.t}`:''}`);S.rt.tout=L.join('\n')}}}],
 tasks:[['anyany','Delete or disable the “Allow all” rule.',S=>!S.cfg.rules.some(r=>r.en&&r.from==='any'&&r.to==='any'&&r.svc==='any'&&r.act==='allow')],['rdp','Stop exposing Remote Desktop: nothing from WAN may reach the LAN.',S=>fwOut(S,'rdp')==='deny'],
  ['browse','LAN users can use HTTPS, HTTP and DNS on the internet.',S=>['web','http','dns'].every(k=>fwOut(S,k)==='allow')],['telnet','Telnet from the LAN to the internet is blocked.',S=>fwOut(S,'telnet')==='deny'],
  ['publish','Publish the DMZ web server: WAN → DMZ HTTPS works.',S=>fwOut(S,'pub')==='allow'],['admin','Admins can SSH from LAN to the DMZ, but internet SSH is blocked.',S=>fwOut(S,'admin')==='allow'&&fwOut(S,'sshscan')==='deny'],['lateral','The DMZ cannot open SMB connections into the LAN.',S=>fwOut(S,'smb')==='deny']]};

/* ---------------- 4. DHCP & DNS server ---------------- */
const SCL=[['LAPTOP-ANNA','A4:83:E7:2C:10:01'],['LAPTOP-BEN','A4:83:E7:2C:10:02'],['PHONE-CARA','F0:99:B6:44:3D:03'],['PRN-Floor2','00:1B:A9:4C:2E:10'],['DESK-14','3C:52:82:11:A0:14'],['DESK-15','3C:52:82:11:A0:15'],['TABLET-DEV','8C:85:90:AA:01:16'],['VOIP-201','00:04:F2:9B:22:01'],['VOIP-202','00:04:F2:9B:22:02'],['LAPTOP-DAN','A4:83:E7:2C:10:09'],['PHONE-EVE','F0:99:B6:44:3D:10'],['DESK-16','3C:52:82:11:A0:16'],['TV-LOBBY','7C:64:56:AA:12:13'],['CAM-DOOR','AC:CC:8E:44:55:14']];
const EXT={'example.com':'93.184.215.14','google.com':'142.250.74.46','github.com':'140.82.112.3','wikipedia.org':'185.15.59.224'};
const GOODFWD=['1.1.1.1','1.0.0.1','8.8.8.8','8.8.4.4','9.9.9.9'];
function srvAlloc(S){const c=S.cfg.scope,L=[],used=new Set(),s=ip2n(c.start),e=ip2n(c.end),netOk=ipIn(c.start,'10.0.0.2',c.mask)&&ipIn(c.end,'10.0.0.2',c.mask)&&s!==null&&e!==null&&s<=e;
 const res=S.cfg.res.filter(r=>ipIn(r.ip,'10.0.0.2',c.mask));res.forEach(r=>used.add(r.ip));
 SCL.slice(0,S.rt.joined||0).forEach(([h,m])=>{const r=res.find(x=>x.mac.toUpperCase()===m);let ip=null;if(r)ip=r.ip;else if(netOk){for(let n=s;n<=e;n++){const x=n2ip(n);if(!used.has(x)){ip=x;used.add(x);break}}}
  L.push({h,m,ip,res:!!r,conf:ip==='10.0.0.1'||ip==='10.0.0.2'})});return L}
function srvDns(S,q,type='A'){const z=S.cfg.zone;let n=q.toLowerCase().replace(/\.$/,'');const chain=[];
 for(let hop=0;hop<6;hop++){const inZone=n===z||n.endsWith('.'+z);if(!inZone){if(!S.cfg.fwd)return {rc:'SERVFAIL',chain,why:'not in nb.local and no forwarder is set'};if(!GOODFWD.includes(S.cfg.fwd))return {rc:'SERVFAIL',chain,why:'forwarder '+S.cfg.fwd+' does not answer'};const ip=EXT[n];return ip?{rc:'NOERROR',chain:[...chain,`${n} A ${ip} (via ${S.cfg.fwd})`],ans:ip}:{rc:'NXDOMAIN',chain}}
  const label=n===z?'@':n.slice(0,-(z.length+1));const recs=S.cfg.rec.filter(r=>r.name.toLowerCase()===label);const cn=recs.find(r=>r.type==='CNAME');
  if(cn&&type!=='CNAME'){const t=cn.val.toLowerCase().replace(/\.$/,'');chain.push(`${n} CNAME ${t}`);n=t.includes('.')?t:t+'.'+z;continue}
  const hit=recs.filter(r=>r.type===type);if(hit.length)return {rc:'NOERROR',chain:[...chain,...hit.map(r=>`${n} ${r.type} ${r.val}`)],ans:hit[0].val};return {rc:recs.length?'NOERROR (no '+type+' record)':'NXDOMAIN',chain}}
 return {rc:'SERVFAIL',chain,why:'CNAME loop'}}
const EMU_SRV={id:'srv',name:'DHCP & DNS server',model:'NB-SRV (Linux)',art:'server',ip:'10.0.0.2',
 desc:'The office server hands out addresses (DHCP) and answers names (DNS) for zone <b>nb.local</b>. The router is 10.0.0.1 and this server is 10.0.0.2. Fourteen clients are arriving for the morning.',
 series:[['DHCP',EC.v],['DNS',EC.c],['Errors',EC.r]],
 init:()=>({zone:'nb.local',scope:{start:'10.0.0.100',end:'10.0.0.109',mask:'255.255.255.0',gw:'10.0.0.254',dns:'10.0.0.2',lease:'8'},res:[],rec:[{name:'srv',type:'A',val:'10.0.0.2'},{name:'router',type:'A',val:'10.0.0.1'},{name:'@',type:'MX',val:'mail.nb.local'},{name:'mail',type:'A',val:'10.0.0.25'}],fwd:''}),
 boot:['GRUB loading …','Linux 6.6.30-nb (x86_64)','systemd: Reached target Network','eth0: 10.0.0.2/24 gw 10.0.0.1','Starting Kea DHCPv4 server … ok','Starting BIND 9.18 (nb.local) … ok','Web console on https://10.0.0.2:9090'],
 panel(S){const on=S.booted,ls=srvAlloc(S);let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#4b5563','#111827','NB-SRV','1U server')}${pLed(130,30,EC.b,S.power?(on?'on':'blink'):'off','PWR')}`;
  for(let i=0;i<4;i++)s+=`<rect x="${158+i*34}" y="18" width="30" height="40" rx="3" fill="#1f2937" stroke="#4b5563"/>`+pLed(166+i*34,28,EC.g,on?'blink':'off')+pLed(178+i*34,28,EC.b,on?'blink':'off');
  s+=pPort(310,24,'eth0','eth0',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})+pPort(352,24,'eth1','eth1',{});
  return s+`<text x="20" y="72" class="pm">${on?`${ls.filter(l=>l.ip).length} leases · ${ls.filter(l=>!l.ip).length} failed`:''}</text></svg>`},
 port(S,p){emLog(S,`${p}: ${p==='eth0'?'1000 Mb/s full duplex, link up':'not connected'}`,'m')},
 tick(S){if(!S.booted)return [0,0,0];let dh=0,dn=0,er=0;const before=S.rt.joined||0;
  if(before<SCL.length){S.rt.joined=Math.min(SCL.length,before+(S.rt.fast?3:1));const L=srvAlloc(S);for(let i=before;i<S.rt.joined;i++){const l=L[i];dh+=4;
   emLog(S,`DHCPDISCOVER from ${l.m} (${l.h})`,'b');if(!l.ip){er++;emLog(S,`DHCP: no free leases in ${S.cfg.scope.start}–${S.cfg.scope.end} → ${l.h} falls back to 169.254.x.x`,'r');continue}
   emLog(S,`DHCPOFFER ${l.ip} → ${l.h}${l.res?' (reservation)':''}`,'v');emLog(S,`DHCPREQUEST / DHCPACK ${l.ip} gw ${S.cfg.scope.gw} dns ${S.cfg.scope.dns} lease ${S.cfg.scope.lease}h`,'g');if(l.conf){er++;emLog(S,`Address conflict: ${l.ip} is already used by the ${l.ip==='10.0.0.1'?'router':'server'}!`,'r')}}}
  if(Math.random()<.5){const q=pick(['intranet.nb.local','www.nb.local','mail.nb.local','google.com','example.com','printer.nb.local']);const r=srvDns(S,q);dn+=3;if(!r.rc.startsWith('NOERROR'))er++;emLog(S,`query ${q} A → ${r.rc}${r.ans?' '+r.ans:''}`,r.rc==='NOERROR'?'c':'a')}
  if(S.cfg.scope.gw!=='10.0.0.1'&&S.rt.joined&&Math.random()<.25){er++;emLog(S,`${pick(SCL)[0]}: "Connected, no internet" (gateway ${S.cfg.scope.gw} does not answer)`,'r')}
  return [dh*10+Math.random()*4,dn*10+Math.random()*6,er*20]},
 pages:[
  {id:'dash',t:'Overview',live:1,html(S){const L=srvAlloc(S),c=S.cfg.scope,size=Math.max(0,(ip2n(c.end)??0)-(ip2n(c.start)??0)+1),u=L.filter(l=>l.ip&&!l.res).length;
   return `<div class="emtiles">${tile('Clients seen',L.length+' / '+SCL.length)}${tile('Pool used',u+' / '+size,u>=size?'bad':'')}${tile('Failed leases',L.filter(l=>!l.ip).length,L.some(l=>!l.ip)?'bad':'ok')}${tile('Gateway',c.gw,c.gw==='10.0.0.1'?'ok':'bad')}${tile('Forwarder',S.cfg.fwd||'none',GOODFWD.includes(S.cfg.fwd)?'ok':'bad')}</div>
    <div class="embar"><i style="width:${size?Math.min(100,u/size*100):100}%"></i></div><div class="row" style="margin-top:10px"><button class="btn sm" data-act="replay">${ico('reset')}Make every client renew now</button></div>`},
   act:{replay(S){S.rt.joined=0;S.rt.fast=1;emLog(S,'Forcing all clients to renew (DHCPRELEASE/DISCOVER)…','a')}}},
  {id:'scope',t:'DHCP scope',html(S){const c=S.cfg.scope;return `<p class="muted">Subnet 10.0.0.0/24. Router 10.0.0.1, this server 10.0.0.2.</p><div class="emform">${fI('start','Pool start',c.start)}${fI('end','Pool end',c.end)}${fI('mask','Subnet mask',c.mask)}${fI('gw','Default gateway (option 3)',c.gw)}${fI('dns','DNS server (option 6)',c.dns)}${fS('lease','Lease (hours)',c.lease,['1','8','24','72'])}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save scope</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const n={start:rv(R,'start'),end:rv(R,'end'),mask:rv(R,'mask'),gw:rv(R,'gw'),dns:rv(R,'dns'),lease:rv(R,'lease')};for(const k of ['start','end','mask','gw','dns'])if(ip2n(n[k])===null)return [`“${n[k]}” is not a valid IPv4 address.`,'bad'];
    if(!ipIn(n.start,'10.0.0.2',n.mask)||!ipIn(n.end,'10.0.0.2',n.mask))return ['The pool must be inside the server’s subnet.','bad'];if(ip2n(n.start)>ip2n(n.end))return ['Pool start must come before pool end.','bad'];
    S.cfg.scope=n;S.rt.joined=0;S.rt.fast=1;emLog(S,`Kea: scope updated ${n.start}–${n.end} gw ${n.gw}; clients renewing`,'v');return [ip2n(n.start)<=ip2n('10.0.0.2')&&ip2n(n.end)>=ip2n('10.0.0.1')?'Saved — warning: the pool includes the router or server address!':'Saved. Watch the console as clients renew.',ip2n(n.start)<=ip2n('10.0.0.2')&&ip2n(n.end)>=ip2n('10.0.0.1')?'bad':'ok']}}},
  {id:'leases',t:'Leases',live:1,html(S){const L=srvAlloc(S);return `<div class="emscroll"><table class="emtab"><thead><tr><th>Host</th><th>MAC</th><th>IP</th><th>Status</th></tr></thead><tbody>${L.map(l=>`<tr class="${!l.ip||l.conf?'bad':''}"><td><b>${l.h}</b></td><td class="mono">${l.m}</td><td class="mono">${l.ip||'169.254.x.x'}</td><td>${!l.ip?badge('no lease','bad'):l.conf?badge('conflict','bad'):S.cfg.scope.gw!=='10.0.0.1'?badge('no internet','warn'):badge(l.res?'reserved':'online','ok')}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">Waiting for clients…</td></tr>'}</tbody></table></div>`}},
  {id:'res',t:'Reservations',html(S){return `<p class="muted">Always give a device the same address, matched by its MAC. The floor-2 printer is <code>00:1B:A9:4C:2E:10</code>.</p><table class="emtab"><thead><tr><th>MAC</th><th>IP</th><th></th></tr></thead><tbody>${S.cfg.res.map((r,i)=>`<tr><td class="mono">${emEsc(r.mac)}</td><td class="mono">${emEsc(r.ip)}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">None.</td></tr>'}</tbody></table>
   <div class="row">${fI('mac','','',{ph:'MAC address'})}${fI('ip','','',{ph:'10.0.0.50'})}<button class="btn" data-act="add">${ico('plus')}Reserve</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const mac=rv(R,'mac').toUpperCase().replace(/-/g,':'),ip=rv(R,'ip');if(!/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(mac))return ['MAC format: 00:1B:A9:4C:2E:10','bad'];if(!ipIn(ip,'10.0.0.2',S.cfg.scope.mask))return ['The IP must be in 10.0.0.0/24.','bad'];if(['10.0.0.1','10.0.0.2'].includes(ip))return ['That address belongs to the router or server.','bad'];
    S.cfg.res=S.cfg.res.filter(r=>r.mac!==mac);S.cfg.res.push({mac,ip});S.rt.joined=0;S.rt.fast=1;emLog(S,`Kea: reservation ${mac} → ${ip}`,'v')},del(S,R,b){S.cfg.res.splice(+b.dataset.i,1)}}},
  {id:'dns',t:'DNS zone',html(S){return `<p class="muted">Zone <b>nb.local</b>. Use <code>@</code> for the zone itself. A CNAME value can be a short name (intranet) or a full one.</p><div class="emscroll"><table class="emtab"><thead><tr><th>Name</th><th>Type</th><th>Value</th><th></th></tr></thead><tbody>${S.cfg.rec.map((r,i)=>`<tr><td class="mono">${emEsc(r.name)}</td><td>${badge(r.type,'')}</td><td class="mono">${emEsc(r.val)}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')}</tbody></table></div>
   <div class="row">${fI('rn','','',{ph:'intranet'})}${fS('rt','','A',['A','AAAA','CNAME','MX','TXT'])}${fI('rv','','',{ph:'10.0.0.20'})}<button class="btn" data-act="add">${ico('plus')}Add record</button></div>
   <h4>Forwarder (for names outside nb.local)</h4><div class="row">${fI('fwd','',S.cfg.fwd,{ph:'1.1.1.1'})}<button class="btn" data-act="fwd">Save forwarder</button></div>
   <h4>Query tester (nslookup)</h4><div class="row">${fI('q','',S.rt.q||'www.nb.local')}${fS('qt','',S.rt.qt||'A',['A','AAAA','CNAME','MX','TXT'])}<button class="btn pri" data-act="query">Look up</button></div><pre class="emout">${S.rt.qout||''}</pre><div class="emmsg"></div>`},
   act:{add(S,R){const name=rv(R,'rn').toLowerCase().replace(/\.nb\.local\.?$/,''),type=rv(R,'rt'),val=rv(R,'rv');if(!/^(@|[a-z0-9-]+(\.[a-z0-9-]+)*)$/.test(name))return ['Use letters, digits and hyphens for the name.','bad'];if(type==='A'&&ip2n(val)===null)return ['An A record needs an IPv4 address.','bad'];if(type==='CNAME'&&S.cfg.rec.some(r=>r.name===name))return ['A CNAME cannot share a name with other records.','bad'];if(!val)return ['Enter a value.','bad'];
    S.cfg.rec.push({name,type,val});emLog(S,`named: ${name}.nb.local ${type} ${val} (zone serial ${2024112800+S.cfg.rec.length})`,'c')},del(S,R,b){S.cfg.rec.splice(+b.dataset.i,1)},
    fwd(S,R){S.cfg.fwd=rv(R,'fwd');emLog(S,`named: forwarders { ${S.cfg.fwd||'none'}; }`,'c')},
    query(S,R){const q=rv(R,'q'),t=rv(R,'qt');S.rt.q=q;S.rt.qt=t;const r=srvDns(S,q,t);S.rt.qout=`> nslookup -type=${t} ${q} 10.0.0.2\nServer: 10.0.0.2\n${r.chain.join('\n')}${r.chain.length?'\n':''}Status: ${r.rc}${r.why?' ('+r.why+')':''}`}}}],
 tasks:[['gw','Fix the scope so clients get the right default gateway (the router).',S=>S.cfg.scope.gw==='10.0.0.1'],['pool','Make the pool big enough for all 14 clients without using .1 or .2.',S=>{const c=S.cfg.scope,s=ip2n(c.start),e=ip2n(c.end);return s!==null&&e!==null&&e-s+1>=14&&!(s<=ip2n('10.0.0.2')&&e>=ip2n('10.0.0.1'))&&ipIn(c.start,'10.0.0.2',c.mask)&&ipIn(c.end,'10.0.0.2',c.mask)}],
  ['res','Reserve 10.0.0.50 for the printer (00:1B:A9:4C:2E:10).',S=>S.cfg.res.some(r=>r.mac==='00:1B:A9:4C:2E:10'&&r.ip==='10.0.0.50')],['a','Add an A record: intranet → 10.0.0.20.',S=>srvDns(S,'intranet.nb.local').ans==='10.0.0.20'],
  ['cname','Make www.nb.local an alias (CNAME) of intranet.',S=>{const r=srvDns(S,'www.nb.local');return r.ans==='10.0.0.20'&&r.chain[0]?.includes('CNAME')}],['fwd','Let clients resolve internet names by setting a DNS forwarder.',S=>srvDns(S,'example.com').rc==='NOERROR']]};

/* ---------------- 5. wireless LAN controller ---------------- */
const RAD={ip:'10.0.0.5',secret:'Radius-Shared-77'};
const WCL=[['Laptop-01',1,'staff'],['Laptop-02',1,'staff'],['Phone-03',1,'staff'],['Phone-04',1,'staff'],['Scanner-05',0,'staff'],['Tablet-06',1,'staff'],['Guest-07',1,'guest'],['Guest-08',0,'guest'],['Guest-09',1,'guest']];
const W5G={40:[[36,40],[44,48],[149,153],[157,161]],80:[[36,40,44,48],[149,153,157,161]]};
const w5blk=(ch,w)=>{ch=+ch;if(+w===20)return [ch];return (W5G[w]||[[ch]]).find(b=>b.includes(ch))||[ch]};
const wOver=(a,b)=>w5blk(a.ch5,a.w5).some(c=>w5blk(b.ch5,b.w5).includes(c));
const wStaff=S=>S.cfg.ssids.find(s=>s.name==='NB-Staff');
const wGuest=S=>S.cfg.ssids.find(s=>s.name!=='NB-Staff'&&s.on);
function wAuth(S){const s=wStaff(S);if(!s||!s.on)return [false,'no staff SSID'];if(s.sec==='wpa2ent'||s.sec==='wpa3ent'){const r=S.cfg.radius;if(r.ip!==RAD.ip)return [false,`EAP timeout: no RADIUS server answers at ${r.ip||'(not set)'}`];if(r.secret!==RAD.secret)return [false,'RADIUS: response authenticator invalid (shared secret mismatch)'];return [true,'EAP-PEAP success, Access-Accept, VLAN '+s.vlan]}if(s.sec==='open')return [true,'open association'];return [true,'4-way handshake complete (pre-shared key)']}
function wClients(S){if(!S.booted)return [];const out=[];const auth=wAuth(S)[0],g=wGuest(S);
 WCL.forEach(([n,dual,role],i)=>{const ss=role==='staff'?(auth?wStaff(S):null):g;if(!ss)return;const ap=S.cfg.aps[i%3];const band=dual&&(S.cfg.steer||i%2===0)?'5':'2.4';out.push({n,role,ss:ss.name,vlan:ss.vlan,ap:ap.n,band,ch:band==='5'?ap.ch5:ap.ch24,rssi:-(42+((i*7)%25)),rate:band==='5'?(+ap.w5>=40?(+ap.w5===80?866:400):173):72})});return out}
const EMU_WLC={id:'wlc',name:'Wireless LAN controller',model:'NB-WLC5 + 3 APs',art:'c-wlc',ip:'10.0.0.10',
 desc:'A controller managing three ceiling APs: <b>AP-Lobby</b>, <b>AP-Office</b> and <b>AP-Meeting</b>. Staff should log in with their own accounts via RADIUS (<b>10.0.0.5</b>, secret <b>Radius-Shared-77</b>), and guests need their own isolated network.',
 series:[['5 GHz',EC.v],['2.4 GHz',EC.c],['Auth failures',EC.r]],
 init:()=>({ssids:[{name:'NB-Staff',sec:'wpa2psk',psk:'Welcome1',vlan:10,iso:false,on:true}],radius:{ip:'',secret:''},aps:['AP-Lobby','AP-Office','AP-Meeting'].map(n=>({n,ch24:'6',ch5:'36',w5:'80',pw:'high'})),steer:false}),
 boot:['NB-WLC5 bootloader','Loading AireOS-like image 8.10 …','CAPWAP discovery on VLAN 1','AP-Lobby joined (CAPWAP DTLS up)','AP-Office joined (CAPWAP DTLS up)','AP-Meeting joined (CAPWAP DTLS up)','Web UI on https://10.0.0.10'],
 panel(S){const on=S.booted,cl=wClients(S);let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#0e7490','#083344','NB-WLC5','WLC')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}`;
  S.cfg.aps.forEach((a,i)=>{s+=pLed(160+i*28,30,EC.v,on?'blink':'off','AP'+(i+1))+pPort(250+i*44,24,'ap'+i,a.n.replace('AP-',''),{plug:true,cable:[EC.c,EC.v,EC.p][i],led:on?'blink':'off',poe:on?'poe':null,flow:on})});
  s+=pPort(386,24,'up','UPLINK',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on});return s+`<text x="20" y="72" class="pm">${on?`${cl.length} clients · ${cl.filter(c=>c.band==='5').length} on 5 GHz`:''}</text></svg>`},
 port(S,p){emLog(S,p==='up'?'Uplink: trunk to core switch (VLANs 1,10,30)':`${S.cfg.aps[+p.slice(2)].n}: powered by PoE, CAPWAP tunnel up`,'m')},
 tick(S){if(!S.booted)return [0,0,0];const cl=wClients(S),a=wAuth(S);if(!a[0]&&Math.random()<.4)emLog(S,`${pick(WCL.filter(c=>c[2]==='staff'))[0]}: 802.1X failed — ${a[1]}`,'r');
  if(Math.random()<.15&&cl.length)emLog(S,`${pick(cl).n} roamed to ${pick(S.cfg.aps).n} (802.11r fast transition)`,'v');
  const co=S.cfg.aps.filter((x,i)=>S.cfg.aps.some((y,j)=>i!==j&&x.ch24===y.ch24)).length;if(co&&Math.random()<.2)emLog(S,`RRM: co-channel interference on 2.4 GHz channel ${S.cfg.aps[0].ch24} (${co} APs)`,'a');
  return [cl.filter(c=>c.band==='5').length*12+Math.random()*8,cl.filter(c=>c.band==='2.4').length*12+Math.random()*6,a[0]?0:30]},
 pages:[
  {id:'dash',t:'Monitor',live:1,html(S){const cl=wClients(S),a=wAuth(S);return `<div class="emtiles">${tile('Clients',cl.length+' / '+WCL.length)}${tile('Staff auth',a[0]?'OK':'Failing',a[0]?'ok':'bad')}${tile('On 5 GHz',cl.filter(c=>c.band==='5').length)}${tile('SSIDs',S.cfg.ssids.length)}${tile('Band steering',S.cfg.steer?'On':'Off',S.cfg.steer?'ok':'')}</div>
   ${a[0]?'':`<p class="emnote bad">${ico('info')} Staff cannot connect: ${a[1]}.</p>`}<div class="swgrid">${S.cfg.aps.map((ap,i)=>{const n=cl.filter(c=>c.ap===ap.n).length,co=S.cfg.aps.filter((y,j)=>j!==i&&y.ch24===ap.ch24).length,o5=S.cfg.aps.filter((y,j)=>j!==i&&wOver(ap,y)).length;return `<div class="swp up" style="--vc:${[EC.c,EC.v,EC.p][i]}"><b>${ap.n}</b><span>${n} clients</span><small>2.4: ch ${ap.ch24}${co?' ⚠':''} · 5: ch ${ap.ch5}/${ap.w5}${o5?' ⚠':''}</small><div class="embar"><i style="width:${Math.min(100,20+co*30+o5*20+n*5)}%"></i></div></div>`}).join('')}</div>`}},
  {id:'ssid',t:'WLANs',html(S){return `<table class="emtab"><thead><tr><th>SSID</th><th>Security</th><th>VLAN</th><th>Isolation</th><th>Enabled</th><th></th></tr></thead><tbody>${S.cfg.ssids.map((s,i)=>`<tr><td><b>${emEsc(s.name)}</b></td><td><select class="inp sm" data-act="set" data-i="${i}" data-f="sec">${[['open','Open'],['wpa2psk','WPA2-Personal'],['wpa3sae','WPA3-Personal'],['wpa2ent','WPA2-Enterprise'],['wpa3ent','WPA3-Enterprise']].map(([v,t])=>`<option value="${v}"${v===s.sec?' selected':''}>${t}</option>`).join('')}</select></td><td><input class="inp sm" style="width:64px" data-act="set" data-i="${i}" data-f="vlan" value="${s.vlan}" aria-label="VLAN"></td><td><input type="checkbox" data-act="set" data-i="${i}" data-f="iso"${s.iso?' checked':''} aria-label="Client isolation"></td><td><input type="checkbox" data-act="set" data-i="${i}" data-f="on"${s.on?' checked':''} aria-label="Enabled"></td><td>${i?`<button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button>`:''}</td></tr>`).join('')}</tbody></table>
   <p class="muted" style="font-size:13px">Personal modes use a passphrase: NB-Staff’s is <code>${emEsc(S.cfg.ssids[0].psk)}</code>. Enterprise modes send each login to RADIUS.</p>
   <h4>New WLAN</h4><div class="emform">${fI('n','SSID','',{ph:'NB-Guest'})}${fS('sec','Security','wpa2psk',[['open','Open'],['wpa2psk','WPA2-Personal'],['wpa3sae','WPA3-Personal']])}${fI('psk','Passphrase','',{ph:'8+ characters'})}${fI('vlan','VLAN','30')}</div>${fT('iso','Client isolation (guests cannot see each other)',false)}<div class="row"><button class="btn pri" data-act="add">${ico('plus')}Create WLAN</button></div><div class="emmsg"></div>`},
   act:{set(S,R,b){const s=S.cfg.ssids[+b.dataset.i],f=b.dataset.f;s[f]=b.type==='checkbox'?b.checked:f==='vlan'?(+b.value||1):b.value;emLog(S,`WLAN ${s.name}: ${f} = ${s[f]}`,'b')},del(S,R,b){const s=S.cfg.ssids.splice(+b.dataset.i,1)[0];emLog(S,`WLAN ${s.name} deleted`,'a')},
    add(S,R){const name=rv(R,'n'),sec=rv(R,'sec'),psk=rv(R,'psk'),vlan=+rv(R,'vlan');if(!name||S.cfg.ssids.some(s=>s.name===name))return ['Choose a new, unique SSID.','bad'];if(sec!=='open'&&psk.length<8)return ['The passphrase needs at least 8 characters.','bad'];if(!(vlan>=1&&vlan<=4094))return ['VLAN must be 1–4094.','bad'];
     S.cfg.ssids.push({name,sec,psk,vlan,iso:rv(R,'iso'),on:true});emLog(S,`WLAN ${name} created (VLAN ${vlan}${rv(R,'iso')?', client isolation':''}) and pushed to 3 APs`,'g')}}},
  {id:'radius',t:'RADIUS',html(S){const r=S.cfg.radius;return `<p class="muted">The authentication server that checks staff usernames and passwords (802.1X / EAP).</p><div class="emform">${fI('ip','Server IP',r.ip,{ph:'10.0.0.5'})}${fI('port','Auth port','1812',{ro:1})}${fI('secret','Shared secret',r.secret,{type:'password'})}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button><button class="btn" data-act="test">Test login (alice)</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.radius={ip:rv(R,'ip'),secret:rv(R,'secret')};emLog(S,`RADIUS server ${S.cfg.radius.ip}:1812 saved`,'b');return ['Saved.','ok']},test(S,R){S.cfg.radius={ip:rv(R,'ip'),secret:rv(R,'secret')};const r=S.cfg.radius;if(r.ip!==RAD.ip)return ['Timeout: no answer from '+(r.ip||'(no server)'),'bad'];if(r.secret!==RAD.secret)return ['Dropped: the server rejected our request (shared secret mismatch).','bad'];emLog(S,'RADIUS test: alice → Access-Accept (Filter-Id: staff)','g');return ['Access-Accept for alice.','ok']}}},
  {id:'radio',t:'Radios',html(S){const A=S.cfg.aps;return `<table class="emtab"><thead><tr><th>AP</th><th>2.4 GHz ch</th><th>5 GHz ch</th><th>5 GHz width</th><th>Power</th></tr></thead><tbody>${A.map((a,i)=>`<tr><td><b>${a.n}</b></td><td><select class="inp sm" data-act="ap" data-i="${i}" data-f="ch24">${['1','6','11','3','9'].map(c=>`<option${c===a.ch24?' selected':''}>${c}</option>`).join('')}</select></td><td><select class="inp sm" data-act="ap" data-i="${i}" data-f="ch5">${['36','40','44','48','149','153','157','161'].map(c=>`<option${c===a.ch5?' selected':''}>${c}</option>`).join('')}</select></td><td><select class="inp sm" data-act="ap" data-i="${i}" data-f="w5">${['20','40','80'].map(c=>`<option${c===a.w5?' selected':''}>${c}</option>`).join('')}</select></td><td><select class="inp sm" data-act="ap" data-i="${i}" data-f="pw">${['low','medium','high'].map(c=>`<option${c===a.pw?' selected':''}>${c}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>
   <h4>5 GHz channel use</h4>${w5Chart(S)}${fT('steer','Band steering: push dual-band clients to 5 GHz',S.cfg.steer)}<div class="row"><button class="btn pri" data-act="steer">Apply</button></div>`},
   act:{ap(S,R,b){const a=S.cfg.aps[+b.dataset.i];a[b.dataset.f]=b.value;emLog(S,`${a.n}: ${b.dataset.f==='ch24'?'2.4 GHz channel':b.dataset.f==='ch5'?'5 GHz channel':b.dataset.f==='w5'?'5 GHz width':'TX power'} → ${b.value}`,'v')},steer(S,R){S.cfg.steer=rv(R,'steer');emLog(S,`Band steering ${S.cfg.steer?'on: dual-band clients will be steered to 5 GHz':'off'}`,'b')}}},
  {id:'clients',t:'Clients',live:1,html(S){const cl=wClients(S);return `<div class="emscroll"><table class="emtab"><thead><tr><th>Client</th><th>WLAN</th><th>VLAN</th><th>AP</th><th>Band / ch</th><th>Signal</th><th>Rate</th></tr></thead><tbody>${cl.map(c=>`<tr><td><b>${c.n}</b></td><td>${c.ss}</td><td>${c.vlan}</td><td>${c.ap}</td><td>${badge(c.band+' GHz',c.band==='5'?'ok':'warn')} ${c.ch}</td><td>${c.rssi} dBm</td><td class="mono">${c.rate} Mb/s</td></tr>`).join('')||'<tr><td colspan="7" class="muted">No clients.</td></tr>'}</tbody></table></div>`}}],
 tasks:[['ent','Staff log in with WPA2/WPA3-Enterprise through RADIUS 10.0.0.5.',S=>{const s=wStaff(S);return !!s&&/ent/.test(s.sec)&&wAuth(S)[0]}],['guest','Create a guest WLAN on VLAN 30 with client isolation.',S=>S.cfg.ssids.some(s=>s.name!=='NB-Staff'&&s.on&&+s.vlan===30&&s.iso&&!/ent/.test(s.sec))],
  ['ch24','Give the three APs non-overlapping 2.4 GHz channels (1, 6 and 11).',S=>[...new Set(S.cfg.aps.map(a=>a.ch24))].sort().join()==='1,11,6'],['ch5','Use 40 MHz on 5 GHz with no two APs overlapping.',S=>S.cfg.aps.every(a=>a.w5==='40')&&S.cfg.aps.every((a,i)=>S.cfg.aps.every((b,j)=>i===j||!wOver(a,b)))],
  ['steer','Turn on band steering so dual-band clients use 5 GHz.',S=>S.cfg.steer]]};
function w5Chart(S){const CH=[36,40,44,48,149,153,157,161],X=i=>16+i*48;let s=`<svg class="emspec" viewBox="0 0 410 ${30+S.cfg.aps.length*22}" role="img" aria-label="5 GHz channel blocks">`;CH.forEach((c,i)=>s+=`<text x="${X(i)+20}" y="14" class="sx">${c}</text>`);
 S.cfg.aps.forEach((a,k)=>{const b=w5blk(a.ch5,a.w5),i0=CH.indexOf(b[0]),i1=CH.indexOf(b[b.length-1]),bad=S.cfg.aps.some((y,j)=>j!==k&&wOver(a,y));s+=`<rect x="${X(i0)}" y="${22+k*22}" width="${(i1-i0+1)*48-4}" height="16" rx="4" fill="${[EC.c,EC.v,EC.p][k]}" opacity="${bad?.55:.9}" stroke="${bad?EC.r:'none'}" stroke-width="2"/><text x="${X(i0)+6}" y="${34+k*22}" class="sx" style="text-anchor:start;fill:#06121f">${a.n}${bad?' overlaps':''}</text>`});return s+'</svg>'}

/* ---------------- 6. site-to-site IPsec VPN ---------------- */
const VREM={peer:'203.0.113.50',ike:'v2',enc:'aes256',hash:'sha256',dh:'14',psk:'Br@nch-Tunnel-9',p2enc:'aes256gcm',pfs:'14',local:'10.2.0.0/24',remote:'10.1.0.0/24'};
const VWEAK=c=>['des','3des'].includes(c.enc)||['md5','sha1'].includes(c.hash)||['1','2','5'].includes(c.dh);
function vNeg(S){const c=S.cfg,L=[];if(S.rt.outage)return {p1:false,p2:false,L:[[`IKE_SA_INIT → ${c.peer}: retransmit 1…5, no response (peer unreachable)`,'r']]};
 if(c.peer!==VREM.peer)return {p1:false,p2:false,L:[[`IKE: sending ${c.ike==='v2'?'IKE_SA_INIT':'Main Mode 1'} to ${c.peer}:500`,'b'],[`IKE: retransmit 1…5 — no response from ${c.peer}. Is that the branch’s public IP?`,'r']]};
 L.push([`IKE: ${c.ike==='v2'?'IKE_SA_INIT':'Main Mode'} → ${c.peer}:500 proposing ${c.enc.toUpperCase()}/${c.hash.toUpperCase()}/DH${c.dh}`,'b']);
 if(c.ike!==VREM.ike){L.push(['IKE: peer answered with INVALID_MAJOR_VERSION — it only speaks IKEv2','r']);return {p1:false,p2:false,L}}
 if(c.enc!==VREM.enc||c.hash!==VREM.hash||c.dh!==VREM.dh){L.push([`IKE: NO_PROPOSAL_CHOSEN. Peer accepts AES256 / SHA256 / DH group 14 only`,'r']);return {p1:false,p2:false,L}}
 L.push(['IKE_SA_INIT: proposal accepted, DH shared secret computed','g']);
 if(c.psk!==VREM.psk){L.push(['IKE_AUTH: AUTHENTICATION_FAILED — pre-shared keys do not match','r']);return {p1:false,p2:false,L}}
 L.push(['IKE_AUTH: peer authenticated with PSK. Phase 1 (IKE SA) UP, lifetime 28800 s','g']);
 if(c.local!==VREM.remote||c.remote!==VREM.local){L.push([`CHILD_SA: TS_UNACCEPTABLE. We offered ${c.local} ↔ ${c.remote}; the branch expects 10.1.0.0/24 ↔ 10.2.0.0/24`,'r']);return {p1:true,p2:false,L}}
 if(c.p2enc!==VREM.p2enc||c.pfs!==VREM.pfs){L.push([`CHILD_SA: NO_PROPOSAL_CHOSEN. Peer wants ESP AES-256-GCM with PFS group 14 (we sent ${c.p2enc.toUpperCase()}, PFS ${c.pfs})`,'r']);return {p1:true,p2:false,L}}
 L.push([`CHILD_SA established: ESP SPI in 0x${(Math.random()*1e9|0).toString(16)} out 0x${(Math.random()*1e9|0).toString(16)}. Phase 2 UP`,'g']);return {p1:true,p2:true,L}}
function vTry(S){const r=vNeg(S);r.L.forEach(([t,c])=>emLog(S,t,c));S.rt.p1=r.p1;S.rt.p2=r.p2;S.rt.retry=8;if(r.p2)S.rt.life=3600}
function vDiagram(S){const up=S.rt.p2,p1=S.rt.p1;return `<svg class="emspec" viewBox="0 0 420 120" role="img" aria-label="VPN tunnel diagram">
 <rect x="10" y="30" width="96" height="60" rx="10" fill="${EC.b}" opacity=".18" stroke="${EC.b}"/><text x="58" y="56" class="sx" style="font-size:11px;fill:var(--ink)">HQ</text><text x="58" y="72" class="sx">10.1.0.0/24</text>
 <rect x="314" y="30" width="96" height="60" rx="10" fill="${EC.v}" opacity=".18" stroke="${EC.v}"/><text x="362" y="56" class="sx" style="font-size:11px;fill:var(--ink)">Branch</text><text x="362" y="72" class="sx">10.2.0.0/24</text>
 <path d="M106 60H314" stroke="${up?EC.g:p1?EC.a:EC.r}" stroke-width="10" stroke-linecap="round" opacity=".25"/>
 ${up?[EC.g,EC.c,EC.p].map((c,i)=>`<path d="M106 60H314" stroke="${c}" stroke-width="3" stroke-dasharray="6 14" class="flowp" style="animation-delay:-${i*.25}s"/>`).join(''):`<path d="M200 50l20 20M220 50l-20 20" stroke="${EC.r}" stroke-width="4" stroke-linecap="round"/>`}
 <text x="210" y="28" class="sx" style="font-size:10px">${up?'IPsec tunnel UP':p1?'Phase 1 up, Phase 2 down':'Tunnel DOWN'}</text><text x="210" y="100" class="sx">198.51.100.1 ⇄ ${emEsc(S.cfg.peer)}</text></svg>`}
const EMU_VPN={id:'vpn',name:'Site-to-site VPN gateway',model:'NB-VPN100',art:'c-vpnc',ip:'10.1.0.1',
 desc:'Connect HQ (10.1.0.0/24, public 198.51.100.1) to the branch office (10.2.0.0/24) over the internet. The branch admin emailed: “IKEv2, AES-256, SHA-256, DH group 14, PSK <b>Br@nch-Tunnel-9</b>, ESP AES-256-GCM with PFS 14. Our public IP is <b>203.0.113.50</b>.”',
 series:[['Encrypted out',EC.g],['Encrypted in',EC.c],['IKE errors',EC.r]],
 init:()=>({peer:'203.0.113.5',ike:'v1',enc:'aes128',hash:'sha1',dh:'2',psk:'branch123',p2enc:'aes256',pfs:'none',local:'10.1.0.0/24',remote:'10.2.0.0/16',dpd:false,pinged:false}),
 boot:['NB-VPN100 firmware 6.2','Crypto accelerator ready (AES-NI, SHA-NI)','WAN 198.51.100.1/29 · LAN 10.1.0.1/24','Loading IPsec policy “to-branch”','charon: IKE daemon started','Web UI on https://10.1.0.1'],
 panel(S){const on=S.booted,up=S.rt.p2;return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#15803d','#052e16','NB-VPN100','IPsec gateway')}${pLed(140,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(170,30,up?EC.g:EC.a,on?(up?'on':S.rt.p1?'blink':'blink'):'off','VPN')}${pLed(200,30,EC.r,on&&S.rt.outage?'fast':'off','PEER')}
  ${pPort(280,24,'wan','WAN',{plug:true,cable:'#facc15',led:on?'blink':'off',flow:on&&up})}${pPort(330,24,'lan','LAN',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})}<text x="20" y="72" class="pm">${on?(up?'tunnel up · '+(S.rt.life||0)+' s to rekey':'tunnel down'):''}</text></svg>`},
 port(S,p){emLog(S,p==='wan'?'WAN: 198.51.100.1/29 via ISP fiber':'LAN: 10.1.0.1/24 to HQ core switch','m')},
 tick(S){if(!S.booted)return [0,0,0];if(S.rt.outage){S.rt.outage--;if(S.rt.outage===0)emLog(S,'Branch ISP is back online','g');
   if(S.cfg.dpd&&S.rt.p1){S.rt.dpdN=(S.rt.dpdN||0)+1;emLog(S,`DPD: R-U-THERE ${S.rt.dpdN}/3 — no reply`,'a');if(S.rt.dpdN>=3){emLog(S,'DPD: peer dead. Deleting IKE and IPsec SAs; will retry','r');S.rt.p1=S.rt.p2=false;S.rt.dpdN=0}}
   else if(S.rt.p2&&Math.random()<.4)emLog(S,'Tunnel says UP, but packets to 10.2.0.0/24 vanish (black hole: nothing detects the dead peer)','r')}
  if(!S.rt.p2&&(S.rt.retry=(S.rt.retry??3)-1)<=0)vTry(S);if(S.rt.p2&&S.rt.life&&--S.rt.life<=0){S.rt.life=3600;emLog(S,'CHILD_SA rekeyed (new SPIs, PFS group 14)','v')}
  const ok=S.rt.p2&&!S.rt.outage;return ok?[20+Math.random()*40,15+Math.random()*35,0]:[0,0,S.rt.p2?0:15]},
 pages:[
  {id:'dash',t:'Tunnel status',live:1,html(S){const c=S.cfg;return `${vDiagram(S)}<div class="emtiles">${tile('Phase 1 (IKE)',S.rt.p1?'Up':'Down',S.rt.p1?'ok':'bad')}${tile('Phase 2 (IPsec)',S.rt.p2?'Up':'Down',S.rt.p2?'ok':'bad')}${tile('Peer',emEsc(c.peer))}${tile('DPD',c.dpd?'On':'Off',c.dpd?'ok':'')}${tile('Crypto',VWEAK(c)?'Weak':'Strong',VWEAK(c)?'bad':'ok')}</div><div class="row"><button class="btn pri" data-act="go">${ico('play')}Connect now</button></div>`},act:{go(S){vTry(S)}}},
  {id:'p1',t:'Phase 1 (IKE)',html(S){const c=S.cfg;return `<div class="emform">${fI('peer','Remote gateway (peer IP)',c.peer)}${fS('ike','IKE version',c.ike,[['v1','IKEv1'],['v2','IKEv2']])}${fS('enc','Encryption',c.enc,[['des','DES'],['3des','3DES'],['aes128','AES-128'],['aes256','AES-256']])}${fS('hash','Integrity',c.hash,[['md5','MD5'],['sha1','SHA-1'],['sha256','SHA-256'],['sha384','SHA-384']])}${fS('dh','DH group',c.dh,[['2','2 (1024-bit)'],['5','5 (1536-bit)'],['14','14 (2048-bit)'],['19','19 (ECP-256)']])}${fI('psk','Pre-shared key',c.psk,{type:'password'})}</div>${fT('dpd','Dead Peer Detection (every 10 s, 3 retries)',c.dpd)}<div class="row"><button class="btn pri" data-act="save">${ico('check')}Save &amp; connect</button></div><div class="emmsg"></div>`},
   act:{save(S,R){Object.assign(S.cfg,{peer:rv(R,'peer'),ike:rv(R,'ike'),enc:rv(R,'enc'),hash:rv(R,'hash'),dh:rv(R,'dh'),psk:rv(R,'psk'),dpd:rv(R,'dpd')});vTry(S);return S.rt.p1?['Phase 1 is up.','ok']:['Phase 1 failed. Read the console: the peer tells you what it wants.','bad']}}},
  {id:'p2',t:'Phase 2 (IPsec)',html(S){const c=S.cfg;return `<p class="muted">Traffic selectors say which subnets go through the tunnel. They must mirror the branch exactly.</p><div class="emform">${fI('local','Local subnet',c.local)}${fI('remote','Remote subnet',c.remote)}${fS('p2enc','ESP encryption',c.p2enc,[['aes128','AES-128 + SHA-1'],['aes256','AES-256 + SHA-256'],['aes256gcm','AES-256-GCM']])}${fS('pfs','PFS group',c.pfs,[['none','None'],['2','2'],['14','14'],['19','19']])}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save &amp; connect</button></div><div class="emmsg"></div>`},
   act:{save(S,R){Object.assign(S.cfg,{local:rv(R,'local'),remote:rv(R,'remote'),p2enc:rv(R,'p2enc'),pfs:rv(R,'pfs')});vTry(S);return S.rt.p2?['Phase 2 is up. Try a ping from the Tools page.','ok']:['Phase 2 is not up yet. Check the console.','bad']}}},
  {id:'tools',t:'Tools',html(S){return `<h4>Ping across the tunnel</h4><div class="row"><button class="btn pri" data-act="ping">ping 10.2.0.10 source 10.1.0.10</button></div><pre class="emout">${S.rt.pout||''}</pre><h4>Failure drill</h4><p class="muted">Simulate the branch’s internet dropping for 30 seconds and watch what the tunnel does.</p><div class="row"><button class="btn acc" data-act="outage">Cut the branch ISP for 30 s</button></div>`},
   act:{ping(S){const ok=S.rt.p2&&!S.rt.outage;S.rt.pout=`> ping 10.2.0.10 source 10.1.0.10\n${ok?'Reply from 10.2.0.10: bytes=32 time=18ms TTL=63\n'.repeat(4)+'Sent 4, received 4 (encrypted by ESP)':'Request timed out.\n'.repeat(4)+(S.rt.p2?'The SA is up, but the peer is gone.':'No IPsec SA: the tunnel is down.')}`;if(ok){S.cfg.pinged=true;emLog(S,'ICMP 10.1.0.10 → 10.2.0.10 encrypted (ESP) and answered','g')}},
    outage(S){S.rt.outage=30;S.rt.dpdN=0;emLog(S,'Branch ISP outage started (30 s)','r')}}}],
 tasks:[['peer','Point the tunnel at the branch’s public IP.',S=>S.cfg.peer===VREM.peer],['p1','Bring Phase 1 (the IKE SA) up.',S=>!!S.rt.p1||!!S.rt.p2],['p2','Bring Phase 2 (the IPsec SA) up.',S=>!!S.rt.p2],['ping','Ping 10.2.0.10 across the tunnel.',S=>S.cfg.pinged],['dpd','Turn on Dead Peer Detection.',S=>S.cfg.dpd],['strong','Use only strong crypto: no DES, MD5, SHA-1 or DH group 2/5.',S=>!VWEAK(S.cfg)&&S.cfg.p2enc!=='aes128']]};

/* ---------------- 7. load balancer ---------------- */
const LBS={web1:{ip:'10.0.1.11',base:40,c:EC.b},web2:{ip:'10.0.1.12',base:60,slow:1,c:EC.v},web3:{ip:'10.0.1.13',base:35,broken:1,c:EC.p}};
const lbVipOk=c=>c.vip.ip==='203.0.113.20'&&c.vip.port==='443'&&c.vip.proto==='https'&&c.vip.cert==='shop.example.com';
const lbCode=(m,path)=>path==='/'?200:path==='/health'?(LBS[m].broken?500:200):404;
const lbUp=(S,m)=>S.cfg.pool.includes(m)&&(!S.cfg.hc.on||String(lbCode(m,S.cfg.hc.path))===S.cfg.hc.code);
const lbElig=S=>S.cfg.pool.filter(m=>lbUp(S,m)&&!S.cfg.drain.includes(m));
function lbShares(S){const E=lbElig(S);if(!E.length)return {};if(S.cfg.alg==='lc'){const inv=E.map(m=>1/(LBS[m].slow?LBS[m].base*4:LBS[m].base)),t=inv.reduce((a,b)=>a+b);return Object.fromEntries(E.map((m,i)=>[m,inv[i]/t]))}return Object.fromEntries(E.map(m=>[m,1/E.length]))}
const lbLat=(m,sh)=>LBS[m].slow?Math.round(LBS[m].base*(1+40*Math.max(0,sh-.2))):Math.round(LBS[m].base*(1+1.5*Math.max(0,sh-.5)));
function lbRun(S){const c=S.cfg,st={rps:0,err:0,cart:0,p95:0,sh:lbShares(S)};if(!lbVipOk(c))return st;const n=40+Math.random()*30|0;st.rps=n;const E=Object.keys(st.sh);if(!E.length){st.err=n;return st}
 E.forEach(m=>{const k=n*st.sh[m];if(LBS[m].broken)st.err+=Math.round(k);st.p95=Math.max(st.p95,lbLat(m,st.sh[m]))});if(c.persist==='none'&&E.length>1)st.cart=Math.round(n*.08);return st}
const EMU_LB={id:'lb',name:'Load balancer',model:'NB-ADC 4000',art:'lb',ip:'10.0.1.2',
 desc:'Put the web shop <b>shop.example.com</b> (public 203.0.113.20, HTTPS 443) in front of three servers: web1 (fast), web2 (old and slow) and web3 (its app is broken but its home page still loads).',
 series:[['Requests/s',EC.b],['5xx errors',EC.r],['Lost carts',EC.a]],
 init:()=>({vip:{ip:'',port:'80',proto:'http',cert:'none'},pool:['web1','web3'],alg:'rr',hc:{on:false,path:'/',code:'200'},persist:'none',drain:[]}),
 boot:['NB-ADC bootloader 3.2','Loading TMOS-like image 17.1 …','SSL offload card: 40k TPS','Self IP 10.0.1.2 · floating 10.0.1.1','Config sync: standalone','Web UI on https://10.0.1.2'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#8b5cf6','#3b0764','NB-ADC 4000','ADC')}${pLed(140,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}`;
  Object.keys(LBS).forEach((m,i)=>{const st=!on||!S.cfg.pool.includes(m)?'off':S.cfg.drain.includes(m)?'on':lbUp(S,m)?'blink':'fast';s+=pLed(172+i*28,30,!on?EC.g:S.cfg.drain.includes(m)?EC.a:lbUp(S,m)?EC.g:EC.r,st,m.toUpperCase())});
  return s+pPort(290,24,'ext','EXT',{plug:true,cable:'#facc15',led:on?'blink':'off',flow:on&&lbVipOk(S.cfg)})+pPort(336,24,'int','INT',{plug:true,cable:EC.v,led:on?'blink':'off',flow:on})+`<text x="20" y="72" class="pm">${on?(lbVipOk(S.cfg)?`VIP 203.0.113.20:443 · ${lbElig(S).length} members`:'no virtual server'):''}</text></svg>`},
 port(S,p){emLog(S,p==='ext'?'External VLAN: 203.0.113.0/24':'Internal VLAN: 10.0.1.0/24 (servers)','m')},
 tick(S){if(!S.booted)return [0,0,0];const st=lbRun(S);S.rt.st=st;S.cpu=8+st.rps/5;
  if(!lbVipOk(S.cfg)){if(Math.random()<.3)emLog(S,'Customers: https://shop.example.com — connection refused (no matching virtual server)','r')}
  else{if(st.err&&Math.random()<.5)emLog(S,`HTTP 500 from web3 (${LBS.web3.ip}) — users see errors`,'r');if(st.cart&&Math.random()<.4)emLog(S,`${st.cart} shoppers lost their cart after switching servers (no persistence)`,'a');if(st.p95>500&&Math.random()<.4)emLog(S,`web2 overloaded: p95 ${st.p95} ms`,'a')}
  if(S.cfg.hc.on&&Math.random()<.25)S.cfg.pool.forEach(m=>{const code=lbCode(m,S.cfg.hc.path);emLog(S,`Health ${m} GET ${S.cfg.hc.path} → ${code} ${String(code)===S.cfg.hc.code?'UP':'DOWN'}`,String(code)===S.cfg.hc.code?'g':'r')});
  return [st.rps,st.err,st.cart*3]},
 pages:[
  {id:'dash',t:'Statistics',live:1,html(S){const st=S.rt.st||{sh:{}};return `<div class="emtiles">${tile('Virtual server',lbVipOk(S.cfg)?'Available':'Not set',lbVipOk(S.cfg)?'ok':'bad')}${tile('Requests/s',st.rps||0)}${tile('5xx errors/s',st.err||0,st.err?'bad':'ok')}${tile('p95 latency',(st.p95||0)+' ms',st.p95>300?'bad':'')}${tile('Lost carts/s',st.cart||0,st.cart?'bad':'ok')}</div>
   <h4>Traffic share</h4>${Object.keys(LBS).map(m=>{const sh=st.sh[m]||0;return `<div class="lbrow"><b>${m}</b><span class="mono">${LBS[m].ip}</span><div class="embar lbsh"><i style="width:${(sh*100).toFixed(0)}%;background:${LBS[m].c}"></i></div><span class="mono">${(sh*100).toFixed(0)}%</span>${!S.cfg.pool.includes(m)?badge('not in pool',''):S.cfg.drain.includes(m)?badge('draining','warn'):lbUp(S,m)?badge('up','ok'):badge('down','bad')}</div>`}).join('')}`}},
  {id:'vip',t:'Virtual server',html(S){const v=S.cfg.vip;return `<div class="emform">${fI('ip','Destination address',v.ip,{ph:'203.0.113.20'})}${fI('port','Service port',v.port)}${fS('proto','Profile',v.proto,[['http','HTTP'],['https','HTTPS (client SSL)']])}${fS('cert','Certificate',v.cert,[['none','None'],['shop.example.com','shop.example.com (valid to 2027)'],['old-shop.example.org','old-shop.example.org (expired)']])}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const v={ip:rv(R,'ip'),port:rv(R,'port'),proto:rv(R,'proto'),cert:rv(R,'cert')};if(v.proto==='https'&&v.cert==='none')return ['An HTTPS virtual server needs a certificate.','bad'];if(v.cert==='old-shop.example.org')return ['Browsers will reject an expired certificate for a different name.','bad'];S.cfg.vip=v;emLog(S,`Virtual server ${v.ip}:${v.port} (${v.proto.toUpperCase()}) saved`,'g');return lbVipOk(S.cfg)?['Live: shop.example.com now answers on 203.0.113.20:443.','ok']:['Saved, but DNS points shop.example.com at 203.0.113.20 port 443 over HTTPS.','bad']}}},
  {id:'pool',t:'Pool',live:1,html(S){return `<table class="emtab"><thead><tr><th>Member</th><th>Address</th><th>In pool</th><th>Health</th><th>Drain</th></tr></thead><tbody>${Object.keys(LBS).map(m=>`<tr><td><b>${m}</b></td><td class="mono">${LBS[m].ip}:80</td><td><input type="checkbox" data-act="mem" data-m="${m}"${S.cfg.pool.includes(m)?' checked':''} aria-label="${m} in pool"></td><td>${!S.cfg.pool.includes(m)?'—':lbUp(S,m)?badge('up','ok'):badge('down','bad')}</td><td><input type="checkbox" data-act="drain" data-m="${m}"${S.cfg.drain.includes(m)?' checked':''} aria-label="Drain ${m}"></td></tr>`).join('')}</tbody></table><p class="muted" style="font-size:13px">Draining stops new connections but lets existing users finish, so a server can be patched without anyone noticing.</p>`},
   act:{mem(S,R,b){const m=b.dataset.m;S.cfg.pool=b.checked?[...new Set([...S.cfg.pool,m])]:S.cfg.pool.filter(x=>x!==m);emLog(S,`Pool web_pool: ${b.checked?'added':'removed'} ${m}`,'b')},drain(S,R,b){const m=b.dataset.m;S.cfg.drain=b.checked?[...new Set([...S.cfg.drain,m])]:S.cfg.drain.filter(x=>x!==m);emLog(S,`${m}: ${b.checked?'draining — no new connections, existing sessions finishing':'back in service'}`,b.checked?'a':'g')}}},
  {id:'hc',t:'Health monitor',html(S){const h=S.cfg.hc;return `<p class="muted">The balancer polls each member and removes any that fail. Try GET / and GET /health and compare.</p>${fT('on','Enable HTTP health monitor (every 5 s)',h.on)}<div class="emform">${fI('path','Request path',h.path)}${fI('code','Expected status',h.code)}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.hc={on:rv(R,'on'),path:rv(R,'path')||'/',code:rv(R,'code')||'200'};emLog(S,`Monitor http_${S.cfg.hc.path.replace(/\W/g,'')||'root'}: GET ${S.cfg.hc.path} expect ${S.cfg.hc.code} — ${S.cfg.hc.on?'enabled':'disabled'}`,'b');const down=S.cfg.pool.filter(m=>!lbUp(S,m));return [down.length?`Marked down: ${down.join(', ')}.`:'All members pass.',down.length===S.cfg.pool.length&&S.cfg.hc.on?'bad':'ok']}}},
  {id:'set',t:'Method & persistence',html(S){return `<div class="emform">${fS('alg','Load-balancing method',S.cfg.alg,[['rr','Round robin'],['lc','Least connections']])}${fS('persist','Persistence',S.cfg.persist,[['none','None'],['cookie','Cookie insert'],['srcip','Source IP']])}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.alg=rv(R,'alg');S.cfg.persist=rv(R,'persist');emLog(S,`Pool method ${S.cfg.alg==='lc'?'least-connections':'round-robin'}, persistence ${S.cfg.persist}`,'b');return [S.cfg.persist==='srcip'?'Saved. Note: thousands of users behind one carrier NAT IP will all stick to one server.':'Saved.','ok']}}},
  {id:'test',t:'Test (curl)',html(S){return `<div class="row"><button class="btn pri" data-act="curl">curl -v https://shop.example.com/cart</button></div><pre class="emout">${S.rt.cout||''}</pre>`},
   act:{curl(S){const c=S.cfg;let o='> GET /cart HTTP/1.1\n> Host: shop.example.com\n';if(c.vip.ip!=='203.0.113.20'||c.vip.port!=='443'){S.rt.cout=o+'* connect to 203.0.113.20 port 443 failed: Connection refused';return}if(c.vip.proto!=='https'){S.rt.cout=o+'* TLS handshake failed: the virtual server speaks plain HTTP';return}
    const E=lbElig(S);if(!E.length){S.rt.cout=o+'< HTTP/1.1 503 Service Unavailable\n< (no healthy pool members)';return}const sh=lbShares(S);let r=Math.random(),m=E[0];for(const x of E){r-=sh[x];if(r<=0){m=x;break}}
    S.rt.cout=o+`* SSL connection using TLSv1.3 / AES_256_GCM, cert CN=shop.example.com ✔\n< HTTP/1.1 ${LBS[m].broken?'500 Internal Server Error':'200 OK'}\n< X-Backend: ${m} (${LBS[m].ip})\n< X-Response-Time: ${lbLat(m,sh[m])} ms${c.persist==='cookie'?`\n< Set-Cookie: BIGipServerweb_pool=${m}.80; HttpOnly; Secure`:''}`}}}],
 tasks:[['vip','Create the virtual server 203.0.113.20:443 (HTTPS) with the shop certificate.',S=>lbVipOk(S.cfg)],['pool','Put web1, web2 and web3 in the pool.',S=>['web1','web2','web3'].every(m=>S.cfg.pool.includes(m))],
  ['hc','Health-check /health expecting 200 so the broken web3 is taken out.',S=>S.cfg.hc.on&&!lbUp(S,'web3')&&lbUp(S,'web1')&&lbUp(S,'web2')],['lc','Use least connections so slow web2 is not overloaded.',S=>S.cfg.alg==='lc'],['persist','Turn on cookie persistence so shopping carts survive.',S=>S.cfg.persist==='cookie'],
  ['drain','Drain web1 for patching while the site keeps serving with zero errors.',S=>S.cfg.drain.includes('web1')&&lbVipOk(S.cfg)&&lbElig(S).length>0&&lbRun(S).err===0]]};

/* ---------------- 8. branch router (SSH CLI) ---------------- */
const RIF={'0/0':['198.51.100.2','255.255.255.252','ISP'],'0/1':['10.20.0.1','255.255.255.0','LAN'],'0/2':['172.16.255.2','255.255.255.252','HQ']};
const ab=(t,w,n=2)=>!!t&&w.startsWith(t.toLowerCase())&&(t.length>=Math.min(n,w.length));
function rIf(s){const m=/^(?:g|gi|gig|giga|gigabit|gigabitethernet)\s*(0\/[0-2])$/i.exec((s||'').replace(/\s+/g,''));return m?m[1]:null}
const rcOk=(S,k)=>{const i=S.cfg.ifs[k];return i.up&&i.ip===RIF[k][0]&&i.mask===RIF[k][1]};
const wcIn=(ip,net,wc)=>{const a=ip2n(ip),n=ip2n(net),w=ip2n(wc);return a!==null&&n!==null&&w!==null&&((a&~w)>>>0)===((n&~w)>>>0)};
const rOspfReady=S=>{const o=S.cfg.ospf;return !!o&&rcOk(S,'0/2')&&o.nets.some(n=>n.area==='0'&&wcIn('172.16.255.2',n.net,n.wc))&&!o.passive.includes('0/2')};
const rLanAdv=S=>!!S.cfg.ospf&&S.cfg.ospf.nets.some(n=>n.area==='0'&&wcIn('10.20.0.1',n.net,n.wc));
const rDef=S=>S.cfg.routes.some(r=>r.net==='0.0.0.0'&&r.mask==='0.0.0.0'&&(r.nh==='198.51.100.1'||rIf(r.nh)==='0/0'));
const rNat=S=>{const c=S.cfg,n=c.nat;if(!n||c.ifs['0/1'].nat!=='inside'||c.ifs['0/0'].nat!=='outside'||n.ifc!=='0/0'||!n.over)return false;const a=c.acl[n.list]||[];return a.some(e=>e.act==='permit'&&wcIn('10.20.0.5',e.net,e.wc))};
const NST=['DOWN','INIT','2WAY','EXSTART','EXCHANGE','LOADING','FULL'];
function rRoutes(S){const R=[];Object.keys(RIF).forEach(k=>{const i=S.cfg.ifs[k];if(i.up&&i.ip&&i.mask){const m=ip2n(i.mask),net=n2ip((ip2n(i.ip)&m)>>>0),len=m.toString(2).split('1').length-1;R.push(['C',`${net}/${len}`,`directly connected, GigabitEthernet${k}`]);R.push(['L',`${i.ip}/32`,`directly connected, GigabitEthernet${k}`])}});
 S.cfg.routes.forEach(r=>{const len=(ip2n(r.mask)||0).toString(2).split('1').length-1;R.push(['S'+(r.net==='0.0.0.0'?'*':''),`${r.net}/${len}`,`[1/0] via ${r.nh}`])});
 if(S.rt.nbr===6){R.push(['O','10.0.0.0/16','[110/2] via 172.16.255.1, GigabitEthernet0/2']);R.push(['O','10.30.0.0/24','[110/3] via 172.16.255.1, GigabitEthernet0/2'])}return R}
function rReach(S,dst,src){const d=ip2n(dst);if(d===null)return [false,'% Unrecognized host or address'];
 const viaIf=k=>{const i=S.cfg.ifs[k];return i.up&&i.ip&&ipIn(dst,i.ip,i.mask)};
 if(dst===RIF['0/0'][0]||dst===RIF['0/1'][0]||dst===RIF['0/2'][0])return Object.keys(RIF).some(k=>S.cfg.ifs[k].ip===dst&&S.cfg.ifs[k].up)?[true,'']:[false,'that address is not configured on an up interface'];
 if(viaIf('0/0'))return dst==='198.51.100.1'&&rcOk(S,'0/0')?[true,'']:[false,'no host answers at that address on the ISP link'];
 if(viaIf('0/2'))return dst==='172.16.255.1'&&rcOk(S,'0/2')?[true,'']:[false,'no host answers at that address on the HQ link'];
 if(viaIf('0/1'))return ['10.20.0.10','10.20.0.11'].includes(dst)&&rcOk(S,'0/1')?[true,'']:[false,'no host answers at that address on the LAN'];
 if(ipIn(dst,'10.0.0.0','255.255.0.0')||ipIn(dst,'10.30.0.0','255.255.255.0')){if(S.rt.nbr===6)return [true,''];return [false,'no route to HQ networks (OSPF neighbour not FULL)']}
 if(!rDef(S))return [false,'no route: there is no default route to the internet'];if(!rcOk(S,'0/0'))return [false,'the default route points out Gi0/0, which is down or misaddressed'];
 if(src&&src!=='0/0'&&src!==RIF['0/0'][0]&&!rNat(S))return [false,'packets leave with a private source 10.20.0.1 and replies never come back (NAT is not complete)'];return [true,'']}
function rRun(S){const c=S.cfg;const L=['Building configuration...','','!','hostname '+c.host,'!'];Object.keys(RIF).forEach(k=>{const i=c.ifs[k];L.push('interface GigabitEthernet'+k);if(i.desc)L.push(' description '+i.desc);L.push(i.ip?` ip address ${i.ip} ${i.mask}`:' no ip address');if(i.nat)L.push(' ip nat '+i.nat);L.push(i.up?' no shutdown':' shutdown','!')});
 if(c.ospf){L.push('router ospf '+c.ospf.pid);c.ospf.passive.forEach(p=>L.push(' passive-interface GigabitEthernet'+p));c.ospf.nets.forEach(n=>L.push(` network ${n.net} ${n.wc} area ${n.area}`));L.push('!')}
 if(c.nat)L.push(`ip nat inside source list ${c.nat.list} interface GigabitEthernet${c.nat.ifc}${c.nat.over?' overload':''}`);c.routes.forEach(r=>L.push(`ip route ${r.net} ${r.mask} ${r.nh}`));Object.entries(c.acl).forEach(([n,es])=>es.forEach(e=>L.push(`access-list ${n} ${e.act} ${e.net} ${e.wc}`)));L.push('!','end');return L.join('\n')}
const rPrompt=S=>S.cfg.host+({user:'>',priv:'#',conf:'(config)#',if:'(config-if)#',ospf:'(config-router)#'}[S.rt.mode||'user']);
function rCli(S,line){const o=[],say=(t,c='')=>o.push([t,c]);const c=S.cfg;let t=line.trim().split(/\s+/).filter(Boolean);if(!t.length)return o;let mode=S.rt.mode||'user';const chg=()=>{c.dirty=true};
 if(t[0]==='do'&&(mode==='conf'||mode==='if'||mode==='ospf')){t=t.slice(1);mode='priv'}
 const w=t.map(x=>x.toLowerCase());
 const show=()=>{const a=w[1],b=w[2],d=w[3];
  if(ab(a,'ip')&&ab(b,'interface')&&ab(d,'brief',2)){say('Interface              IP-Address      OK? Method Status                Protocol');Object.keys(RIF).forEach(k=>{const i=c.ifs[k];say(`GigabitEthernet${k}     ${(i.ip||'unassigned').padEnd(15)} YES ${i.ip?'manual':'unset '} ${(i.up?'up':'administratively down').padEnd(21)} ${i.up?'up':'down'}`,i.up?'g':'')});return}
  if(ab(a,'ip')&&ab(b,'route')){say('Codes: C - connected, L - local, S - static, O - OSPF, * - candidate default');const R=rRoutes(S);say(rDef(S)?'Gateway of last resort is 198.51.100.1 to network 0.0.0.0':'Gateway of last resort is not set');R.forEach(r=>say(`${r[0].padEnd(4)} ${r[1].padEnd(18)} ${r[2]}`,r[0][0]==='O'?'v':r[0][0]==='S'?'b':''));return}
  if(ab(a,'ip')&&ab(b,'ospf')&&ab(d,'neighbor')){if(!c.ospf){say('% OSPF is not enabled','r');return}say('Neighbor ID     Pri   State           Dead Time   Address         Interface');if(S.rt.nbr>0)say(`10.0.0.1          1   ${(NST[S.rt.nbr]+'/DR').padEnd(15)} 00:00:3${S.rt.nbr}    172.16.255.1    GigabitEthernet0/2`,S.rt.nbr===6?'g':'a');return}
  if(ab(a,'ip')&&ab(b,'nat')&&ab(d,'translations')){if(!rNat(S)){say('(no translations: NAT is not fully configured)','a');return}say('Pro Inside global        Inside local        Outside global');['10.20.0.10:51234','10.20.0.11:49152'].forEach((x,i)=>say(`tcp ${('198.51.100.2:'+(1024+i)).padEnd(22)} ${x.padEnd(19)} 142.250.74.46:443`));return}
  if(ab(a,'running-config',3)||ab(a,'run',3)){rRun(S).split('\n').forEach(x=>say(x));return}
  if(ab(a,'version',3)){say('NB IOS-like Software, Version 17.9.4, NB-ISR1100');say(`${c.host} uptime is ${Math.floor(S.up/60)} minutes`);return}
  say('% Try: show ip interface brief | show ip route | show ip ospf neighbor | show ip nat translations | show running-config','r')};
 const ping=()=>{const dst=t[1];const si=w.indexOf('source');let src=null;if(si>0){const raw=t.slice(si+1).join('');src=rIf(raw)||Object.keys(RIF).find(k=>c.ifs[k].ip&&c.ifs[k].ip===raw)||raw}const sk=RIF[src]?src:null;const r=rReach(S,dst,src);
  say(`Sending 5, 100-byte ICMP Echos to ${dst}, timeout is 2 seconds:${src?`\nPacket sent with a source address of ${sk?c.ifs[sk].ip||'?':src}`:''}`);say(r[0]?'!!!!!':'.....',r[0]?'g':'r');say(`Success rate is ${r[0]?100:0} percent (${r[0]?5:0}/5)${r[0]?', round-trip min/avg/max = 1/2/4 ms':''}`);if(!r[0])say('! Why: '+r[1],'a');
  if(r[0]){c.pings=c.pings||{};if(dst==='8.8.8.8'&&src==='0/1')c.pings.inet=true;if(dst==='10.0.0.1')c.pings.hq=true}};
 const IFC=()=>S.rt.ifc;
 if(w[0]==='?'||w[w.length-1]==='?'){const H={user:'enable, show, ping, exit',priv:'configure terminal, show …, ping … [source if], write memory, copy running-config startup-config, disable, exit',conf:'hostname, interface g0/x, ip route, router ospf 1, access-list, ip nat inside source …, end, exit, do …',if:'ip address A M, no shutdown, shutdown, description, ip nat inside|outside, exit, end',ospf:'network A WILDCARD area N, passive-interface g0/x, exit, end'};say('Available: '+H[mode],'c');return o}
 if(mode==='user'){if(ab(w[0],'enable')){S.rt.mode='priv';return o}if(ab(w[0],'show')){show();return o}if(ab(w[0],'ping')){ping();return o}if(ab(w[0],'exit')||ab(w[0],'logout')){S.logged=false;say('Connection closed.');return o}say('% Unknown command or not allowed in user mode. Type enable first.','r');return o}
 if(mode==='priv'){if(ab(w[0],'configure')&&(!w[1]||ab(w[1],'terminal',1))){S.rt.mode='conf';say('Enter configuration commands, one per line. End with CNTL/Z.');return o}if(ab(w[0],'show')){show();return o}if(ab(w[0],'ping')){ping();return o}
  if(ab(w[0],'write')||(ab(w[0],'copy')&&ab(w[1],'running-config',3))){c.saved=c.host;c.dirty=false;say('Building configuration...\n[OK]','g');emLog(S,'%SYS-5-CONFIG_I: configuration saved to startup-config','g');return o}
  if(ab(w[0],'disable')){S.rt.mode='user';return o}if(ab(w[0],'exit')){S.logged=false;say('Connection closed.');return o}say('% Invalid input detected','r');return o}
 if(ab(w[0],'end')){S.rt.mode='priv';S.rt.ifc=null;emLog(S,'%SYS-5-CONFIG_I: Configured from console by admin on vty0 (SSH)','m');return o}
 if(ab(w[0],'exit')){S.rt.mode=mode==='conf'?'priv':'conf';S.rt.ifc=null;return o}
 if(ab(w[0],'interface')){const k=rIf(t.slice(1).join(''));if(!k){say('% Invalid interface. Use GigabitEthernet0/0, 0/1 or 0/2','r');return o}S.rt.mode='if';S.rt.ifc=k;return o}
 if(mode==='conf'){
  if(ab(w[0],'hostname')){if(!t[1]){say('% Incomplete command.','r');return o}c.host=t[1];chg();return o}
  if(ab(w[0],'ip')&&ab(w[1],'route')){const [,,net,mask,nh]=t;if(ip2n(net)===null||ip2n(mask)===null||(!nh)){say('% Incomplete command. ip route NETWORK MASK NEXT-HOP','r');return o}c.routes=c.routes.filter(r=>!(r.net===net&&r.mask===mask));c.routes.push({net,mask,nh:rIf(nh)?'GigabitEthernet'+rIf(nh):nh});chg();return o}
  if(w[0]==='no'&&ab(w[1],'ip')&&ab(w[2],'route')){c.routes=c.routes.filter(r=>!(r.net===t[3]&&r.mask===t[4]));chg();return o}
  if(ab(w[0],'router')&&ab(w[1],'ospf')){const pid=t[2];if(!/^\d+$/.test(pid||'')){say('% Incomplete command. router ospf PROCESS-ID','r');return o}c.ospf=c.ospf||{pid,nets:[],passive:[]};S.rt.mode='ospf';chg();return o}
  if(ab(w[0],'access-list')){const [,n,act,net,wc]=t;if(!/^\d+$/.test(n||'')||!['permit','deny'].includes((act||'').toLowerCase())||ip2n(net||'')===null){say('% access-list NUMBER permit|deny NETWORK WILDCARD','r');return o}(c.acl[n]=c.acl[n]||[]).push({act:act.toLowerCase(),net,wc:wc||'0.0.0.0'});chg();return o}
  if(ab(w[0],'ip')&&ab(w[1],'nat')&&ab(w[2],'inside')&&ab(w[3],'source')){const li=w.indexOf('list'),ii=w.findIndex(x=>ab(x,'interface'));if(li<0||ii<0){say('% ip nat inside source list N interface g0/0 overload','r');return o}const k=rIf(t.slice(ii+1,ii+3).join(''))||rIf(t[ii+1]);c.nat={list:t[li+1],ifc:k,over:w.includes('overload')};chg();return o}
  say('% Invalid input detected at "^" marker.','r');return o}
 if(mode==='if'){const i=c.ifs[IFC()];
  if(ab(w[0],'ip')&&ab(w[1],'address')){const [,,ip,mask]=t;if(ip2n(ip||'')===null||ip2n(mask||'')===null){say('% Incomplete command. ip address A.B.C.D MASK','r');return o}i.ip=ip;i.mask=mask;chg();return o}
  if(w[0]==='no'&&ab(w[1],'shutdown')){if(!i.up){i.up=true;emLog(S,`%LINK-3-UPDOWN: Interface GigabitEthernet${IFC()}, changed state to up`,'g');emLog(S,`%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet${IFC()}, changed state to up`,'g')}chg();return o}
  if(ab(w[0],'shutdown')){i.up=false;emLog(S,`%LINK-5-CHANGED: Interface GigabitEthernet${IFC()}, changed state to administratively down`,'a');chg();return o}
  if(w[0]==='no'&&ab(w[1],'ip')&&ab(w[2],'address')){i.ip='';i.mask='';chg();return o}
  if(ab(w[0],'description')){i.desc=t.slice(1).join(' ');chg();return o}
  if(ab(w[0],'ip')&&ab(w[1],'nat')&&(ab(w[2],'inside')||ab(w[2],'outside'))){i.nat=ab(w[2],'inside')?'inside':'outside';chg();return o}
  say('% Invalid input detected at "^" marker.','r');return o}
 if(mode==='ospf'){const os=c.ospf;
  if(ab(w[0],'network')){const [,net,wc,ar,area]=t;if(ip2n(net||'')===null||ip2n(wc||'')===null||!ab((ar||'').toLowerCase(),'area',1)||area===undefined){say('% network A.B.C.D WILDCARD area N  (wildcard is an inverse mask, e.g. 0.0.0.3)','r');return o}os.nets.push({net,wc,area});chg();return o}
  if(ab(w[0],'passive-interface')){const k=rIf(t.slice(1).join(''));if(k&&!os.passive.includes(k))os.passive.push(k);chg();return o}
  if(w[0]==='no'&&ab(w[1],'passive-interface')){const k=rIf(t.slice(2).join(''));os.passive=os.passive.filter(x=>x!==k);chg();return o}
  say('% Invalid input detected at "^" marker.','r');return o}
 return o}
const EMU_RCLI={id:'rcli',name:'Branch router (SSH CLI)',model:'NB-ISR1100',art:'router',ip:'10.20.0.1',ssh:true,
 desc:'A brand-new branch router with an empty config, managed from the command line over SSH. Gi0/0 → ISP (<b>198.51.100.2/30</b>, gateway .1), Gi0/1 → LAN (<b>10.20.0.1/24</b>), Gi0/2 → HQ (<b>172.16.255.2/30</b>, OSPF area 0).',
 series:[['WAN',EC.b],['HQ (OSPF)',EC.v],['LAN',EC.g]],
 init:()=>({host:'Router',ifs:{'0/0':{ip:'',mask:'',up:false,desc:'',nat:''},'0/1':{ip:'',mask:'',up:false,desc:'',nat:''},'0/2':{ip:'',mask:'',up:false,desc:'',nat:''}},routes:[],ospf:null,acl:{},nat:null,saved:'',pings:{}}),
 boot:['System Bootstrap, Version 17.9(4r)','rommon: booting flash:nb-isr1100.17.09.04.SPA.bin','Restricted Rights Legend …','Press RETURN to get started!','%SSH-5-ENABLED: SSH 2.0 has been enabled','%SYS-5-RESTART: System restarted'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#1e40af','#0b1a40','NB-ISR1100','Branch router')}${pLed(140,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(170,30,EC.v,on&&S.rt.nbr===6?'on':on&&S.rt.nbr>0?'blink':'off','OSPF')}`;
  Object.keys(RIF).forEach((k,i)=>{const up=on&&S.cfg.ifs[k].up;s+=pPort(220+i*44,24,k,'Gi'+k,{plug:true,cable:['#facc15',EC.b,EC.v][i],led:up?'blink':'off',flow:up})});
  return s+pPort(356,24,'con','CON',{frame:'#60a5fa'})+`<text x="20" y="72" class="pm">${on?S.cfg.host:''}</text></svg>`},
 port(S,p){emLog(S,p==='con'?'Console port: this lab uses SSH instead.':`Gi${p}: cable to ${RIF[p][2]} is connected — configure it in the CLI`,'m')},
 tick(S){if(!S.booted)return [0,0,0];const ready=rOspfReady(S);S.rt.nbr=S.rt.nbr||0;
  if(ready&&S.rt.nbr<6){const from=NST[S.rt.nbr];S.rt.nbr++;emLog(S,`%OSPF-5-ADJCHG: Process ${S.cfg.ospf.pid}, Nbr 10.0.0.1 on GigabitEthernet0/2 from ${from} to ${NST[S.rt.nbr]}${S.rt.nbr===6?', Loading Done':''}`,S.rt.nbr===6?'g':'v')}
  if(!ready&&S.rt.nbr>0){S.rt.nbr=0;emLog(S,'%OSPF-5-ADJCHG: Nbr 10.0.0.1 on GigabitEthernet0/2 from FULL to DOWN','r')}
  const f=k=>S.cfg.ifs[k].up?8+Math.random()*20:0;return [rDef(S)?f('0/0')*2:f('0/0')*.3,S.rt.nbr===6?f('0/2'):0,f('0/1')]},
 pages:[
  {id:'cli',t:'Terminal',html(S){const T=S.rt.term||(S.rt.term=[['NB-ISR1100 — authorised access only. Type ? for help.','c']]);return `<div class="emterm"><pre class="emtermo" aria-live="polite">${T.map(([x,c])=>`<span class="${c}">${esc(x)}</span>`).join('\n')}</pre><div class="emtermi"><span>${esc(rPrompt(S))}</span><input data-enter="run" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></div></div>`},
   act:{run(S,R,b){const line=b.value;S.rt.term=S.rt.term||[];S.rt.term.push([rPrompt(S)+' '+line,'p']);if(line.trim()){S.rt.hist=[...(S.rt.hist||[]),line];S.rt.hi=S.rt.hist.length}rCli(S,line).forEach(x=>S.rt.term.push(x));if(S.rt.term.length>400)S.rt.term.splice(0,S.rt.term.length-400)}}},
  {id:'ref',t:'Command help',html(){return `<p class="muted">Cisco-style commands this router understands. Abbreviations work (conf t, int g0/1, sh ip int br, no shut).</p><pre class="emout">enable
configure terminal
 hostname BR-ROUTER
 interface g0/0
  ip address 198.51.100.2 255.255.255.252
  ip nat outside
  no shutdown
 interface g0/1
  ip address 10.20.0.1 255.255.255.0
  ip nat inside
  no shutdown
 interface g0/2
  ip address 172.16.255.2 255.255.255.252
  no shutdown
 exit
 ip route 0.0.0.0 0.0.0.0 198.51.100.1
 router ospf 1
  network 172.16.255.0 0.0.0.3 area 0
  network 10.20.0.0 0.0.0.255 area 0
  passive-interface g0/1
 exit
 access-list 1 permit 10.20.0.0 0.0.0.255
 ip nat inside source list 1 interface g0/0 overload
end
write memory
show ip interface brief · show ip route · show ip ospf neighbor
show ip nat translations · show running-config
ping 8.8.8.8 source g0/1 · ping 10.0.0.1</pre><p class="muted" style="font-size:13px">Try it yourself first: the console log and “! Why:” hints tell you what is missing.</p>`}}],
 tasks:[['ifs','Address and enable Gi0/0, Gi0/1 and Gi0/2 as listed.',S=>Object.keys(RIF).every(k=>rcOk(S,k))],['def','Add a default route to the ISP (198.51.100.1).',S=>rDef(S)],['ospf','Bring the OSPF neighbour with HQ to FULL and advertise the LAN.',S=>S.rt.nbr===6&&rLanAdv(S)],
  ['nat','Configure NAT overload so LAN users can reach the internet.',S=>rNat(S)],['ping','From the router, ping 8.8.8.8 sourced from Gi0/1 and ping HQ at 10.0.0.1.',S=>!!(S.cfg.pings&&S.cfg.pings.inet&&S.cfg.pings.hq)],['save','Set the hostname BR-ROUTER and save the configuration.',S=>S.cfg.saved==='BR-ROUTER'&&S.cfg.host==='BR-ROUTER']]};

/* ---------------- 9. cloud VPC console ---------------- */
const VSRC=[['0.0.0.0/0','Anywhere (0.0.0.0/0)'],['198.51.100.7/32','My IP (198.51.100.7/32)'],['10.50.0.0/16','VPC (10.50.0.0/16)'],['sg-web','sg-web (web servers)']];
const cidrOk=s=>{const m=/^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/.exec(s||'');if(!m||ip2n(m[1])===null||+m[2]>32)return null;const len=+m[2],mk=maskOf(len);return ((ip2n(m[1])&mk)>>>0)===ip2n(m[1])?{n:ip2n(m[1]),len,mk}:null};
const cIn=(a,b)=>{const x=cidrOk(a),y=cidrOk(b);return !!x&&!!y&&x.len>=y.len&&((x.n&y.mk)>>>0)===y.n};
const vSub=(S,c)=>S.cfg.subnets.find(s=>s.cidr===c);
const vDef=(S,s)=>{if(!s)return null;const r=(S.cfg.rts[s.rt]||[]).find(x=>x.dst==='0.0.0.0/0');return r?r.tgt:null};
const vIgw=(S,s)=>S.cfg.igw&&vDef(S,s)==='igw';
const vNatOk=S=>{const g=S.cfg.natgw;return !!g&&vIgw(S,vSub(S,g))};
const sgAllows=(S,sg,port,src)=>(S.cfg.sgs[sg]||[]).some(r=>+r.port===port&&(r.src===src||r.src==='0.0.0.0/0'||(r.src==='10.50.0.0/16'&&src==='sg-web')));
function vPaths(S){const web=vSub(S,'10.50.1.0/24'),db=vSub(S,'10.50.2.0/24'),c=S.cfg,P={};
 const why=(ok,t)=>[ok,t];
 P.inweb=!c.vpc?why(false,'no VPC'):!web?why(false,'web-1 has no subnet (create 10.50.1.0/24)'):!c.igw?why(false,'no internet gateway attached'):vDef(S,web)!=='igw'?why(false,`route table ${web.rt} has no 0.0.0.0/0 → igw`):!sgAllows(S,'sg-web',443,'0.0.0.0/0')?why(false,'sg-web does not allow 443 from the internet'):why(true,'IGW → rt → sg-web:443 → web-1');
 P.indb=!db?why(false,'db-1 has no subnet'):vIgw(S,db)&&sgAllows(S,'sg-db',5432,'0.0.0.0/0')?why(true,'DATABASE EXPOSED to the internet!'):why(false,vIgw(S,db)?'sg-db blocks it':'private subnet: no route from the internet');
 P.webdb=!web||!db?why(false,'both subnets are needed'):(S.cfg.sgs['sg-db']||[]).some(r=>+r.port===5432&&['sg-web','10.50.0.0/16','0.0.0.0/0'].includes(r.src))?why(true,'local route 10.50.0.0/16 → sg-db:5432'):why(false,'sg-db does not allow 5432 from the web tier');
 P.dbout=!db?why(false,'db-1 has no subnet'):vDef(S,db)==='nat'?(vNatOk(S)?why(true,'rt-private → NAT gateway → IGW'):why(false,'the NAT gateway must sit in a public subnet (route to IGW)')):vDef(S,db)==='igw'?why(false,'db-1 has no public IP, so a direct IGW route cannot work. Use a NAT gateway'):why(false,'no 0.0.0.0/0 route in its route table');
 P.ssh=sgAllows(S,'sg-web',22,'0.0.0.0/0')&&(S.cfg.sgs['sg-web']||[]).some(r=>+r.port===22&&r.src==='0.0.0.0/0')?why(true,'SSH open to the whole internet!'):why(false,'SSH not open to the world');return P}
function vDiag(S){const P=vPaths(S),web=vSub(S,'10.50.1.0/24'),db=vSub(S,'10.50.2.0/24'),c=S.cfg;const ln=(d,ok,col)=>ok?[col,EC.c].map((x,i)=>`<path d="${d}" stroke="${x}" stroke-width="3" fill="none" stroke-dasharray="5 10" class="flowp" style="animation-delay:-${i*.3}s"/>`).join(''):`<path d="${d}" stroke="${EC.r}" stroke-width="2" fill="none" stroke-dasharray="3 5" opacity=".6"/>`;
 return `<svg viewBox="0 0 440 150" class="empanel"><rect x="4" y="4" width="432" height="142" rx="12" fill="#0b1526" stroke="#1e3a5f"/>
 <text x="14" y="18" class="pb" style="font-size:10px">AWS-style region · ${c.vpc?'VPC '+c.vpc:'no VPC yet'}</text>
 <g transform="translate(200,10)"><rect width="40" height="20" rx="4" fill="${c.igw?'#7c3aed':'#334155'}"/><text x="20" y="14" class="pb" style="font-size:8px;text-anchor:middle">IGW</text></g>
 ${c.vpc?`<rect x="16" y="36" width="408" height="104" rx="10" fill="none" stroke="#3b82f6" stroke-dasharray="6 4"/>`:''}
 ${web?`<rect x="28" y="50" width="180" height="80" rx="8" fill="#14532d55" stroke="#22c55e"/><text x="36" y="64" class="pm">public 10.50.1.0/24</text><rect x="44" y="86" width="56" height="30" rx="5" fill="#2563eb"/><text x="72" y="105" class="pb" style="font-size:8px;text-anchor:middle">web-1</text>`:''}
 ${c.natgw&&web?`<rect x="128" y="86" width="56" height="30" rx="5" fill="#0891b2"/><text x="156" y="105" class="pb" style="font-size:8px;text-anchor:middle">NAT GW</text>`:''}
 ${db?`<rect x="232" y="50" width="180" height="80" rx="8" fill="#1e3a8a55" stroke="#60a5fa"/><text x="240" y="64" class="pm">private 10.50.2.0/24</text><rect x="300" y="86" width="56" height="30" rx="5" fill="#9333ea"/><text x="328" y="105" class="pb" style="font-size:8px;text-anchor:middle">db-1</text>`:''}
 ${web?ln('M220 30C210 60 100 60 72 86',P.inweb[0],EC.g):''}${web&&db?ln('M100 101H300',P.webdb[0],EC.v):''}${db?ln('M328 86C328 60 250 40 236 30',P.indb[0],EC.r):''}${db&&c.natgw?ln('M300 110C250 125 190 125 160 116',P.dbout[0],EC.a):''}</svg>`}
const EMU_VPC={id:'vpc',name:'Cloud VPC console',model:'NB Cloud · eu-west-1',art:'c-vpc',ip:'console.nbcloud.example',
 desc:'Build the network for a two-tier app in the cloud: <b>web-1</b> must be reachable on HTTPS from the internet, <b>db-1</b> (PostgreSQL 5432) must be private but able to download patches. VPC 10.50.0.0/16, public 10.50.1.0/24, private 10.50.2.0/24.',
 series:[['Internet → web',EC.g],['NAT egress',EC.a],['Blocked',EC.r]],
 init:()=>({vpc:'',subnets:[],igw:false,natgw:'',rts:{'rt-public':[{dst:'10.50.0.0/16',tgt:'local'}],'rt-private':[{dst:'10.50.0.0/16',tgt:'local'}]},sgs:{'sg-web':[{port:22,src:'0.0.0.0/0'}],'sg-db':[]}}),
 boot:['Opening https://console.nbcloud.example','SSO: redirected to identity provider','MFA: push approved on your phone','Assuming role NetworkAdmin (1 h session)','Region eu-west-1 selected'],
 panel(S){return vDiag(S)},port(){},
 tick(S){if(!S.booted)return [0,0,0];const P=vPaths(S);if(P.indb[0]&&Math.random()<.5)emLog(S,'GuardDuty: port scan on db-1:5432 from 45.155.205.33 — the database is exposed!','r');if(P.ssh[0]&&Math.random()<.3)emLog(S,`GuardDuty: SSH brute force on web-1 from ${pick(['185.220.101.4','45.155.205.7','103.99.0.12'])}`,'r');
  if(P.dbout[0]&&Math.random()<.2)emLog(S,'db-1: apt update via NAT gateway — OK','g');return [P.inweb[0]?20+Math.random()*40:0,P.dbout[0]?5+Math.random()*10:0,(P.ssh[0]?10:0)+(P.indb[0]?15:0)+(P.inweb[0]?0:5)]},
 pages:[
  {id:'dash',t:'Overview',live:1,html(S){const P=vPaths(S),L=[['Internet → web-1 :443','inweb',1],['web-1 → db-1 :5432','webdb',1],['db-1 → internet (patches)','dbout',1],['Internet → db-1 :5432','indb',0],['Internet → web-1 :22 (SSH)','ssh',0]];
   return `<div class="emtiles">${tile('VPC',S.cfg.vpc||'—')}${tile('Subnets',S.cfg.subnets.length)}${tile('IGW',S.cfg.igw?'Attached':'None',S.cfg.igw?'ok':'')}${tile('NAT GW',S.cfg.natgw||'None')}</div><h4>Reachability</h4><table class="emtab"><thead><tr><th>Path</th><th>Should be</th><th>Is</th><th>Why</th></tr></thead><tbody>${L.map(([t,k,want])=>`<tr class="${P[k][0]!==!!want?'bad':''}"><td><b>${t}</b></td><td>${want?'open':'blocked'}</td><td>${P[k][0]?badge('reachable',want?'ok':'bad'):badge('blocked',want?'bad':'ok')}</td><td class="muted">${P[k][1]}</td></tr>`).join('')}</tbody></table>`}},
  {id:'net',t:'VPC & subnets',html(S){const c=S.cfg;return `<h4>VPC</h4>${c.vpc?`<p>VPC <b class="mono">${c.vpc}</b> exists.</p>`:`<div class="row">${fI('cidr','IPv4 CIDR','',{ph:'10.50.0.0/16'})}<button class="btn pri" data-act="vpc">Create VPC</button></div>`}
   <h4>Subnets</h4><table class="emtab"><thead><tr><th>Name</th><th>CIDR</th><th>AZ</th><th>Route table</th><th></th></tr></thead><tbody>${c.subnets.map((s,i)=>`<tr><td><b>${emEsc(s.name)}</b></td><td class="mono">${s.cidr}</td><td>${s.az}</td><td><select class="inp sm" data-act="rt" data-i="${i}">${Object.keys(c.rts).map(r=>`<option${r===s.rt?' selected':''}>${r}</option>`).join('')}</select></td><td><button class="btn sm" data-act="dels" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted">None.</td></tr>'}</tbody></table>
   <div class="row">${fI('sn','Name','',{ph:'public-a'})}${fI('sc','CIDR','',{ph:'10.50.1.0/24'})}${fS('az','AZ','eu-west-1a',['eu-west-1a','eu-west-1b'])}<button class="btn" data-act="sub">${ico('plus')}Create subnet</button></div><div class="emmsg"></div>`},
   act:{vpc(S,R){const v=rv(R,'cidr'),x=cidrOk(v);if(!x)return ['Use network/prefix, e.g. 10.50.0.0/16.','bad'];if(x.len<16||x.len>28)return ['Cloud VPCs are /16 to /28.','bad'];S.cfg.vpc=v;emLog(S,`CreateVpc ${v} → vpc-0a1b2c3d`,'g')},
    sub(S,R){const c=S.cfg,cidr=rv(R,'sc');if(!c.vpc)return ['Create the VPC first.','bad'];if(!cidrOk(cidr))return ['Not a valid CIDR (host bits must be zero).','bad'];if(!cIn(cidr,c.vpc))return [`${cidr} is not inside ${c.vpc}.`,'bad'];if(c.subnets.some(s=>cIn(s.cidr,cidr)||cIn(cidr,s.cidr)))return ['That range overlaps an existing subnet.','bad'];c.subnets.push({name:rv(R,'sn')||'subnet',cidr,az:rv(R,'az'),rt:'rt-private'});emLog(S,`CreateSubnet ${cidr} in ${rv(R,'az')} (associated with rt-private)`,'g')},
    rt(S,R,b){const s=S.cfg.subnets[+b.dataset.i];s.rt=b.value;emLog(S,`AssociateRouteTable ${s.cidr} → ${b.value}`,'b')},dels(S,R,b){const s=S.cfg.subnets.splice(+b.dataset.i,1)[0];if(S.cfg.natgw===s.cidr)S.cfg.natgw='';emLog(S,`DeleteSubnet ${s.cidr}`,'a')}}},
  {id:'gw',t:'Gateways',html(S){const c=S.cfg;return `<h4>Internet gateway</h4>${fT('igw','Attach igw-77ef to the VPC',c.igw)}<div class="row"><button class="btn pri" data-act="igw">Apply</button></div>
   <h4>NAT gateway</h4><p class="muted">Lets private instances start connections out to the internet, while nothing can connect in. It must live in a public subnet.</p><div class="row">${fS('ns','Subnet',c.natgw,[['','— none —'],...c.subnets.map(s=>[s.cidr,s.name+' '+s.cidr])])}<button class="btn" data-act="nat">Save NAT gateway</button></div><div class="emmsg"></div>`},
   act:{igw(S,R){if(!S.cfg.vpc)return ['Create the VPC first.','bad'];S.cfg.igw=rv(R,'igw');emLog(S,`${S.cfg.igw?'AttachInternetGateway':'DetachInternetGateway'} igw-77ef`,'v')},nat(S,R){S.cfg.natgw=rv(R,'ns');emLog(S,S.cfg.natgw?`CreateNatGateway in ${S.cfg.natgw} (Elastic IP 52.18.4.9)`:'DeleteNatGateway','v')}}},
  {id:'rt',t:'Route tables',html(S){const c=S.cfg;return Object.entries(c.rts).map(([n,R])=>`<h4>${n} · ${c.subnets.filter(s=>s.rt===n).map(s=>s.cidr).join(', ')||'no subnets'}</h4><table class="emtab"><thead><tr><th>Destination</th><th>Target</th><th></th></tr></thead><tbody>${R.map((r,i)=>`<tr><td class="mono">${r.dst}</td><td>${r.tgt==='local'?'local':r.tgt==='igw'?'igw-77ef':'nat-0f1e'}</td><td>${r.tgt!=='local'?`<button class="btn sm" data-act="delr" data-t="${n}" data-i="${i}">${ico('trash')}</button>`:''}</td></tr>`).join('')}</tbody></table>
   <div class="row"><input class="inp sm" style="width:130px" data-k="d_${n}" value="0.0.0.0/0" aria-label="Destination"><select class="inp sm" data-k="t_${n}" aria-label="Target"><option value="igw">igw-77ef</option><option value="nat">nat-0f1e</option></select><button class="btn sm" data-act="addr" data-t="${n}">${ico('plus')}Add route</button></div>`).join('')+'<div class="emmsg"></div>'},
   act:{addr(S,R,b){const n=b.dataset.t,dst=rv(R,'d_'+n),tgt=rv(R,'t_'+n);if(!cidrOk(dst))return ['Destination must be a CIDR.','bad'];if(tgt==='igw'&&!S.cfg.igw)return ['No internet gateway is attached.','bad'];if(tgt==='nat'&&!S.cfg.natgw)return ['Create a NAT gateway first.','bad'];S.cfg.rts[n]=S.cfg.rts[n].filter(r=>r.dst!==dst||r.tgt==='local');S.cfg.rts[n].push({dst,tgt});emLog(S,`CreateRoute ${n}: ${dst} → ${tgt}`,'b')},delr(S,R,b){const r=S.cfg.rts[b.dataset.t].splice(+b.dataset.i,1)[0];emLog(S,`DeleteRoute ${b.dataset.t}: ${r.dst}`,'a')}}},
  {id:'sg',t:'Security groups',html(S){return Object.entries(S.cfg.sgs).map(([n,R])=>`<h4>${n} · inbound (${n==='sg-web'?'web-1':'db-1'})</h4><table class="emtab"><thead><tr><th>Port</th><th>Source</th><th></th></tr></thead><tbody>${R.map((r,i)=>`<tr class="${r.src==='0.0.0.0/0'&&r.port!==443?'bad':''}"><td class="mono">TCP ${r.port}</td><td>${(VSRC.find(x=>x[0]===r.src)||[0,r.src])[1]}</td><td><button class="btn sm" data-act="dels" data-g="${n}" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">No inbound rules: everything is blocked.</td></tr>'}</tbody></table>
   <div class="row"><select class="inp sm" data-k="p_${n}" aria-label="Port">${[[443,'HTTPS 443'],[80,'HTTP 80'],[22,'SSH 22'],[5432,'PostgreSQL 5432'],[3306,'MySQL 3306']].map(([p,t])=>`<option value="${p}">${t}</option>`).join('')}</select><select class="inp sm" data-k="s_${n}" aria-label="Source">${VSRC.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select><button class="btn sm" data-act="adds" data-g="${n}">${ico('plus')}Add rule</button></div>`).join('')+'<p class="muted" style="font-size:13px">Security groups are stateful: replies are allowed automatically.</p>'},
   act:{adds(S,R,b){const g=b.dataset.g,port=+rv(R,'p_'+g),src=rv(R,'s_'+g);if(S.cfg.sgs[g].some(r=>r.port===port&&r.src===src))return;S.cfg.sgs[g].push({port,src});emLog(S,`AuthorizeSecurityGroupIngress ${g}: tcp/${port} from ${src}`,src==='0.0.0.0/0'&&port!==443?'a':'b')},dels(S,R,b){const r=S.cfg.sgs[b.dataset.g].splice(+b.dataset.i,1)[0];emLog(S,`RevokeSecurityGroupIngress ${b.dataset.g}: tcp/${r.port} from ${r.src}`,'a')}}}],
 tasks:[['vpc','Create the VPC 10.50.0.0/16.',S=>S.cfg.vpc==='10.50.0.0/16'],['subnets','Create subnets 10.50.1.0/24 (public) and 10.50.2.0/24 (private).',S=>!!vSub(S,'10.50.1.0/24')&&!!vSub(S,'10.50.2.0/24')],
  ['web','Make web-1 reachable on HTTPS from the internet (IGW, route, security group).',S=>vPaths(S).inweb[0]],['ssh','Close SSH to the world on sg-web.',S=>!vPaths(S).ssh[0]&&!!S.cfg.vpc],
  ['nat','Let db-1 download patches through a NAT gateway while staying private.',S=>vPaths(S).dbout[0]&&!vPaths(S).indb[0]],['db','Allow PostgreSQL 5432 into sg-db only from sg-web.',S=>S.cfg.sgs['sg-db'].some(r=>r.port===5432&&r.src==='sg-web')&&!S.cfg.sgs['sg-db'].some(r=>r.src==='0.0.0.0/0')]]};

/* ---------------- 10. IP PBX (VoIP) ---------------- */
const VTR={host:'sip.voicenet.example',user:'442071234567',pass:'Tr*nk-Voice-7'};
const PHN=[['201','Reception','Recep#201','00:04:F2:9B:22:01'],['202','Sales','Sales#202','00:04:F2:9B:22:02'],['203','Manager','Boss#203','00:04:F2:9B:22:03']];
const pTrunk=S=>S.booted&&S.cfg.trunk.host===VTR.host&&S.cfg.trunk.user===VTR.user&&S.cfg.trunk.pass===VTR.pass;
const pReg=(S,x)=>{const e=S.cfg.ext.find(e=>e.n===x);const p=PHN.find(p=>p[0]===x);return S.booted&&!!e&&!!p&&e.pw===p[2]};
const pNat=S=>S.cfg.nat.ext==='198.51.100.40'&&S.cfg.nat.rtp;
const pOut=(S,num)=>S.cfg.routes.find(r=>num.startsWith(r.pre)&&num.length>r.pre.length+6);
function pMos(S,ext){const base=S.cfg.codec==='g711'?4.4:S.cfg.codec==='g722'?4.5:3.9;const q=S.cfg.qos.dscp==='46'&&S.cfg.qos.vlan;return +(ext?(q?base-.05:base-1.3-Math.random()*.4):(q?base:base-.6)).toFixed(2)}
const EMU_PBX={id:'pbx',name:'IP PBX (VoIP)',model:'NB-PBX 3CX-style',art:'c-pbx',ip:'10.0.5.10',
 desc:'The office phone system. Three desk phones (labels below) need extensions, calls to the outside go through a SIP trunk from VoiceNet (<b>sip.voicenet.example</b>, user <b>442071234567</b>, password <b>Tr*nk-Voice-7</b>). The office public IP is <b>198.51.100.40</b>. Phone labels: '+PHN.map(p=>`<b>${p[0]}</b> secret <code>${p[2]}</code>`).join(', ')+'.',
 series:[['SIP',EC.v],['RTP (voice)',EC.g],['Errors',EC.r]],
 init:()=>({trunk:{host:'',user:'',pass:''},ext:[{n:'201',name:'Reception',pw:'1234'}],routes:[],nat:{ext:'',rtp:false},qos:{dscp:'0',vlan:false},codec:'g711',called:false}),
 boot:['Debian 12 · kernel 6.1','Starting PostgreSQL … ok','Starting PBX core 20.0','SIP stack listening udp/5060 tcp/5061 (TLS)','RTP range 10000–20000','Web console on https://10.0.5.10:5001'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#be185d','#500724','NB-PBX','IP PBX')}${pLed(118,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(146,30,pTrunk(S)?EC.g:EC.r,on?(pTrunk(S)?'on':'blink'):'off','TRUNK')}`;
  PHN.forEach((p,i)=>s+=pLed(182+i*30,30,pReg(S,p[0])?EC.g:EC.r,on?(pReg(S,p[0])?'blink':'on'):'off',p[0]));
  return s+pPort(300,24,'lan','LAN',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})+pPort(346,24,'vv','VOICE',{plug:true,cable:EC.p,led:on&&S.cfg.qos.vlan?'blink':'off',flow:on&&S.cfg.qos.vlan})+`<text x="20" y="72" class="pm">${on?`${PHN.filter(p=>pReg(S,p[0])).length}/3 phones · trunk ${pTrunk(S)?'registered':'down'}`:''}</text></svg>`},
 port(S,p){emLog(S,p==='vv'?'Voice VLAN 100 trunked to the phones’ switch ports':'LAN 10.0.5.10/24','m')},
 tick(S){if(!S.booted)return [0,0,0];let e=0;if(!pTrunk(S)&&Math.random()<.3){e++;emLog(S,S.cfg.trunk.host?`REGISTER sip:${S.cfg.trunk.host} → 401 Unauthorized / 403 Forbidden`:'Trunk: no provider configured','r')}
  PHN.forEach(p=>{if(!pReg(S,p[0])&&Math.random()<.2){e++;emLog(S,`REGISTER from ${p[0]} (${p[3]}) → ${S.cfg.ext.some(x=>x.n===p[0])?'401 Unauthorized (wrong secret)':'404 Not Found (no such extension)'}`,'r')}});
  if(Math.random()<.15&&PHN.some(p=>pReg(S,p[0])))emLog(S,'OPTIONS keep-alive → 200 OK','m');return [10+Math.random()*10,(S.rt.calls||0)*30+Math.random()*10,e*20]},
 pages:[
  {id:'dash',t:'Dashboard',live:1,html(S){return `<div class="emtiles">${tile('SIP trunk',pTrunk(S)?'Registered':'Not registered',pTrunk(S)?'ok':'bad')}${PHN.map(p=>tile('Ext '+p[0],pReg(S,p[0])?'Online':'Offline',pReg(S,p[0])?'ok':'bad')).join('')}${tile('Outbound routes',S.cfg.routes.length)}${tile('Voice QoS',S.cfg.qos.dscp==='46'?'EF':'None',S.cfg.qos.dscp==='46'?'ok':'')}</div>`}},
  {id:'trunk',t:'SIP trunk',html(S){const t=S.cfg.trunk;return `<div class="emform">${fI('host','Registrar / proxy',t.host,{ph:'sip.voicenet.example'})}${fI('user','Auth ID',t.user)}${fI('pass','Password',t.pass,{type:'password'})}</div><div class="row"><button class="btn pri" data-act="save">${ico('check')}Save &amp; register</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.trunk={host:rv(R,'host'),user:rv(R,'user'),pass:rv(R,'pass')};emLog(S,`REGISTER sip:${S.cfg.trunk.host} (Expires 3600)`,'b');if(pTrunk(S)){emLog(S,'401 Unauthorized (challenge) → REGISTER with digest → 200 OK. Trunk registered','g');return ['Trunk registered.','ok']}return ['Registration failed. Check the provider details.','bad']}}},
  {id:'ext',t:'Extensions',live:1,html(S){return `<table class="emtab"><thead><tr><th>Ext</th><th>Name</th><th>Secret</th><th>Phone</th><th></th></tr></thead><tbody>${S.cfg.ext.map((e,i)=>`<tr><td><b>${e.n}</b></td><td>${emEsc(e.name)}</td><td class="mono">${'•'.repeat(Math.min(e.pw.length,10))}${e.pw.length<8?' '+badge('weak','bad'):''}</td><td>${pReg(S,e.n)?badge('registered','ok'):badge('offline','bad')}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')}</tbody></table>
   <h4>Add or update an extension</h4><div class="emform">${fI('n','Extension','',{ph:'202'})}${fI('name','Name','',{ph:'Sales'})}${fI('pw','SIP secret','',{ph:'from the phone label'})}</div><div class="row"><button class="btn" data-act="add">${ico('plus')}Save extension</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const n=rv(R,'n'),pw=rv(R,'pw');if(!/^\d{3,4}$/.test(n))return ['Extensions are 3–4 digits.','bad'];if(pw.length<8)return ['Use a strong secret (8+ characters). Weak SIP secrets get brute-forced for toll fraud.','bad'];S.cfg.ext=S.cfg.ext.filter(e=>e.n!==n);S.cfg.ext.push({n,name:rv(R,'name')||'Ext '+n,pw});S.cfg.ext.sort((a,b)=>a.n.localeCompare(b.n));emLog(S,`Extension ${n} saved`,'b');if(pReg(S,n))emLog(S,`REGISTER from ${n} → 200 OK (phone online)`,'g')},del(S,R,b){S.cfg.ext.splice(+b.dataset.i,1)}}},
  {id:'dial',t:'Outbound rules',html(S){return `<p class="muted">Users dial a prefix (often 9) then the number. The rule strips the prefix and sends the rest out of the trunk.</p><table class="emtab"><thead><tr><th>Prefix</th><th>Strip</th><th>Trunk</th><th></th></tr></thead><tbody>${S.cfg.routes.map((r,i)=>`<tr><td class="mono">${emEsc(r.pre)}</td><td>${r.pre.length} digit(s)</td><td>VoiceNet</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="4" class="muted">No rules: outside calls fail with 404.</td></tr>'}</tbody></table><div class="row">${fI('pre','Prefix','9')}<button class="btn" data-act="add">${ico('plus')}Add rule</button></div>`},
   act:{add(S,R){const pre=rv(R,'pre');if(!/^\d{1,2}$/.test(pre))return;S.cfg.routes=S.cfg.routes.filter(r=>r.pre!==pre);S.cfg.routes.push({pre});emLog(S,`Outbound rule: ${pre}X. → strip ${pre.length} → VoiceNet`,'b')},del(S,R,b){S.cfg.routes.splice(+b.dataset.i,1)}}},
  {id:'net',t:'NAT & QoS',html(S){const c=S.cfg;return `<h4>NAT (fixes one-way audio)</h4><p class="muted">Behind NAT, the PBX must advertise its public IP in SIP/SDP and the firewall must forward the RTP media ports.</p><div class="emform">${fI('ext','Public (external) IP',c.nat.ext,{ph:'198.51.100.40'})}</div>${fT('rtp','Firewall forwards UDP 10000–20000 (RTP) to 10.0.5.10',c.nat.rtp)}
   <h4>Quality of service</h4><div class="emform">${fS('dscp','DSCP for voice (RTP)',c.qos.dscp,[['0','0 (best effort)'],['26','26 (AF31)'],['46','46 (EF, expedited)']])}${fS('codec','Codec',c.codec,[['g711','G.711 (64 kb/s)'],['g722','G.722 HD voice'],['g729','G.729 (8 kb/s, compressed)']])}</div>${fT('vlan','Phones on voice VLAN 100 (LLDP-MED)',c.qos.vlan)}<div class="row"><button class="btn pri" data-act="save">${ico('check')}Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const c=S.cfg;c.nat={ext:rv(R,'ext'),rtp:rv(R,'rtp')};c.qos={dscp:rv(R,'dscp'),vlan:rv(R,'vlan')};c.codec=rv(R,'codec');emLog(S,`NAT external ${c.nat.ext||'none'}, RTP forward ${c.nat.rtp?'on':'off'}, DSCP ${c.qos.dscp}, voice VLAN ${c.qos.vlan?'on':'off'}, codec ${c.codec}`,'b');return ['Saved.','ok']}}},
  {id:'call',t:'Test call',html(S){return `<div class="emform">${fS('from','From extension',S.rt.cf||'201',PHN.map(p=>p[0]))}${fI('to','Dial',S.rt.ct||'902079460000')}</div><div class="row"><button class="btn pri" data-act="call">${ico('play')}Call</button></div><pre class="emout">${S.rt.cout||''}</pre>`},
   act:{call(S,R){const from=rv(R,'from'),to=rv(R,'to').replace(/\s/g,'');S.rt.cf=from;S.rt.ct=to;const L=[];const ok=(t)=>L.push(t);
    if(!pReg(S,from)){S.rt.cout=`Phone ${from} is not registered, so it cannot place calls.`;return}
    ok(`${from} → PBX   INVITE sip:${to}@10.0.5.10`);ok('PBX → '+from+'   100 Trying');
    const internal=PHN.find(p=>p[0]===to);let mos;
    if(internal){if(!pReg(S,to)){ok('PBX → '+from+'   480 Temporarily Unavailable');S.rt.cout=L.join('\n');return}ok(`PBX → ${to}   INVITE`);ok(`${to} → PBX   180 Ringing`);ok(`${to} → PBX   200 OK (SDP: ${S.cfg.codec.toUpperCase()})`);ok('RTP audio both ways ✔');mos=pMos(S,false)}
    else{const r=pOut(S,to);if(!r){ok('PBX → '+from+'   404 Not Found (no outbound rule matches)');S.rt.cout=L.join('\n');return}if(!pTrunk(S)){ok('PBX → '+from+'   503 Service Unavailable (trunk not registered)');S.rt.cout=L.join('\n');return}
     const num=to.slice(r.pre.length);ok(`PBX → VoiceNet   INVITE sip:${num}@${VTR.host}`);ok('VoiceNet → PBX   183 Session Progress');ok('VoiceNet → PBX   200 OK');
     if(!pNat(S)){ok(`SDP advertises c=IN IP4 10.0.5.10 (private!)${S.cfg.nat.rtp?'':', RTP ports not forwarded'}`);ok('✘ ONE-WAY AUDIO: you hear them, they hear silence');S.rt.cout=L.join('\n');emLog(S,'Call to '+num+': one-way audio (NAT)','r');return}
     ok('SDP advertises c=IN IP4 198.51.100.40, RTP 10000–20000 forwarded');ok('RTP audio both ways ✔');mos=pMos(S,true)}
    ok(`BYE / 200 OK — call quality MOS ${mos} ${mos>=4?'(excellent)':mos>=3.6?'(fair)':'(poor: jitter and loss on a busy link — mark voice with DSCP EF and use the voice VLAN)'}`);
    S.rt.calls=1;setTimeout(()=>{S.rt.calls=0},4000);if(!internal&&mos>=4)S.cfg.called=true;emLog(S,`CDR: ${from} → ${to} answered, MOS ${mos}`,mos>=4?'g':'a');S.rt.cout=L.join('\n')}}}],
 tasks:[['trunk','Register the SIP trunk with VoiceNet.',S=>pTrunk(S)],['ext','Create extensions 201–203 with the secrets on the phone labels.',S=>PHN.every(p=>pReg(S,p[0]))],['dial','Add an outbound rule: dial 9 + number.',S=>S.cfg.routes.some(r=>r.pre==='9')],
  ['audio','Fix one-way audio on outside calls (external IP and RTP forwarding).',S=>pNat(S)],['qos','Mark voice as DSCP EF (46) and use the voice VLAN.',S=>S.cfg.qos.dscp==='46'&&S.cfg.qos.vlan],['call','Make an outside call with MOS 4 or better.',S=>S.cfg.called]]};

/* ---------------- 11. NAS storage ---------------- */
const NUSERS={HR:['alice'],Sales:['bob','carol'],IT:['admin']};
const nUse=r=>({0:16,1:4,5:12,6:8,10:8})[r]||0;
const nTol=r=>({0:0,1:3,5:1,6:2,10:1})[r]||0;
const EMU_NAS={id:'nas',name:'NAS storage',model:'NB-NAS4 (4 × 4 TB)',art:'nas',ip:'10.0.0.30',
 desc:'A 4-bay file server for the office: HR (alice) and Sales (bob, carol) each need a private share. The disks are new and blank. Expect trouble: one disk is already showing reallocated sectors.',
 series:[['Read',EC.b],['Write',EC.g],['Rebuild',EC.a]],
 init:()=>({disks:['ok','ok','ok','ok'],raid:null,shares:[],smb1:true,snap:false,snaps:[],restored:false}),
 boot:['NB-NAS OS 7.2 booting','Detected 4 × 4 TB SATA disks','Disk 3: SMART warning — 112 reallocated sectors','Starting SMB 3.1.1, NFS, web services','Web console on https://10.0.0.30:5001'],
 panel(S){const on=S.booted,c=S.cfg;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,96,'#374151','#0b0f15','NB-NAS4',c.raid?'RAID '+c.raid.level+' · '+c.raid.state:'no volume')}${pLed(28,62,EC.b,S.power?(on?'on':'blink'):'off','PWR')}${pLed(56,62,c.raid&&c.raid.state!=='normal'?EC.a:EC.g,on?(c.raid&&c.raid.state!=='normal'?'fast':'on'):'off','STAT')}`;
  c.disks.forEach((d,i)=>{const x=150+i*66;s+=`<g class="pport" data-port="${i}" tabindex="0" role="button" aria-label="Disk bay ${i+1} ${d}"><rect x="${x}" y="12" width="58" height="80" rx="5" fill="${d==='failed'?'#450a0a':'#1f2937'}" stroke="${d==='failed'?EC.r:'#4b5563'}" stroke-width="1.5"/>${[0,1,2,3,4].map(k=>`<rect x="${x+8}" y="${24+k*9}" width="42" height="3" rx="1.5" fill="#0006"/>`).join('')}${pLed(x+16,80,d==='failed'?EC.r:d==='new'?EC.a:EC.g,on?(d==='failed'?'fast':'blink'):'off')}${pLed(x+40,80,EC.b,on&&d!=='failed'?'blink':'off')}<text x="${x+29}" y="110" class="pl">${d==='failed'?'FAILED · tap':'Disk '+(i+1)}</text></g>`});
  return s+'</svg>'},
 port(S,p){const i=+p,c=S.cfg;if(c.disks[i]==='failed'){c.disks[i]='new';emLog(S,`Bay ${i+1}: failed disk removed, new 4 TB disk inserted`,'g');if(c.raid&&nTol(c.raid.level)>0){c.raid.state='rebuilding';c.raid.prog=0;emLog(S,'Volume 1: rebuild started','a')}}else emLog(S,`Bay ${i+1}: disk healthy (${c.disks[i]==='new'?'replacement':'original'})`,'m')},
 tick(S){if(!S.booted)return [0,0,0];const c=S.cfg,r=c.raid;let rb=0;
  const fi=[2,0,1,3].find(i=>c.disks[i]==='ok');if(r&&r.state==='normal'&&!c.fail1&&fi!==undefined&&++S.rt.age>12){c.fail1=true;c.disks[fi]='failed';if(nTol(r.level)===0){r.state='crashed';emLog(S,`Disk ${fi+1} FAILED. RAID 0 has no redundancy: Volume 1 has CRASHED and all data is lost`,'r')}else{r.state='degraded';emLog(S,`Disk ${fi+1} FAILED. Volume 1 is DEGRADED — replace the disk (tap bay ${fi+1} on the front panel)`,'r')}}
  S.rt.age=S.rt.age||0;if(r&&r.state==='rebuilding'){r.prog=Math.min(100,r.prog+12);rb=60;if(r.prog>=100){r.state='normal';c.disks=c.disks.map(d=>d==='new'?'ok2':d);c.rebuilt=true;emLog(S,'Volume 1: rebuild complete, redundancy restored','g')}}
  if(c.snap&&r&&++S.rt.sn>=6){S.rt.sn=0;const t=new Date();c.snaps.unshift({t:t.toTimeString().slice(0,5),clean:!S.rt.rw});c.snaps=c.snaps.slice(0,8);emLog(S,`Snapshot taken (${c.snaps[0].t})`,'v')}S.rt.sn=S.rt.sn||0;
  if(S.rt.rw&&Math.random()<.4)emLog(S,'Sales share: 1,284 files renamed to *.locked by 10.0.0.55 (bob’s PC)','r');
  return r&&r.state!=='crashed'?[20+Math.random()*40,10+Math.random()*30,rb]:[0,0,0]},
 pages:[
  {id:'dash',t:'Overview',live:1,html(S){const c=S.cfg,r=c.raid;return `<div class="emtiles">${tile('Volume',r?'RAID '+r.level:'None',r?'':'bad')}${tile('State',r?r.state+(r.state==='rebuilding'?' '+r.prog+'%':''):'—',r&&r.state==='normal'?'ok':r?'bad':'')}${tile('Usable',r?nUse(r.level)+' TB':'—')}${tile('Shares',c.shares.length)}${tile('SMBv1',c.smb1?'Enabled':'Disabled',c.smb1?'bad':'ok')}${tile('Snapshots',c.snap?'Hourly':'Off',c.snap?'ok':'')}</div>${S.rt.rw?`<p class="emnote bad">${ico('info')} Ransomware is encrypting the Sales share! Restore it from a snapshot taken before the attack.</p>`:''}`}},
  {id:'stor',t:'Storage',live:1,html(S){const c=S.cfg,r=c.raid;return `<table class="emtab"><thead><tr><th>Bay</th><th>Size</th><th>Status</th></tr></thead><tbody>${c.disks.map((d,i)=>`<tr><td>${i+1}</td><td>4 TB</td><td>${d==='failed'?badge('failed','bad'):i===2&&d==='ok'?badge('warning: SMART','warn'):badge('healthy','ok')}</td></tr>`).join('')}</tbody></table>
   ${r?`<p>Volume 1: <b>RAID ${r.level}</b>, ${nUse(r.level)} TB usable, survives ${nTol(r.level)} disk failure(s). State: <b>${r.state}</b>${r.state==='rebuilding'?` <span class="embar" style="display:inline-block;width:120px;vertical-align:middle"><i style="width:${r.prog}%"></i></span>`:''}</p>${r.state==='crashed'?'<div class="row"><button class="btn" data-act="wipe">Delete crashed volume</button></div>':''}`:
   `<h4>Create volume</h4><div class="row">${fS('lvl','RAID level','5',[['0','RAID 0 — 16 TB, no protection'],['1','RAID 1 — 4 TB, 4-way mirror'],['5','RAID 5 — 12 TB, survives 1 failure'],['6','RAID 6 — 8 TB, survives 2 failures'],['10','RAID 10 — 8 TB, survives 1 per mirror']])}<button class="btn pri" data-act="mk">Create</button></div>`}<div class="emmsg"></div>`},
   act:{mk(S,R){const l=rv(R,'lvl');S.cfg.raid={level:l,state:'normal',prog:0};S.rt.age=0;emLog(S,`mdadm --create /dev/md0 --level=${l} --raid-devices=4 … ${nUse(l)} TB usable`,'g');return l==='0'?['Created, but RAID 0 has no redundancy: one disk failure loses everything.','bad']:['Volume created.','ok']},wipe(S){S.cfg.raid=null;S.cfg.fail1=false;emLog(S,'Crashed volume deleted. Replace the failed disk and create a protected RAID level.','a')}}},
  {id:'shares',t:'Shares',html(S){return `<table class="emtab"><thead><tr><th>Share</th><th>Group</th><th>Access</th><th></th></tr></thead><tbody>${S.cfg.shares.map((s,i)=>`<tr><td class="mono">\\\\nas\\${emEsc(s.n)}</td><td>${s.g} (${(NUSERS[s.g]||['everyone']).join(', ')})</td><td>${s.a==='rw'?'read/write':'read only'}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="4" class="muted">No shares.</td></tr>'}</tbody></table>
   <div class="row">${fI('n','','',{ph:'HR'})}${fS('g','','HR',['HR','Sales','IT','Everyone'])}${fS('a','','rw',[['rw','read/write'],['ro','read only']])}<button class="btn" data-act="add">${ico('plus')}Create share</button></div><div class="emmsg"></div>`},
   act:{add(S,R){if(!S.cfg.raid||S.cfg.raid.state==='crashed')return ['Create a healthy volume first.','bad'];const n=rv(R,'n');if(!/^[A-Za-z0-9_-]+$/.test(n))return ['Use letters and digits for the share name.','bad'];S.cfg.shares=S.cfg.shares.filter(s=>s.n.toLowerCase()!==n.toLowerCase());S.cfg.shares.push({n,g:rv(R,'g'),a:rv(R,'a')});emLog(S,`Share \\\\nas\\${n}: ${rv(R,'g')} ${rv(R,'a')}`,'b')},del(S,R,b){S.cfg.shares.splice(+b.dataset.i,1)}}},
  {id:'svc',t:'File services',html(S){return `${fT('smb1','Allow SMBv1 (legacy, exploited by WannaCry)',S.cfg.smb1)}<div class="row"><button class="btn pri" data-act="save">Apply</button></div><p class="muted" style="font-size:13px">With SMBv1 off, the minimum is SMB2; modern clients use SMB 3.1.1 with encryption.</p>`},
   act:{save(S,R){S.cfg.smb1=rv(R,'smb1');emLog(S,`SMB minimum protocol: ${S.cfg.smb1?'SMB1 (insecure)':'SMB2'}`,S.cfg.smb1?'a':'g')}}},
  {id:'snap',t:'Snapshots',live:1,html(S){const c=S.cfg;return `${fT('on','Take a read-only snapshot every hour (shown here every 6 s)',c.snap)}<div class="row"><button class="btn pri" data-act="save">Apply</button><button class="btn" data-act="now">Take snapshot now</button></div>
   <h4>Snapshots</h4><table class="emtab"><thead><tr><th>Time</th><th>Contents</th><th></th></tr></thead><tbody>${c.snaps.map((s,i)=>`<tr><td class="mono">${s.t}</td><td>${s.clean?badge('clean','ok'):badge('encrypted files','bad')}</td><td><button class="btn sm" data-act="restore" data-i="${i}">Restore Sales</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">None yet.</td></tr>'}</tbody></table>
   <h4>Ransomware drill</h4><p class="muted">Simulate bob’s PC getting ransomware that encrypts everything it can write to.</p><div class="row"><button class="btn acc" data-act="rw">Start the attack</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.snap=rv(R,'on');emLog(S,`Snapshot schedule ${S.cfg.snap?'hourly':'off'}`,'b')},now(S){if(!S.cfg.raid)return ['No volume.','bad'];S.cfg.snaps.unshift({t:new Date().toTimeString().slice(0,5),clean:!S.rt.rw});emLog(S,'Manual snapshot taken','v')},
    rw(S){if(!S.cfg.shares.some(s=>s.n.toLowerCase()==='sales'))return ['Create the Sales share first.','bad'];S.rt.rw=1;emLog(S,'⚠ Ransomware detected on the Sales share!','r');return ['Attack running. Restore from a clean snapshot.','bad']},
    restore(S,R,b){const s=S.cfg.snaps[+b.dataset.i];if(!S.rt.rw)return ['Nothing to restore: the Sales share is fine.','ok'];if(!s.clean)return ['That snapshot was taken after the attack began: its files are encrypted too.','bad'];S.rt.rw=0;S.cfg.restored=true;emLog(S,`Sales share rolled back to snapshot ${s.t}. Files recovered. Isolate bob’s PC!`,'g');return ['Sales restored. Snapshots are read-only, so ransomware could not touch them.','ok']}}}],
 tasks:[['raid','Create a RAID 5 or RAID 6 volume from all four disks.',S=>!!S.cfg.raid&&['5','6'].includes(S.cfg.raid.level)],['shares','Create HR and Sales shares, each read/write for its own group.',S=>['HR','Sales'].every(g=>S.cfg.shares.some(s=>s.n.toLowerCase()===g.toLowerCase()&&s.g===g&&s.a==='rw'))],
  ['smb1','Turn off SMBv1.',S=>!S.cfg.smb1],['rebuild','Replace the failed disk and let the volume rebuild.',S=>!!S.cfg.rebuilt],['snap','Enable hourly snapshots.',S=>S.cfg.snap],['restore','Survive the ransomware drill by restoring Sales from a clean snapshot.',S=>S.cfg.restored]]};

/* ---------------- 12. network monitoring (NMS) ---------------- */
const NDEV=[['core-sw','10.0.0.2','Core switch',EC.b],['edge-fw','10.0.0.1','Edge firewall',EC.r],['wlc','10.0.0.10','Wireless controller',EC.c],['srv-01','10.0.0.20','File server',EC.v]];
const NCRED={user:'nbmon',auth:'Mon-Auth-2024',priv:'Mon-Priv-2024'};
const nmPoll=(S,d)=>{const x=S.cfg.devs.find(e=>e.ip===d[1]);if(!x)return 'none';if(x.ver==='v2c')return 'timeout';if(x.user!==NCRED.user)return 'unknown user';if(x.auth!==NCRED.auth)return 'auth failure';if(x.priv!==NCRED.priv)return 'decryption error';return 'ok'};
function nmMetric(S,name){const t=S.up;return {cpu:{'core-sw':22+8*Math.sin(t/5),'edge-fw':35+10*Math.sin(t/3),'wlc':15+5*Math.sin(t/7),'srv-01':40+15*Math.sin(t/4)}[name],disk:name==='srv-01'?92:name==='wlc'?40:20,err:name==='core-sw'?Math.round(40+20*Math.random()):0}}
const EMU_NMS={id:'nms',name:'Network monitoring (NMS)',model:'NB-Monitor (Zabbix/PRTG-style)',art:'c-nms',ip:'10.0.0.40',
 desc:'Monitor four devices. They only answer <b>SNMPv3 authPriv</b>: user <b>nbmon</b>, auth (SHA) <b>Mon-Auth-2024</b>, privacy (AES) <b>Mon-Priv-2024</b>. Users complain that copying files to srv-01 is slow. Find out why.',
 series:[['Polls OK',EC.g],['Syslog msgs',EC.c],['Alerts',EC.r]],
 init:()=>({devs:[],syslog:false,rules:[],email:'',rca:'',maint:[]}),
 boot:['Ubuntu 22.04 · monitor-server 6.4','Database ready (TimescaleDB)','Poller: 0 hosts configured','Trap receiver udp/162 ready','Web UI on https://10.0.0.40'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#0f766e','#042f2e','NB-Monitor','NMS server')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}`;
  NDEV.forEach((d,i)=>{const p=on?nmPoll(S,d):'none',al=on&&nmAlerts(S).some(a=>a.d===d[0]);s+=pLed(170+i*40,30,p!=='ok'?'#64748b':al?EC.r:EC.g,!on?'off':p==='ok'?(al?'fast':'on'):p==='none'?'off':'blink',d[0].toUpperCase().slice(0,6))});
  return s+pPort(350,24,'eth','ETH0',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})+`<text x="20" y="72" class="pm">${on?`${NDEV.filter(d=>nmPoll(S,d)==='ok').length}/4 polled · ${nmAlerts(S).length} alerts`:''}</text></svg>`},
 port(S){emLog(S,'eth0: 10.0.0.40/24 on the management VLAN','m')},
 tick(S){if(!S.booted)return [0,0,0];let ok=0,sl=0;NDEV.forEach(d=>{const p=nmPoll(S,d);if(p==='ok')ok++;else if(p!=='none'&&Math.random()<.3)emLog(S,`SNMP ${d[0]} (${d[1]}): ${p==='timeout'?'timeout — device ignores SNMPv1/v2c':p==='unknown user'?'usmStatsUnknownUserNames':p==='auth failure'?'usmStatsWrongDigests (auth password wrong)':'usmStatsDecryptionErrors (privacy password wrong)'}`,'r')});
  if(S.cfg.syslog){if(Math.random()<.6){sl=3;const m=pick([['core-sw','%LINK-3-UPDOWN: Interface Gi1/0/24, changed state to down'],['core-sw','%LINK-3-UPDOWN: Interface Gi1/0/24, changed state to up'],['core-sw','%ETHPORT-4-ERRORS: Gi1/0/24 CRC errors 57 in last minute'],['edge-fw','%FW-6-DENY: tcp 45.155.205.33:52311 → 203.0.113.10:22'],['wlc','%DOT11-6-ASSOC: client a4:83:e7 associated to AP-Lobby'],['srv-01','kernel: e1000e eth0: Link is Down / Link is Up 100 Mbps Half Duplex']]);S.rt.sys=[{t:tsNow(),d:m[0],m:m[1]},...(S.rt.sys||[])].slice(0,40)}}
  const al=nmAlerts(S);al.forEach(a=>{if(!S.rt.seen?.[a.k]){S.rt.seen={...(S.rt.seen||{}),[a.k]:1};emLog(S,`ALERT ${a.sev.toUpperCase()}: ${a.d} — ${a.m}${S.cfg.email?` · emailed ${S.cfg.email}`:''}`,a.sev==='critical'?'r':'a')}});
  return [ok*15,sl*10,al.length*15]},
 pages:[
  {id:'dash',t:'Map',live:1,html(S){return `<div class="swgrid">${NDEV.map(d=>{const p=nmPoll(S,d),m=nmMetric(S,d[0]),al=nmAlerts(S).filter(a=>a.d===d[0]);return `<div class="swp up" style="--vc:${p!=='ok'?'#64748b':al.length?EC.r:EC.g}"><b>${d[0]}</b><span>${d[2]} · ${d[1]}</span><small>${p==='ok'?`CPU ${m.cpu.toFixed(0)}% · disk ${m.disk}%${m.err?` · ${m.err} err/min`:''}`:p==='none'?'not monitored':'SNMP: '+p}</small>${S.cfg.maint.includes(d[0])?badge('maintenance','warn'):''}</div>`}).join('')}</div>${nmAlerts(S).length?`<h4>Active alerts</h4><ul class="emwarn">${nmAlerts(S).map(a=>`<li class="${a.sev==='critical'?'bad':''}"><b>${a.d}</b>: ${a.m}</li>`).join('')}</ul>`:''}`}},
  {id:'devs',t:'Devices',live:1,html(S){return `<table class="emtab"><thead><tr><th>Device</th><th>IP</th><th>SNMP</th><th>Status</th><th></th></tr></thead><tbody>${S.cfg.devs.map((x,i)=>{const d=NDEV.find(n=>n[1]===x.ip)||[x.ip,x.ip];const p=nmPoll(S,d);return `<tr><td><b>${d[0]}</b></td><td class="mono">${x.ip}</td><td>${x.ver==='v2c'?'v2c “'+emEsc(x.comm)+'”':'v3 '+emEsc(x.user)}</td><td>${p==='ok'?badge('polling OK','ok'):badge(p,'bad')}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`}).join('')||'<tr><td colspan="5" class="muted">No devices yet.</td></tr>'}</tbody></table>
   <h4>Add device</h4><div class="emform">${fS('ip','Device',NDEV.find(d=>!S.cfg.devs.some(x=>x.ip===d[1]))?.[1]||'10.0.0.2',NDEV.map(d=>[d[1],d[0]+' '+d[1]]))}${fS('ver','SNMP version','v3',[['v2c','v2c (community)'],['v3','v3 authPriv']])}${fI('comm','Community (v2c)','public')}${fI('user','v3 user','')}${fI('auth','Auth password (SHA)','',{type:'password'})}${fI('priv','Privacy password (AES)','',{type:'password'})}</div><div class="row"><button class="btn pri" data-act="add">${ico('plus')}Add &amp; poll</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const ip=rv(R,'ip');S.cfg.devs=S.cfg.devs.filter(x=>x.ip!==ip);S.cfg.devs.push({ip,ver:rv(R,'ver'),comm:rv(R,'comm'),user:rv(R,'user'),auth:rv(R,'auth'),priv:rv(R,'priv')});const d=NDEV.find(n=>n[1]===ip),p=nmPoll(S,d);emLog(S,`Poll ${d[0]}: ${p==='ok'?'sysDescr, ifTable, hrStorage retrieved':p}`,p==='ok'?'g':'r');return p==='ok'?[`${d[0]} is being polled.`,'ok']:[`${d[0]}: ${p}.`,'bad']},del(S,R,b){S.cfg.devs.splice(+b.dataset.i,1)}}},
  {id:'graph',t:'Graphs',live:1,html(S){S.rt.hist=S.rt.hist||{};NDEV.forEach(d=>{const h=S.rt.hist[d[0]]=S.rt.hist[d[0]]||[];if(nmPoll(S,d)==='ok'){const m=nmMetric(S,d[0]);if(h.length===0||h.at(-1).t!==S.up)h.push({t:S.up,cpu:m.cpu,err:m.err});if(h.length>40)h.shift()}});
   const sel=S.rt.gsel||'core-sw',h=S.rt.hist[sel]||[],W=400,H=120,X=i=>i/(Math.max(1,h.length-1))*W,mx=Math.max(100,...h.map(p=>p.err));
   return `<div class="tabs">${NDEV.map(d=>`<button class="chip${d[0]===sel?' on':''}" data-act="gsel" data-d="${d[0]}">${d[0]}</button>`).join('')}</div>${h.length<2?'<p class="muted">Not polled yet (or waiting for data).</p>':`<svg class="emspec" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${h.map((p,i)=>X(i)+','+(H-p.cpu/100*H)).join(' ')}" fill="none" stroke="${EC.b}" stroke-width="2.5" vector-effect="non-scaling-stroke"/><polyline points="${h.map((p,i)=>X(i)+','+(H-p.err/mx*H)).join(' ')}" fill="none" stroke="${EC.r}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><div class="emleg"><span><i style="background:${EC.b}"></i>CPU %</span><span><i style="background:${EC.r}"></i>Interface errors / min${sel==='core-sw'?' (Gi1/0/24)':''}</span></div>`}`},
   act:{gsel(S,R,b){S.rt.gsel=b.dataset.d}}},
  {id:'alerts',t:'Alerting',html(S){const c=S.cfg;return `<h4>Rules</h4><table class="emtab"><thead><tr><th>Metric</th><th>Threshold</th><th>Severity</th><th></th></tr></thead><tbody>${c.rules.map((r,i)=>`<tr><td>${r.m==='disk'?'Disk usage %':r.m==='cpu'?'CPU %':'Interface errors / min'}</td><td>&gt; ${r.v}</td><td>${r.s}</td><td><button class="btn sm" data-act="delr" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="4" class="muted">No rules: nothing will ever alert.</td></tr>'}</tbody></table>
   <div class="row">${fS('m','','disk',[['disk','Disk usage %'],['cpu','CPU %'],['err','Interface errors / min']])}${fI('v','','85',{ph:'threshold'})}${fS('s','','critical',['warning','critical'])}<button class="btn" data-act="addr">${ico('plus')}Add rule</button></div>
   <h4>Notifications</h4><div class="row">${fI('email','',c.email,{ph:'noc@nb.example'})}<button class="btn" data-act="mail">Save email</button></div>
   <h4>Maintenance window</h4><div class="row">${NDEV.map(d=>`<label class="emck"><input type="checkbox" data-act="maint" data-d="${d[0]}"${c.maint.includes(d[0])?' checked':''}>${d[0]}</label>`).join('')}</div><p class="muted" style="font-size:13px">Devices in maintenance are still polled, but their alerts are muted.</p>
   <h4>Syslog</h4>${fT('sys','Receive syslog on UDP 514',c.syslog)}<div class="row"><button class="btn" data-act="sys">Apply</button></div><div class="emmsg"></div>`},
   act:{addr(S,R){const v=+rv(R,'v');if(!(v>=0))return ['Threshold must be a number.','bad'];S.cfg.rules.push({m:rv(R,'m'),v,s:rv(R,'s')});emLog(S,`Alert rule: ${rv(R,'m')} > ${v} → ${rv(R,'s')}`,'b')},delr(S,R,b){S.cfg.rules.splice(+b.dataset.i,1)},
    mail(S,R){const e=rv(R,'email');if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(e))return ['Enter a valid email address.','bad'];S.cfg.email=e;emLog(S,`Notifications → ${e} (test message sent)`,'g')},
    maint(S,R,b){const d=b.dataset.d;S.cfg.maint=b.checked?[...S.cfg.maint,d]:S.cfg.maint.filter(x=>x!==d);emLog(S,`${d}: maintenance ${b.checked?'started':'ended'}`,'a')},sys(S,R){S.cfg.syslog=rv(R,'sys');emLog(S,`Syslog receiver ${S.cfg.syslog?'listening on udp/514':'stopped'}`,'b')}}},
  {id:'logs',t:'Syslog',live:1,html(S){return S.cfg.syslog?`<div class="emscroll"><table class="emtab"><thead><tr><th>Time</th><th>Host</th><th>Message</th></tr></thead><tbody>${(S.rt.sys||[]).map(l=>`<tr><td class="mono">${l.t}</td><td>${l.d}</td><td class="mono">${emEsc(l.m)}</td></tr>`).join('')||'<tr><td colspan="3" class="muted">Waiting for messages…</td></tr>'}</tbody></table></div>`:'<p class="muted">The syslog receiver is off. Turn it on under Alerting.</p>'}},
  {id:'rca',t:'Investigate',html(S){return `<p>Users say copying files to <b>srv-01</b> is slow. Use the graphs and syslog, then record the root cause.</p>${fS('c','Root cause',S.cfg.rca,[['','— choose —'],['cpu','srv-01 CPU is overloaded'],['disk','srv-01 disk is nearly full'],['wifi','Wi-Fi interference near the users'],['cable','Faulty cable on core-sw Gi1/0/24 → srv-01 (CRC errors, link flaps, 100 Mb half duplex)'],['fw','The firewall is blocking SMB']])}<div class="row"><button class="btn pri" data-act="save">Submit</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const c=rv(R,'c');S.cfg.rca=c;if(c==='cable'){emLog(S,'Ticket INC-2041: replace patch cable core-sw Gi1/0/24 ↔ srv-01','g');return ['Correct! CRC errors and the link renegotiating at 100 Mb half duplex point to a bad cable.','ok']}return [c==='disk'?'The disk is full-ish (and deserves an alert), but that does not slow transfers. Look at interface errors.':'Not quite. Compare the interface error graph and syslog for core-sw.','bad']}}}],
 tasks:[['add','Poll all four devices with SNMPv3 authPriv.',S=>NDEV.every(d=>nmPoll(S,d)==='ok')],['syslog','Turn on the syslog receiver.',S=>S.cfg.syslog],['thresh','Create a rule that alerts when srv-01’s disk passes 85% or more.',S=>S.cfg.rules.some(r=>r.m==='disk'&&r.v<=90&&r.v>=50)&&nmAlerts(S).some(a=>a.d==='srv-01')],
  ['notify','Send alerts to an on-call email address.',S=>!!S.cfg.email],['rca','Find the root cause of slow transfers to srv-01.',S=>S.cfg.rca==='cable'],['err','Alert on interface errors so the next bad cable is caught early.',S=>S.cfg.rules.some(r=>r.m==='err'&&r.v<40)]]};
function nmAlerts(S){if(!S.booted)return [];const A=[];NDEV.forEach(d=>{if(nmPoll(S,d)!=='ok'||S.cfg.maint.includes(d[0]))return;const m=nmMetric(S,d[0]);S.cfg.rules.forEach(r=>{const v=m[r.m];if(v>r.v)A.push({d:d[0],sev:r.s,k:d[0]+r.m+r.v,m:`${r.m==='disk'?'disk usage':r.m==='cpu'?'CPU':'interface errors'} ${Math.round(v)}${r.m==='err'?'/min on Gi1/0/24':'%'} > ${r.v}`})})});return A}

/* ---------------- shared terminal helpers ---------------- */
function termHtml(S,prompt,banner){const T=S.rt.term||(S.rt.term=banner.map(b=>[b,'c']));return `<div class="emterm"><pre class="emtermo" aria-live="polite">${T.map(([x,c])=>`<span class="${c}">${esc(x)}</span>`).join('\n')}</pre><div class="emtermi"><span>${esc(prompt)}</span><input data-enter="run" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></div></div>`}
function termRun(S,b,prompt,exec){const line=b.value;S.rt.term=S.rt.term||[];S.rt.term.push([prompt+' '+line,'p']);if(line.trim()){S.rt.hist=[...(S.rt.hist||[]),line];S.rt.hi=S.rt.hist.length}
 if(/^\s*(clear|cls)\s*$/i.test(line)){S.rt.term=[];return}exec(S,line.trim()).forEach(x=>S.rt.term.push(Array.isArray(x)?x:[x,'']));if(S.rt.term.length>400)S.rt.term.splice(0,S.rt.term.length-400)}

/* ---------------- 13. IDS / IPS sensor ---------------- */
const IEV=[{sid:2001219,msg:'ET SCAN Potential SSH Brute Force',cat:'scan',src:'45.155.205.33',dst:'203.0.113.10:22',sev:2,atk:1,w:4,bf:1},{sid:2010935,msg:'ET SCAN Suspicious inbound to MSSQL port 1433',cat:'scan',src:'185.220.101.9',dst:'203.0.113.10:1433',sev:2,atk:1,w:2},
 {sid:2024217,msg:'ET MALWARE Cobalt Strike Beacon Observed',cat:'malware',src:'10.0.0.77',dst:'91.92.250.4:443',sev:1,atk:1,w:2,inside:1},{sid:2034647,msg:'ET EXPLOIT Apache Log4j RCE Attempt (CVE-2021-44228)',cat:'exploit',src:'103.99.0.12',dst:'203.0.113.10:443',sev:1,atk:1,w:2,newsig:1},
 {sid:2013028,msg:'ET POLICY curl User-Agent Outbound',cat:'policy',src:'10.0.0.60',dst:'52.95.110.1:443',sev:3,fp:1,w:5},{sid:2210044,msg:'SURICATA STREAM excessive retransmissions',cat:'info',src:'10.0.0.31',dst:'10.0.0.20:445',sev:3,fp:1,w:3},
 {sid:1000001,msg:'LOCAL Telnet session',cat:'custom',src:'10.0.0.88',dst:'10.0.0.5:23',sev:2,atk:1,w:1,telnet:1}];
const ICAT=[['scan','Scans & brute force'],['malware','Malware & C2'],['exploit','Exploits'],['policy','Policy (noisy)'],['info','Protocol anomalies (noisy)']];
function idsHit(S,e){const c=S.cfg;if(e.telnet)return c.custom.some(r=>+r.port===23&&r.proto==='tcp')?{rule:c.custom.find(r=>+r.port===23)}:null;if(!c.cats[e.cat])return null;if(e.newsig&&c.ver!=='2024.11')return null;if(c.sup.some(s=>+s.sid===e.sid&&(s.ip==='any'||s.ip===e.src)))return null;if(e.inside&&c.quar.includes(e.src))return null;return {}}
const EMU_IDS={id:'ids',name:'IDS / IPS sensor',model:'NB-Sensor (Suricata-style)',art:'ids',ip:'10.0.0.50',
 desc:'A network sensor watching the internet link and the server VLAN. The analysts are drowning in noise and missing real attacks. Tune it: update signatures, enable the right categories, kill false positives, then turn it into an inline IPS.',
 series:[['Alerts',EC.a],['Dropped',EC.g],['Missed attacks',EC.r]],
 init:()=>({mode:'ids',cats:{scan:false,malware:false,exploit:false,policy:true,info:true},ver:'2023.01',sup:[],custom:[],thr:false,quar:[]}),
 boot:['NB-Sensor 7.0 (Suricata engine)','af-packet on eth1 (SPAN from core-sw)','Loading ruleset 2023.01 — 28,114 signatures','Warning: ruleset is 22 months old','Web UI on https://10.0.0.50'],
 panel(S){const on=S.booted,ips=S.cfg.mode==='ips';return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#1f2937','#030712','NB-Sensor',ips?'INLINE IPS':'IDS (span)')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(158,30,EC.a,on&&(S.rt.al||0)>0?'fast':'off','ALERT')}${pLed(186,30,EC.r,on&&ips?'on':'off','DROP')}
  ${pPort(240,24,'mgmt','MGMT',{plug:true,cable:EC.b,led:on?'blink':'off'})}${ips?pPort(290,24,'in','IN',{plug:true,cable:'#facc15',led:on?'blink':'off',flow:on})+pPort(336,24,'out','OUT',{plug:true,cable:'#facc15',led:on?'blink':'off',flow:on}):pPort(290,24,'span','SPAN',{plug:true,cable:EC.v,led:on?'blink':'off',flow:on})}<text x="20" y="72" class="pm">${on?`${S.rt.tot||0} alerts · ${S.rt.drop||0} dropped`:''}</text></svg>`},
 port(S,p){emLog(S,p==='span'?'eth1: receiving a copy of traffic from a SPAN port (cannot block)':p==='mgmt'?'mgmt0: 10.0.0.50/24':'Inline pair: traffic passes through the sensor (can drop)','m')},
 tick(S){if(!S.booted)return [0,0,0];const c=S.cfg,W=IEV.flatMap(e=>Array(e.w).fill(e));let al=0,dr=0,miss=0;S.rt.ev=S.rt.ev||[];
  for(let n=0;n<4;n++){const e=pick(W);if(e.inside&&c.quar.includes(e.src))continue;const h=idsHit(S,e);if(!h){if(e.atk&&!e.telnet)miss++;else if(e.telnet&&!c.custom.length)miss++;continue}
   if(e.bf&&c.thr&&(S.rt.bfT||0)>0){S.rt.bfT--;continue}if(e.bf&&c.thr)S.rt.bfT=8;const drop=c.mode==='ips'&&e.atk&&e.sev<=2&&!e.telnet;al++;if(drop)dr++;
   S.rt.ev.unshift({t:tsNow(),e,drop});if(S.rt.ev.length>50)S.rt.ev.pop()}
  S.rt.tot=(S.rt.tot||0)+al;S.rt.drop=(S.rt.drop||0)+dr;S.rt.al=al;if(miss&&Math.random()<.3)emLog(S,pick(['Incident report: a Log4j exploit hit the web server and no alert fired','Threat intel: 10.0.0.77 is beaconing to a known C2 server','Firewall log: MSSQL scans from the internet, sensor silent']),'r');
  const noise=S.rt.ev.slice(0,20).filter(x=>x.e.fp).length;if(noise>10&&Math.random()<.25)emLog(S,`Analysts: ${noise} of the last 20 alerts are noise — tune them out`,'a');return [al*12,dr*15,miss*12]},
 pages:[
  {id:'dash',t:'Dashboard',live:1,html(S){const ev=S.rt.ev||[],c=S.cfg,top={};ev.forEach(x=>top[x.e.msg]=(top[x.e.msg]||0)+1);const fp=ev.slice(0,20).filter(x=>x.e.fp).length;
   return `<div class="emtiles">${tile('Mode',c.mode==='ips'?'Inline IPS':'Passive IDS',c.mode==='ips'?'ok':'')}${tile('Ruleset',c.ver,c.ver==='2024.11'?'ok':'bad')}${tile('Alerts',S.rt.tot||0)}${tile('Dropped',S.rt.drop||0,'ok')}${tile('Noise (last 20)',fp,fp>8?'bad':'ok')}</div><h4>Top signatures</h4><ul class="emwarn">${Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([m,n])=>`<li><b>${n}×</b> ${m}</li>`).join('')||'<li>No alerts yet.</li>'}</ul>`}},
  {id:'alerts',t:'Alerts',live:1,html(S){const ev=(S.rt.ev||[]).slice(0,25);return `<div class="emscroll"><table class="emtab log"><thead><tr><th>Time</th><th>SID</th><th>Signature</th><th>Source</th><th>Destination</th><th>Action</th><th></th></tr></thead><tbody>${ev.map(x=>`<tr class="${x.drop?'allow':x.e.fp?'':'deny'}"><td class="mono">${x.t}</td><td class="mono">${x.e.sid}</td><td>${x.e.msg}${x.e.fp?' '+badge('likely FP','warn'):''}</td><td class="mono">${x.e.src}</td><td class="mono">${x.e.dst}</td><td>${x.drop?badge('dropped','ok'):badge('alert','warn')}</td><td>${x.e.inside&&!S.cfg.quar.includes(x.e.src)?`<button class="btn sm" data-act="quar" data-ip="${x.e.src}">Quarantine</button>`:''}</td></tr>`).join('')||'<tr><td colspan="7" class="muted">No alerts.</td></tr>'}</tbody></table></div>`},
   act:{quar(S,R,b){S.cfg.quar.push(b.dataset.ip);emLog(S,`NAC: ${b.dataset.ip} moved to the quarantine VLAN; incident ticket opened`,'g')}}},
  {id:'rules',t:'Rulesets',html(S){const c=S.cfg;return `<p>Installed ruleset <b>${c.ver}</b>${c.ver!=='2024.11'?' — out of date: it cannot detect threats found since then (like Log4Shell).':''}</p><div class="row"><button class="btn${c.ver!=='2024.11'?' pri':''}" data-act="upd">${ico('download')}Update rules (suricata-update)</button></div>
   <h4>Categories</h4>${ICAT.map(([k,t])=>fT('c_'+k,t,c.cats[k])).join('')}<div class="row"><button class="btn pri" data-act="save">Apply &amp; reload</button></div><div class="emmsg"></div>`},
   act:{upd(S){S.cfg.ver='2024.11';emLog(S,'suricata-update: downloaded ET Open 2024.11 — 48,903 signatures (+20,789). Rules reloaded','g');return ['Ruleset updated.','ok']},save(S,R){ICAT.forEach(([k])=>S.cfg.cats[k]=rv(R,'c_'+k));emLog(S,'Rules reloaded: '+ICAT.filter(([k])=>S.cfg.cats[k]).map(x=>x[0]).join(', '),'b');return ['Reloaded.','ok']}}},
  {id:'tune',t:'Tuning',html(S){const c=S.cfg;return `<h4>Suppressions</h4><p class="muted">Silence one signature for one host instead of switching the whole category off.</p><table class="emtab"><thead><tr><th>SID</th><th>Source</th><th></th></tr></thead><tbody>${c.sup.map((s,i)=>`<tr><td class="mono">${s.sid}</td><td class="mono">${emEsc(s.ip)}</td><td><button class="btn sm" data-act="dels" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">None.</td></tr>'}</tbody></table>
   <div class="row">${fI('sid','','',{ph:'SID e.g. 2013028'})}${fI('ip','','',{ph:'source IP or any'})}<button class="btn" data-act="sup">${ico('plus')}Suppress</button></div>
   <h4>Threshold</h4>${fT('thr','SID 2001219 (SSH brute force): alert at most once per minute per source',c.thr)}<div class="row"><button class="btn" data-act="thr">Apply</button></div><div class="emmsg"></div>`},
   act:{sup(S,R){const sid=+rv(R,'sid'),ip=rv(R,'ip')||'any';if(!sid)return ['Enter a SID.','bad'];if(ip!=='any'&&ip2n(ip)===null)return ['Enter an IP or "any".','bad'];S.cfg.sup.push({sid,ip});emLog(S,`threshold.config: suppress gen_id 1, sig_id ${sid}, track by_src, ip ${ip}`,'b');return [ip==='any'?'Suppressed for every host — careful, that hides real attacks too.':'Suppressed for that host only.',ip==='any'?'bad':'ok']},dels(S,R,b){S.cfg.sup.splice(+b.dataset.i,1)},thr(S,R){S.cfg.thr=rv(R,'thr');emLog(S,`threshold sig 2001219: ${S.cfg.thr?'type limit, count 1, seconds 60':'removed'}`,'b')}}},
  {id:'custom',t:'Custom rules',html(S){return `<pre class="emout">${S.cfg.custom.map(r=>`${r.act} ${r.proto} any any -> any ${r.port} (msg:"${esc(r.msg)}"; sid:${r.sid}; rev:1;)`).join('\n')||'# no local rules'}</pre><div class="emform">${fS('act','Action','alert',['alert','drop'])}${fS('proto','Protocol','tcp',['tcp','udp','icmp'])}${fI('port','Destination port','',{ph:'23'})}${fI('msg','Message','',{ph:'LOCAL Telnet session'})}</div><div class="row"><button class="btn pri" data-act="add">${ico('plus')}Add rule</button><button class="btn" data-act="clr">Delete all</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const port=+rv(R,'port');if(!(port>0&&port<65536))return ['Port 1–65535.','bad'];S.cfg.custom.push({act:rv(R,'act'),proto:rv(R,'proto'),port,msg:rv(R,'msg')||'LOCAL rule',sid:1000001+S.cfg.custom.length});emLog(S,`local.rules: sid ${1000000+S.cfg.custom.length} added, rules reloaded`,'g')},clr(S){S.cfg.custom=[]}}},
  {id:'mode',t:'Deployment',html(S){return `<p class="muted"><b>IDS</b> watches a copy of traffic (SPAN/TAP) and can only alert. <b>IPS</b> sits inline and can drop packets, but a bad rule can block real users.</p>${fS('mode','Mode',S.cfg.mode,[['ids','Passive IDS (SPAN port)'],['ips','Inline IPS (bridge, drop on match)']])}<div class="row"><button class="btn pri" data-act="save">Apply</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.mode=rv(R,'mode');emLog(S,S.cfg.mode==='ips'?'Inline mode: bridging eth2 ↔ eth3, high-severity attacks will be DROPPED (fail-open bypass on)':'Passive mode on SPAN eth1','v');return ['Applied.','ok']}}}],
 tasks:[['upd','Update the ruleset to the current version.',S=>S.cfg.ver==='2024.11'],['cats','Enable the scan, malware and exploit categories.',S=>['scan','malware','exploit'].every(k=>S.cfg.cats[k])],['fp','Suppress the curl false positive (SID 2013028) for the backup server 10.0.0.60 only.',S=>S.cfg.sup.some(s=>+s.sid===2013028&&s.ip==='10.0.0.60')&&!S.cfg.sup.some(s=>s.ip==='any')],
  ['custom','Write a custom rule that alerts on Telnet (TCP 23).',S=>S.cfg.custom.some(r=>r.proto==='tcp'&&+r.port===23)],['thr','Rate-limit the SSH brute-force alerts with a threshold.',S=>S.cfg.thr],['ips','Switch to inline IPS mode so attacks are dropped.',S=>S.cfg.mode==='ips'],['quar','Quarantine the internal host beaconing to a C2 server.',S=>S.cfg.quar.includes('10.0.0.77')]]};

/* ---------------- 14. secure web gateway (proxy) ---------------- */
const WREQ=[['alice','10.0.0.31','https://www.office.com/','business'],['bob','10.0.0.32','http://dl.malware-cdn.example/payload.exe','malware'],['carol','10.0.0.33','https://login-micros0ft.example/','phishing'],['dan','10.0.0.34','https://casino-royal.example/','gambling'],
 ['eve','10.0.0.35','https://www.youtube.com/watch','streaming'],['alice','10.0.0.31','https://mybank.example/accounts','finance'],['bob','10.0.0.32','https://health-portal.example/results','health'],['carol','10.0.0.33','https://suppliers-portal.example/orders','newreg'],
 ['dan','10.0.0.34','https://www.google.com/search?q=report','search'],['eve','10.0.0.35','https://files.cloudshare.example/invoice.zip','tlsmal'],['alice','10.0.0.31','https://adult-site.example/','adult']];
const WCATS=[['malware','Malware'],['phishing','Phishing'],['gambling','Gambling'],['adult','Adult'],['newreg','Newly registered domains'],['streaming','Video streaming'],['social','Social media']];
function swgVerdict(S,r){const c=S.cfg,[,,url,cat]=r,host=url.split('/')[2];
 if(c.allow.includes(host))return ['allow','allow list'];
 if(cat==='tlsmal')return c.tls&&!c.tlsEx.includes('cloud')?['block','malware found inside HTTPS (invoice.zip = Emotet)']:['allow','encrypted: contents not inspected'];
 if(c.block[cat])return ['block','category '+cat];if(cat==='search'&&c.safe)return ['allow','SafeSearch enforced'];return ['allow','']}
const EMU_SWG={id:'swg',name:'Secure web gateway',model:'NB-SWG (web proxy)',art:'c-proxy',ip:'10.0.0.8',
 desc:'All office web traffic goes through this proxy. Turn it into a proper filter: stop malware and phishing, apply the company policy (no gambling or adult sites), inspect HTTPS without breaking privacy for banking and health sites, and fix complaints from staff.',
 series:[['Allowed',EC.g],['Blocked',EC.r],['Threats let through',EC.a]],
 init:()=>({block:{malware:false,phishing:false,gambling:false,adult:false,newreg:true,streaming:false,social:false},allow:[],tls:false,tlsEx:[],safe:false,auth:false}),
 boot:['NB-SWG 5.1','Loading URL category database (312 M domains)','Proxy listening on 10.0.0.8:3128 (explicit) and :80/:443 (transparent)','ICAP antivirus engine ready','Web UI on https://10.0.0.8:8443'],
 panel(S){const on=S.booted;return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#0f766e','#042f2e','NB-SWG','Web proxy')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(158,30,EC.r,on&&S.rt.bl?'blink':'off','BLOCK')}${pLed(186,30,EC.v,on&&S.cfg.tls?'on':'off','TLS')}
  ${pPort(250,24,'in','USERS',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})}${pPort(300,24,'out','WAN',{plug:true,cable:'#facc15',led:on?'blink':'off',flow:on})}<text x="20" y="72" class="pm">${on?`${S.rt.okN||0} allowed · ${S.rt.blN||0} blocked`:''}</text></svg>`},
 port(S,p){emLog(S,p==='in'?'Users reach the proxy via PAC file / WPAD':'Upstream to the firewall and internet','m')},
 tick(S){if(!S.booted)return [0,0,0];let a=0,b=0,x=0;S.rt.log=S.rt.log||[];for(let n=0;n<4;n++){const r=pick(WREQ),v=swgVerdict(S,r);if(v[0]==='block')b++;else{a++;if(['malware','phishing','tlsmal'].includes(r[3]))x++}
  S.rt.log.unshift({t:tsNow(),r,v});if(S.rt.log.length>50)S.rt.log.pop();if(v[0]==='allow'&&['malware','phishing','tlsmal'].includes(r[3])&&Math.random()<.5)emLog(S,`THREAT ALLOWED: ${S.cfg.auth?r[0]:r[1]} fetched ${r[2]}`,'r');if(r[3]==='newreg'&&v[0]==='block'&&Math.random()<.5)emLog(S,'Helpdesk: “I can’t place orders on suppliers-portal.example — it says blocked!” (carol)','a')}
  S.rt.okN=(S.rt.okN||0)+a;S.rt.blN=(S.rt.blN||0)+b;S.rt.bl=b;return [a*12,b*12,x*20]},
 pages:[
  {id:'dash',t:'Dashboard',live:1,html(S){const L=S.rt.log||[],th=L.filter(l=>l.v[0]==='allow'&&['malware','phishing','tlsmal'].includes(l.r[3])).length;return `<div class="emtiles">${tile('Allowed',S.rt.okN||0)}${tile('Blocked',S.rt.blN||0)}${tile('Threats allowed (recent)',th,th?'bad':'ok')}${tile('TLS inspection',S.cfg.tls?'On':'Off',S.cfg.tls?'ok':'')}${tile('User identity',S.cfg.auth?'Usernames':'IP only',S.cfg.auth?'ok':'')}</div>`}},
  {id:'pol',t:'Categories',html(S){return `<p class="muted">Block whole categories of sites. The category database is updated hourly.</p>${WCATS.map(([k,t])=>fT('b_'+k,'Block '+t,S.cfg.block[k])).join('')}<div class="row"><button class="btn pri" data-act="save">Apply</button></div><div class="emmsg"></div>`},
   act:{save(S,R){WCATS.forEach(([k])=>S.cfg.block[k]=rv(R,'b_'+k));emLog(S,'Policy: blocking '+WCATS.filter(([k])=>S.cfg.block[k]).map(x=>x[0]).join(', '),'b');return ['Applied.','ok']}}},
  {id:'tls',t:'TLS inspection',html(S){const c=S.cfg;return `<p class="muted">The proxy decrypts HTTPS with a company CA that every laptop trusts, scans the content, then re-encrypts it. Some categories should never be decrypted, for privacy and legal reasons.</p>${fT('tls','Decrypt and inspect HTTPS',c.tls)}<h4>Do not decrypt</h4>${[['finance','Banking & finance'],['health','Health'],['cloud','Cloud file sharing']].map(([k,t])=>fT('x_'+k,t,c.tlsEx.includes(k))).join('')}<div class="row"><button class="btn pri" data-act="save">Apply</button></div><div class="emmsg"></div>`},
   act:{save(S,R){S.cfg.tls=rv(R,'tls');S.cfg.tlsEx=['finance','health','cloud'].filter(k=>rv(R,'x_'+k));emLog(S,`TLS inspection ${S.cfg.tls?'on':'off'}; bypass: ${S.cfg.tlsEx.join(', ')||'none'}`,'b');return [S.cfg.tlsEx.includes('cloud')?'Saved. Note: bypassing cloud file sharing lets malware in zip files through.':'Saved.',S.cfg.tlsEx.includes('cloud')?'bad':'ok']}}},
  {id:'lists',t:'Allow & block lists',html(S){return `<p class="muted">Override a wrong category for one site.</p><table class="emtab"><tbody>${S.cfg.allow.map((h,i)=>`<tr><td class="mono">${emEsc(h)}</td><td>${badge('always allow','ok')}</td><td><button class="btn sm" data-act="del" data-i="${i}">${ico('trash')}</button></td></tr>`).join('')||'<tr><td class="muted">The allow list is empty.</td></tr>'}</tbody></table><div class="row">${fI('h','','',{ph:'suppliers-portal.example'})}<button class="btn" data-act="add">${ico('plus')}Allow site</button></div><div class="emmsg"></div>`},
   act:{add(S,R){const h=rv(R,'h').toLowerCase().replace(/^https?:\/\//,'').split('/')[0];if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(h))return ['Enter a domain name.','bad'];if(!S.cfg.allow.includes(h))S.cfg.allow.push(h);emLog(S,`Allow list: ${h}`,'g')},del(S,R,b){S.cfg.allow.splice(+b.dataset.i,1)}}},
  {id:'set',t:'Settings',html(S){return `${fT('safe','Enforce SafeSearch on Google, Bing and YouTube',S.cfg.safe)}${fT('auth','Authenticate users (Kerberos SSO) so logs show who, not just which IP',S.cfg.auth)}<div class="row"><button class="btn pri" data-act="save">Apply</button></div>`},
   act:{save(S,R){S.cfg.safe=rv(R,'safe');S.cfg.auth=rv(R,'auth');emLog(S,`SafeSearch ${S.cfg.safe?'on':'off'}, user authentication ${S.cfg.auth?'Kerberos':'off'}`,'b')}}},
  {id:'log',t:'Access log',live:1,html(S){return `<div class="emscroll"><table class="emtab log"><thead><tr><th>Time</th><th>User</th><th>URL</th><th>Category</th><th>Action</th><th>Reason</th></tr></thead><tbody>${(S.rt.log||[]).slice(0,25).map(l=>`<tr class="${l.v[0]==='allow'?'allow':'deny'}${l.v[0]==='allow'&&['malware','phishing','tlsmal'].includes(l.r[3])?' alarm':''}"><td class="mono">${l.t}</td><td>${S.cfg.auth?l.r[0]:l.r[1]}</td><td class="mono">${l.r[2]}</td><td>${l.r[3]==='tlsmal'?'cloud storage':l.r[3]}</td><td>${badge(l.v[0],l.v[0]==='allow'?'ok':'bad')}</td><td class="muted">${l.v[1]}</td></tr>`).join('')}</tbody></table></div>`}},
  {id:'test',t:'URL test',html(S){return `<div class="row">${fI('u','',S.rt.tu||'https://suppliers-portal.example/orders')}<button class="btn pri" data-act="t">Check</button></div><pre class="emout">${S.rt.to||''}</pre>`},
   act:{t(S,R){const u=rv(R,'u');S.rt.tu=u;const r=WREQ.find(x=>x[2].split('/')[2]===u.replace(/^https?:\/\//,'').split('/')[0])||['test','10.0.0.99',u,'business'];const v=swgVerdict(S,r);S.rt.to=`URL: ${u}\nCategory: ${r[3]==='tlsmal'?'cloud storage':r[3]}\nVerdict: ${v[0].toUpperCase()}${v[1]?' ('+v[1]+')':''}`}}}],
 tasks:[['sec','Block the malware and phishing categories.',S=>S.cfg.block.malware&&S.cfg.block.phishing],['policy','Apply company policy: block gambling and adult sites.',S=>S.cfg.block.gambling&&S.cfg.block.adult],['tls','Turn on TLS inspection so malware hidden in HTTPS is caught.',S=>S.cfg.tls&&!S.cfg.tlsEx.includes('cloud')],
  ['priv','Never decrypt banking or health sites.',S=>S.cfg.tlsEx.includes('finance')&&S.cfg.tlsEx.includes('health')],['allow','Unblock the supplier portal without unblocking all new domains.',S=>S.cfg.allow.includes('suppliers-portal.example')&&S.cfg.block.newreg],['safe','Enforce SafeSearch.',S=>S.cfg.safe],['auth','Log usernames instead of IP addresses.',S=>S.cfg.auth]]};

/* ---------------- 15. Linux web server (SSH shell) ---------------- */
const lxRoute=S=>S.cfg.gw==='10.0.0.1';
const lxDns=S=>['1.1.1.1','8.8.8.8','9.9.9.9','10.0.0.2','1.0.0.1','8.8.4.4'].includes(S.cfg.ns)&&(S.cfg.ns==='10.0.0.2'||lxRoute(S));
const lx80=S=>S.cfg.svc.apache2.on?'apache2':S.cfg.svc.nginx.on?'nginx':null;
const lxSite=S=>S.cfg.svc.nginx.on&&S.cfg.ufw.includes('80')&&S.cfg.ufw.includes('443');
function lxExec(S,line){const c=S.cfg,o=[],say=(t,k='')=>o.push([t,k]);let w=line.split(/\s+/);let sudo=false;if(w[0]==='sudo'){sudo=true;w=w.slice(1)}const cmd=w[0]||'',a=w.slice(1).join(' ');const need=()=>{if(!sudo){say(`${cmd}: Permission denied — try again with sudo`,'r');return true}return false};
 const svcs={nginx:'A high performance web server',apache2:'The Apache HTTP Server',ssh:'OpenBSD Secure Shell server',ufw:'Uncomplicated firewall'};
 if(cmd==='help'){say('Try: ip a · ip route · sudo ip route replace default via X · ping · cat /etc/resolv.conf · echo "nameserver X" | sudo tee /etc/resolv.conf · systemctl status|start|stop|enable|disable SVC · journalctl -u nginx · ss -tlnp · sudo ufw status|allow 80/tcp · curl -I http://localhost · curl https://www.nb.example · sudo apt update','c');return o}
 if(['whoami','hostname','uptime','pwd'].includes(cmd)){say({whoami:'admin',hostname:'web01',uptime:' 09:41:07 up 3 days,  2:11,  1 user,  load average: 0.08, 0.05, 0.01',pwd:'/home/admin'}[cmd]);return o}
 if(cmd==='ip'&&/^(a|addr|address)( show)?$/.test(a)){say('1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    link/ether 52:54:00:3a:7c:01\n    inet 10.0.0.80/24 brd 10.0.0.255 scope global eth0');return o}
 if(cmd==='ip'&&/^(r|route)( show)?$/.test(a)){say(c.gw?`default via ${c.gw} dev eth0 proto static`:'(no default route)',c.gw==='10.0.0.1'?'':'a');say('10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.80');return o}
 let m;if(cmd==='ip'&&(m=/^(?:r|route) (?:del|delete) default/.exec(a))){if(need())return o;c.gw='';return o}
 if(cmd==='ip'&&(m=/^(?:r|route) (add|replace|change) default via (\S+)/.exec(a))){if(need())return o;if(m[1]==='add'&&c.gw){say('RTNETLINK answers: File exists (use “ip route replace”, or delete the old default first)','r');return o}if(!ipIn(m[2],'10.0.0.0','255.255.255.0')){say('Error: Nexthop has invalid gateway.','r');return o}c.gw=m[2];emLog(S,`route: default via ${m[2]}`,'b');return o}
 if(cmd==='ping'){const h=w.filter(x=>!/^-|^\d+$/.test(x)).slice(1)[0]||w[w.length-1];let ip=h;if(!/^\d+\.\d+\.\d+\.\d+$/.test(h)){if(!lxDns(S)){say(`ping: ${h}: Temporary failure in name resolution`,'r');return o}ip={'google.com':'142.250.74.46','example.com':'93.184.215.14','deb.debian.org':'151.101.2.132','archive.ubuntu.com':'91.189.91.83'}[h]||'93.184.215.14'}
  const local=ipIn(ip,'10.0.0.0','255.255.255.0'),ok=local?['10.0.0.1','10.0.0.2','10.0.0.80'].includes(ip):lxRoute(S);say(`PING ${h} (${ip}) 56(84) bytes of data.`);if(ok){for(let i=1;i<=3;i++)say(`64 bytes from ${ip}: icmp_seq=${i} ttl=${local?64:117} time=${local?'0.4':'11.'+i} ms`,'g');say('--- 3 packets transmitted, 3 received, 0% packet loss')}else{say(local?`From 10.0.0.80 icmp_seq=1 Destination Host Unreachable`:c.gw?`From 10.0.0.80 icmp_seq=1 Destination Host Unreachable   (gateway ${c.gw} does not answer)`:'ping: connect: Network is unreachable','r');say('--- 3 packets transmitted, 0 received, 100% packet loss','r')}return o}
 if(cmd==='cat'&&a==='/etc/resolv.conf'){say('# Generated by admin\nnameserver '+c.ns);return o}
 if(cmd==='echo'&&(m=/^["']?nameserver (\S+?)["']? \| (sudo )?tee \/etc\/resolv\.conf$/.exec(a))){if(!m[2]&&!sudo){say('tee: /etc/resolv.conf: Permission denied','r');return o}if(ip2n(m[1])===null){say('invalid address','r');return o}c.ns=m[1];say('nameserver '+m[1]);emLog(S,`resolv.conf: nameserver ${m[1]}`,'b');return o}
 if(['nslookup','dig','host'].includes(cmd)){const h=w[1]||'';if(!lxDns(S)){say(`;; connection timed out; no servers could be reached (nameserver ${c.ns})`,'r');return o}say(`Server: ${c.ns}\nName: ${h}\nAddress: 93.184.215.14`,'g');return o}
 if(cmd==='systemctl'){const [v,s]=[w[1],w[2]];if(!svcs[s]){say(`Unit ${s||'?'}.service could not be found.`,'r');return o}const st=c.svc[s];
  if(v==='status'){say(`● ${s}.service - ${svcs[s]}\n     Loaded: loaded (/lib/systemd/system/${s}.service; ${st.en?'enabled':'disabled'}; vendor preset: enabled)`);say(`     Active: ${st.on?'active (running) since Mon 2024-11-25 07:30:01 UTC':st.fail?'failed (Result: exit-code)':'inactive (dead)'}`,st.on?'g':'r');if(st.fail&&!st.on)say(`    Process: ExecStartPre=/usr/sbin/nginx -t -q (code=exited, status=0/SUCCESS)\n    Process: ExecStart=/usr/sbin/nginx (code=exited, status=1/FAILURE)\n     Hint: see "journalctl -u nginx"`,'a');return o}
  if(['start','stop','restart','enable','disable'].includes(v)){if(need())return o;
   if(v==='start'||v==='restart'){if(s==='nginx'&&c.svc.apache2.on){st.on=false;st.fail=true;say('Job for nginx.service failed because the control process exited with error code.\nSee "systemctl status nginx.service" and "journalctl -xeu nginx.service" for details.','r');emLog(S,'nginx: bind() to 0.0.0.0:80 failed (98: Address already in use)','r');return o}st.on=true;st.fail=false;emLog(S,`systemd: Started ${svcs[s]}`,'g');if(s==='ufw')c.ufwOn=true;return o}
   if(v==='stop'){st.on=false;emLog(S,`systemd: Stopped ${svcs[s]}`,'a');if(s==='ssh')say('(you are still connected, but new SSH logins will fail)','a');return o}
   st.en=v==='enable';say(v==='enable'?`Created symlink /etc/systemd/system/multi-user.target.wants/${s}.service → /lib/systemd/system/${s}.service.`:`Removed /etc/systemd/system/multi-user.target.wants/${s}.service.`);return o}
  say('Usage: systemctl status|start|stop|restart|enable|disable SERVICE','r');return o}
 if(cmd==='journalctl'){if(/nginx/.test(a)){say('Nov 25 07:30:01 web01 systemd[1]: Starting A high performance web server...');if(c.svc.nginx.fail||!c.svc.nginx.on)say('Nov 25 07:30:01 web01 nginx[812]: nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)\nNov 25 07:30:01 web01 systemd[1]: nginx.service: Failed with result \'exit-code\'.','r');else say('Nov 25 09:44:12 web01 systemd[1]: Started A high performance web server.','g')}else say('-- No entries --');return o}
 if((cmd==='ss'||cmd==='netstat')&&/t/.test(a)&&/l/.test(a)){say('State   Recv-Q  Send-Q  Local Address:Port   Process');say('LISTEN  0       128     0.0.0.0:22           users:(("sshd",pid=611))');const p=lx80(S);if(p)say(`LISTEN  0       511     0.0.0.0:80           users:(("${p}",pid=${p==='apache2'?744:913}))`,p==='apache2'?'a':'g');if(S.cfg.svc.nginx.on)say('LISTEN  0       511     0.0.0.0:443          users:(("nginx",pid=913))','g');return o}
 if(cmd==='ufw'){if(need())return o;const sub=w[1];if(sub==='status'){say(`Status: active\n\nTo                         Action      From\n--                         ------      ----`);['22',...c.ufw.filter(x=>x!=='22')].forEach(p=>say(`${(p+'/tcp').padEnd(26)} ALLOW       Anywhere`));return o}
  if(sub==='allow'){const t=w.slice(2).join(' ').replace(/['"]/g,'');const ps=t==='Nginx Full'?['80','443']:t==='Nginx HTTP'?['80']:t==='Nginx HTTPS'?['443']:[(t.match(/^(\d+)(\/tcp)?$/)||[])[1]].filter(Boolean);if(!ps.length){say('ERROR: Bad port','r');return o}ps.forEach(p=>{if(!c.ufw.includes(p))c.ufw.push(p)});say('Rule added\nRule added (v6)','g');emLog(S,`ufw allow ${ps.join(',')}/tcp`,'b');return o}
  if(sub==='deny'||sub==='delete'){const p=(w.slice(-1)[0].match(/^(\d+)/)||[])[1];if(p==='22'){say('WARNING: that would lock you out of SSH — refusing in this lab','a');return o}c.ufw=c.ufw.filter(x=>x!==p);say('Rule updated');return o}say('Usage: ufw status | allow PORT/tcp | allow "Nginx Full" | delete allow PORT','r');return o}
 if(cmd==='curl'){const u=w.filter(x=>!x.startsWith('-')).slice(1)[0]||'';const head=w.includes('-I');
  if(/localhost|127\.0\.0\.1/.test(u)){const p=lx80(S);if(!p){say('curl: (7) Failed to connect to localhost port 80: Connection refused','r');return o}say(`HTTP/1.1 200 OK\nServer: ${p==='apache2'?'Apache/2.4.58 (Ubuntu)':'nginx/1.24.0'}${p==='apache2'?'\n(note: this is the Apache default page, not the company site)':''}`,p==='nginx'?'g':'a');return o}
  if(/nb\.example/.test(u)){if(!lxSite(S)){say(!S.cfg.svc.nginx.on?'curl: (7) Failed to connect to www.nb.example port 443: Connection refused':'curl: (28) Connection timed out after 10001 ms (firewall drops it)','r');return o}c.site=true;say('HTTP/2 200\nserver: nginx/1.24.0\ncontent-type: text/html','g');emLog(S,'External check: https://www.nb.example → 200 OK','g');return o}
  if(!lxDns(S)){say(`curl: (6) Could not resolve host: ${u.replace(/https?:\/\//,'').split('/')[0]}`,'r');return o}if(!lxRoute(S)){say('curl: (7) Failed to connect: No route to host','r');return o}say('HTTP/2 200','g');return o}
 if(cmd==='apt'||cmd==='apt-get'){if(w[1]!=='update'){say('This lab supports: sudo apt update','a');return o}if(need())return o;if(!lxDns(S)){say(`Err:1 http://archive.ubuntu.com/ubuntu noble InRelease\n  Temporary failure resolving 'archive.ubuntu.com'`,'r');return o}if(!lxRoute(S)){say('Err:1 http://archive.ubuntu.com/ubuntu noble InRelease\n  Could not connect to archive.ubuntu.com:80 (91.189.91.83). - connect (101: Network is unreachable)','r');return o}
  c.apt=true;say('Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease\nGet:2 http://security.ubuntu.com/ubuntu noble-security InRelease [126 kB]\nFetched 126 kB in 1s (210 kB/s)\nReading package lists... Done\n12 packages can be upgraded.','g');return o}
 if(cmd==='nginx'&&a==='-t'){if(need())return o;say('nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful','g');return o}
 if(cmd==='df'){say('Filesystem      Size  Used Avail Use% Mounted on\n/dev/vda1        40G   18G   20G  48% /');return o}
 if(cmd==='exit'||cmd==='logout'){S.logged=false;say('logout');return o}
 say(`${cmd}: command not found — type help`,'r');return o}
const lxPrompt=()=>'admin@web01:~$';
const EMU_LNX={id:'lnx',name:'Linux web server (SSH)',model:'web01 · Ubuntu 24.04',art:'server',ip:'10.0.0.80',ssh:true,url:S=>`<span class="sec">${ico('term')}</span> ssh admin@10.0.0.80${S.logged?' — web01':''}`,
 desc:'The company website <b>https://www.nb.example</b> is down after a “quick change” by a contractor. SSH into web01 (10.0.0.80/24, the office router is <b>10.0.0.1</b>, the internal DNS server is <b>10.0.0.2</b>) and fix it with real Linux commands. Type <code>help</code> to start.',
 series:[['eth0 in',EC.b],['eth0 out',EC.g],['HTTP requests',EC.v]],
 init:()=>({gw:'10.0.0.254',ns:'10.0.0.99',svc:{nginx:{on:false,en:true,fail:true},apache2:{on:true,en:true},ssh:{on:true,en:true},ufw:{on:true,en:true}},ufw:['22'],apt:false,site:false}),
 boot:['[    0.000000] Linux version 6.8.0-49-generic','[    1.220113] systemd[1]: Detected virtualization kvm','[  OK  ] Started OpenBSD Secure Shell server','[  OK  ] Started The Apache HTTP Server','[FAILED] Failed to start A high performance web server','[  OK  ] Started Uncomplicated firewall','web01 login: _'],
 panel(S){const on=S.booted,v=S.cfg.svc;return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#4b5563','#111827','web01','Ubuntu VM')}${pLed(118,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(150,30,v.nginx.on?EC.g:EC.r,on?(v.nginx.on?'blink':'on'):'off','NGINX')}${pLed(184,30,EC.a,on&&v.apache2.on?'on':'off','APACHE')}${pLed(218,30,lxSite(S)?EC.g:EC.r,on?'on':'off','SITE')}
  ${pPort(300,24,'eth0','eth0',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})}<text x="20" y="72" class="pm">${on?(lxSite(S)?'www.nb.example UP':'www.nb.example DOWN'):''}</text></svg>`},
 port(S){emLog(S,'eth0: 10.0.0.80/24, virtio, link up','m')},
 tick(S){if(!S.booted)return [0,0,0];if(!lxSite(S)&&Math.random()<.15)emLog(S,'Uptime monitor: https://www.nb.example is DOWN ('+(S.cfg.svc.nginx.on?'timeout':'connection refused')+')','r');return [5+Math.random()*5+(lxSite(S)?20:0),3+Math.random()*3+(lxSite(S)?30:0),lxSite(S)?30+Math.random()*20:0]},
 pages:[{id:'cli',t:'Terminal',html(S){return termHtml(S,lxPrompt(),['Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)','Last login: Mon Nov 25 07:12:33 2024 from 10.0.0.50','Type help for a list of commands.'])},act:{run(S,R,b){termRun(S,b,lxPrompt(),lxExec)}}}],
 tasks:[['route','Fix the default gateway (the router is 10.0.0.1).',S=>lxRoute(S)],['dns','Point the server at a working DNS resolver.',S=>lxDns(S)],['apt','Prove it works: run sudo apt update successfully.',S=>S.cfg.apt],
  ['port','Find and stop (and disable) the service hogging port 80.',S=>!S.cfg.svc.apache2.on&&!S.cfg.svc.apache2.en],['nginx','Start nginx and enable it at boot.',S=>S.cfg.svc.nginx.on&&S.cfg.svc.nginx.en],['fw','Allow HTTP and HTTPS through ufw.',S=>S.cfg.ufw.includes('80')&&S.cfg.ufw.includes('443')],['site','Confirm https://www.nb.example answers from outside (curl).',S=>S.cfg.site]]};

/* ---------------- 16. Windows PC ---------------- */
const pcIp=S=>S.cfg.dhcp?'10.0.0.123':S.cfg.ip;
const pcNet=S=>S.cfg.dhcp||(ipIn(S.cfg.ip,'10.0.0.0','255.255.255.0')&&S.cfg.gw==='10.0.0.1'&&S.cfg.ip!=='10.0.0.1');
const pcDnsSrv=S=>S.cfg.dnsAuto||S.cfg.dhcp&&S.cfg.dnsAuto?'10.0.0.2':S.cfg.dns;
const pcDnsOk=S=>pcNet(S)&&['10.0.0.2','1.1.1.1','8.8.8.8'].includes(pcDnsSrv(S));
function pcBrowse(S,u){const h=u.replace(/^https?:\/\//,'').split('/')[0].toLowerCase(),c=S.cfg;if(!h)return ['err','Type an address'];
 if(c.proxy)return ['err','ERR_PROXY_CONNECTION_FAILED — “There is something wrong with the proxy server, or the address is incorrect.” (proxy 10.9.9.9:8080)'];
 if(!pcNet(S))return ['err','ERR_INTERNET_DISCONNECTED — “No internet”. Your IP settings do not match the office network.'];
 if(!pcDnsOk(S))return ['err',`DNS_PROBE_FINISHED_BAD_CONFIG — the DNS server ${pcDnsSrv(S)} does not answer.`];
 if(h==='intranet.nb.local'){if(c.stale)return ['err','ERR_CONNECTION_TIMED_OUT — intranet.nb.local resolved to 10.0.0.99 (old server, from the DNS cache)'];if(pcDnsSrv(S)!=='10.0.0.2')return ['err','DNS_PROBE_FINISHED_NXDOMAIN — public DNS servers do not know the internal nb.local zone'];c.okIntra=true;return ['ok','NB Intranet — Welcome, Anna 👋 (10.0.0.20)']}
 c.okExt=c.okExt||h==='example.com';return ['ok',`${h} loaded over HTTPS 🔒`]}
function pcExec(S,line){const c=S.cfg,o=[],say=(t,k='')=>o.push([t,k]);const w=line.split(/\s+/),cmd=(w[0]||'').toLowerCase(),a=w.slice(1).join(' ').toLowerCase();
 if(cmd==='help'||cmd==='/?'){say('ipconfig [/all|/release|/renew|/flushdns|/displaydns] · ping · tracert · nslookup · arp -a · route print · getmac · netsh winhttp show proxy','c');return o}
 if(cmd==='ipconfig'){if(a==='/flushdns'){c.stale=false;say('Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.','g');emLog(S,'DNS client cache flushed','g');return o}
  if(a==='/displaydns'){say(c.stale?'    intranet.nb.local\n    ----------------------------------------\n    Record Name . . . . . : intranet.nb.local\n    Record Type . . . . . : 1\n    Time To Live  . . . . : 81244\n    A (Host) Record . . . : 10.0.0.99':'    (cache is empty)',c.stale?'a':'');return o}
  if(a==='/release'){if(!c.dhcp){say('The operation failed as no adapter is in the state permissible for this operation (static IP).','r');return o}say('Ethernet adapter Ethernet:\n   IPv4 Address. . . : 0.0.0.0');return o}
  if(a==='/renew'){if(!c.dhcp){say('An error occurred while renewing interface Ethernet : DHCP is not enabled on this adapter.','r');return o}say('Ethernet adapter Ethernet:\n   IPv4 Address. . . . . . . . . . . : 10.0.0.123\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 10.0.0.1','g');return o}
  const all=a==='/all';if(all)c.diag=true;say('Windows IP Configuration\n'+(all?'\n   Host Name . . . . . . . . . . . . : LAPTOP-ANNA\n   Primary Dns Suffix  . . . . . . . : nb.local\n':'')+'\nEthernet adapter Ethernet:\n'+(all?'   Description . . . . . . . . . . . : Intel(R) Ethernet Connection I219-LM\n   Physical Address. . . . . . . . . : 3C-52-82-11-A0-77\n   DHCP Enabled. . . . . . . . . . . : '+(c.dhcp?'Yes':'No')+'\n':'')+`   IPv4 Address. . . . . . . . . . . : ${pcIp(S)}\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : ${c.dhcp?'10.0.0.1':c.gw}`+(all?`\n   DNS Servers . . . . . . . . . . . : ${pcDnsSrv(S)}`:''),!pcNet(S)?'a':'');if(!pcNet(S)&&all)say('(The office network is 10.0.0.0/24 with DHCP. This laptop still has a static address from another site.)','a');return o}
 if(cmd==='ping'){const h=w[1]||'';let ip=h;if(!/^\d+\.\d+\.\d+\.\d+$/.test(h)){if(!pcNet(S)||!pcDnsOk(S)){say(`Ping request could not find host ${h}. Please check the name and try again.`,'r');return o}ip=h==='intranet.nb.local'?(c.stale?'10.0.0.99':'10.0.0.20'):'93.184.215.14'}
  const ok=pcNet(S)&&(ip.startsWith('10.0.0.')?['10.0.0.1','10.0.0.2','10.0.0.20'].includes(ip):true);say(`\nPinging ${h} [${ip}] with 32 bytes of data:`);for(let i=0;i<4;i++)say(ok?`Reply from ${ip}: bytes=32 time=${ip.startsWith('10.')?'<1':'12'}ms TTL=${ip.startsWith('10.')?128:117}`:pcNet(S)?'Request timed out.':`Reply from ${pcIp(S)}: Destination host unreachable.`,ok?'g':'r');return o}
 if(cmd==='tracert'){if(!pcNet(S)){say('Unable to contact IP driver. General failure.','r');return o}say(`Tracing route to ${w[1]||'?'} over a maximum of 30 hops\n  1    <1 ms    <1 ms    <1 ms  10.0.0.1\n  2     8 ms     7 ms     8 ms  100.64.12.1\n  3    12 ms    11 ms    12 ms  93.184.215.14\nTrace complete.`,'g');return o}
 if(cmd==='nslookup'){const h=w[1]||'';if(!pcNet(S)||!pcDnsOk(S)){say(`DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  ${pcDnsSrv(S)}\n*** Request to UnKnown timed-out`,'r');return o}say(`Server:  ${pcDnsSrv(S)==='10.0.0.2'?'srv.nb.local':'dns.public'}\nAddress:  ${pcDnsSrv(S)}\n\nName:    ${h}\nAddress:  ${h==='intranet.nb.local'?(pcDnsSrv(S)==='10.0.0.2'?'10.0.0.20':'*** Non-existent domain'):'93.184.215.14'}`,'g');if(h==='intranet.nb.local'&&c.stale)say('(nslookup asks the server directly. The browser uses the local DNS cache, which still says 10.0.0.99.)','a');return o}
 if(cmd==='arp'){say(pcNet(S)?'Interface: 10.0.0.123 --- 0x7\n  Internet Address      Physical Address      Type\n  10.0.0.1              00-1a-2b-3c-4d-01     dynamic\n  10.0.0.2              00-50-56-a1-00-02     dynamic':'No ARP Entries Found.');return o}
 if(cmd==='route'){say(`IPv4 Route Table\n  Network Destination   Netmask          Gateway       Interface\n  0.0.0.0               0.0.0.0          ${c.dhcp?'10.0.0.1':c.gw}   ${pcIp(S)}`);return o}
 if(cmd==='getmac'){say('3C-52-82-11-A0-77   \\Device\\Tcpip_{8F3A…}');return o}
 if(cmd==='netsh'){say(c.proxy?'Current WinHTTP proxy settings:\n    Proxy Server(s) :  10.9.9.9:8080':'Current WinHTTP proxy settings:\n    Direct access (no proxy server).',c.proxy?'a':'');return o}
 if(cmd==='exit'){S.logged=false;return o}say(`'${w[0]}' is not recognized as an internal or external command, operable program or batch file.`,'r');return o}
const EMU_PC={id:'pc',name:'Windows PC',model:'LAPTOP-ANNA · Windows 11',art:'c-pc',ip:'LAPTOP-ANNA',
 desc:'Anna’s laptop just came back from the branch office and “nothing works”: no websites, no intranet. Use the Settings app, the Command Prompt and the browser to find and fix every problem. The office network uses DHCP; its DNS server (10.0.0.2) knows the internal zone nb.local.',
 series:[['Network',EC.b],['DNS',EC.c],['Errors',EC.r]],
 url:S=>`<span class="sec">${ico('pc')}</span> LAPTOP-ANNA — ${S.logged?'signed in as anna':'lock screen'}`,loginText:'Windows sign-in (lab login: admin / admin)',
 init:()=>({dhcp:false,ip:'192.168.1.50',gw:'192.168.1.1',dnsAuto:false,dns:'192.168.1.1',proxy:true,stale:true,fw:{dom:false,prv:false,pub:false},diag:false,okIntra:false,okExt:false}),
 boot:['Windows Boot Manager','Starting Windows 11 Pro 24H2','Applying computer settings…','Ethernet: connected — “No internet access”','Ready'],
 panel(S){const on=S.booted,net=pcNet(S);return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#334155','#0f172a','LAPTOP-ANNA','Windows 11 laptop')}${pLed(140,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(172,30,net?EC.g:EC.a,on?(net?'blink':'on'):'off','NET')}${pLed(204,30,S.cfg.fw.dom&&S.cfg.fw.prv&&S.cfg.fw.pub?EC.g:EC.r,on?'on':'off','FW')}
  ${pPort(300,24,'eth','ETH',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on&&net})}<text x="20" y="72" class="pm">${on?(net?'IP '+pcIp(S):'No internet'):''}</text></svg>`},
 port(S){emLog(S,'Ethernet: 1.0 Gbps, cable connected to the office wall port','m')},
 tick(S){if(!S.booted)return [0,0,0];if(Math.random()<.12)emLog(S,pick(['Teams: “We couldn’t connect” (proxy / network)','OneDrive: sync paused — can’t connect','Outlook: Disconnected']),'a');return [pcNet(S)?10+Math.random()*20:0,pcDnsOk(S)?5+Math.random()*8:0,(S.cfg.proxy?10:0)+(pcNet(S)?0:10)]},
 pages:[
  {id:'status',t:'Network status',live:1,html(S){const net=pcNet(S),c=S.cfg;return `<div class="emtiles">${tile('Ethernet',net?'Connected':'No internet',net?'ok':'bad')}${tile('IP assignment',c.dhcp?'Automatic (DHCP)':'Manual')}${tile('IPv4',pcIp(S))}${tile('DNS',pcDnsSrv(S),pcDnsOk(S)?'ok':'bad')}${tile('Proxy',c.proxy?'10.9.9.9:8080':'None',c.proxy?'bad':'ok')}${tile('Firewall',c.fw.dom&&c.fw.prv&&c.fw.pub?'On':'Off',c.fw.dom&&c.fw.prv&&c.fw.pub?'ok':'bad')}</div><div class="row"><button class="btn" data-act="trouble">Run network troubleshooter</button></div><div class="emmsg"></div>`},
   act:{trouble(S){const c=S.cfg;const f=c.proxy?'Windows could not detect this network’s proxy settings automatically.':!pcNet(S)?'Ethernet doesn’t have a valid IP configuration.':!pcDnsOk(S)?'The DNS server isn’t responding.':c.stale?'No problems found (but cached DNS entries can still be stale).':'No problems found.';return [f,/No problems/.test(f)?'ok':'bad']}}},
  {id:'ip',t:'Ethernet IP settings',html(S){const c=S.cfg;return `<h4>IP assignment</h4>${fS('mode','',c.dhcp?'auto':'manual',[['auto','Automatic (DHCP)'],['manual','Manual']])}<div class="emform">${fI('ip','IP address',c.ip)}${fI('mask','Subnet mask','255.255.255.0')}${fI('gw','Gateway',c.gw)}</div>
   <h4>DNS server assignment</h4>${fS('dmode','',c.dnsAuto?'auto':'manual',[['auto','Automatic (DHCP)'],['manual','Manual']])}${fI('dns','Preferred DNS',c.dns)}<div class="row"><button class="btn pri" data-act="save">Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){const c=S.cfg;c.dhcp=rv(R,'mode')==='auto';if(!c.dhcp){const ip=rv(R,'ip'),gw=rv(R,'gw');if(ip2n(ip)===null||ip2n(gw)===null)return ['Enter valid addresses.','bad'];c.ip=ip;c.gw=gw}c.dnsAuto=rv(R,'dmode')==='auto';if(!c.dnsAuto){if(ip2n(rv(R,'dns'))===null)return ['Enter a valid DNS server.','bad'];c.dns=rv(R,'dns')}
    emLog(S,c.dhcp?'DHCP: DISCOVER → OFFER 10.0.0.123 from 10.0.0.2 → REQUEST → ACK':'Static IP '+c.ip+' gw '+c.gw,'b');return [pcNet(S)?'Saved. Ethernet: connected.':'Saved, but this still does not match the office network.',pcNet(S)?'ok':'bad']}}},
  {id:'proxy',t:'Proxy',html(S){return `<p class="muted">A manual proxy left over from the branch office. That proxy no longer exists.</p>${fT('proxy','Use a proxy server: 10.9.9.9:8080',S.cfg.proxy)}<div class="row"><button class="btn pri" data-act="save">Save</button></div>`},act:{save(S,R){S.cfg.proxy=rv(R,'proxy');emLog(S,'Proxy '+(S.cfg.proxy?'10.9.9.9:8080':'off (direct)'),'b')}}},
  {id:'fw',t:'Windows Security',html(S){const f=S.cfg.fw;return `<p class="muted">Someone switched the firewall off “to fix VPN” months ago.</p>${fT('dom','Domain network firewall',f.dom)}${fT('prv','Private network firewall',f.prv)}${fT('pub','Public network firewall',f.pub)}<div class="row"><button class="btn pri" data-act="save">Apply</button></div>`},act:{save(S,R){S.cfg.fw={dom:rv(R,'dom'),prv:rv(R,'prv'),pub:rv(R,'pub')};emLog(S,'Windows Defender Firewall: '+Object.entries(S.cfg.fw).map(([k,v])=>k+' '+(v?'on':'off')).join(', '),'b')}}},
  {id:'cmd',t:'Command Prompt',html(S){return termHtml(S,'C:\\Users\\anna>',['Microsoft Windows [Version 10.0.26100.2314]','(c) Microsoft Corporation. All rights reserved.','Type help for the commands this lab supports.'])},act:{run(S,R,b){termRun(S,b,'C:\\Users\\anna>',pcExec)}}},
  {id:'web',t:'Browser',html(S){const r=S.rt.br;return `<div class="row">${fI('u','',S.rt.bu||'https://intranet.nb.local')}<button class="btn pri" data-act="go">Go</button></div>${r?`<div class="embrowse ${r[0]}">${r[0]==='ok'?ico('check'):ico('info')}<div>${r[1]}</div></div>`:''}`},act:{go(S,R){const u=rv(R,'u');S.rt.bu=u;S.rt.br=pcBrowse(S,u);emLog(S,`Edge: ${u} → ${S.rt.br[0]==='ok'?'loaded':'error'}`,S.rt.br[0]==='ok'?'g':'r')}}}],
 tasks:[['diag','Run ipconfig /all to see the real settings.',S=>S.cfg.diag],['dhcp','Switch the Ethernet adapter to automatic (DHCP).',S=>S.cfg.dhcp],['dns','Use the office DNS server (automatic, or 10.0.0.2).',S=>pcDnsSrv(S)==='10.0.0.2'],['proxy','Remove the dead proxy server.',S=>!S.cfg.proxy],
  ['flush','Clear the stale DNS cache entry for intranet.nb.local.',S=>!S.cfg.stale],['fw','Turn Windows Firewall back on for all profiles.',S=>S.cfg.fw.dom&&S.cfg.fw.prv&&S.cfg.fw.pub],['web','Open https://intranet.nb.local and https://example.com in the browser.',S=>S.cfg.okIntra&&S.cfg.okExt]]};

/* ---------------- 17. core switch (Cisco CLI) ---------------- */
const CPORTS={'1/0/1':'PC-Staff','1/0/2':'IP-Phone','1/0/24':'Access switch uplink'};
const cIf=s=>{const m=/^(?:g|gi|gig|gigabitethernet)\s*(1\/0\/(?:1|2|24))$/i.exec((s||'').replace(/\s+/g,''));if(m)return m[1];const v=/^(?:vlan|vl|v)\s*(\d+)$/i.exec((s||'').replace(/\s+/g,''));return v?'vlan'+v[1]:null};
const cSviUp=(S,v)=>{const c=S.cfg,i=c.svis[v];return !!i&&!i.shut&&!!i.ip&&!!c.vlans[v]&&Object.keys(CPORTS).some(k=>{const p=c.ports[k];return !p.shut&&(p.mode==='access'?+p.vlan===+v:p.allowed==='all'||p.allowed.split(',').map(Number).includes(+v))})};
const cLease=(S,port)=>{const c=S.cfg,p=c.ports[port];if(p.shut||p.mode!=='access')return null;const v=+p.vlan,sv=c.svis[v];if(!c.vlans[v]||!cSviUp(S,v)||!sv.helper||sv.helper!=='10.0.99.10')return null;return v===10?'10.10.0.100':v===20?'10.20.0.100':null};
const cHsrp=S=>{const s=(S.cfg.svis[10]||{}).stby;if(!s||s.ip!=='10.10.0.1'||!cSviUp(S,10))return 'none';return s.prio>100&&s.pre?'Active':'Standby'};
const cRoute=S=>S.cfg.routing&&cSviUp(S,10)&&cSviUp(S,20)&&cLease(S,'1/0/1')&&cLease(S,'1/0/2')&&cHsrp(S)!=='none';
function coreExec(S,line){const c=S.cfg,o=[],say=(t,k='')=>o.push([t,k]);let t=line.trim().split(/\s+/).filter(Boolean);if(!t.length)return o;let mode=S.rt.mode||'user';if(t[0]==='do'&&mode!=='user'&&mode!=='priv'){t=t.slice(1);mode='priv'}const w=t.map(x=>x.toLowerCase());const chg=()=>{c.dirty=true};
 const show=()=>{const a=w[1],b=w[2],d=w[3];
  if(ab(a,'vlan')){say('VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------');Object.entries(c.vlans).forEach(([v,n])=>say(`${v.padEnd(4)} ${n.padEnd(32)} active    ${Object.keys(CPORTS).filter(k=>c.ports[k].mode==='access'&&+c.ports[k].vlan===+v).map(k=>'Gi'+k).join(', ')}`));return}
  if(ab(a,'ip')&&ab(b,'interface')){say('Interface              IP-Address      OK? Method Status                Protocol');Object.keys(CPORTS).forEach(k=>{const p=c.ports[k];say(`GigabitEthernet${k.padEnd(8)} unassigned      YES unset  ${(p.shut?'administratively down':'up').padEnd(21)} ${p.shut?'down':'up'}`)});Object.keys(c.svis).forEach(v=>{const i=c.svis[v],up=cSviUp(S,v);say(`Vlan${v.padEnd(19)} ${(i.ip||'unassigned').padEnd(15)} YES manual ${(i.shut?'administratively down':up?'up':'down').padEnd(21)} ${up?'up':'down'}`,up?'g':'a')});return}
  if(ab(a,'interfaces')&&ab(b,'trunk')){const k='1/0/24',p=c.ports[k];if(p.mode!=='trunk'){say('(no trunk ports)','a');return}say(`Port        Mode   Encapsulation  Status    Native vlan\nGi${k}    on     802.1q         trunking  1\n\nPort        Vlans allowed on trunk\nGi${k}    ${p.allowed==='all'?'1-4094':p.allowed}`);return}
  if(ab(a,'standby')){const s=(c.svis[10]||{}).stby;if(!s){say('(no HSRP groups configured)','a');return}const st=cHsrp(S);say('Interface   Grp  Pri P State   Active          Standby         Virtual IP');say(`Vl10        ${String(s.grp).padEnd(4)} ${String(s.prio).padEnd(3)} ${s.pre?'P':' '} ${st.padEnd(7)} ${st==='Active'?'local':'10.10.0.3'}           ${st==='Active'?'10.10.0.3':'local'}       ${s.ip}`,st==='Active'?'g':'a');return}
  if(ab(a,'ip')&&ab(b,'route')){if(!c.routing){say('% IP routing is not enabled','r');return}say('Codes: C - connected, L - local');Object.keys(c.svis).forEach(v=>{if(cSviUp(S,v)){const i=c.svis[v];say(`C    ${n2ip((ip2n(i.ip)&ip2n(i.mask))>>>0)}/24 is directly connected, Vlan${v}`)}});return}
  if(ab(a,'running-config',3)){say('hostname '+c.host);Object.entries(c.vlans).forEach(([v,n])=>v!=='1'&&say(`vlan ${v}\n name ${n}`));c.routing&&say('ip routing');Object.keys(CPORTS).forEach(k=>{const p=c.ports[k];say(`interface GigabitEthernet${k}\n switchport mode ${p.mode}${p.mode==='access'?`\n switchport access vlan ${p.vlan}`:`\n switchport trunk allowed vlan ${p.allowed}`}${p.shut?'\n shutdown':''}`)});Object.entries(c.svis).forEach(([v,i])=>{say(`interface Vlan${v}${i.ip?`\n ip address ${i.ip} ${i.mask}`:''}${i.helper?`\n ip helper-address ${i.helper}`:''}${i.stby?`\n standby ${i.stby.grp} ip ${i.stby.ip}\n standby ${i.stby.grp} priority ${i.stby.prio}${i.stby.pre?`\n standby ${i.stby.grp} preempt`:''}`:''}${i.shut?'\n shutdown':''}`)});return}
  say('% Try: show vlan brief | show ip interface brief | show interfaces trunk | show standby brief | show ip route | show running-config','r')};
 if(w[0]==='?'){say({user:'enable, show, ping',priv:'configure terminal, show …, ping, write memory',conf:'hostname, vlan N, interface Gi1/0/x | vlan N, ip routing, end',vlan:'name NAME, exit',if:'switchport mode access|trunk, switchport access vlan N, switchport trunk allowed vlan 10,20, ip address A M, ip helper-address X, standby G ip X, standby G priority N, standby G preempt, shutdown, no shutdown, exit'}[mode]||'','c');return o}
 if(mode==='user'){if(ab(w[0],'enable')){S.rt.mode='priv';return o}if(ab(w[0],'show')){show();return o}say('% Type enable first','r');return o}
 if(ab(w[0],'show')){show();return o}
 if(ab(w[0],'ping')){const ip=t[1];const ok=[['10.10.0.100','1/0/1',10],['10.20.0.100','1/0/2',20]].find(x=>x[0]===ip);const r=ip==='10.0.99.10'?true:ok?!!cLease(S,ok[1]):false;say(`Sending 5, 100-byte ICMP Echos to ${ip}:`);say(r?'!!!!!':'.....',r?'g':'r');say(`Success rate is ${r?100:0} percent`);if(!r&&ok)say(`! Why: the ${CPORTS[ok[1]]} has no address (no DHCP lease) or its VLAN/SVI is down`,'a');return o}
 if(mode==='priv'){if(ab(w[0],'configure')){S.rt.mode='conf';say('Enter configuration commands, one per line.');return o}if(ab(w[0],'write')||(ab(w[0],'copy')&&ab(w[1],'running-config',3))){c.saved=JSON.stringify({...c,saved:''});say('Building configuration...\n[OK]','g');emLog(S,'%SYS-5-CONFIG_I: saved to startup-config','g');return o}say('% Invalid input detected','r');return o}
 if(ab(w[0],'end')){S.rt.mode='priv';S.rt.cur=null;return o}if(ab(w[0],'exit')){S.rt.mode=mode==='conf'?'priv':'conf';S.rt.cur=null;return o}
 if(ab(w[0],'interface')){const k=cIf(t.slice(1).join(''));if(!k){say('% Interfaces here: Gi1/0/1, Gi1/0/2, Gi1/0/24, Vlan10, Vlan20','r');return o}if(k.startsWith('vlan')){const v=k.slice(4);c.svis[v]=c.svis[v]||{ip:'',mask:'',shut:false,helper:''};chg()}S.rt.mode='if';S.rt.cur=k;return o}
 if(ab(w[0],'vlan')&&/^\d+$/.test(t[1]||'')&&mode!=='if'){const v=+t[1];if(v<1||v>4094){say('% VLAN 1-4094','r');return o}c.vlans[v]=c.vlans[v]||'VLAN'+String(v).padStart(4,'0');S.rt.mode='vlan';S.rt.cur=v;chg();emLog(S,`VLAN ${v} created`,'b');return o}
 if(mode==='vlan'&&ab(w[0],'name')){c.vlans[S.rt.cur]=t.slice(1).join('_')||c.vlans[S.rt.cur];chg();return o}
 if(mode==='conf'){if(ab(w[0],'hostname')){c.host=t[1]||c.host;chg();return o}if(ab(w[0],'ip')&&ab(w[1],'routing')){c.routing=true;chg();emLog(S,'IP routing enabled: SVIs now route between VLANs','g');return o}if(w[0]==='no'&&ab(w[1],'ip')&&ab(w[2],'routing')){c.routing=false;chg();return o}say('% Invalid input detected at "^" marker.','r');return o}
 if(mode==='if'){const k=S.rt.cur,isV=k.startsWith('vlan'),i=isV?c.svis[k.slice(4)]:c.ports[k];
  if(w[0]==='no'&&ab(w[1],'shutdown')){i.shut=false;chg();emLog(S,`%LINK-3-UPDOWN: Interface ${isV?'Vlan'+k.slice(4):'Gi'+k}, changed state to ${isV&&!cSviUp(S,k.slice(4))?'down (no active ports in this VLAN)':'up'}`,'g');return o}
  if(ab(w[0],'shutdown')){i.shut=true;chg();return o}
  if(!isV&&ab(w[0],'switchport')){if(ab(w[1],'mode')){if(!['access','trunk'].includes(w[2])){say('% switchport mode access|trunk','r');return o}i.mode=w[2];chg();return o}if(ab(w[1],'access')&&ab(w[2],'vlan')){const v=+t[3];if(!c.vlans[v])say(`% Access VLAN ${v} does not exist. Creating vlan ${v}`,'a'),c.vlans[v]='VLAN'+String(v).padStart(4,'0');i.vlan=v;chg();return o}if(ab(w[1],'trunk')&&ab(w[2],'allowed')&&ab(w[3],'vlan')){i.allowed=t.slice(4).join('').replace(/^add/,'')||'all';chg();return o}say('% switchport mode | access vlan N | trunk allowed vlan LIST','r');return o}
  if(isV&&ab(w[0],'ip')&&ab(w[1],'address')){if(ip2n(t[2]||'')===null||ip2n(t[3]||'')===null){say('% ip address A.B.C.D MASK','r');return o}i.ip=t[2];i.mask=t[3];chg();return o}
  if(isV&&ab(w[0],'ip')&&ab(w[1],'helper-address')){i.helper=t[2]||'';chg();emLog(S,`DHCP relay on Vlan${k.slice(4)} → ${i.helper}`,'b');return o}
  if(isV&&ab(w[0],'standby')){const g=+t[1];i.stby=i.stby||{grp:g,ip:'',prio:100,pre:false};i.stby.grp=g;if(ab(w[2],'ip'))i.stby.ip=t[3]||'';else if(ab(w[2],'priority'))i.stby.prio=+t[3]||100;else if(ab(w[2],'preempt'))i.stby.pre=true;else{say('% standby G ip X | priority N | preempt','r');return o}chg();const st=cHsrp(S);if(st==='Active')emLog(S,'%HSRP-5-STATECHANGE: Vlan10 Grp '+g+' state Standby -> Active','g');return o}
  say('% Invalid input detected at "^" marker.','r');return o}
 say('% Invalid input','r');return o}
const corePrompt=S=>S.cfg.host+({user:'>',priv:'#',conf:'(config)#',vlan:'(config-vlan)#',if:'(config-if)#'}[S.rt.mode||'user']);
const EMU_CORE={id:'core',name:'Core switch (Cisco CLI)',model:'NB-C9300 · IOS-XE style',art:'l3switch',ip:'10.0.99.2',ssh:true,url:S=>`<span class="sec">${ico('term')}</span> ssh admin@10.0.99.2${S.logged?' — '+S.cfg.host:''}`,
 desc:'A new Layer 3 core switch. Gi1/0/1 → staff PC, Gi1/0/2 → IP phone, Gi1/0/24 → access switch. Build VLAN 10 <b>STAFF</b> (10.10.0.0/24, this switch .2) and VLAN 20 <b>VOICE</b> (10.20.0.0/24, .2), relay DHCP to <b>10.0.99.10</b>, and share the staff gateway <b>10.10.0.1</b> with CORE-2 using HSRP.',
 series:[['VLAN 10',EC.b],['VLAN 20',EC.p],['Routed',EC.g]],
 init:()=>({host:'Switch',vlans:{1:'default'},ports:{'1/0/1':{mode:'access',vlan:1,allowed:'all',shut:false},'1/0/2':{mode:'access',vlan:1,allowed:'all',shut:false},'1/0/24':{mode:'access',vlan:1,allowed:'all',shut:false}},svis:{},routing:false,saved:''}),
 boot:['Initializing Hardware…','Loading cat9k_iosxe.17.12.03.SPA.bin','%PLATFORM-6-SUPERVISOR_ACTIVATED','%STACKMGR-6-STACK_LINK_CHANGE: Stack port 1 is UP','%SSH-5-ENABLED','Press RETURN to get started!'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#0f766e','#06302d','NB-C9300','L3 switch')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(158,30,EC.v,on&&cHsrp(S)==='Active'?'on':on&&cHsrp(S)==='Standby'?'blink':'off','HSRP')}`;
  Object.keys(CPORTS).forEach((k,i)=>{const p=S.cfg.ports[k];s+=pPort(220+i*56,24,k,'Gi'+k.split('/').pop(),{plug:true,cable:[EC.b,EC.p,'#facc15'][i],led:on&&!p.shut?'blink':'off',flow:on&&!p.shut,vc:p.mode==='trunk'?'#facc15':vcol(p.vlan)})});
  return s+`<text x="20" y="72" class="pm">${on?S.cfg.host+(cRoute(S)?' · routing':''):''}</text></svg>`},
 port(S,p){emLog(S,`Gi${p}: ${CPORTS[p]}`,'m')},
 tick(S){if(!S.booted)return [0,0,0];if(Math.random()<.15){const l=cLease(S,'1/0/1');emLog(S,l?`DHCP relay: PC-Staff got ${l}`:'PC-Staff: DHCPDISCOVER … no offer',l?'g':'a')}const r=cRoute(S);return [cLease(S,'1/0/1')?15+Math.random()*10:0,cLease(S,'1/0/2')?8+Math.random()*6:0,r?10+Math.random()*10:0]},
 pages:[{id:'cli',t:'Terminal',html(S){return termHtml(S,corePrompt(S),['NB-C9300 — authorised access only. Type ? for help in any mode.'])},act:{run(S,R,b){termRun(S,b,corePrompt(S),coreExec)}}},
  {id:'stat',t:'Network check',live:1,html(S){const l1=cLease(S,'1/0/1'),l2=cLease(S,'1/0/2'),h=cHsrp(S);return `<div class="emtiles">${tile('PC-Staff IP',l1||'none',l1?'ok':'bad')}${tile('Phone IP',l2||'none',l2?'ok':'bad')}${tile('IP routing',S.cfg.routing?'On':'Off',S.cfg.routing?'ok':'bad')}${tile('HSRP Vlan10',h,h==='Active'?'ok':h==='none'?'bad':'')}${tile('PC → phone',cRoute(S)?'Reachable':'Fails',cRoute(S)?'ok':'bad')}${tile('Saved',S.cfg.saved?'Yes':'No',S.cfg.saved?'ok':'')}</div>`}},
  {id:'ref',t:'Command help',html(){return `<pre class="emout">enable
configure terminal
 vlan 10
  name STAFF
 vlan 20
  name VOICE
 interface gi1/0/1
  switchport mode access
  switchport access vlan 10
 interface gi1/0/24
  switchport mode trunk
  switchport trunk allowed vlan 10,20
 ip routing
 interface vlan 10
  ip address 10.10.0.2 255.255.255.0
  ip helper-address 10.0.99.10
  standby 10 ip 10.10.0.1
  standby 10 priority 110
  standby 10 preempt
  no shutdown
end
write memory
show vlan brief · show ip interface brief · show interfaces trunk · show standby brief · show ip route</pre>`}}],
 tasks:[['vlans','Create VLAN 10 named STAFF and VLAN 20 named VOICE.',S=>/staff/i.test(S.cfg.vlans[10]||'')&&/voice/i.test(S.cfg.vlans[20]||'')],['access','Gi1/0/1 in access VLAN 10 and Gi1/0/2 in access VLAN 20.',S=>{const p=S.cfg.ports;return p['1/0/1'].mode==='access'&&+p['1/0/1'].vlan===10&&p['1/0/2'].mode==='access'&&+p['1/0/2'].vlan===20}],
  ['trunk','Make Gi1/0/24 a trunk allowing VLANs 10 and 20.',S=>{const p=S.cfg.ports['1/0/24'];return p.mode==='trunk'&&(p.allowed==='all'||['10','20'].every(v=>p.allowed.split(',').includes(v)))}],['svi','Bring up SVIs Vlan10 (10.10.0.2/24) and Vlan20 (10.20.0.2/24) and enable ip routing.',S=>S.cfg.routing&&cSviUp(S,10)&&cSviUp(S,20)&&S.cfg.svis[10].ip==='10.10.0.2'&&S.cfg.svis[20].ip==='10.20.0.2'],
  ['helper','Relay DHCP to 10.0.99.10 so the PC and phone get addresses.',S=>!!cLease(S,'1/0/1')&&!!cLease(S,'1/0/2')],['hsrp','Make this switch the HSRP Active gateway for 10.10.0.1 (priority > 100, preempt).',S=>cHsrp(S)==='Active'],['save','Save the configuration (write memory).',S=>!!S.cfg.saved]]};

/* ---------------- 18. CCTV / NVR ---------------- */
const CAMS=['Front door','Car park','Reception','Warehouse'];
const camRate=c=>({'4MP':{h264:8,h265:4},'1080p':{h264:4,h265:2}})[c.res][c.codec];
const camTB=c=>CAMS.length*camRate(c)*3600*24*(c.sched==='motion'?.3:1)*(+c.days)/8/1e6;
function camFeed(S,i){const c=S.cfg,t=S.up,col=['#1e3a5f','#3f3f46','#1f2937','#422006'][i],ts=c.ntp?new Date().toLocaleString('en-GB'):new Date(Date.UTC(2019,0,1,0,0,t)).toISOString().replace('T',' ').slice(0,19);
 const px=(t*13+i*60)%220-20;return `<svg viewBox="0 0 200 112" class="camfeed"><rect width="200" height="112" fill="${col}"/><rect x="0" y="70" width="200" height="42" fill="#0006"/>${i===1?'<rect x="30" y="60" width="40" height="18" rx="3" fill="#64748b"/><rect x="110" y="62" width="44" height="16" rx="3" fill="#94a3b8"/>':i===3?'<rect x="20" y="30" width="50" height="50" fill="#78350f"/><rect x="120" y="40" width="50" height="40" fill="#92400e"/>':'<rect x="80" y="20" width="40" height="60" fill="#0b1220" stroke="#475569"/>'}
  ${S.booted?`<g transform="translate(${px},62)"><circle cy="-10" r="5" fill="#fbbf24"/><rect x="-5" y="-5" width="10" height="18" rx="3" fill="#f59e0b"/></g>`:''}${c.motion&&S.booted&&px>40&&px<160?`<rect x="${px-12}" y="44" width="24" height="34" fill="none" stroke="#22e36b" stroke-width="1.5"/>`:''}
  <text x="6" y="12" class="camt">${CAMS[i]}</text><text x="6" y="106" class="camt">${S.booted?ts:'NO SIGNAL'}</text>${S.booted?`<circle class="led" cx="186" cy="9" r="4" fill="#ef4444" style="animation-duration:1s"/><text x="160" y="12" class="camt">REC</text>`:''}${!S.booted?'<rect width="200" height="112" fill="#000a"/>':''}</svg>`}
const EMU_CCTV={id:'cctv',name:'CCTV / NVR system',model:'NB-NVR8P + 4 IP cameras',art:'c-cam',ip:'10.0.50.10',
 desc:'A small business installed four IP cameras and a network video recorder (8 TB disk) with all the defaults. The insurer requires <b>30 days</b> of footage with correct timestamps, and the IT team wants the system off the internet.',
 series:[['Video in (Mb/s)',EC.v],['Disk writes',EC.c],['Internet exposure',EC.r]],
 init:()=>({nvrpw:'123456',campw:'admin',fw:'4.2.0',upnp:true,p2p:true,vlan:false,inet:true,ntp:false,res:'4MP',codec:'h264',sched:'continuous',days:'30',motion:false}),
 boot:['NB-NVR firmware 4.2.0 build 210304','HDD 1: 8 TB detected, 31% used','PoE: 4 cameras powered (27.6 W)','Starting recording service','UPnP: mapped TCP 8000, 554, 80 on the router','P2P cloud: online (device ID NB7F3A9)','Web UI on http://10.0.50.10'],
 panel(S){const on=S.booted;let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#27272a','#09090b','NB-NVR8P','NVR · 8 TB')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}${pLed(158,30,EC.r,on?'blink':'off','REC')}${pLed(186,30,EC.a,on&&(S.cfg.upnp||S.cfg.p2p)?'fast':'off','NET')}`;
  CAMS.forEach((c,i)=>s+=pPort(222+i*38,24,'c'+i,'CAM'+(i+1),{plug:true,cable:[EC.c,EC.v,EC.p,EC.a][i],led:on?'blink':'off',poe:on?'poe':null,flow:on}));return s+pPort(384,24,'lan','LAN',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})+`<text x="20" y="72" class="pm">${on?`${camTB(S.cfg).toFixed(1)} TB needed / 8 TB`:''}</text></svg>`},
 port(S,p){emLog(S,p==='lan'?'LAN: to the switch (and internet, unless isolated)':`${CAMS[+p.slice(1)]}: PoE camera, ${S.cfg.res} ${S.cfg.codec.toUpperCase()}`,'m')},
 tick(S){if(!S.booted)return [0,0,0];const c=S.cfg;if((c.upnp||c.p2p)&&Math.random()<.2)emLog(S,pick(['Shodan: NVR found at 203.0.113.40:8000 (“NB-NVR, default creds”)','Login attempt admin/12345 from 185.220.101.9 via UPnP port 8000','P2P cloud: remote viewer connected from unknown device']),'r');
  if(c.campw==='admin'&&Math.random()<.1)emLog(S,'Botnet scan: camera 10.0.50.21 answered telnet with default password (Mirai-style)','r');if(!c.ntp&&Math.random()<.08)emLog(S,'Clock drift: footage timestamps show 2019 — useless as evidence','a');
  const tb=camTB(c);if(tb>8&&Math.random()<.1)emLog(S,`Disk full in ${Math.round(8/tb*30)} days: oldest footage overwritten`,'a');return [CAMS.length*camRate(c)*(c.sched==='motion'?.5:1),camRate(c)*2,(c.upnp||c.p2p)?20:0]},
 pages:[
  {id:'live',t:'Live view',live:1,html(S){return `<div class="camgrid">${CAMS.map((c,i)=>camFeed(S,i)).join('')}</div>`}},
  {id:'sec',t:'Security',html(S){const c=S.cfg;return `<h4>Passwords</h4><div class="emform">${fI('nvr','NVR admin password','',{type:'password',ph:c.nvrpw==='123456'?'currently 123456':'changed'})}${fI('cam','Camera admin password (all 4)','',{type:'password',ph:c.campw==='admin'?'currently admin':'changed'})}</div><div class="row"><button class="btn pri" data-act="pw">Change passwords</button></div>
   <h4>Firmware</h4><p>Installed <b>${c.fw}</b>${c.fw!=='5.1.2'?' — vulnerable to CVE-2021-36260 (command injection, actively exploited)':''}</p><div class="row"><button class="btn" data-act="fw">Update to 5.1.2</button></div>
   <h4>Remote access</h4>${fT('upnp','UPnP: let the NVR open ports on the router automatically',c.upnp)}${fT('p2p','P2P cloud service (vendor relay)',c.p2p)}<div class="row"><button class="btn" data-act="remote">Apply</button></div><div class="emmsg"></div>`},
   act:{pw(S,R){const a=rv(R,'nvr'),b=rv(R,'cam');const weak=x=>x.length<10||['123456','admin','password','12345678'].includes(x);if(a&&weak(a)||b&&weak(b))return ['Use at least 10 characters and nothing common.','bad'];if(a)S.cfg.nvrpw='custom';if(b)S.cfg.campw='custom';emLog(S,'Passwords changed'+(b?' (pushed to 4 cameras over ONVIF)':''),'g');return ['Saved.','ok']},
    fw(S){S.cfg.fw='5.1.2';emLog(S,'Firmware 5.1.2 installed on NVR and cameras; rebooting cameras…','v');return ['Updated.','ok']},remote(S,R){S.cfg.upnp=rv(R,'upnp');S.cfg.p2p=rv(R,'p2p');emLog(S,`UPnP ${S.cfg.upnp?'on':'off — router port mappings removed'}, P2P ${S.cfg.p2p?'on':'off'}`,'b');return ['Applied.','ok']}}},
  {id:'net',t:'Network & time',html(S){const c=S.cfg;return `${fT('vlan','Put cameras and NVR on CCTV VLAN 50, isolated from the office LAN',c.vlan)}${fT('inet','Allow the CCTV VLAN to reach the internet',c.inet)}<p class="muted" style="font-size:13px">Remote viewing should go through the company VPN, not open ports.</p>${fT('ntp','Sync time with NTP (10.0.0.2)',c.ntp)}<div class="row"><button class="btn pri" data-act="save">Apply</button></div><div class="emmsg"></div>`},
   act:{save(S,R){Object.assign(S.cfg,{vlan:rv(R,'vlan'),inet:rv(R,'inet'),ntp:rv(R,'ntp')});emLog(S,`Network: VLAN 50 ${S.cfg.vlan?'isolated':'off'}, internet ${S.cfg.inet?'allowed':'blocked'}, NTP ${S.cfg.ntp?'synced':'off'}`,'b');return ['Applied.','ok']}}},
  {id:'rec',t:'Recording',html(S){const c=S.cfg,tb=camTB(c);return `<div class="emform">${fS('res','Resolution',c.res,['4MP','1080p'])}${fS('codec','Codec',c.codec,[['h264','H.264'],['h265','H.265 (half the size)']])}${fS('sched','Recording',c.sched,[['continuous','Continuous 24/7'],['motion','Motion only (~30% of the time)']])}${fI('days','Retention (days)',c.days)}</div>${fT('motion','Smart motion detection (person/vehicle)',c.motion)}
   <div class="emnote ${tb<=8?'ok':'bad'}">${ico(tb<=8?'check':'info')} Needs <b>${tb.toFixed(1)} TB</b> for ${c.days} days at ${CAMS.length} × ${camRate(c)} Mb/s${c.sched==='motion'?' × 30%':''}. Disk: 8 TB.</div><div class="row"><button class="btn pri" data-act="save">Save</button></div><div class="emmsg"></div>`},
   act:{save(S,R){Object.assign(S.cfg,{res:rv(R,'res'),codec:rv(R,'codec'),sched:rv(R,'sched'),days:String(Math.max(1,+rv(R,'days')||30)),motion:rv(R,'motion')});const tb=camTB(S.cfg);emLog(S,`Recording: ${S.cfg.res} ${S.cfg.codec}, ${S.cfg.sched}, ${S.cfg.days} days → ${tb.toFixed(1)} TB`,tb<=8?'g':'a');return [tb<=8?'Fits on the disk.':'Does not fit: older footage will be overwritten early.',tb<=8?'ok':'bad']}}}],
 tasks:[['pw','Change the default passwords on the NVR and all cameras.',S=>S.cfg.nvrpw!=='123456'&&S.cfg.campw!=='admin'],['fw','Install the firmware security update.',S=>S.cfg.fw==='5.1.2'],['upnp','Turn off UPnP and the P2P cloud service.',S=>!S.cfg.upnp&&!S.cfg.p2p],
  ['vlan','Isolate the cameras on their own VLAN with no internet access.',S=>S.cfg.vlan&&!S.cfg.inet],['ntp','Sync time with NTP so timestamps are valid evidence.',S=>S.cfg.ntp],['ret','Keep 30 days of footage within the 8 TB disk.',S=>+S.cfg.days>=30&&camTB(S.cfg)<=8]]};

/* ---------------- 19. Wi-Fi site survey ---------------- */
const SVW=[[10,10,390,10,'c'],[390,10,390,250,'c'],[390,250,10,250,'c'],[10,250,10,10,'c'],[150,10,150,110,'d'],[150,150,150,250,'d'],[150,110,260,110,'d'],[290,110,390,110,'d'],[260,110,260,250,'g'],[10,140,110,140,'d'],[260,180,390,180,'m']];
const SVLOSS={c:14,d:4,g:2,m:20};
const SVD=[[70,60,'Office A'],[70,200,'Office B'],[210,50,'Open plan'],[340,50,'Meeting'],[200,200,'Kitchen'],[330,140,'Reception'],[330,220,'Server room']];
const SVOUT=[[200,275,'Car park'],[425,130,'Street']];
const segX=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)!==o(a,b,d)&&o(c,d,a)!==o(c,d,b)};
function svRssi(S,ap,x,y){const pw={low:12,medium:17,high:22}[ap.pw];const dm=Math.max(1,Math.hypot(ap.x-x,ap.y-y)/8);let l=pw-(40+28*Math.log10(dm));SVW.forEach(w=>{if(segX([ap.x,ap.y],[x,y],[w[0],w[1]],[w[2],w[3]]))l-=SVLOSS[w[4]]});return l}
const svBest=(S,x,y)=>S.cfg.aps.reduce((b,a)=>Math.max(b,svRssi(S,a,x,y)),-120);
function svConf(S){const A=S.cfg.aps,C=[];A.forEach((a,i)=>A.forEach((b,j)=>{if(j>i&&a.ch===b.ch&&svRssi(S,a,b.x,b.y)>-82)C.push([a.n,b.n])}));return C}
function svMap(S){const W=400,H=260,G=10;let h='';const col=r=>r>=-60?'#22c55e':r>=-67?'#84cc16':r>=-72?'#eab308':r>=-80?'#f97316':'#ef4444';
 if(S.cfg.aps.length)for(let x=0;x<W+40;x+=G)for(let y=0;y<H+30;y+=G){const r=svBest(S,x+G/2,y+G/2);if(r>-90)h+=`<rect x="${x}" y="${y}" width="${G}" height="${G}" fill="${col(r)}" opacity="${r>-80?.42:.25}"/>`}
 const wl=SVW.map(w=>`<line pointer-events="none" x1="${w[0]}" y1="${w[1]}" x2="${w[2]}" y2="${w[3]}" stroke="${{c:'#334155',d:'#64748b',g:'#7dd3fc',m:'#9ca3af'}[w[4]]}" stroke-width="${w[4]==='c'?5:w[4]==='m'?4:3}"${w[4]==='g'?' stroke-dasharray="6 3"':''}/>`).join('');
 const desks=SVD.map(([x,y,n])=>{const r=svBest(S,x,y);return `<g pointer-events="none"><rect x="${x-7}" y="${y-5}" width="14" height="10" rx="2" fill="${r>=-67?'#16a34a':'#dc2626'}" stroke="#fff"/><text x="${x}" y="${y+17}" class="svl">${n} ${S.cfg.aps.length?Math.round(r):''}</text></g>`}).join('');
 const outs=SVOUT.map(([x,y,n])=>{const r=svBest(S,x,y);return `<text pointer-events="none" x="${x}" y="${y}" class="svl" fill="${r>-75?'#dc2626':'#64748b'}">${n} ${S.cfg.aps.length?Math.round(r)+' dBm':''}</text>`}).join('');
 const aps=S.cfg.aps.map((a,i)=>`<g class="svap${S.rt.sel===i?' sel':''}" data-act="pick" data-i="${i}"><circle cx="${a.x}" cy="${a.y}" r="11" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="${a.x}" y="${a.y+3}" class="svl" fill="#fff" style="font-weight:700">${i+1}</text><text x="${a.x}" y="${a.y-15}" class="svl">ch ${a.ch}</text></g>`).join('');
 return `<svg class="svmap" viewBox="0 0 440 290" role="img" aria-label="Floor plan heatmap"><rect x="0" y="0" width="440" height="290" fill="#f1f5f9" data-act="map"/><rect x="10" y="10" width="380" height="240" fill="#fff" data-act="map"/><g data-act="map">${h}</g>${wl}${desks}${outs}<rect x="262" y="182" width="126" height="66" fill="#9ca3af33" pointer-events="none"/>${aps}</svg>`}
const EMU_SURVEY={id:'survey',name:'Wi-Fi site survey planner',model:'NB-Survey (predictive)',art:'c-tester',ip:'survey.local',url:()=>`<span class="sec">${ico('ap')}</span> Predictive Wi-Fi survey — Floor 1`,
 desc:'Plan the Wi-Fi for a single-floor office. Tap the floor plan to place APs, then pick channels and power. Walls cost signal: <b>concrete −14 dB</b> (outer walls), drywall −4 dB, glass −2 dB, and the server room’s <b>metal racks −20 dB</b>. Voice needs <b>−67 dBm</b> at every desk.',
 series:[['Desks covered',EC.g],['Channel conflicts',EC.r],['Leakage',EC.a]],
 init:()=>({aps:[{n:'AP1',x:60,y:40,ch:'6',pw:'high'}]}),
 boot:['Loading floor plan “Floor 1.pdf” (scale 8 px = 1 m)','Wall materials: concrete, drywall, glass, metal','Propagation model: log-distance + wall loss','Ready: tap the map to add access points'],
 panel(S){const on=S.booted,cov=SVD.filter(([x,y])=>svBest(S,x,y)>=-67).length;return `<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#ca8a04','#713f12','NB-Survey','planning kit')}${pLed(140,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}<text x="180" y="34" class="pb" style="font-size:12px">${on?`${cov}/${SVD.length} desks covered · ${S.cfg.aps.length} APs · ${svConf(S).length} conflicts`:''}</text></svg>`},
 port(){},
 tick(S){if(!S.booted)return [0,0,0];const cov=SVD.filter(([x,y])=>svBest(S,x,y)>=-67).length;return [cov*10,svConf(S).length*20,SVOUT.filter(([x,y])=>svBest(S,x,y)>-75).length*20]},
 pages:[{id:'plan',t:'Floor plan',html(S){const A=S.cfg.aps,sel=S.rt.sel;const cov=SVD.filter(([x,y])=>svBest(S,x,y)>=-67).length,cf=svConf(S);
   return `<p class="muted" style="font-size:13px">${S.rt.moving!=null?`<b>Tap the map to move AP${S.rt.moving+1}.</b>`:'Tap the map to add an AP (max 6). Tap an AP to select it.'}</p>${svMap(S)}
   <div class="svleg"><span style="--c:#22c55e">≥ −60</span><span style="--c:#84cc16">−67</span><span style="--c:#eab308">−72</span><span style="--c:#f97316">−80</span><span style="--c:#ef4444">weaker</span></div>
   <div class="emtiles">${tile('Desks ≥ −67 dBm',cov+' / '+SVD.length,cov===SVD.length?'ok':'bad')}${tile('APs',A.length,A.length<=4?'ok':'bad')}${tile('Co-channel conflicts',cf.length,cf.length?'bad':'ok')}${tile('Leaks outside',SVOUT.filter(([x,y])=>svBest(S,x,y)>-75).length,SVOUT.some(([x,y])=>svBest(S,x,y)>-75)?'bad':'ok')}</div>
   ${cf.length?`<p class="emnote bad">${ico('info')} Same channel and can hear each other: ${cf.map(c=>c.join(' ↔ ')).join(', ')}.</p>`:''}
   ${sel!=null&&A[sel]?`<h4>AP${sel+1}</h4><div class="row"><label class="emck">Channel <select class="inp sm" data-act="set" data-f="ch">${['1','6','11','36','44','149'].map(c=>`<option${c===A[sel].ch?' selected':''}>${c}</option>`).join('')}</select></label><label class="emck">Power <select class="inp sm" data-act="set" data-f="pw">${['low','medium','high'].map(c=>`<option${c===A[sel].pw?' selected':''}>${c}</option>`).join('')}</select></label><button class="btn sm" data-act="move">Move</button><button class="btn sm" data-act="del">${ico('trash')}Remove</button></div>`:''}`},
  act:{map(S,R,b,e){const svg=R.querySelector('.svmap');if(!svg||!e)return;const r=svg.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*440),y=Math.round((e.clientY-r.top)/r.height*290);if(x<14||x>386||y<14||y>246){S.rt.sel=null;return}
    if(S.rt.moving!=null){const a=S.cfg.aps[S.rt.moving];a.x=x;a.y=y;emLog(S,`${a.n} moved to (${x},${y})`,'b');S.rt.moving=null;return}if(S.cfg.aps.length>=6)return;const n='AP'+(S.cfg.aps.length+1);S.cfg.aps.push({n,x,y,ch:['1','6','11'][S.cfg.aps.length%3],pw:'medium'});S.rt.sel=S.cfg.aps.length-1;emLog(S,`${n} placed`,'g')},
   pick(S,R,b){S.rt.sel=+b.dataset.i;S.rt.moving=null},set(S,R,b){const a=S.cfg.aps[S.rt.sel];a[b.dataset.f]=b.value;emLog(S,`${a.n}: ${b.dataset.f==='ch'?'channel':'power'} ${b.value}`,'v')},move(S){S.rt.moving=S.rt.sel},del(S){S.cfg.aps.splice(S.rt.sel,1);S.cfg.aps.forEach((a,i)=>a.n='AP'+(i+1));S.rt.sel=null}}}],
 tasks:[['cover','Every desk gets −67 dBm or better (voice grade).',S=>SVD.every(([x,y])=>svBest(S,x,y)>=-67)],['count','Do it with 4 APs or fewer.',S=>S.cfg.aps.length<=4&&SVD.every(([x,y])=>svBest(S,x,y)>=-67)],['chan','No two APs that can hear each other share a channel.',S=>S.cfg.aps.length>1&&!svConf(S).length],['leak','Keep the car park and street below −75 dBm.',S=>S.cfg.aps.length>0&&SVOUT.every(([x,y])=>svBest(S,x,y)<=-75)]]};

/* ---------------- 20. Docker host (shell) ---------------- */
const DIMG={'postgres:16':{port:5432},'nbapp/api:1.4':{port:8080},'nginx:1.27':{port:80},'busybox':{},'alpine':{}};
function dkState(S){const C=S.cfg.ctr,byNet=n=>C.filter(c=>c.net===n&&c.up!==false);C.forEach(c=>{c.st='Up';c.log='';const peers=n=>byNet(c.net).some(x=>x.name===n&&x.st!=='Exited');
 if(c.img==='nbapp/api:1.4'){if(c.net==='bridge'||!peers('db')){c.st='Exited (1)';c.log='Error: getaddrinfo ENOTFOUND db\n    at GetAddrInfoReqWrap.onlookupall (node:dns:120:26)'+(c.net==='bridge'?'\n(hint: the default bridge network has no DNS between containers)':'')}else c.log='Connected to postgres at db:5432\nAPI listening on :8080'}
 if(c.img==='postgres:16')c.log='database system is ready to accept connections';
 if(c.img==='nginx:1.27'){const api=c.net!=='bridge'&&C.find(x=>x.name==='api'&&x.net===c.net&&x.st==='Up');if(!api){c.st='Exited (1)';c.log='nginx: [emerg] host not found in upstream "api:8080" in /etc/nginx/conf.d/default.conf:3'}else c.log='start worker processes\n172.18.0.1 - - "GET / HTTP/1.1" 200'}});
 // second pass so web sees api state
 C.forEach(c=>{if(c.img==='nginx:1.27'){const api=c.net!=='bridge'&&C.find(x=>x.name==='api'&&x.net===c.net&&x.st==='Up');c.st=api?'Up':'Exited (1)'}});return C}
const dkIp=(S,c)=>{const nets=['bridge',...S.cfg.nets];const i=S.cfg.ctr.filter(x=>x.net===c.net).indexOf(c);return `172.${17+nets.indexOf(c.net)}.0.${i+2}`};
function dkExec(S,line){const c=S.cfg,o=[],say=(t,k='')=>o.push([t,k]);let w=line.split(/\s+/).filter(Boolean);if(w[0]==='sudo')w=w.slice(1);const C=dkState(S);
 if(w[0]==='help'){say('docker ps [-a] · docker images · docker logs NAME · docker network ls|create NAME|inspect NAME · docker run -d --name N --network NET [-p HOST:CTR] IMAGE · docker rm -f NAME · docker exec NAME ping|curl HOST · curl http://localhost[:PORT] · ip a · iptables -t nat -L DOCKER','c');return o}
 if(w[0]==='docker'){const sub=w[1];
  if(sub==='ps'){const all=w.includes('-a');say('CONTAINER ID   IMAGE            STATUS          PORTS                    NAMES');C.filter(x=>all||x.st==='Up').forEach((x,i)=>say(`${(3e11+i*7919).toString(16).slice(0,12)}   ${x.img.padEnd(16)} ${(x.st==='Up'?'Up 2 minutes':x.st+' 1 min ago').padEnd(15)} ${(x.ports.map(p=>`0.0.0.0:${p.h}->${p.c}/tcp`).join(', ')||'').padEnd(24)} ${x.name}`,x.st==='Up'?'':'r'));return o}
  if(sub==='images'){say('REPOSITORY     TAG    SIZE');Object.keys(DIMG).forEach(k=>{const [r,t='latest']=k.split(':');say(`${r.padEnd(14)} ${t.padEnd(6)} ${Math.round(20+Math.random()*400)}MB`)});return o}
  if(sub==='logs'){const x=C.find(y=>y.name===w[2]);if(!x){say(`Error: No such container: ${w[2]}`,'r');return o}x.log.split('\n').forEach(l=>say(l,x.st==='Up'?'':'r'));return o}
  if(sub==='network'){if(w[2]==='ls'){say('NETWORK ID     NAME      DRIVER    SCOPE');['bridge','host','none',...c.nets].forEach((n,i)=>say(`${(9e11+i*104729).toString(16).slice(0,12)}   ${n.padEnd(9)} ${n==='host'?'host':n==='none'?'null':'bridge'}    local`));return o}
   if(w[2]==='create'){const n=w[3];if(!n){say('"docker network create" requires exactly 1 argument.','r');return o}if(['bridge','host','none',...c.nets].includes(n)){say(`Error response from daemon: network with name ${n} already exists`,'r');return o}c.nets.push(n);say((Math.random()*1e16).toString(16).padEnd(64,'a').slice(0,64));emLog(S,`network ${n} created (172.${17+c.nets.length}.0.0/16, embedded DNS)`,'g');return o}
   if(w[2]==='inspect'){const n=w[3];if(!['bridge',...c.nets].includes(n)){say(`Error: No such network: ${n}`,'r');return o}say(`[{"Name":"${n}","Subnet":"172.${17+['bridge',...c.nets].indexOf(n)}.0.0/16","Containers":{${C.filter(x=>x.net===n).map(x=>`"${x.name}":"${dkIp(S,x)}"`).join(',')}}}]`);return o}
   say('Usage: docker network ls|create|inspect','r');return o}
  if(sub==='rm'){const names=w.slice(2).filter(x=>!x.startsWith('-'));names.forEach(n=>{const i=c.ctr.findIndex(x=>x.name===n);if(i<0){say(`Error: No such container: ${n}`,'r');return}const x=dkState(S)[i];if(x.st==='Up'&&!w.includes('-f')){say(`Error: You cannot remove a running container ${n}. Stop it first or use -f`,'r');return}c.ctr.splice(i,1);say(n);emLog(S,`container ${n} removed`,'a')});return o}
  if(sub==='run'){let name='',net='bridge',ports=[],img='';for(let i=2;i<w.length;i++){const a=w[i];if(a==='-d'||a==='-it'||a==='--rm')continue;if(a==='--name'){name=w[++i];continue}if(a.startsWith('--name=')){name=a.slice(7);continue}if(a==='--network'||a==='--net'){net=w[++i];continue}if(a.startsWith('--network=')){net=a.slice(10);continue}if(a==='-p'||a==='--publish'){const m=/^(\d+):(\d+)$/.exec(w[++i]||'');if(!m){say('invalid publish spec','r');return o}ports.push({h:+m[1],c:+m[2]});continue}if(a==='-e'||a==='--restart'||a==='-v'){i++;continue}if(!img){img=a;break}}
   if(!img){say('"docker run" requires at least 1 argument.','r');return o}if(!DIMG[img]){say(`Unable to find image '${img}' locally\ndocker: Error response from daemon: pull access denied for ${img.split(':')[0]}, repository does not exist`,'r');return o}
   if(!['bridge',...c.nets].includes(net)){say(`docker: Error response from daemon: network ${net} not found.`,'r');return o}name=name||img.split(/[/:]/)[img.includes('/')?1:0]+'_'+(c.ctr.length+1);
   if(c.ctr.some(x=>x.name===name)){say(`docker: Error response from daemon: Conflict. The container name "/${name}" is already in use. Remove it first (docker rm -f ${name}).`,'r');return o}
   const busy=ports.find(p=>c.ctr.some(x=>x.ports.some(q=>q.h===p.h)));if(busy){say(`docker: Error response from daemon: driver failed programming external connectivity: Bind for 0.0.0.0:${busy.h} failed: port is already allocated.`,'r');return o}
   c.ctr.push({name,img,net,ports});const x=dkState(S).find(y=>y.name===name);say((Math.random()*1e16).toString(16).padEnd(64,'b').slice(0,64));emLog(S,`${name} (${img}) started on ${net}${ports.length?' · published '+ports.map(p=>p.h+'→'+p.c).join(','):''} → ${x.st}`,x.st==='Up'?'g':'r');if(x.st!=='Up')say(`(container exited — check: docker logs ${name})`,'a');return o}
  if(sub==='exec'){const x=C.find(y=>y.name===w[2]);if(!x){say(`Error: No such container: ${w[2]}`,'r');return o}if(x.st!=='Up'){say(`Error response from daemon: container ${w[2]} is not running`,'r');return o}const cmd=w[3],tg=(w[4]||'').replace(/^https?:\/\//,'').split(/[:/]/)[0];const peer=C.find(y=>y.name===tg);
   if(cmd==='ping'||cmd==='curl'||cmd==='nslookup'){if(!peer||x.net==='bridge'||peer.net!==x.net){say(cmd==='curl'?`curl: (6) Could not resolve host: ${tg}`:`ping: bad address '${tg}'`,'r');if(peer&&peer.net!==x.net)say(`(${tg} is on network ${peer.net}, ${w[2]} is on ${x.net})`,'a');return o}say(cmd==='curl'?(peer.st==='Up'?'HTTP/1.1 200 OK':'curl: (7) Failed to connect'):`PING ${tg} (${dkIp(S,peer)}): 56 data bytes\n64 bytes from ${dkIp(S,peer)}: seq=0 ttl=64 time=0.09 ms`,'g');return o}
   say('This lab supports: docker exec NAME ping|curl|nslookup HOST','a');return o}
  say(`docker: '${sub}' is not supported in this lab. Type help.`,'r');return o}
 if(w[0]==='curl'){const m=/localhost(?::(\d+))?/.exec(w.slice(1).join(' '));if(!m){say('This lab: curl http://localhost[:PORT]','a');return o}const port=+(m[1]||80),x=C.find(y=>y.ports.some(p=>p.h===port));if(!x){say(`curl: (7) Failed to connect to localhost port ${port}: Connection refused`,'r');return o}if(x.st!=='Up'){say(`curl: (56) Recv failure: Connection reset by peer (${x.name} is not running)`,'r');return o}
  if(x.img==='nginx:1.27'){c.curled=true;say('HTTP/1.1 200 OK\nServer: nginx/1.27.2\n\n<h1>NB Shop</h1> — products loaded from api → db ✔','g');emLog(S,'curl localhost → 200 OK through nginx → api → db','g');return o}if(x.img==='postgres:16'){say('curl: (52) Empty reply from server (that is the database, exposed on the host!)','a');return o}say('HTTP/1.1 200 OK','g');return o}
 if(w[0]==='ip'&&/^a/.test(w[1]||'')){say('1: lo: inet 127.0.0.1/8\n2: eth0: inet 10.0.0.70/24\n3: docker0: inet 172.17.0.1/16');c.nets.forEach((n,i)=>say(`${4+i}: br-${(n+'a1b2c3d4e5').slice(0,12)}: inet 172.${18+i}.0.1/16   (${n})`));return o}
 if(w[0]==='iptables'){say('Chain DOCKER (2 references)\ntarget  prot  source     destination');C.forEach(x=>x.ports.forEach(p=>say(`DNAT    tcp   anywhere   anywhere   tcp dpt:${p.h} to:${dkIp(S,x)}:${p.c}`,p.c===5432?'a':'')));return o}
 if(w[0]==='exit'){S.logged=false;return o}say(`${w[0]}: command not found — type help`,'r');return o}
const EMU_DOCKER={id:'docker',name:'Docker host (shell)',model:'docker01 · Docker 27',art:'c-k8s',ip:'10.0.0.70',ssh:true,url:S=>`<span class="sec">${ico('term')}</span> ssh admin@10.0.0.70${S.logged?' — docker01':''}`,
 desc:'Deploy the NB Shop: <b>web</b> (nginx:1.27, proxies to api:8080) → <b>api</b> (nbapp/api:1.4, needs a database called <b>db</b>) → <b>db</b> (postgres:16). A colleague started it on the default bridge network and it is broken. Containers find each other by name only on a <b>user-defined network</b>. Type <code>help</code>.',
 series:[['Containers up',EC.g],['HTTP req/s',EC.b],['Exposed ports',EC.r]],
 init:()=>({nets:[],ctr:[{name:'db',img:'postgres:16',net:'bridge',ports:[{h:5432,c:5432}]},{name:'api',img:'nbapp/api:1.4',net:'bridge',ports:[]}],curled:false}),
 boot:['Ubuntu 24.04 · Docker Engine 27.3.1','containerd: running','dockerd: API listen on /run/docker.sock','Restoring containers: db, api','api exited with code 1'],
 panel(S){const on=S.booted,C=on?dkState(S):[];let s=`<svg viewBox="0 0 440 150" class="empanel">${pBody(440,82,'#1d4ed8','#0b1a40','docker01','container host')}${pLed(130,30,EC.g,S.power?(on?'on':'blink'):'off','PWR')}`;
  ['db','api','web'].forEach((n,i)=>{const x=C.find(y=>y.name===n);s+=pLed(170+i*36,30,!x?'#64748b':x.st==='Up'?EC.g:EC.r,!on||!x?'off':x.st==='Up'?'blink':'on',n.toUpperCase())});
  return s+pPort(330,24,'eth0','eth0',{plug:true,cable:EC.b,led:on?'blink':'off',flow:on})+`<text x="20" y="72" class="pm">${on?C.filter(x=>x.st==='Up').length+' running · '+C.length+' total':''}</text></svg>`},
 port(S){emLog(S,'eth0: 10.0.0.70/24','m')},
 tick(S){if(!S.booted)return [0,0,0];const C=dkState(S);if(C.some(x=>x.ports.some(p=>p.c===5432))&&Math.random()<.2)emLog(S,'Scanner 45.155.205.33 → host:5432: FATAL password authentication failed for user "postgres"','r');return [C.filter(x=>x.st==='Up').length*10,C.some(x=>x.img==='nginx:1.27'&&x.st==='Up')?20+Math.random()*20:0,C.reduce((a,x)=>a+x.ports.length,0)*10]},
 pages:[{id:'cli',t:'Terminal',html(S){return termHtml(S,'admin@docker01:~$',['Welcome to docker01. Type help for the supported commands.'])},act:{run(S,R,b){termRun(S,b,'admin@docker01:~$',dkExec)}}},
  {id:'ctr',t:'Containers',live:1,html(S){const C=dkState(S);return `<table class="emtab"><thead><tr><th>Name</th><th>Image</th><th>Network</th><th>IP</th><th>Ports</th><th>Status</th></tr></thead><tbody>${C.map(x=>`<tr class="${x.st==='Up'?'':'bad'}"><td><b>${x.name}</b></td><td class="mono">${x.img}</td><td>${x.net}</td><td class="mono">${dkIp(S,x)}</td><td class="mono">${x.ports.map(p=>p.h+'→'+p.c).join(', ')||'—'}</td><td>${badge(x.st,x.st==='Up'?'ok':'bad')}</td></tr>`).join('')||'<tr><td colspan="6" class="muted">No containers.</td></tr>'}</tbody></table><p class="muted" style="font-size:13px">Networks: bridge (default, no name resolution)${S.cfg.nets.map(n=>', '+n).join('')}</p>`}}],
 tasks:[['net','Create a user-defined network called appnet.',S=>S.cfg.nets.includes('appnet')],['db','Run db (postgres:16) on appnet.',S=>dkState(S).some(x=>x.name==='db'&&x.net==='appnet'&&x.st==='Up')],['api','Run api on appnet so it finds the database by name.',S=>dkState(S).some(x=>x.name==='api'&&x.net==='appnet'&&x.st==='Up')],
  ['web','Run web (nginx:1.27) on appnet, publishing port 80.',S=>dkState(S).some(x=>x.img==='nginx:1.27'&&x.net==='appnet'&&x.st==='Up'&&x.ports.some(p=>p.h===80&&p.c===80))],['curl','curl http://localhost returns the shop page.',S=>S.cfg.curled],['secure','Do not publish the database port on the host.',S=>S.cfg.ctr.length>0&&!S.cfg.ctr.some(x=>x.ports.some(p=>p.c===5432))&&dkState(S).some(x=>x.name==='db'&&x.st==='Up')]]};

/* ---------------- engine ---------------- */
const EMU={rtr:EMU_RTR,sw:EMU_SW,fw:EMU_FW,srv:EMU_SRV,wlc:EMU_WLC,vpn:EMU_VPN,lb:EMU_LB,rcli:EMU_RCLI,vpc:EMU_VPC,pbx:EMU_PBX,nas:EMU_NAS,nms:EMU_NMS,ids:EMU_IDS,swg:EMU_SWG,lnx:EMU_LNX,pc:EMU_PC,core:EMU_CORE,cctv:EMU_CCTV,survey:EMU_SURVEY,docker:EMU_DOCKER};const EMK=Object.keys(EMU);
let emId='rtr',emTimer=0,emBootTok=0;const EMS={};
function emSt(id){if(!EMS[id]){const D=EMU[id],saved=store.get('emu_'+id,null);EMS[id]={id,power:false,booted:false,logged:false,page:D.pages[0].id,cfg:saved?{...D.init(),...saved}:D.init(),log:[],up:0,cpu:3,tx:Array(48).fill(null).map(()=>[0,0,0]),rt:{}};if(id==='fw')EMS[id].cfg.rules.forEach(r=>{if(!r.id)r.id=fwUid++;fwUid=Math.max(fwUid,r.id+1)})}return EMS[id]}
const emSave=S=>store.set('emu_'+S.id,S.cfg);
function emLog(S,t,c=''){S.log.push({t:S.booted||S.power?`[${String(Math.floor(S.up/60)).padStart(2,'0')}:${String(S.up%60).padStart(2,'0')}]`:'',x:t,c});if(S.log.length>150)S.log.shift();if(S.id===emId&&NB.curView()==='emulators'){const L=$('#emLog');if(L){L.insertAdjacentHTML('beforeend',`<div class="${c}"><span>${S.log.at(-1).t}</span> ${esc(t)}</div>`);while(L.children.length>150)L.firstChild.remove();L.scrollTop=L.scrollHeight}}}
async function emBoot(S){const D=EMU[S.id],tok=++emBootTok;S.bootTok=tok;S.power=true;S.booted=false;S.logged=false;S.up=0;S.rt={};emLog(S,'Power on','y');emDraw();
 for(const l of D.boot){await sleep(RM?60:360);if(!S.power||S.bootTok!==tok)return;emLog(S,l,'m');S.up++;if(S.id===emId)emPanelDraw()}
 S.booted=true;emLog(S,`${D.model} ready. Browse to ${D.http?'http':'https'}://${D.ip}`,'g');if(S.id==='rtr'&&S.cfg.wanPlug)rConnect(S);emDraw()}
function emReboot(S){S.bootTok=0;S.power=false;S.booted=false;S.logged=false;emLog(S,'System going down for reboot…','a');emDraw();setTimeout(()=>emBoot(S),RM?100:900)}
function emPower(){const S=emSt(emId);if(S.power){S.bootTok=0;S.power=false;S.booted=false;S.logged=false;emLog(S,'Power off','r');emDraw()}else emBoot(S)}
function emTasks(S){const D=EMU[S.id];prog.emu=prog.emu||{};let ch=false;const rows=D.tasks.map(([k,t,f])=>{let ok=false;try{ok=!!f(S)}catch(e){}const key=S.id+':'+k;if(ok&&!prog.emu[key]){prog.emu[key]=1;ch=true;emLog(S,'Task complete: '+t,'y')}return [k,t,ok,!!prog.emu[key]]});if(ch)refresh();return rows}
function emTaskDraw(){const S=emSt(emId),rows=emTasks(S),n=rows.filter(r=>r[2]).length;$('#emTasks').innerHTML=rows.map(([k,t,ok,ever])=>`<li class="${ok?'ok':ever?'was':''}"><span class="emck2">${ok?ico('check'):''}</span>${t}</li>`).join('');$('#emTaskN').textContent=`${n} / ${rows.length}`;
 $$('#emTabs [data-em]').forEach(b=>{const id=b.dataset.em,D=EMU[id],m=D.tasks.filter(([k])=>prog.emu&&prog.emu[id+':'+k]).length;b.querySelector('small').textContent=`${m}/${D.tasks.length}`})}
function emPanelDraw(){const S=emSt(emId),D=EMU[emId];$('#emPanel').innerHTML=D.panel(S);$('#emSel').innerHTML=D.sel?D.sel(S):'';
 $('#emPow').classList.toggle('on',S.power);$('#emPow').setAttribute('aria-pressed',S.power);
 $('#emStat').innerHTML=S.power?`<span>Uptime <b>${Math.floor(S.up/60)}m ${S.up%60}s</b></span><span>CPU <b>${Math.round(S.cpu)}%</b><i class="emcpu"><i style="width:${Math.min(100,S.cpu)}%;background:${S.cpu>80?EC.r:S.cpu>50?EC.a:EC.g}"></i></i></span><span>Temp <b>${(38+S.cpu*.25).toFixed(0)}°C</b></span>`:'<span class="muted">Powered off. Press the power button.</span>'}
function emSpark(){const S=emSt(emId),D=EMU[emId],W=300,H=80,max=Math.max(20,...S.tx.flat());const pts=k=>S.tx.map((v,i)=>`${(i/(S.tx.length-1)*W).toFixed(1)},${(H-4-(v[k]/max)*(H-10)).toFixed(1)}`).join(' ');
 $('#emSpark').innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Traffic graph">${[.25,.5,.75].map(f=>`<line x1="0" x2="${W}" y1="${H*f}" y2="${H*f}" class="emgrid"/>`).join('')}${D.series.map(([n,c],k)=>`<polyline points="0,${H} ${pts(k)} ${W},${H}" fill="${c}" fill-opacity=".08" stroke="none"/><polyline points="${pts(k)}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;
 $('#emLegend').innerHTML=D.series.map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}
function emUI(force){const S=emSt(emId),D=EMU[emId],U=$('#emUI'),proto=D.http?'http':'https';
 $('#emUrl').innerHTML=D.url?D.url(S):D.ssh?`<span class="sec">${ico('term')}</span> ssh admin@${D.ip}${S.logged?' — '+S.cfg.host:''}`:`<span class="${D.http?'insec':'sec'}">${ico(D.http?'info':'lock')}${D.http?'Not secure':''}</span> ${proto}://${D.ip}/${S.logged?S.page:'login'}`;
 if(!S.power){U.innerHTML=`<div class="emblank">${ico('globe')}<h3>This site can’t be reached</h3><p>${D.ip} took too long to respond.<br>ERR_CONNECTION_TIMED_OUT — the device is switched off.</p></div>`;return}
 if(!S.booted){U.innerHTML=`<div class="emblank"><div class="emspin"></div><h3>Connecting…</h3><p>The device is still booting. Watch the console.</p></div>`;return}
 if(!S.logged){U.innerHTML=`<form class="emlogin" autocomplete="off"><div class="emlogo">${window.NBArt?NBArt.svg(D.art,{still:true}):''}</div><h3>${D.model}</h3><p class="muted">${D.loginText||(D.ssh?'SSH: admin@'+D.ip+' password:':'Sign in to the admin console')}</p>${fI('u','Username','')}${fI('p','Password','',{type:'password'})}<button class="btn pri" type="submit">Log in</button><p class="emmsg"></p><p class="muted" style="font-size:12px">Label on the bottom of the device: default login <b>admin / admin</b></p></form>`;
  U.querySelector('form').onsubmit=e=>{e.preventDefault();const u=rv(U,'u'),p=rv(U,'p');const pw=S.cfg.admin||'admin';if(u==='admin'&&p===pw){S.logged=true;emLog(S,`Web login: admin from 10.0.0.50`,'g');emUI()}else{emLog(S,`Web login FAILED for “${u}”`,'r');const m=U.querySelector('.emmsg');m.className='emmsg bad';m.textContent='Invalid username or password.'}};return}
 const P=D.pages.find(p=>p.id===S.page)||D.pages[0];
 if(!force&&U.querySelector('.emnav')&&U.dataset.page===P.id&&U.dataset.dev===emId){const b=U.querySelector('.empg');b.innerHTML=P.html(S);return}
 const fin=()=>{const o=U.querySelector('.emtermo');if(o)o.scrollTop=o.scrollHeight};setTimeout(fin)
 U.dataset.page=P.id;U.dataset.dev=emId;
 U.innerHTML=`<nav class="emnav">${D.pages.map(p=>`<button class="${p.id===P.id?'on':''}" data-pg="${p.id}">${p.t}</button>`).join('')}<button data-pg="logout" class="out">Log out</button></nav><div class="empg">${P.html(S)}</div>`}
function emAct(e){const S=emSt(emId),D=EMU[emId],U=$('#emUI'),pg=e.target.closest('[data-pg]');
 if(pg&&e.type==='click'){if(pg.dataset.pg==='logout'){S.logged=false;emLog(S,'Web logout','m')}else S.page=pg.dataset.pg;emUI(true);return}
 const b=e.target.closest('[data-act]');if(!b)return;const isField=/INPUT|SELECT/.test(b.tagName);if(isField&&e.type==='click'&&b.type!=='checkbox')return;if(!isField&&e.type!=='click')return;if(b.type==='checkbox'&&e.type==='click')return;
 const P=D.pages.find(p=>p.id===S.page);const f=P&&P.act&&P.act[b.dataset.act];if(!f)return;const res=f(S,U,b,e);emSave(S);
 if(res!==false){emUI(true);if(Array.isArray(res)){const m=U.querySelector('.emmsg');if(m){m.className='emmsg '+res[1];m.innerHTML=res[0]}}}
 emPanelDraw();emTaskDraw()}
function emTick(){if(NB.curView()!=='emulators')return;EMK.forEach(id=>{const S=EMS[id];if(!S||!S.power)return;S.up++;let v=[0,0,0];if(S.booted){try{v=EMU[id].tick(S)||v}catch(e){console.error(e)}if(id!=='fw'&&id!=='sw')S.cpu=Math.max(2,Math.min(99,S.cpu*.6+(5+Math.random()*12)*.4));if(id==='sw'&&!swStorm(S))S.cpu=Math.max(2,S.cpu*.5+(4+Math.random()*8)*.5)}S.tx.push(v);S.tx.shift()});
 const S=emSt(emId);emPanelDraw();emSpark();emTaskDraw();if(S.logged){const P=EMU[emId].pages.find(p=>p.id===S.page);const U=$('#emUI');if(P&&P.live&&!U.contains(document.activeElement))emUI()}}
function emDraw(){const D=EMU[emId],S=emSt(emId);
 $('#emTabs').innerHTML=EMK.map(id=>`<button class="emtab-b${id===emId?' on':''}" data-em="${id}">${window.NBArt?NBArt.svg(EMU[id].art,{still:true}):''}<span><b>${EMU[id].name}</b><small></small></span></button>`).join('');
 $('#emName').textContent=D.name;$('#emModel').textContent=D.model+' · '+D.ip;$('#emDesc').innerHTML=D.desc;
 $('#emLog').innerHTML=S.log.map(l=>`<div class="${l.c}"><span>${l.t}</span> ${esc(l.x)}</div>`).join('');$('#emLog').scrollTop=1e9;
 emPanelDraw();emSpark();emUI(true);emTaskDraw()}
function emInit(){
 $('#emTabs').onclick=e=>{const b=e.target.closest('[data-em]');if(b){emId=b.dataset.em;store.set('emId',emId);emDraw()}};
 $('#emPow').onclick=emPower;
 $('#emPanel').onclick=e=>{const p=e.target.closest('[data-port]');if(!p)return;const S=emSt(emId);if(!S.power){emLog(S,'The device is off.','m');return}EMU[emId].port(S,p.dataset.port);emSave(S);emPanelDraw();emTaskDraw();if(S.logged)emUI()};
 $('#emPanel').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-port]')){e.preventDefault();e.target.closest('[data-port]').dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
 const U=$('#emUI');U.addEventListener('click',emAct);U.addEventListener('change',emAct);
 U.addEventListener('keydown',e=>{const b=e.target.closest('[data-enter]');if(!b)return;const S=emSt(emId),D=EMU[emId];
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){const H=S.rt.hist||[];if(!H.length)return;e.preventDefault();S.rt.hi=Math.max(0,Math.min(H.length,(S.rt.hi??H.length)+(e.key==='ArrowUp'?-1:1)));b.value=H[S.rt.hi]||'';return}
  if(e.key!=='Enter')return;e.preventDefault();const P=D.pages.find(p=>p.id===S.page);const f=P&&P.act&&P.act[b.dataset.enter];if(!f)return;f(S,U,b);emSave(S);emUI(true);emPanelDraw();emTaskDraw();const n=U.querySelector('[data-enter]');if(n)n.focus({preventScroll:true});else emUI(true)});
 U.addEventListener('click',e=>{if(e.target.closest('.emtermo')){const n=U.querySelector('[data-enter]');if(n&&!getSelection().toString())n.focus({preventScroll:true})}});
 $('#emReset').onclick=()=>{const S=emSt(emId);if(!confirm(`Reset ${EMU[emId].name} to its starting configuration?`))return;S.cfg=EMU[emId].init();emSave(S);S.rt={};S.bootTok=0;S.power=false;S.booted=false;S.logged=false;S.log=[];emLog(S,'Lab reset to the starting configuration','a');emDraw()};
 $('#emClear').onclick=()=>{emSt(emId).log=[];$('#emLog').innerHTML=''};
 emId=store.get('emId','rtr');if(!EMU[emId])emId='rtr';
 NB.onEnter.emulators=()=>{emDraw();clearInterval(emTimer);emTimer=setInterval(emTick,1000)};NB.onLeave.emulators=()=>clearInterval(emTimer)}

/* ================= device internals, per-device troubleshooting, error library ================= */
/* component: [key, label, type, x, y, w, h, what it does] ; path: keys a packet visits in order */
const INSIDE={
 router:{b:'#14532d',c:[['ant','Antenna connectors','ant',14,14,392,10,'U.FL leads to the external antennas. A loose lead is a classic cause of weak Wi-Fi on one band.'],['r24','2.4 GHz radio','radio',24,34,92,58,'A Wi-Fi radio front-end under a metal shield can. It amplifies and filters the RF signal and converts it to and from data.'],['r5','5 GHz radio','radio',304,34,92,58,'The second radio for 5 GHz. Dual-band routers run both radios at once.'],
  ['soc','SoC (CPU + NAT engine)','cpu',150,62,76,76,'System-on-chip: ARM CPU cores plus hardware NAT/forwarding. It runs routing, DHCP, the firewall and the web admin.'],['ram','RAM (DDR4, 512 MB)','ram',246,96,78,26,'Working memory for the routing table, NAT sessions and packet buffers. Too little RAM shows up as dropped connections under load.'],['flash','Flash (firmware)','chip',246,132,40,22,'Non-volatile storage holding the firmware and saved settings. A failed firmware update can corrupt it ("bricked" router).'],
  ['sw','Ethernet switch chip','chip',160,160,60,30,'A small built-in switch connecting the LAN ports so local traffic does not need the CPU.'],['phy','PHYs + magnetics','phy',120,198,240,14,'Physical-layer chips and isolation transformers turn bits into electrical signals on the copper pairs.'],['ports','WAN + 4 LAN ports','ports',120,222,240,28,'RJ45 jacks. The WAN port faces the modem; the LAN ports connect your devices.'],
  ['psu','DC input & regulators','psu',24,150,80,70,'12 V from the adapter is stepped down to 3.3 V, 1.8 V and 1 V rails. Bad adapters cause random reboots.'],['led','Status LEDs','led',300,150,90,12,'Power, internet, Wi-Fi and port LEDs, driven by the SoC.']],p:['ports','phy','sw','soc','ram','soc','r5','ant']},
 switch:{b:'#1e3a5f',c:[['fan','Fans','fan',22,18,50,50,'Pull air front to back across the ASIC. A failed fan triggers temperature alarms and throttling.'],['psu','Power supply','psu',300,16,104,62,'Converts mains power. Many managed switches take two for redundancy. PoE models need a much bigger one.'],
  ['cpu','Management CPU','cpu',36,96,54,54,'Runs the operating system, CLI, SNMP, STP and the web UI. It does NOT forward user traffic; that is the ASIC.'],['ram','RAM','ram',30,160,70,20,'Memory for the OS and control-plane tables.'],['flash','Flash','chip',104,160,30,20,'Stores the OS image and startup-config.'],
  ['asic','Switching ASIC','asic',150,84,104,82,'Purpose-built chip that forwards every frame at line rate using its MAC table in fast on-chip memory. This is why switches are fast.'],['cam','MAC table (CAM)','chip',170,170,64,18,'Content-addressable memory: looks up a MAC address in one clock cycle to find the outgoing port.'],
  ['sfp','SFP+ uplink cages','sfp',280,96,112,40,'Slots for fiber or DAC transceivers, used to link to other switches.'],['poe','PoE controllers','chip',282,146,86,18,'Detect and power APs, phones and cameras per 802.3af/at/bt, within the power budget.'],['con','Console port','con',372,166,28,24,'Serial management port for first-time setup and recovery.'],
  ['phy','PHY chips','phy',40,196,340,14,'Each PHY handles 8 ports: line coding, auto-negotiation and cable diagnostics (TDR).'],['ports','24 × RJ45 ports','ports',30,220,360,30,'Copper access ports, each with its own link/activity LED.']],p:['ports','phy','asic','cam','asic','sfp']},
 l3switch:{b:'#134e4a',c:[['fan','Fans','fan',22,18,50,50,'Front-to-back cooling. Data-centre switches also offer back-to-front airflow.'],['psu1','PSU 1','psu',300,16,50,62,'Hot-swappable, redundant power supply.'],['psu2','PSU 2','psu',354,16,50,62,'If one PSU or circuit fails, the other carries the load.'],
  ['cpu','Control-plane CPU','cpu',36,96,54,54,'Runs OSPF, BGP, STP and management, then programs the results into the ASIC.'],['ram','RAM','ram',30,160,70,20,'Holds routing-protocol databases (RIB).'],
  ['asic','Switching/routing ASIC','asic',150,80,104,82,'Forwards and ROUTES packets in hardware, including inter-VLAN routing at wire speed.'],['tcam','TCAM (routes + ACLs)','chip',160,168,84,20,'Ternary CAM stores prefixes and ACL entries; longest-prefix match happens in a single lookup. When the TCAM is full, routes fall back to slow CPU switching.'],
  ['sfp','SFP28 / QSFP cages','sfp',280,96,112,48,'High-speed uplinks to the spine or core.'],['con','Console / mgmt','con',372,154,28,28,'Out-of-band management Ethernet and console.'],['phy','PHYs','phy',40,198,340,14,'Physical layer for the copper ports.'],['ports','48 × 1/10G ports','ports',30,220,360,30,'Access or server-facing ports.']],p:['ports','phy','asic','tcam','asic','sfp']},
 hub:{b:'#57534e',c:[['psu','Power input','psu',24,24,80,60,'A simple 5–9 V DC input.'],['rep','Repeater chip','chip',170,70,80,50,'Regenerates every incoming bit and sends it out of ALL other ports. It has no memory of MAC addresses at all.'],['led','Collision & link LEDs','led',150,140,120,12,'A busy collision LED was the classic sign of an overloaded hub.'],['phy','Line drivers','phy',60,190,300,14,'Simple drivers, half duplex only.'],['ports','8 × RJ45','ports',60,220,300,30,'Every port shares one collision domain.']],p:['ports','phy','rep','phy','ports']},
 firewall:{b:'#450a0a',c:[['fan','Fans','fan',22,18,46,46,'Deep packet inspection is CPU-heavy, so cooling matters.'],['psu','Power supply','psu',320,16,84,60,'Often redundant on enterprise models.'],
  ['cpu','Multi-core CPU','cpu',150,30,80,80,'Runs the firewall OS, VPN, IPS and management. Throughput drops when features like TLS inspection are turned on.'],['npu','Security processor (NPU)','asic',250,92,70,60,'Offloads session lookups and fast-path forwarding of already-allowed flows.'],['crypto','Crypto accelerator','chip',84,92,56,30,'Hardware AES/SHA for IPsec and TLS so VPNs do not swamp the CPU.'],
  ['ram','RAM (16 GB)','ram',150,120,90,26,'The session table lives here; each connection uses some. A table that fills up means new connections are refused.'],['ssd','SSD','disk',24,96,52,60,'Stores logs, IPS signatures, URL databases and firmware.'],['tpm','TPM','chip',96,132,36,18,'Secure chip that stores keys and verifies boot integrity.'],
  ['nic','NIC chips','phy',60,192,300,14,'Ethernet controllers for each zone port.'],['ports','WAN / LAN / DMZ / MGMT','ports',60,220,300,30,'Each port is assigned to a security zone.']],p:['ports','nic','npu','cpu','crypto','cpu','npu','nic','ports']},
 ap:{b:'#1e293b',c:[['antA','Internal antennas','ant',14,14,392,10,'Printed or patch antennas around the edge of the ceiling disc. Mounting the AP on metal wrecks the pattern.'],['r24','2.4 GHz radio','radio',22,40,90,56,'Long range but crowded: only three non-overlapping channels.'],['r5','5 GHz radio','radio',165,40,90,56,'More channels and speed; shorter range.'],['r6','6 GHz radio (Wi-Fi 6E/7)','radio',308,40,90,56,'Clean new spectrum; requires WPA3.'],
  ['soc','Wi-Fi SoC','cpu',165,112,74,70,'Schedules clients, does encryption, roaming (802.11k/v/r) and talks to the controller over CAPWAP.'],['ram','RAM','ram',258,128,70,22,'Client tables and buffers.'],['flash','Flash','chip',258,158,36,20,'Firmware.'],['ble','BLE / IoT radio','chip',60,120,64,24,'Bluetooth Low Energy for location beacons and IoT.'],
  ['pd','PoE PD controller','chip',60,160,64,22,'Negotiates power from the switch (Class 4 or 802.3bt). Not enough PoE means the 6 GHz radio stays off.'],['phy','2.5G PHY','phy',160,198,100,14,'Multi-gigabit uplink, because Wi-Fi 6/7 can exceed 1 Gb/s.'],['ports','PoE uplink port','ports',170,220,80,30,'One cable for data and power.']],p:['ports','phy','soc','ram','soc','r5','antA']},
 modem:{b:'#3f3f46',c:[['coax','Coax F-connector','coax',30,190,50,50,'Brings in the cable TV/internet signal (or a fiber via an ONT).'],['tun','RF tuner / front-end','radio',24,70,100,70,'Locks onto the downstream and upstream channels. Signal levels (dBmV) and SNR here decide speed and stability.'],
  ['soc','DOCSIS SoC','cpu',160,70,80,80,'Modulates/demodulates (QAM/OFDM) and bonds dozens of channels into one fast link.'],['ram','RAM','ram',260,80,70,24,'Buffers and the modem’s event log (T3/T4 timeouts).'],['flash','Flash','chip',260,116,40,20,'Firmware, pushed by the ISP rather than you.'],
  ['psu','Power regulators','psu',300,16,100,52,'A loose power adapter causes the classic “modem keeps rebooting”.'],['led','DS / US / Online LEDs','led',150,20,120,12,'Blinking downstream/upstream = still trying to lock channels.'],['phy','Ethernet PHY','phy',180,196,120,14,'Hands the connection to your router.'],['ports','Ethernet port','ports',200,222,80,28,'Goes to the router’s WAN port.']],p:['coax','tun','soc','ram','soc','phy','ports']},
 lb:{b:'#2e1065',c:[['fan','Fan bank','fan',22,18,46,46,'Several hot-swap fans.'],['psu1','PSU 1','psu',300,16,50,60,'Redundant power.'],['psu2','PSU 2','psu',354,16,50,60,'Redundant power.'],
  ['cpu','x86 CPU (16 cores)','cpu',150,30,80,80,'Runs the traffic manager: health checks, iRules/scripts and HTTP parsing.'],['ram','RAM (64 GB)','ram',246,40,46,70,'Connection and persistence tables, plus caches.'],['ssl','SSL/TLS offload card','pcie',40,96,90,50,'Does the expensive TLS handshakes in hardware so servers receive plain HTTP.'],
  ['fpga','FPGA fast path','asic',150,124,80,60,'Hardware acceleration for L4 load balancing and SYN-flood protection.'],['ssd','SSD','disk',250,124,52,60,'Logs, config and analytics.'],['nic','25G NICs','sfp',60,192,300,22,'Client-side and server-side network ports.'],['ports','SFP28 / RJ45','ports',60,222,300,28,'External VLAN and internal VLAN.']],p:['ports','nic','fpga','ssl','cpu','fpga','nic','ports']},
 ids:{b:'#111827',c:[['fan','Fans','fan',22,18,46,46,'Sensors run flat out 24/7.'],['psu','Power','psu',320,16,84,60,'Redundant PSUs on enterprise sensors.'],['cpu','Multi-core CPU','cpu',150,30,80,80,'Each core runs detection threads that match packets against tens of thousands of signatures.'],
  ['ram','RAM (64 GB)','ram',246,40,46,72,'Holds rules, flow state and reassembly buffers. Too little causes dropped packets, which means missed attacks.'],['cap','Capture NIC','asic',40,96,90,50,'A special NIC with hardware timestamps and load balancing across CPU cores.'],['byp','Bypass relays','chip',150,124,90,26,'In inline (IPS) mode, if the sensor loses power these relays connect IN to OUT so the network keeps working (fail-open).'],
  ['ssd','PCAP storage SSD','disk',260,124,60,60,'Stores packet captures and alerts for investigations.'],['nic','Monitoring ports','phy',60,192,300,14,'SPAN/TAP or inline pair.'],['ports','MGMT / IN / OUT','ports',60,220,300,30,'Management is kept separate from the sniffing ports.']],p:['ports','nic','cap','cpu','ram','cpu','ssd']},
 repeater:{b:'#334155',c:[['plug','AC plug & PSU','psu',150,180,120,64,'Plugs straight into the wall socket. Placement is everything: halfway between the router and the dead zone.'],['rIn','Radio (to the router)','radio',24,40,100,60,'Receives the router’s signal. If this side is weak, everything after it is weak too.'],['rOut','Radio (to clients)','radio',296,40,100,60,'Rebroadcasts to clients. On a single-band extender the same radio does both jobs, halving throughput.'],
  ['soc','Wi-Fi SoC','cpu',160,40,80,80,'Bridges between the two links.'],['ram','RAM','ram',160,130,80,20,'Buffers.'],['ant','Antennas','ant',14,14,392,10,'Internal antennas.']],p:['ant','rIn','soc','ram','soc','rOut','ant']},
 bridge:{b:'#1f2937',c:[['psu','Power','psu',24,24,80,56,'DC input.'],['ctl','Bridge controller','cpu',170,50,80,80,'Learns MACs on each side and forwards only frames that must cross.'],['mem','MAC table memory','chip',270,70,70,24,'Remembers which segment each MAC lives on.'],['phyA','PHY A','phy',40,196,140,14,'Segment A.'],['phyB','PHY B','phy',240,196,140,14,'Segment B.'],['portA','Port A','ports',60,220,100,30,'To segment A.'],['portB','Port B','ports',260,220,100,30,'To segment B.']],p:['portA','phyA','ctl','mem','ctl','phyB','portB']},
 gateway:{b:'#064e3b',c:[['ant','Antenna connectors','ant',14,14,392,10,'Separate antennas per radio.'],['zig','Zigbee / Thread radio','radio',22,36,84,50,'802.15.4 mesh for sensors and smart lighting.'],['ble','Bluetooth LE','radio',114,36,84,50,'Short-range beacons and wearables.'],['lora','LoRa radio','radio',206,36,84,50,'Long-range, low-power sensors kilometres away.'],['lte','LTE-M / 5G modem','radio',298,36,100,50,'Cellular backhaul where there is no wired internet.'],
  ['cpu','Application CPU','cpu',160,100,80,70,'Translates IoT protocols to MQTT/HTTP over IP and applies rules at the edge.'],['ram','RAM','ram',256,110,60,22,'Message buffers.'],['flash','eMMC storage','chip',256,140,50,22,'Stores data when the uplink is down (store-and-forward).'],['psu','PoE / DC power','psu',24,110,80,60,'Often PoE-powered.'],['phy','Ethernet PHY','phy',150,198,120,14,'Wired uplink.'],['ports','Ethernet','ports',170,222,80,28,'To the LAN / internet.']],p:['ant','zig','cpu','ram','cpu','phy','ports']},
 nic:{b:'#166534',c:[['pcie','PCIe edge connector','pcie',60,214,240,36,'Plugs into the motherboard. A ×8 PCIe 4.0 slot carries ~16 GB/s.'],['ctl','Ethernet controller','asic',140,70,90,80,'Does checksums, segmentation (TSO), RSS queues and DMA into server memory.'],['eep','EEPROM (MAC address)','chip',250,80,60,20,'Holds the burned-in MAC address and settings.'],
  ['phy','PHY','chip',250,116,60,30,'Line coding for copper; fiber cards use an SFP instead.'],['mag','Magnetics','chip',326,90,40,40,'Isolation transformer that protects the card from voltage on the cable.'],['ports','RJ45 port + LEDs','ports',344,140,60,40,'Link (green) and activity (amber) LEDs.'],['led','LEDs','led',344,190,60,10,'No link LED = cable, switch port or speed mismatch.']],p:['ports','mag','phy','ctl','pcie']},
 server:{b:'#1e293b',c:[['fans','Fan wall','fan',22,16,40,40,'Six hot-swap fans; the BMC alerts on failure.'],['psu1','PSU 1','psu',320,16,40,60,'Redundant, on separate power feeds.'],['psu2','PSU 2','psu',364,16,40,60,'Redundant.'],
  ['cpu1','CPU 1','cpu',96,26,64,64,'Server CPU under a heatsink.'],['cpu2','CPU 2','cpu',196,26,64,64,'Second socket.'],['ram','DIMMs (512 GB)','ram',96,100,170,26,'ECC memory corrects bit errors; a failing DIMM shows in the BMC log.'],
  ['pch','Chipset','chip',280,100,40,30,'Connects storage and peripherals.'],['raid','RAID controller','pcie',24,96,62,50,'Mirrors or stripes the disks with a battery-backed cache.'],['bmc','BMC (iDRAC/iLO)','chip',280,140,40,22,'Separate management computer: remote console, power control, sensors, even when the OS is down.'],
  ['nic','25G OCP NIC','sfp',96,140,120,30,'Network connection to the top-of-rack switch.'],['disk','Drive bays','disk',24,186,240,62,'Hot-swap SSDs; amber LED = failed or predicted failure.'],['ports','Ports','ports',280,190,120,58,'25G, BMC port and USB.']],p:['ports','nic','cpu1','ram','cpu1','raid','disk']}
};
const INCOL={cpu:'#0b1220',asic:'#0b1220',ram:'#111827',chip:'#0f172a',phy:'#111827',radio:'#cbd5e1',psu:'#374151',fan:'#0b0f15',sfp:'#9ca3af',ports:'#0b0f15',con:'#1d4ed8',disk:'#4b5563',pcie:'#0f172a',coax:'#d4d4d8',ant:'#eab308',led:'#0b0f15'};
function inComp(c,sel){const [k,l,t,x,y,w,h]=c,cx=x+w/2,cy=y+h/2;let s=`<g class="inc${sel===k?' sel':''}" data-ic="${k}" tabindex="0" role="button" aria-label="${l}">`;
 const body=(f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#000a"/>`;
 if(t==='cpu'||t==='asic'){s+=body(INCOL[t]);for(let i=0;i<Math.floor(w/8);i++)s+=`<rect x="${x+4+i*8}" y="${y-3}" width="3" height="3" fill="#d4a017"/><rect x="${x+4+i*8}" y="${y+h}" width="3" height="3" fill="#d4a017"/>`;s+=`<rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h-16}" rx="3" fill="#1f2937"/>`;if(t==='asic'||w>70)for(let i=0;i<6;i++)s+=`<rect x="${x+12}" y="${y+12+i*(h-24)/6}" width="${w-24}" height="${(h-24)/12}" fill="#475569"/>`}
 else if(t==='ram'){s+=body('#14532d');const n=w>h?Math.floor(w/18):Math.floor(h/18);for(let i=0;i<n;i++)s+=w>h?`<rect x="${x+3+i*18}" y="${y+3}" width="14" height="${h-6}" rx="1" fill="#0b0f15"/>`:`<rect x="${x+3}" y="${y+3+i*18}" width="${w-6}" height="14" rx="1" fill="#0b0f15"/>`}
 else if(t==='chip'||t==='phy'){s+=body(INCOL[t],2);const n=t==='phy'?Math.max(1,Math.floor(w/44)):1;for(let i=0;i<n;i++)s+=`<rect x="${x+4+i*(w-8)/n}" y="${y+2}" width="${(w-8)/n-6}" height="${h-4}" rx="1" fill="#1f2937"/>`}
 else if(t==='radio'){s+=body('url(#inShield)',4)+`<path d="M${x+6} ${y+6}h${w-12}M${x+6} ${y+h-6}h${w-12}" stroke="#94a3b8" stroke-dasharray="2 3"/>`}
 else if(t==='psu'){s+=body('#374151',4)+`<circle cx="${x+w*.3}" cy="${cy}" r="${Math.min(w,h)*.2}" fill="#ca8a04" stroke="#713f12" stroke-width="2"/>`+[0,1,2].map(i=>`<circle cx="${x+w*.62+i*Math.min(10,w*.12)}" cy="${y+h*.35+i*6}" r="${Math.min(5,w*.07)}" fill="#1e3a8a" stroke="#93c5fd" stroke-width=".8"/>`).join('')}
 else if(t==='fan'){const r=Math.min(w,h)/2-2;s+=`<circle cx="${cx}" cy="${cy}" r="${r+2}" fill="#0b0f15" stroke="#475569"/><g class="spin" style="transform-origin:${cx}px ${cy}px">${[0,72,144,216,288].map(a=>`<path d="M${cx} ${cy}q${r*.5} -${r*.3} ${r*.85} 0" stroke="#94a3b8" stroke-width="${r*.35}" stroke-linecap="round" fill="none" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g>`}
 else if(t==='sfp'){s+=body('#1f2937',2);const n=Math.max(1,Math.floor(w/22));for(let i=0;i<n;i++)s+=`<rect x="${x+3+i*22}" y="${y+4}" width="18" height="${h-8}" rx="1" fill="#9ca3af" stroke="#e5e7eb" stroke-width=".6"/>`}
 else if(t==='ports'){s+=body('#0b0f15',2);const n=Math.max(1,Math.floor(w/20));for(let i=0;i<n;i++)s+=`<rect x="${x+3+i*(w-6)/n}" y="${y+4}" width="${(w-6)/n-4}" height="${h-8}" rx="2" fill="#1f2937" stroke="#64748b" stroke-width=".6"/><circle class="led" cx="${x+3+i*(w-6)/n+4}" cy="${y+6}" r="1.6" fill="#22e36b" style="animation-duration:${(.3+Math.random()).toFixed(2)}s"/>`}
 else if(t==='con'){s+=body('#1d4ed8',3)+`<rect x="${x+5}" y="${y+6}" width="${w-10}" height="${h-12}" rx="2" fill="#0b0f15"/>`}
 else if(t==='disk'){s+=body('#4b5563',3);const n=Math.max(1,Math.floor(w/48));for(let i=0;i<n;i++)s+=`<rect x="${x+4+i*(w-8)/n}" y="${y+4}" width="${(w-8)/n-4}" height="${h-8}" rx="2" fill="#1f2937"/><circle class="led" cx="${x+10+i*(w-8)/n}" cy="${y+10}" r="2" fill="#3da5ff" style="animation-duration:${(.2+Math.random()*.5).toFixed(2)}s"/>`}
 else if(t==='pcie'){s+=body('#0f172a',2)+`<rect x="${x+4}" y="${y+h-8}" width="${w-8}" height="6" fill="#d4a017"/>`}
 else if(t==='coax'){s+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)/2-2}" fill="#d4d4d8" stroke="#71717a" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="#b45309"/>`}
 else if(t==='ant'){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`+[x+10,x+w/3,x+w*2/3,x+w-10].map(ax=>`<circle cx="${ax}" cy="${cy}" r="4" fill="#eab308" stroke="#713f12"/><path d="M${ax} ${cy+4}v10" stroke="#facc15" stroke-width="1.4"/>`).join('')}
 else if(t==='led'){s+=body('#0b0f15',2)+[0,1,2,3,4].map(i=>`<circle class="led" cx="${x+8+i*(w-16)/4}" cy="${cy}" r="2.6" fill="${['#22e36b','#3da5ff','#ffb020','#22e36b','#b07cff'][i]}" style="animation-duration:${(.4+Math.random()).toFixed(2)}s"/>`).join('')}
 s+=t==='ant'?'':`<text x="${cx}" y="${t==='radio'||t==='coax'?cy+3:cy+3}" class="inl${t==='radio'||t==='coax'?' dk':''}">${l.length>18&&w<90?l.split(' ')[0]:l.length>26?l.slice(0,24)+'…':l}</text>`;return s+'</g>'}
function inSVG(id,sel){const D=INSIDE[id];if(!D)return '';const C=Object.fromEntries(D.c.map(c=>[c[0],c]));const ctr=k=>{const c=C[k];return [c[3]+c[5]/2,c[4]+c[6]/2]};const pts=D.p.map(ctr);const d='M'+pts.map(p=>p.join(' ')).join('L');
 const trace='M'+pts[0].join(' ')+D.p.slice(1).map((k,i)=>{const [a,b]=[pts[i],pts[i+1]];return `H${(a[0]+b[0])/2}V${b[1]}H${b[0]}`}).join('');
 return `<svg class="insvg" viewBox="0 0 420 260" role="img" aria-label="Inside view"><defs><linearGradient id="inShield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset="1" stroke-color="#94a3b8" stop-color="#94a3b8"/></linearGradient><pattern id="inPcb" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 7h14M7 0v14" stroke="#ffffff10"/></pattern></defs>
  <rect x="4" y="4" width="412" height="252" rx="12" fill="${D.b}"/><rect x="4" y="4" width="412" height="252" rx="12" fill="url(#inPcb)"/>${[[12,12],[404,12],[12,248],[404,248]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#d4d4d8"/>`).join('')}
  <path d="${trace}" stroke="#d4a017" stroke-width="3" fill="none" opacity=".55"/>${D.c.map(c=>inComp(c,sel)).join('')}
  ${RM?'':[EC.c,EC.p,EC.g,EC.a].map((c,i)=>`<circle r="4.5" fill="${c}" stroke="#fff" stroke-width="1"><animateMotion dur="${(D.p.length*.7).toFixed(1)}s" begin="-${(i*D.p.length*.7/4).toFixed(2)}s" repeatCount="indefinite" path="${trace}"/></circle>`).join('')}</svg>`}

/* troubleshooting per device: [problem, symptoms, likely causes, checks (· separated), fix, commands] */
const TSD={
 router:[['No internet, but Wi-Fi works','Devices connect to Wi-Fi but no websites load; the INTERNET LED is amber or off.','WAN cable unplugged, ISP outage, wrong WAN type (DHCP vs PPPoE), wrong PPPoE password, modem not in bridge mode.','Check the WAN LED and cable · Look at the WAN status page: is there a public IP? · Ping 8.8.8.8 from the router diagnostics · Check the ISP status page','Fix the WAN settings, reboot the modem first and then the router, or call the ISP if the modem has no sync.','ping 8.8.8.8 · show WAN status'],
  ['Slow or dropping Wi-Fi','Video buffers, calls freeze, speed tests vary wildly between rooms.','Channel overlap with neighbours, 2.4 GHz overcrowded, router hidden in a cupboard, old clients slowing the cell.','Run a Wi-Fi analyzer · Compare speed by the router versus far rooms · Check which band clients use','Move the router to a central, open spot; use channel 1/6/11 on 2.4 GHz; use 5 GHz; add mesh nodes for large homes.','Wi-Fi analyzer · speedtest'],
  ['Devices get 169.254.x.x','A device shows “No internet” and ipconfig shows 169.254.x.x.','DHCP server off, DHCP pool exhausted, device on the wrong VLAN or guest network isolation.','Check the DHCP pool size versus the number of devices · Check the DHCP lease table','Enable DHCP or enlarge the pool, and shorten the lease time on busy networks.','ipconfig /all · ipconfig /renew'],
  ['Random reboots','The router restarts several times a day, and the uptime counter keeps resetting.','Overheating, failing power adapter, buggy firmware, memory exhaustion from too many connections.','Feel the temperature and check ventilation · Swap the power adapter · Read the system log for crash messages','Update firmware, improve airflow, replace the PSU or the router.','system log']],
 switch:[['Port is down / no link','The LED is off and the device gets no network.','Bad cable, port administratively shut down, err-disabled (port security, BPDU guard), speed/duplex mismatch.','Swap the cable · Check whether the port is shut down or err-disabled · Check port security violations','Run no shutdown (or shutdown/no shutdown after fixing an err-disable cause) and replace the cable.','show interfaces status · show interfaces status err-disabled'],
  ['Broadcast storm / network meltdown','Everything slows to a crawl, all LEDs blink constantly, CPU at 100%.','A switching loop with STP disabled, or an unmanaged switch looped back into the network.','Look for one port with a huge broadcast rate · Check STP status · Find recently plugged cables','Unplug the loop, enable (R)STP with BPDU guard on access ports, and use storm control.','show spanning-tree · show interfaces counters'],
  ['Device in the wrong VLAN','A PC gets an IP from the wrong subnet, or cannot reach its servers.','Access VLAN set wrong, trunk not allowing the VLAN, native VLAN mismatch.','Check the port’s access VLAN · Check trunk allowed lists on both ends','Set the correct access VLAN and add the VLAN to the trunk allowed list.','show vlan brief · show interfaces trunk'],
  ['CRC / input errors climbing','Slow transfers, dropped calls, error counters increasing.','Damaged cable, bad patch panel jack, duplex mismatch, electrical interference.','Watch the error counters over time · Run the cable diagnostic (TDR) · Check for duplex mismatch','Replace the cable or jack, and set both ends to auto-negotiate.','show interfaces Gi1/0/5 · test cable-diagnostics tdr'],
  ['PoE device will not power on','An AP or camera stays dark when plugged in.','PoE budget exhausted, device needs more power class (PoE+ or PoE++), PoE disabled on the port, cable too long or poor quality.','Check the PoE budget and per-port draw · Check the device’s power class','Free up budget, upgrade to a PoE+ switch or use an injector, and enable PoE on the port.','show power inline']],
 l3switch:[['VLANs cannot reach each other','Hosts reach their own gateway but not other VLANs.','IP routing not enabled, SVI down (no active ports in that VLAN), missing SVI.','Check that ip routing is enabled · Check whether each SVI is up/up','Enable ip routing, create SVIs, and make sure each VLAN has an active port.','show ip interface brief · show ip route'],
  ['Routes missing','Remote subnets are unreachable; the routing table lacks them.','OSPF neighbour down (area/subnet/hello mismatch), passive interface, wrong network statement.','Check OSPF neighbours · Compare hello/dead timers and the area on both sides','Fix the mismatch and confirm with show ip ospf neighbor until the state is FULL.','show ip ospf neighbor · show ip protocols'],
  ['High CPU','Slow management, routing protocol flaps.','Traffic punted to the CPU: TCAM full, ARP storms, too many logging/debug messages.','Check which process uses the CPU · Check TCAM utilisation','Summarise routes, stop debugs, and rate-limit or block the offending traffic.','show processes cpu sorted · show platform tcam utilization'],
  ['Asymmetric routing / one-way traffic','Pings work one way; stateful firewalls drop replies.','Return path takes a different router (HSRP active ≠ routing path), missing return route.','Traceroute from both ends · Check HSRP/VRRP roles','Align gateway priority with routing, or add the missing return route.','traceroute · show standby brief']],
 hub:[['Network very slow','Everyone on the hub is slow, especially during big transfers.','A hub is half duplex with one shared collision domain; collisions rise with every device.','Watch the collision LED · Count the devices on the hub','Replace the hub with a switch.','—'],
  ['Late collisions / errors','Errors appear on the switch port connected to the hub.','Duplex mismatch: the switch port is full duplex but the hub is half duplex.','Check the switch port’s duplex setting','Set the switch port to auto, or better, remove the hub.','show interfaces']],
 firewall:[['Application blocked','A new app does not work, but other traffic is fine.','No rule allows it, the implicit deny at the bottom catches it, or app-ID classifies it differently.','Search the traffic log for the source IP · Use the policy tester / packet tracer','Add a specific allow rule above the deny, with the least privilege needed.','packet-tracer input inside tcp 10.0.0.5 1234 1.2.3.4 443'],
  ['Inbound service unreachable','A website hosted inside cannot be reached from the internet.','Missing destination NAT (port forward), missing security rule, server gateway pointing elsewhere.','Check the NAT rule · Check the rule hit counter · Check the server’s default gateway','Add DNAT plus an allow rule to the DMZ, and fix the server gateway.','show nat · show access-list hitcnt'],
  ['VPN tunnel will not come up','Site-to-site tunnel down; logs show IKE errors.','Mismatched Phase 1/2 proposals, wrong pre-shared key, mismatched traffic selectors, NAT-T blocked.','Read the IKE log on both ends · Compare proposals line by line','Make crypto settings mirror each other exactly and allow UDP 500/4500.','show crypto isakmp sa · show crypto ipsec sa'],
  ['Throughput much lower than rated','Downloads are slow through the firewall but fast around it.','TLS inspection/IPS enabled on a small model, session table full, MTU/MSS problems.','Check CPU and session usage · Compare with the inspection features off','Size the box for the features you use, bypass trusted traffic, and clamp TCP MSS.','show resource usage']],
 ap:[['Clients cannot connect','“Can’t connect to this network” or endless authenticating.','Wrong passphrase, RADIUS unreachable or wrong shared secret, WPA3-only SSID with old clients.','Check the AP/controller client log · Test RADIUS · Try another client','Fix credentials or RADIUS, or use WPA2/WPA3 transition mode.','show client detail · test aaa'],
  ['Connected, no IP','Clients associate but get 169.254.x.x.','SSID mapped to a VLAN that is not trunked to the AP’s switch port, or DHCP missing on that VLAN.','Check the SSID-to-VLAN mapping · Check the switch trunk','Allow the VLAN on the trunk and set up DHCP or an IP helper.','show interfaces trunk'],
  ['Sticky clients / poor roaming','A laptop keeps a weak connection to a far AP.','Transmit power too high, no 802.11k/v/r, minimum data rates too low.','Check the client RSSI versus the nearest AP','Lower transmit power, raise minimum rates, and enable 802.11k/v/r.','—'],
  ['AP keeps rebooting','The AP LED cycles, and it repeatedly rejoins the controller.','Not enough PoE power, a bad cable, controller version mismatch.','Check the switch PoE log · Check the AP’s power class','Provide enough PoE (PoE+ / PoE++) or use an injector, and match firmware.','show power inline']],
 modem:[['No sync / online LED blinking','Downstream or upstream LED keeps blinking; no internet.','Coax signal problem, loose connector or splitter, ISP outage, modem not provisioned (MAC not registered).','Check that the coax is finger-tight · Remove splitters · Read signal levels (dBmV/SNR) on the status page','Tighten or replace the coax and splitters, ask the ISP to provision the modem, or report the outage.','http://192.168.100.1'],
  ['Drops every few hours','The connection disappears briefly and comes back.','Upstream power too high, noise on the line (T3/T4 timeouts in the log).','Read the event log for T3/T4 · Check upstream power (ideally 35–50 dBmV)','Have the ISP fix the line or replace the amplifier/splitter.','modem event log'],
  ['Slow speed on one device only','Speed tests are fast on the router but slow on a PC.','Not a modem fault: Wi-Fi, a cable or the PC’s NIC speed.','Test wired, directly on the router','Fix the local network instead.','speedtest']],
 lb:[['Users see 503 errors','The site returns 503 Service Unavailable.','All pool members marked down: health checks failing, wrong monitor path, servers actually down.','Check pool member status · Test the health-check URL manually','Fix the app or the monitor (path/expected code), and keep at least one member up.','curl -I http://member/health'],
  ['Users randomly logged out','Shopping carts or sessions disappear.','No persistence while the app stores sessions locally on each server.','Check the persistence profile · Watch which backend answers (X-Backend header)','Enable cookie persistence or a shared session store.','curl -v'],
  ['Uneven load','One server is overloaded while others idle.','Round robin with servers of different speed, source-IP persistence behind carrier NAT.','Compare connection counts per member','Use least connections or weights, and switch from source-IP to cookie persistence.','show pool members'],
  ['Certificate warnings','The browser shows “Your connection is not private”.','Expired certificate, missing intermediate chain, name mismatch on the VIP.','Inspect the certificate in the browser · Test with an SSL checker','Install a valid certificate with the full chain on the HTTPS profile.','openssl s_client -connect vip:443 -servername site']],
 ids:[['Too many alerts (noise)','Analysts ignore the console; most alerts are harmless.','Default rules too broad, policy/info categories enabled, known-good scanners alerting.','Rank signatures by count · Check whether sources are trusted systems','Suppress per host, threshold noisy rules, disable irrelevant categories.','threshold.config'],
  ['Missed attacks','A breach happened with no alert.','Outdated signatures, encrypted traffic, sensor dropping packets, SPAN missing traffic.','Check the ruleset date · Check the capture drop counters · Verify the SPAN source','Update rules daily, size the sensor correctly, fix the SPAN/TAP, and add TLS visibility.','suricatasc -c dump-counters'],
  ['IPS blocked a business app','Users report an app broke after IPS was enabled.','A false positive in drop mode.','Find the SID in the drop log','Switch that SID to alert-only or add an exception, then re-test.','grep drop eve.json']],
 repeater:[['Fast near the extender, slow overall','Full bars, yet speed tests are poor.','The extender is too far from the router, so the backhaul link is weak; single-band repeating halves throughput.','Check the extender’s link-to-router signal LED','Move it halfway, use wired backhaul (or mesh with a dedicated band).','—'],
  ['Devices stick to the extender at the router','A phone next to the router still uses the extender.','Same SSID with poor roaming logic.','Check which BSSID the client uses','Use a mesh system with steering, or give the extender a different SSID.','—']],
 bridge:[['Traffic not crossing','Devices on one segment cannot see the other.','A bridge port is down, or STP is blocking it because of a loop.','Check both link LEDs · Check STP state','Fix the cable, or remove the redundant path.','show spanning-tree'],
  ['Broadcast storms','Both segments slow down.','Two bridges between the same segments without STP.','Look for redundant links','Enable STP or remove one bridge.','—']],
 gateway:[['Sensors offline','Sensors stop reporting to the cloud.','Radio range or interference, sensor batteries flat, uplink (LTE/Ethernet) down.','Check the last-seen time per sensor · Check the uplink status','Replace batteries, add repeaters or mesh nodes, fix the uplink.','gateway diagnostics page'],
  ['Data arrives late in bursts','Readings arrive in batches.','Uplink flapping; the gateway stores and forwards.','Check the uplink log','Fix the backhaul or add a backup link.','—']],
 nic:[['No link','The NIC LED is off.','Cable, switch port shut down, wrong transceiver type, driver disabled.','Swap the cable/port · Check that the adapter is enabled · Check the driver','Replace the cable, enable the port/adapter, update the driver.','ip link · Get-NetAdapter'],
  ['Link at 100 Mb/s instead of 1 Gb/s','Large file copies are slow; the link shows 100 Mb/s.','Broken pair in the cable (Gigabit needs all 4 pairs), forced speed setting.','Check the negotiated speed · Test the cable','Replace the cable and set speed/duplex to auto.','ethtool eth0'],
  ['Packet drops under load','Retransmissions, rx_missed errors.','Ring buffers too small, one CPU core handling all interrupts.','Check NIC statistics','Raise ring buffers and enable RSS/multi-queue.','ethtool -S eth0 · ethtool -G']],
 server:[['Service unreachable','Clients cannot connect, but the server pings.','Service stopped, listening on the wrong port/IP, host firewall blocking it.','Check service status · Check listening sockets · Check the firewall rules','Start/enable the service, fix the bind address, open the port.','systemctl status · ss -tlnp · ufw status'],
  ['Server slow','High response times.','CPU, RAM, disk I/O or network saturation, or a failed RAID disk causing a rebuild.','Check top/vmstat/iostat · Check the RAID state in the BMC','Scale up/out, fix the hot process, replace the failed disk.','top · iostat -x · BMC sensors'],
  ['Cannot reach the internet from the server','apt/yum updates fail.','Wrong default gateway, broken DNS, proxy required.','Check ip route and resolv.conf · ping the gateway · nslookup','Fix the gateway/DNS or configure the proxy.','ip route · cat /etc/resolv.conf'],
  ['Server down, no remote access','The OS is hung or will not boot.','Kernel panic, full disk, hardware fault.','Use the BMC (iDRAC/iLO) remote console · Check the hardware log','Fix it from the console, free disk space, replace faulty parts.','BMC virtual console']]
};

/* error message library: [message, platform, meaning, fix, related tag] */
const ERRS=[
 ['%LINK-3-UPDOWN: Interface Gi0/1, changed state to down','Cisco IOS','Layer 1 went down: no signal on the port.','Check the cable, the device at the other end, and whether the port was shut down.','switch'],
 ['%LINEPROTO-5-UPDOWN: Line protocol on Interface Gi0/1, changed state to down','Cisco IOS','The physical link is up but Layer 2 is not (keepalives, encapsulation mismatch, err-disable).','Compare encapsulation and settings on both ends; check for err-disable.','switch'],
 ['%PM-4-ERR_DISABLE: psecure-violation error detected on Gi0/5, putting Gi0/5 in err-disable state','Cisco IOS','Port security saw an unauthorised MAC address and shut the port down.','Find the unknown device, then run shutdown / no shutdown (or configure errdisable recovery).','switch'],
 ['%PM-4-ERR_DISABLE: bpduguard error detected on Gi0/7','Cisco IOS','A switch (or loop) was plugged into a PortFast access port that had BPDU guard.','Remove the rogue switch or loop, then re-enable the port.','switch'],
 ['%SW_MATM-4-MACFLAP_NOTIF: Host 0011.2233.4455 in vlan 1 is flapping between port Gi0/1 and port Gi0/2','Cisco IOS','The same MAC address appears on two ports: almost always a switching loop.','Find the loop, enable STP, unplug the redundant cable.','switch'],
 ['%CDP-4-DUPLEX_MISMATCH: duplex mismatch discovered on Gi0/3 (not half duplex)','Cisco IOS','One end is full duplex, the other half: late collisions and slow transfers.','Set both ends to auto (or both to the same fixed value).','switch'],
 ['%IP-4-DUPADDR: Duplicate address 10.0.0.1 on Vlan10, sourced by 0011.2233.4455','Cisco IOS','Another device is using the router’s IP address.','Find the MAC in the MAC table, then fix the device’s static IP.','router'],
 ['%OSPF-5-ADJCHG: Nbr 10.0.0.2 on Gi0/0 from FULL to DOWN, Neighbor Down: Dead timer expired','Cisco IOS','The OSPF neighbour stopped sending hellos: link problem, CPU overload or config change.','Check the link and interface errors; compare hello/dead timers.','l3switch'],
 ['%BGP-5-ADJCHANGE: neighbor 192.0.2.1 Down BGP Notification sent','Cisco IOS','The BGP session dropped (hold timer expired, policy change, max-prefix limit).','Check reachability of the peer, the prefix limits and the logs on both sides.','router'],
 ['% Invalid input detected at \'^\' marker.','Cisco IOS','The command is mistyped or not valid in this mode.','Check spelling, use ? for help, enter the right mode (conf t, interface …).','router'],
 ['%SYS-2-MALLOCFAIL: Memory allocation of 65536 bytes failed','Cisco IOS','The device ran out of memory (too many routes, a memory leak).','Reduce the table size, upgrade RAM/IOS, reload during a maintenance window.','router'],
 ['%ILPOWER-5-POWER_GRANTED / %ILPOWER-3-CONTROLLER_PORT_ERR','Cisco IOS','PoE was granted, or the PoE controller hit a fault on the port.','Check the power budget and cable; try another port.','switch'],
 ['%DHCPD-4-PING_CONFLICT: DHCP address conflict: server pinged 10.0.0.50','Cisco IOS','The DHCP server found an address in its pool already in use.','Exclude static addresses from the pool (ip dhcp excluded-address).','router'],
 ['Windows has detected an IP address conflict','Windows','Another device on the network has the same IP.','Use DHCP, or pick a free static IP outside the DHCP pool.','server'],
 ['No internet, secured / Ethernet doesn’t have a valid IP configuration','Windows','No DHCP lease (169.254.x.x) or a wrong static configuration.','ipconfig /renew; check the cable/VLAN/DHCP server; set to automatic.','router'],
 ['DNS server isn’t responding','Windows','The PC reaches the network but its DNS server does not answer.','Check the DNS settings, ping the DNS server, try 1.1.1.1 to test.','server'],
 ['Request timed out. (ping)','Windows / Linux','No reply came back: host down, firewall dropping ICMP, or a routing problem.','Ping the gateway first, then hops further out (traceroute).','router'],
 ['Destination host unreachable','Windows / Linux','No route, or ARP for the next hop failed (often wrong subnet or gateway).','Check the IP/mask/gateway and the routing table.','router'],
 ['TTL expired in transit','Windows','The packet looped between routers until TTL hit zero: a routing loop.','Traceroute to find the loop, then fix the conflicting routes.','router'],
 ['General failure. (ping)','Windows','The local stack cannot send at all: adapter disabled, no IP, or a VPN/filter driver blocking.','Check that the adapter is enabled and has an IP; disable VPN filters.','nic'],
 ['ERR_NAME_NOT_RESOLVED / DNS_PROBE_FINISHED_NXDOMAIN','Browser','DNS could not find the name (typo, missing record, DNS down).','Check the spelling, run nslookup, check the DNS server and records.','server'],
 ['ERR_CONNECTION_REFUSED','Browser','The server answered “nothing listens on this port”.','Start the service or fix its port; check the port forward.','server'],
 ['ERR_CONNECTION_TIMED_OUT','Browser','No answer at all: firewall dropping, wrong IP, host down.','Check firewall rules/NAT, the server IP and its default gateway.','firewall'],
 ['ERR_PROXY_CONNECTION_FAILED','Browser','The browser is set to use a proxy that is not reachable.','Turn off the manual proxy or fix the PAC/proxy address.','firewall'],
 ['NET::ERR_CERT_DATE_INVALID / ERR_CERT_COMMON_NAME_INVALID','Browser','The TLS certificate expired or does not match the site name.','Renew the certificate; include all names (SAN); check the PC clock.','lb'],
 ['502 Bad Gateway','Browser / proxy','The proxy or load balancer got a bad response from the backend.','Check the backend app logs and the health of pool members.','lb'],
 ['503 Service Unavailable','Browser / proxy','No healthy backend, or the server is overloaded or in maintenance.','Check health monitors and pool status; scale out.','lb'],
 ['504 Gateway Timeout','Browser / proxy','The backend took too long to answer.','Find the slow query or service; raise the timeout only if justified.','lb'],
 ['connect: Network is unreachable','Linux','No route to that network (often no default gateway).','ip route add default via <gateway>.','server'],
 ['Temporary failure in name resolution','Linux','DNS lookup failed: no or wrong nameserver, or no route to it.','Check /etc/resolv.conf and the route to the DNS server.','server'],
 ['bind() to 0.0.0.0:80 failed (98: Address already in use)','Linux','Another process already listens on that port.','ss -tlnp to find it; stop/disable it or change the port.','server'],
 ['ssh: connect to host 10.0.0.5 port 22: Connection refused','Linux','The host is reachable but nothing listens on port 22.','Start sshd; check that it listens on that port.','server'],
 ['Permission denied (publickey)','Linux','The server rejected your SSH key.','Use the right key/user; check authorized_keys permissions (600).','server'],
 ['RTNETLINK answers: File exists','Linux','You tried to add a route or address that already exists.','Use ip route replace, or delete the old one first.','server'],
 ['Authentication failed / Incorrect password (Wi-Fi)','Wi-Fi','Wrong passphrase, or the client does not support the security mode (e.g. WPA3-only).','Re-enter the passphrase; use WPA2/WPA3 transition mode for old clients.','ap'],
 ['EAP timeout / RADIUS server not responding','Wi-Fi','802.1X cannot reach RADIUS, or the shared secret is wrong.','Check the RADIUS IP, the port 1812 path and the shared secret on both sides.','ap'],
 ['DHCPDISCOVER … no free leases','DHCP server','The DHCP pool is full.','Enlarge the pool, shorten leases, remove stale reservations.','server'],
 ['DHCPNAK','DHCP','The server refused the client’s requested address (wrong subnet, e.g. after moving networks).','The client restarts DORA automatically; check the scope if it repeats.','server'],
 ['SERVFAIL','DNS','The DNS server failed to answer (broken forwarder, DNSSEC validation failure, unreachable authoritative server).','Check forwarders, DNSSEC and upstream reachability.','server'],
 ['NXDOMAIN','DNS','The name does not exist in DNS.','Create the record, or fix the typo / search domain.','server'],
 ['NO_PROPOSAL_CHOSEN','IPsec VPN','The two ends could not agree on encryption, hash, DH group or PFS.','Make Phase 1/2 settings identical on both peers.','firewall'],
 ['AUTHENTICATION_FAILED (IKE)','IPsec VPN','Pre-shared keys or certificates do not match.','Re-enter the PSK on both sides; check certificate trust.','firewall'],
 ['TS_UNACCEPTABLE','IPsec VPN','Traffic selectors (local/remote subnets) do not mirror each other.','Make local and remote subnets exact mirrors on both ends.','firewall'],
 ['SIP/2.0 401 Unauthorized / 403 Forbidden','VoIP','A phone or trunk failed SIP authentication.','Check the extension secret or trunk credentials.','server'],
 ['One-way audio','VoIP','RTP media cannot reach one side, nearly always NAT.','Set the external IP on the PBX, forward RTP ports, disable SIP ALG.','firewall']];
const ERRPL=['All','Cisco IOS','Windows','Linux','Browser','Wi-Fi','DHCP','DNS','IPsec VPN','VoIP'];
let errPl='All';
function errRender(){const q=($('#errQ').value||'').toLowerCase().trim(),R=ERRS.filter(e=>(errPl==='All'||e[1].includes(errPl.replace(' server','')))&&(!q||e.join(' ').toLowerCase().includes(q)));
 $('#errPl').innerHTML=ERRPL.map(p=>`<button class="chip${p===errPl?' on':''}" data-p="${p}">${p}</button>`).join('');
 $('#errList').innerHTML=R.map(e=>`<details class="errit"><summary><code>${esc(e[0])}</code><span class="embadge">${esc(e[1])}</span></summary><div class="errb"><p><b>What it means.</b> ${esc(e[2])}</p><p class="errfix"><b>How to fix.</b> ${esc(e[3])}</p>${TSD[e[4]]?`<button class="btn sm" data-ts="${e[4]}">${ico('wrench')}${esc((DEVNAME[e[4]]||e[4]))} troubleshooting</button>`:''}</div></details>`).join('')||'<p class="muted">No matching error.</p>';$('#errN').textContent=`${R.length} of ${ERRS.length}`}
const DEVNAME={router:'Router',switch:'Switch',l3switch:'Layer 3 switch',hub:'Hub',firewall:'Firewall',ap:'Access point',modem:'Modem',lb:'Load balancer',ids:'IDS/IPS',repeater:'Repeater',bridge:'Bridge',gateway:'IoT gateway',nic:'NIC',server:'Server'};

/* device modal tabs */
let dxTab='ov',dxId=null,dxSel=null,dxPending=null;
function dxTS(id){return (TSD[id]||[]).map((t,i)=>`<details class="tsdv"${i===0?' open':''}><summary><b>${esc(t[0])}</b></summary><div class="tsdb"><p><span class="tsl s">Symptoms</span>${esc(t[1])}</p><p><span class="tsl c">Likely causes</span>${esc(t[2])}</p><div><span class="tsl k">Check, in order</span><ol>${t[3].split(' · ').map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div><p><span class="tsl f">Fix</span>${esc(t[4])}</p>${t[5]&&t[5]!=='—'?`<p class="tscmd">${t[5].split(' · ').map(c=>`<code>${esc(c)}</code>`).join(' ')}</p>`:''}</div></details>`).join('')||'<p class="muted">No guide for this device yet.</p>'}
function dxInfo(id,k){const c=(INSIDE[id]||{c:[]}).c.find(x=>x[0]===k);return c?`<b>${esc(c[1])}</b><p>${esc(c[7])}</p>`:'<p class="muted">Tap any component on the board to learn what it does. The coloured dots trace the path a packet takes through the hardware.</p>'}
function dxRender(){const B=$('#devBody');if(!B||!dxId)return;let bar=B.querySelector('.dxbar');const ov=B.querySelector('.dxov');
 if(!bar){const kids=[...B.childNodes];const w=document.createElement('div');w.className='dxov';kids.forEach(n=>w.appendChild(n));B.innerHTML='';bar=document.createElement('div');bar.className='tabs dxbar';B.append(bar,w);const p=document.createElement('div');p.className='dxpane';B.appendChild(p)}
 if(!INSIDE[dxId]&&!TSD[dxId])dxTab='ov';bar.hidden=!INSIDE[dxId]&&!TSD[dxId];bar.innerHTML=[['ov','Overview'],['in','Inside'],['ts','Troubleshoot']].filter(([k])=>k==='ov'||(k==='in'?INSIDE[dxId]:TSD[dxId])).map(([k,t])=>`<button class="chip${k===dxTab?' on':''}" data-dx="${k}">${t}</button>`).join('');
 B.querySelector('.dxov').hidden=dxTab!=='ov';const P=B.querySelector('.dxpane');P.hidden=dxTab==='ov';
 if(dxTab==='in')P.innerHTML=`<div class="infig">${inSVG(dxId,dxSel)}</div><div class="ininfo" aria-live="polite">${dxInfo(dxId,dxSel)}</div><div class="inlist">${(INSIDE[dxId]||{c:[]}).c.map(c=>`<button class="chip${c[0]===dxSel?' on':''}" data-ic="${c[0]}">${esc(c[1])}</button>`).join('')}</div>`;
 if(dxTab==='ts')P.innerHTML=dxTS(dxId)}
const DXA={vpn:'firewall',proxy:'firewall',poe:'switch',ont:'modem',nas:'server',pbx:'server',cdn:'server',wlc:'ap'};
function devExtra(id){id=INSIDE[id]?id:(DXA[id]||id);dxId=id;dxSel=null;dxTab=dxPending||'ov';dxPending=null;dxRender();if(dxTab!=='ov')$('#devModal .mbox').scrollTop=0}
function dxInit(){const B=$('#devBody');B.addEventListener('click',e=>{const t=e.target.closest('[data-dx]');if(t){dxTab=t.dataset.dx;dxRender();return}const c=e.target.closest('[data-ic]');if(c){dxSel=dxSel===c.dataset.ic?null:c.dataset.ic;dxRender()}});
 B.addEventListener('keydown',e=>{const c=e.target.closest('g[data-ic]');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();dxSel=c.dataset.ic;dxRender();const n=$('#devBody g[data-ic="'+dxSel+'"]');n&&n.focus()}});
 $('#errQ').oninput=errRender;$('#errPl').onclick=e=>{const b=e.target.closest('[data-p]');if(b){errPl=b.dataset.p;errRender()}};
 $('#errList').onclick=e=>{const b=e.target.closest('[data-ts]');if(b){dxPending='ts';NB.openDevice(b.dataset.ts)}};errRender()}

/* ================= OSI model: explorer, header inspector, overhead calculator, layer game ================= */
const OCOL={7:'#8b5cf6',6:'#ec4899',5:'#e5a00d',4:'#10b981',3:'#3b82f6',2:'#06b6d4',1:'#64748b'};
const ONAME={7:'Application',6:'Presentation',5:'Session',4:'Transport',3:'Network',2:'Data Link',1:'Physical'};
const OSIX={
 7:{addr:'Names and URLs (www.example.com, alice@example.com)',pdu:'Data',hdr:'HTTP method, path, Host, headers such as Cookie and User-Agent, status codes',pr:[['HTTP / HTTPS','80 / 443'],['DNS','53'],['SMTP / IMAP','25, 587 / 993'],['SSH','22'],['DHCP','67/68'],['SNMP','161/162'],['FTP / SFTP','21 / 22'],['RDP','3389']],dev:'Web/app servers, proxies, WAFs, load balancers (L7), next-gen firewalls',ana:'The letter itself: what you actually want to say.',iss:[['Website shows 404 / 500 errors','Check the URL, app logs and the backend','curl -I https://site'],['Name does not resolve','Check DNS records and the resolver','nslookup name · dig name'],['Email bounces','Check MX, SPF and DKIM records','dig MX domain']],atk:[['Phishing, SQL injection, XSS','WAF, input validation, user training, MFA'],['DNS spoofing','DNSSEC, encrypted DNS (DoH/DoT)'],['HTTP floods (L7 DDoS)','CDN, rate limiting, bot protection']],tip:'Layer 7 is the protocol the app uses, not the app itself: Chrome is not Layer 7, HTTP is.'},
 6:{addr:'—',pdu:'Data',hdr:'Content-Type, encoding (UTF-8), compression flags, TLS record type and version',pr:[['TLS / SSL','(encryption)'],['UTF-8, ASCII, Unicode','(character sets)'],['JPEG, PNG, MP4','(media formats)'],['gzip, Brotli','(compression)'],['MIME','(email attachments)']],dev:'TLS offload on load balancers, gateways that translate formats',ana:'Translating the letter into a language the reader understands, and sealing it in a tamper-proof envelope.',iss:[['Garbled characters (mojibake)','Mismatched character encoding','check Content-Type charset'],['Certificate warnings','Expired, untrusted or wrong-name certificate','openssl s_client -connect host:443'],['Files corrupt after transfer','FTP in ASCII mode instead of binary','use binary mode']],atk:[['SSL stripping / downgrade','HSTS, TLS 1.2+ only'],['Weak ciphers','Disable RC4, 3DES and old TLS versions']],tip:'In TCP/IP, layers 5–7 are merged into the Application layer. Exams often place TLS at layer 6 (encryption) even though it runs on top of TCP.'},
 5:{addr:'Session IDs / tokens',pdu:'Data',hdr:'Session identifiers, checkpoints, dialogue control (who speaks when)',pr:[['NetBIOS session','139'],['RPC','135 (MS-RPC)'],['SMB sessions','445'],['PPTP / L2TP control','1723 / 1701'],['SIP dialogs','5060']],dev:'Gateways, application firewalls that track sessions',ana:'Agreeing to start a phone call, taking turns, and saying goodbye.',iss:[['Logged out unexpectedly','Session timeout or a lost session cookie (load balancer without persistence)','check persistence / timeouts'],['Remote desktop drops','Idle timeouts on firewalls or NAT','raise idle timeout, enable keepalives']],atk:[['Session hijacking','Secure + HttpOnly cookies, TLS everywhere, short session lifetimes'],['Session fixation','Issue a new session ID after login']],tip:'Session-layer functions (checkpointing, dialogue control) mostly live inside applications today.'},
 4:{addr:'Port numbers (0–65535)',pdu:'Segment (TCP) / Datagram (UDP)',hdr:'Source & destination port, sequence & acknowledgement numbers, flags (SYN, ACK, FIN, RST), window size, checksum',pr:[['TCP','reliable, ordered, connection-oriented'],['UDP','fast, connectionless'],['QUIC','reliable, encrypted, over UDP'],['SCTP','multi-stream (telecom)']],dev:'Stateful firewalls, L4 load balancers, NAT/PAT (rewrites ports)',ana:'Making sure every page of the letter arrives, in order, at the right person in the building (the port).',iss:[['Connection refused','Nothing is listening on that port','ss -tlnp · netstat -an'],['Connection times out','A firewall drops the port','telnet / Test-NetConnection host -Port 443'],['Slow transfers, retransmissions','Packet loss, small window, congestion','Wireshark: tcp.analysis.retransmission']],atk:[['SYN flood','SYN cookies, rate limits, DDoS protection'],['Port scanning','Default-deny firewall, close unused services, IDS'],['TCP session hijack / RST injection','Encryption (TLS/IPsec), randomised sequence numbers']],tip:'TCP = reliable (handshake, ACKs, retransmit). UDP = best effort (DNS, VoIP, streaming, DHCP). Well-known ports are 0–1023.'},
 3:{addr:'IP addresses (IPv4 32-bit, IPv6 128-bit)',pdu:'Packet',hdr:'Version, TTL / hop limit, protocol, source & destination IP, DSCP, fragmentation fields, checksum (IPv4)',pr:[['IPv4 / IPv6','routing'],['ICMP / ICMPv6','ping, traceroute, errors'],['OSPF, EIGRP, BGP, RIP','routing protocols'],['IPsec','encryption'],['ARP (bridges 2↔3)','IP → MAC']],dev:'Routers, Layer 3 switches, firewalls',ana:'The postal address and the sorting offices that pick the route between cities.',iss:[['Cannot reach other networks','Wrong default gateway or subnet mask','ipconfig /all · ip route'],['Destination unreachable','Missing route','traceroute · show ip route'],['Address conflict','Duplicate IP','arp -a · check DHCP']],atk:[['IP spoofing','Ingress filtering (BCP 38), uRPF'],['Routing attacks (BGP hijack)','RPKI, route filtering'],['ICMP floods / smurf','Rate-limit ICMP, block directed broadcasts']],tip:'Routers separate broadcast domains. TTL is decremented at every router; at 0 the packet is dropped and ICMP Time Exceeded is sent.'},
 2:{addr:'MAC addresses (48-bit, e.g. a4:83:e7:2c:10:5b)',pdu:'Frame',hdr:'Destination MAC, source MAC, EtherType (0x0800 = IPv4), optional 802.1Q VLAN tag, FCS (CRC) trailer',pr:[['Ethernet (802.3)','wired LAN'],['Wi-Fi (802.11)','wireless LAN'],['802.1Q','VLAN tagging'],['STP / RSTP','loop prevention'],['LACP','link aggregation'],['PPP / HDLC','serial WAN links']],dev:'Switches, bridges, access points, NICs',ana:'Moving the parcel between neighbouring sorting offices on one road, using local door numbers.',iss:[['Device in the wrong network','Port in the wrong VLAN','show vlan brief · show interfaces trunk'],['Network meltdown','Switching loop / broadcast storm','show spanning-tree'],['Port disabled','Port security / BPDU guard violation','show interfaces status err-disabled']],atk:[['MAC flooding','Port security'],['ARP spoofing','Dynamic ARP Inspection'],['VLAN hopping','Disable DTP, unused native VLAN'],['Rogue DHCP','DHCP snooping']],tip:'Switches separate collision domains (every port is its own) but not broadcast domains (unless you use VLANs). Layer 2 has two sublayers: LLC and MAC.'},
 1:{addr:'—',pdu:'Bits',hdr:'No header: preamble and line coding, voltage levels, light pulses or radio modulation',pr:[['Copper (Cat5e–Cat8)','RJ45'],['Fiber (single/multimode)','LC, SC'],['Radio (Wi-Fi, 5G)','antennas'],['Coax (DOCSIS)','F-type'],['DSL','RJ11']],dev:'Hubs, repeaters, media converters, modems, cables, transceivers',ana:'The road, the lorry and the fuel: the physical way the signal travels.',iss:[['No link light','Unplugged or damaged cable, dead port','swap cable · cable tester'],['CRC / input errors','Bad cable, interference, dirty fiber','show interfaces · TDR test'],['Link at 100 Mb instead of 1 Gb','Broken pair in the cable','ethtool eth0']],atk:[['Wiretapping','Fiber, encryption, locked comms rooms'],['Jamming (wireless)','Spectrum analysis, wired backup'],['Physical theft / rogue devices','Physical security, 802.1X, disable unused ports']],tip:'Troubleshoot bottom-up: always check Layer 1 first. Most network faults are cables, power or connectors.'}};
/* real-looking HTTPS frame: laptop → web server, TCP PSH/ACK carrying a TLS application-data record */
function oFrame(){const enc=[...Array(37)].map((_,i)=>(i*73+41)%256);const F=[];const add=(n,l,b,v,d)=>F.push({n,l,b,v,d});
 add('Destination MAC',2,[0x00,0x1a,0x2b,0x3c,0x4d,0x01],'00:1a:2b:3c:4d:01','The next hop on this link: the default gateway’s MAC (learned with ARP), not the web server’s.');
 add('Source MAC',2,[0xa4,0x83,0xe7,0x2c,0x10,0x5b],'a4:83:e7:2c:10:5b','The laptop’s NIC. The first 3 bytes (a4:83:e7) are the vendor OUI.');
 add('EtherType',2,[0x08,0x00],'0x0800 = IPv4','Tells the receiver what is inside: 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP, 0x8100 VLAN tag.');
 const ip=[0x45,0x00,0x00,0x52,0x1c,0x46,0x40,0x00,0x40,0x06,0x00,0x00,0xc0,0xa8,0x01,0x0a,0x5d,0xb8,0xd7,0x0e];let sum=0;for(let i=0;i<20;i+=2)sum+=(ip[i]<<8)|ip[i+1];while(sum>>16)sum=(sum&0xffff)+(sum>>16);const ck=(~sum)&0xffff;ip[10]=ck>>8;ip[11]=ck&255;
 add('Version + IHL',3,[ip[0]],'4 / 5 (20 bytes)','IP version 4; header length 5 × 4 = 20 bytes (no options).');
 add('DSCP / ECN',3,[ip[1]],'0 (best effort)','QoS marking. Voice would be 46 (EF) so routers prioritise it.');
 add('Total length',3,[ip[2],ip[3]],'82 bytes','IP header + TCP header + payload. Must fit the link MTU (1500 on Ethernet).');
 add('Identification',3,[ip[4],ip[5]],'0x1c46','Used to reassemble fragments of the same packet.');
 add('Flags + fragment offset',3,[ip[6],ip[7]],'DF set, offset 0','Don’t Fragment is set: if the packet is too big, routers drop it and send ICMP “fragmentation needed” (used by Path MTU Discovery).');
 add('TTL',3,[ip[8]],'64','Time to live: every router subtracts 1. At 0 the packet is dropped, preventing loops. Traceroute exploits this.');
 add('Protocol',3,[ip[9]],'6 = TCP','What the IP payload is: 6 TCP, 17 UDP, 1 ICMP, 50 ESP (IPsec).');
 add('Header checksum',3,[ip[10],ip[11]],'0x'+ck.toString(16).padStart(4,'0'),'Computed over the IP header only (correctly, in this example). Every router recalculates it because TTL changes. IPv6 dropped this field.');
 add('Source IP',3,ip.slice(12,16),'192.168.1.10','The laptop’s private address. NAT on the router will replace it with the public IP.');
 add('Destination IP',3,ip.slice(16,20),'93.184.215.14','The web server. Unlike the MAC, this stays the same end to end.');
 add('Source port',4,[0xc7,0x38],'51000','An ephemeral port chosen by the laptop’s OS to identify this connection.');
 add('Destination port',4,[0x01,0xbb],'443 (HTTPS)','The well-known port of the service.');
 add('Sequence number',4,[0x3b,0x9a,0xca,0x01],'1000000001','Byte position of this data in the stream, so the receiver can reorder and detect loss.');
 add('Acknowledgement',4,[0x00,0x0f,0x42,0x41],'1000001','Next byte the laptop expects from the server.');
 add('Data offset + flags',4,[0x50,0x18],'20 bytes · PSH, ACK','Header length 5 × 4 = 20 bytes. Flags: PSH (deliver now) and ACK. A SYN, FIN or RST would show here.');
 add('Window size',4,[0xfa,0xf0],'64240','How many bytes the sender may transmit before waiting for an ACK (flow control).');
 add('TCP checksum',4,[0x7e,0x21],'0x7e21','Covers header, data and a pseudo-header with the IPs.');
 add('Urgent pointer',4,[0x00,0x00],'0','Almost never used.');
 add('TLS record header',6,[0x17,0x03,0x03,0x00,0x25],'Application Data · TLS 1.2 framing · 37 bytes','Record type 23 (application data). TLS 1.3 still writes 0x0303 here for compatibility.');
 add('Encrypted HTTP request',7,enc,'GET / HTTP/1.1 … (encrypted)','The actual HTTP request, encrypted with AES-GCM. Only the browser and server can read it; the last 16 bytes are the authentication tag.');
 add('FCS (CRC-32)',2,[0x9c,0x4e,0x1a,0xd7],'0x9c4e1ad7','Frame Check Sequence: the receiver recomputes the CRC and drops the frame if it does not match (CRC error).');
 return F}
let oF=null,oSel=0,oTab=7,oG={mode:'mix',q:[],i:0,score:0,streak:0,ans:null};
function oExplorer(){const X=OSIX[oTab],c=OCOL[oTab];
 $('#ox1Tabs').innerHTML=[7,6,5,4,3,2,1].map(n=>`<button class="oxl${n===oTab?' on':''}" data-n="${n}" style="--c:${OCOL[n]}"><b>${n}</b>${ONAME[n]}</button>`).join('');
 $('#ox1Body').innerHTML=`<div class="oxhead" style="--c:${c}"><div><span class="oxn">Layer ${oTab}</span><h3>${ONAME[oTab]}</h3></div><div class="oxana">${ico('info')}<span>${X.ana}</span></div></div>
  <div class="oxgrid"><div class="oxk"><span>PDU</span><b>${X.pdu}</b></div><div class="oxk"><span>Addressing</span><b>${X.addr}</b></div><div class="oxk wide"><span>Header contents</span><b>${X.hdr}</b></div><div class="oxk wide"><span>Devices</span><b>${X.dev}</b></div></div>
  <h4>Protocols &amp; ports</h4><div class="oxpr">${X.pr.map(([p,q])=>`<span class="oxchip" style="--c:${c}"><b>${p}</b>${q}</span>`).join('')}</div>
  <div class="oxcols"><div><h4>Common problems</h4>${X.iss.map(([s,w,cmd])=>`<div class="oxiss"><b>${s}</b><span>${w}</span><code>${esc(cmd)}</code></div>`).join('')}</div>
  <div><h4>Attacks &amp; defences</h4>${X.atk.map(([a,d])=>`<div class="oxatk"><b>${a}</b><span>${d}</span></div>`).join('')}</div></div>
  <p class="oxtip">${ico('star')}<span><b>Exam tip:</b> ${X.tip}</span></p>`}
function oInspector(){if(oFS)return oInspector2();const F=oF,tot=F.reduce((a,f)=>a+f.b.length,0);let off=0;F.forEach(f=>{f.o=off;off+=f.b.length});
 const groups=[[2,'Ethernet header',[0,1,2]],[3,'IPv4 header',[3,4,5,6,7,8,9,10,11,12]],[4,'TCP header',[13,14,15,16,17,18,19,20]],[6,'TLS',[21]],[7,'Data',[22]],[2,'FCS',[23]]];
 $('#ox2Bar').innerHTML=groups.map(([l,t,ix])=>{const n=ix.reduce((a,i)=>a+F[i].b.length,0);return `<button class="oxseg${ix.includes(oSel)?' on':''}" data-f="${ix[0]}" style="--c:${OCOL[l]};flex:${Math.max(n,9)}"><b>${t}</b><span>L${l} · ${n} B</span></button>`}).join('');
 const fs=groups.find(g=>g[2].includes(oSel));
 $('#ox2Fields').innerHTML=fs[2].map(i=>`<button class="oxf${i===oSel?' on':''}" data-f="${i}" style="--c:${OCOL[F[i].l]};flex:${Math.max(2,F[i].b.length)}"><span>${F[i].n}</span><b>${esc(F[i].v.length>22?F[i].v.slice(0,20)+'…':F[i].v)}</b></button>`).join('');
 const f=F[oSel];$('#ox2Info').innerHTML=`<div class="oxfi" style="--c:${OCOL[f.l]}"><span class="oxn">Layer ${f.l} · ${ONAME[f.l]} · bytes ${f.o}–${f.o+f.b.length-1} (${f.b.length} B)</span><h4>${f.n}</h4><p class="mono">${esc(f.v)}</p><p>${f.d}</p></div>`;
 const bytes=F.flatMap((x,i)=>x.b.map(v=>[v,i]));let h='';for(let r=0;r<bytes.length;r+=16){h+=`<div class="hxr"><span class="hxo">${r.toString(16).padStart(4,'0')}</span>${bytes.slice(r,r+16).map(([v,i])=>`<span class="hxb${i===oSel?' on':''}" data-f="${i}" style="--c:${OCOL[F[i].l]}">${v.toString(16).padStart(2,'0')}</span>`).join('')}<span class="hxa">${bytes.slice(r,r+16).map(([v,i])=>`<i class="${i===oSel?'on':''}" style="--c:${OCOL[F[i].l]}">${v>31&&v<127?esc(String.fromCharCode(v)):'.'}</i>`).join('')}</span></div>`}
 $('#ox2Hex').innerHTML=h;$('#ox2Tot').textContent=`${tot} bytes on the wire (+ 8 preamble, 12 inter-frame gap)`}
function oOverhead(){const P=+$('#ox3P').value,tr=$('#ox3T').value,nw=$('#ox3N').value,vl=$('#ox3V').checked,tls=$('#ox3S').checked,vpn=$('#ox3E').checked;
 const L=[];L.push(['Your data (payload)',P,7]);if(tls)L.push(['TLS record (header + tag)',22,6]);L.push([tr==='tcp'?'TCP header':'UDP header',tr==='tcp'?20:8,4]);L.push([nw==='v4'?'IPv4 header':'IPv6 header',nw==='v4'?20:40,3]);if(vpn)L.push(['IPsec ESP tunnel (new IP + ESP + IV + ICV + pad)',nw==='v4'?58:78,3]);L.push(['Ethernet header + FCS',18,2]);if(vl)L.push(['802.1Q VLAN tag',4,2]);L.push(['Preamble + inter-frame gap',20,1]);
 const tot=L.reduce((a,x)=>a+x[1],0),ipPkt=L.filter(x=>x[2]>=3).reduce((a,x)=>a+x[1],0),eff=P/tot*100;
 $('#ox3Bar').innerHTML=L.map(([t,n,l])=>`<span title="${t}: ${n} B" style="flex:${n};background:${OCOL[l]}"></span>`).join('');
 $('#ox3List').innerHTML=L.map(([t,n,l])=>`<li><i style="background:${OCOL[l]}"></i><span>${t}</span><b>${n} B</b><small>L${l}</small></li>`).join('');
 $('#ox3Out').innerHTML=`<div class="emtiles">${tile('On the wire',tot+' B')}${tile('IP packet',ipPkt+' B',ipPkt>1500?'bad':'ok')}${tile('Efficiency',eff.toFixed(1)+'%',eff>90?'ok':eff<50?'bad':'')}</div>${ipPkt>1500?`<p class="emnote bad">${ico('info')} The IP packet is ${ipPkt} B, over the 1500 B Ethernet MTU. It must be fragmented, or TCP must use a smaller MSS (${Math.max(0,1500-ipPkt+P)} B of payload fits).</p>`:`<p class="muted" style="font-size:13px">Tiny payloads (like a 20-byte VoIP sample or a TCP ACK) are mostly overhead; big transfers approach ${(1460/1538*100).toFixed(0)}% efficiency.</p>`}`}
const OGI=[
 ['HTTP',[7],'p','Web requests and responses.'],['DNS',[7],'p','Name resolution, used by applications.'],['SMTP',[7],'p','Email delivery protocol.'],['SSH',[7],'p','Remote shell protocol.'],['DHCP',[7],'p','An application-layer service, even though it configures IP.'],['SNMP',[7],'p','Network management protocol.'],
 ['TLS encryption',[6],'p','Encryption and data representation (taught at layer 6).'],['JPEG / PNG',[6],'u','Data formats are presentation.'],['UTF-8 / ASCII',[6],'u','Character encoding is presentation.'],['gzip compression',[6],'u','Compression is a presentation function.'],
 ['NetBIOS session',[5],'p','Session establishment.'],['RPC',[5],'p','Remote procedure call sessions.'],['Session checkpoints',[5],'u','Dialogue control and checkpointing.'],
 ['TCP',[4],'p','Reliable transport.'],['UDP',[4],'p','Connectionless transport.'],['Port numbers',[4],'u','Ports identify applications at layer 4.'],['Segment',[4],'u','The TCP PDU.'],['Flow control (windowing)',[4],'u','TCP windows control flow.'],
 ['IP',[3],'p','Logical addressing and routing.'],['ICMP',[3],'p','Ping and errors live with IP.'],['OSPF',[3],'p','A routing protocol.'],['Router',[3],'d','Routes packets by IP.'],['Packet',[3],'u','The layer 3 PDU.'],['IP address',[3],'u','Logical address.'],['Layer 3 switch',[3],'d','Routes between VLANs.'],
 ['Switch',[2],'d','Forwards frames by MAC.'],['Bridge',[2],'d','Joins segments by MAC.'],['Access point',[2],'d','Bridges Wi-Fi to Ethernet at layer 2.'],['MAC address',[2],'u','Hardware address.'],['Frame',[2],'u','The layer 2 PDU.'],['ARP',[2,3],'p','Resolves IP to MAC: usually taught as layer 2 (some say 2.5/3).'],['802.1Q VLAN tag',[2],'u','Inserted into the Ethernet frame.'],['FCS / CRC',[2],'u','Frame error check.'],['NIC',[1,2],'d','Has a MAC (L2) and drives the signal (L1).'],
 ['Hub',[1],'d','Repeats bits to all ports.'],['Repeater',[1],'d','Regenerates the signal.'],['Fiber cable',[1],'u','The physical medium.'],['Bits',[1],'u','The layer 1 PDU.'],['RJ45 connector',[1],'u','Physical connector.'],['Media converter',[1],'d','Converts copper ↔ fiber signals.'],
 ['Link light is off',[1],'x','No signal: check the cable and port.'],['Duplex mismatch, late collisions',[1,2],'x','Physical/data-link negotiation problem.'],['Port in the wrong VLAN',[2],'x','A switching (layer 2) configuration error.'],['Broadcast storm from a loop',[2],'x','Switching loop: STP is layer 2.'],['Wrong default gateway',[3],'x','Routing / IP configuration.'],['TTL expired in transit',[3],'x','A routing loop at layer 3.'],['Firewall blocks TCP 443',[4],'x','Port filtering is layer 4.'],['Lots of TCP retransmissions',[4],'x','Transport-layer reliability at work.'],['Logged out when the session times out',[5],'x','Session management.'],['TLS certificate expired',[6],'x','Encryption/presentation problem.'],['Garbled characters on a web page',[6],'x','Wrong character encoding.'],['HTTP 404 Not Found',[7],'x','The application answered: the page does not exist.'],['DNS name does not resolve',[7],'x','An application-layer service problem.']];
function oGameNew(){const pool=OGI.filter(x=>oG.mode==='mix'||(oG.mode==='pd'?['p'].includes(x[2]):oG.mode==='du'?['d','u'].includes(x[2]):x[2]==='x'));oG.q=pool.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).slice(0,10).map(x=>x[1]);oG.i=0;oG.score=0;oG.streak=0;oG.ans=null;oGame()}
function oGame(){const q=oG.q[oG.i],done=oG.i>=oG.q.length;
 $('#ox4Modes').innerHTML=[['mix','Mixed'],['pd','Protocols'],['du','Devices & units'],['x','Real problems']].map(([k,t])=>`<button class="chip${k===oG.mode?' on':''}" data-m="${k}">${t}</button>`).join('');
 $('#ox4Score').innerHTML=`Score <b>${oG.score}</b> / ${oG.q.length} · streak ${oG.streak}🔥 · best ${store.get('osiBest',0)}`;
 if(done){const best=store.get('osiBest',0);if(oG.score>best)store.set('osiBest',oG.score);if(oG.score===oG.q.length&&!prog.chal.osi){prog.chal.osi=1;refresh()}
  $('#ox4Q').innerHTML=`<div class="oxdone"><b>${oG.score} / ${oG.q.length}</b><span>${oG.score===oG.q.length?'Perfect! Every item on the right layer.':oG.score>=7?'Great work.':'Keep practising: read the explanations.'}</span><button class="btn pri" data-g="again">${ico('reset')}Play again</button></div>`;$('#ox4L').innerHTML='';return}
 $('#ox4Q').innerHTML=`<div class="oxq" draggable="true" id="ox4Item"><span class="muted">${oG.i+1} / ${oG.q.length} · ${{p:'protocol',d:'device',u:'unit / concept',x:'problem'}[q[2]]}</span><b>${q[0]}</b>${oG.ans?`<p class="oxfb ${oG.ans.ok?'ok':'bad'}">${oG.ans.ok?'✔ Correct':'✘ It belongs to layer '+q[1].join(' or ')}: ${q[3]}</p><button class="btn sm pri" data-g="next">Next ${ico('arrow')}</button>`:'<small class="muted">Tap a layer below, or drag this card onto it.</small>'}</div>`;
 $('#ox4L').innerHTML=[7,6,5,4,3,2,1].map(n=>`<button class="oxdrop${oG.ans&&q[1].includes(n)?' right':''}${oG.ans&&oG.ans.pick===n&&!oG.ans.ok?' wrong':''}" data-n="${n}" style="--c:${OCOL[n]}"${oG.ans?' disabled':''}><b>${n}</b>${ONAME[n]}</button>`).join('')}
function oPick(n){const q=oG.q[oG.i];if(!q||oG.ans)return;const ok=q[1].includes(n);oG.ans={ok,pick:n};if(ok){oG.score++;oG.streak++}else oG.streak=0;oGame()}
function osiXInit(){const sec=document.querySelector('[data-view="osi"]');if(!sec)return;const w=document.createElement('div');w.className='oxwrap';
 w.innerHTML=`<div class="card pad"><h3>Layer explorer</h3><p class="muted" style="font-size:14px;margin:4px 0 12px">Everything about each layer: what it adds, what lives there, what breaks and how it is attacked.</p><div class="oxtabs" id="ox1Tabs"></div><div id="ox1Body"></div></div>
 <div class="card pad"><div class="row" style="justify-content:space-between;align-items:baseline"><h3>Packet header inspector</h3><span class="muted mono" id="ox2Tot" style="font-size:12px"></span></div><p class="muted" style="font-size:14px;margin:4px 0 12px">A real HTTPS frame from a laptop (192.168.1.10) to a web server (93.184.215.14). Click any header, field or byte.</p>
  <div class="oxbar" id="ox2Bar"></div><div class="oxfields" id="ox2Fields"></div><div class="grid2 oxinsp"><div id="ox2Info"></div><div class="oxhex" id="ox2Hex" aria-label="Hex dump"></div></div></div>
 <div class="grid2"><div class="card pad"><h3>Overhead calculator</h3><p class="muted" style="font-size:14px;margin:4px 0 12px">How many bytes each layer adds around your data.</p>
  <div class="emform"><label class="emf"><span>Payload: <b id="ox3Pv"></b> bytes</span><input type="range" id="ox3P" min="1" max="1500" value="1000"></label>${fS('ox3T_','Transport','tcp',[['tcp','TCP (20 B)'],['udp','UDP (8 B)']]).replace('data-k="ox3T_"','id="ox3T"')}${fS('ox3N_','Network','v4',[['v4','IPv4 (20 B)'],['v6','IPv6 (40 B)']]).replace('data-k="ox3N_"','id="ox3N"')}</div>
  <div class="row" style="gap:14px;margin:6px 0"><label class="emt"><input type="checkbox" id="ox3S">TLS</label><label class="emt"><input type="checkbox" id="ox3E">IPsec VPN tunnel</label><label class="emt"><input type="checkbox" id="ox3V">VLAN tag</label></div>
  <div class="oxobar" id="ox3Bar"></div><ul class="oxol" id="ox3List"></ul><div id="ox3Out"></div></div>
 <div class="card pad"><div class="row" style="justify-content:space-between;align-items:center"><h3>Which layer?</h3><span class="muted" id="ox4Score" style="font-size:13px"></span></div><div class="tabs" id="ox4Modes" style="margin:8px 0"></div><div id="ox4Q"></div><div class="oxdrops" id="ox4L"></div></div></div>
 <div class="card pad"><h3>Three ways to slice the stack</h3><p class="muted" style="font-size:14px;margin:4px 0 12px">The OSI model is for teaching and troubleshooting; the internet actually runs on the TCP/IP model. Many textbooks use a 5-layer hybrid.</p><div class="oxcmp" id="ox5"></div></div>`;
 sec.appendChild(w);oF=oFrame();oSel=13;
 $('#ox5').innerHTML=`<div class="oxcc"><h4>OSI (7)</h4>${[7,6,5,4,3,2,1].map(n=>`<div style="--c:${OCOL[n]}"><b>${n}</b> ${ONAME[n]}</div>`).join('')}</div>
  <div class="oxcc"><h4>Hybrid (5)</h4><div style="--c:${OCOL[7]};flex:3"><b>5</b> Application</div><div style="--c:${OCOL[4]}"><b>4</b> Transport</div><div style="--c:${OCOL[3]}"><b>3</b> Network</div><div style="--c:${OCOL[2]}"><b>2</b> Data link</div><div style="--c:${OCOL[1]}"><b>1</b> Physical</div></div>
  <div class="oxcc"><h4>TCP/IP (4)</h4><div style="--c:${OCOL[7]};flex:3"><b>4</b> Application</div><div style="--c:${OCOL[4]}"><b>3</b> Transport</div><div style="--c:${OCOL[3]}"><b>2</b> Internet</div><div style="--c:${OCOL[2]};flex:2"><b>1</b> Network access (link)</div></div>
  <div class="oxcc oxcx"><h4>PDU · address · example</h4><div style="--c:${OCOL[7]};flex:3"><b>Data</b> URL / name · HTTP, DNS, TLS</div><div style="--c:${OCOL[4]}"><b>Segment</b> port · TCP 443</div><div style="--c:${OCOL[3]}"><b>Packet</b> IP · 93.184.215.14</div><div style="--c:${OCOL[2]}"><b>Frame</b> MAC · a4:83:e7…</div><div style="--c:${OCOL[1]}"><b>Bits</b> — · light, voltage</div></div>`;
 oExplorer();oInspector();oOverhead();oGameNew();
 $('#ox1Tabs').onclick=e=>{const b=e.target.closest('[data-n]');if(b){oTab=+b.dataset.n;oExplorer()}};
 w.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&w.contains(f)&&f.closest('#ox2Bar,#ox2Fields,#ox2Hex')){oSel=+f.dataset.f;oInspector()}});
 ['ox3P','ox3T','ox3N','ox3S','ox3E','ox3V'].forEach(id=>$('#'+id).addEventListener('input',()=>{$('#ox3Pv').textContent=$('#ox3P').value;oOverhead()}));$('#ox3Pv').textContent=$('#ox3P').value;
 $('#ox4Modes').onclick=e=>{const b=e.target.closest('[data-m]');if(b){oG.mode=b.dataset.m;oGameNew()}};
 $('#ox4L').onclick=e=>{const b=e.target.closest('[data-n]');if(b)oPick(+b.dataset.n)};
 $('#ox4Q').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='next'){oG.i++;oG.ans=null;oGame()}else oGameNew()};
 $('#ox4Q').addEventListener('dragstart',e=>{if(e.target.id==='ox4Item')e.dataTransfer.setData('text/plain','osi')});
 $('#ox4L').addEventListener('dragover',e=>{const b=e.target.closest('[data-n]');if(b){e.preventDefault();b.classList.add('over')}});$('#ox4L').addEventListener('dragleave',e=>{const b=e.target.closest('[data-n]');b&&b.classList.remove('over')});
 $('#ox4L').addEventListener('drop',e=>{const b=e.target.closest('[data-n]');if(b){e.preventDefault();oPick(+b.dataset.n)}});
 // clicking a layer in the existing stack also opens it in the explorer
 sec.querySelector('#osiStacks')?.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){oTab=+b.dataset.l;oExplorer()}})}

/* ================= use cases: more scenarios, flow player, filters, design advisor ================= */
const UC3=[
 {t:'Airport',ic:'globe',d:'Tens of thousands of passengers, airline systems, baggage handling and security cameras share one site. Each group is strictly separated, and critical systems are redundant.',ch:[['Passenger phones','phone','c-phone'],['High-density APs','ap','c-ap'],['Wireless controllers','ap','c-wlc'],['Segmented core','l3switch','c-l3sw'],['Next-gen firewalls','firewall','c-ngfw'],['Airline & baggage systems','server','c-server']],k:['VRFs / segmentation','Passpoint','Redundant cores','CCTV VLAN']},
 {t:'In-flight Wi-Fi',ic:'phone',d:'Passengers connect to cabin APs. A satellite modem links the aircraft to a ground station, and a gateway caps each user’s bandwidth to share a few hundred Mb/s.',ch:[['Passenger laptop','laptop','c-pc'],['Cabin APs','ap','c-ap'],['Onboard server & portal','server','c-server'],['Satellite modem','globe','c-sat'],['Ground station','globe','c-gnb'],['Internet','globe','c-cdn']],k:['LEO / GEO satellite','Captive portal','Traffic shaping','Caching']},
 {t:'Smart city traffic',ic:'sensor',d:'Traffic lights, cameras and road sensors report to a central traffic-control system over fiber and LTE, which adapts signal timing in real time.',ch:[['Road sensors & cameras','sensor','c-iot'],['Street cabinet switch','switch','c-indsw'],['LTE / fiber backhaul','cable','c-cell'],['City data centre','server','c-server'],['Traffic control software','chart','c-nms']],k:['Ruggedised switches','LTE-M','Edge analytics','OT security']},
 {t:'Power grid (SCADA)',ic:'bolt',d:'Substations are monitored and controlled by SCADA over a private network. Strict segmentation and one-way data diodes protect the grid from cyber attacks.',ch:[['RTUs & protection relays','tools','c-plc'],['Substation switch','switch','c-indsw'],['Private MPLS / microwave','route','c-mpls'],['Control-centre firewall','firewall','c-ngfw'],['SCADA servers','server','c-server'],['Historian (via data diode)','chart','c-siem']],k:['IEC 61850 / DNP3','Purdue model','PTP time sync','Data diode']},
 {t:'Esports arena',ic:'star',d:'Hundreds of players need the lowest possible latency, while the event is streamed live to millions. Game traffic, streaming and spectator Wi-Fi run on separate networks.',ch:[['Gaming PCs','pc','c-pc'],['Low-latency switches','switch','c-switch'],['Core router','router','c-router'],['Game servers (local)','server','c-server'],['Stream encoders','search','c-media'],['CDN for viewers','globe','c-cdn']],k:['Sub-ms LAN','QoS','DDoS protection','Multi-10G uplinks']},
 {t:'TV broadcast studio',ic:'search',d:'Cameras, microphones and video mixers now send uncompressed video over IP (SMPTE ST 2110). Precise PTP timing keeps every frame in sync.',ch:[['IP cameras & mics','search','c-cam'],['Media switches (100G)','switch','c-leaf'],['PTP grandmaster clock','clock','c-ntp'],['Production servers','server','c-server'],['Playout to viewers','globe','c-cdn']],k:['SMPTE ST 2110','PTP (IEEE 1588)','Multicast','Spine-leaf']},
 {t:'Warehouse robots (private 5G)',ic:'cable',d:'Autonomous robots move goods around a large warehouse. A private 5G network gives them reliable, low-latency wireless that roams smoothly across the floor.',ch:[['Robots & scanners','sensor','c-iot'],['Private 5G small cells','ap','c-small'],['On-site 5G core','server','c-vrouter'],['Warehouse management system','server','c-server'],['Cloud ERP','cloud','c-vpc']],k:['Private 5G','Network slicing','Edge computing','Seamless handover']},
 {t:'Telemedicine clinic',ic:'phone',d:'Doctors hold video consultations and read patient records remotely. Encrypted, prioritised video and strict access control protect sensitive health data.',ch:[['Doctor’s laptop','laptop','c-pc'],['Clinic Wi-Fi','ap','c-ap'],['SD-WAN edge','route','c-sdwan'],['ZTNA / identity','key','c-nac'],['Video platform & records','cloud','c-vpc']],k:['HIPAA / GDPR','MFA','QoS for video','Encryption']}];
const UCSEC={'Home network':'home','Smart home':'home','Remote worker':'home','Small office':'biz','Enterprise campus':'biz','Branch office VPN / SD-WAN':'biz','Retail store chain':'biz','Bank branch & ATMs':'biz','Hybrid cloud':'cloud','Data center':'cloud','Internet service provider':'cloud','Mobile 4G/5G network':'cloud','Video streaming & CDN':'cloud','Cloud-native application':'cloud','IoT and smart building':'ind','Factory & industrial (OT)':'ind','Remote site via satellite':'ind','Smart city traffic':'ind','Power grid (SCADA)':'ind','Warehouse robots (private 5G)':'ind','Public Wi-Fi (hotel, café)':'pub','Hospital & healthcare':'pub','School & university':'pub','Stadium & high-density Wi-Fi':'pub','Airport':'pub','In-flight Wi-Fi':'pub','Telemedicine clinic':'pub','Esports arena':'media','TV broadcast studio':'media'};
const UCS=[['all','All'],['home','Home'],['biz','Business'],['pub','Public & venues'],['ind','Industry & OT'],['cloud','Telecom & cloud'],['media','Media & events']];
const UCROLE={cloud:'The internet or a cloud provider: traffic crosses other networks here.',globe:'Wide-area or internet hop between sites.',modem:'Converts the ISP signal (cable, DSL or fiber) into Ethernet.',router:'Routes between networks and usually performs NAT at the edge.',firewall:'Inspects traffic and enforces the security policy.',switch:'Connects local devices and forwards frames by MAC address.',l3switch:'Routes between VLANs at wire speed in the core.',ap:'Bridges wireless clients onto the wired network.',server:'Hosts the application or data the user wants.',lb:'Spreads requests across healthy servers.',phone:'The user’s device starts the conversation.',laptop:'The user’s device starts the conversation.',pc:'The user’s device starts the conversation.',home:'The user’s device starts the conversation.',sensor:'Produces small, frequent readings or commands.',gateway:'Translates between protocols (Zigbee, LoRa, BLE → IP).',lock:'Secures access: VPN, payment terminal or web firewall.',key:'Checks identity and keys before granting access.',chart:'Collects logs and metrics for monitoring and analytics.',sandbox:'Containers or microservices run the application.',cable:'Long-distance transport: fiber, microwave or cellular backhaul.',tools:'Industrial controllers that run physical equipment.',search:'Cameras or media devices producing video.',route:'WAN path selection: MPLS, SD-WAN or VPN.',clock:'Distributes precise time so every device stays in sync.',bolt:'Powers or controls physical infrastructure.',star:'Handles its part of the journey.',book:'Handles its part of the journey.',brief:'Handles its part of the journey.',topo:'Handles its part of the journey.'};
const UCKW=[[/controller/i,'Centrally manages the access points: config, roaming and radio tuning.'],[/sd-wan/i,'Picks the best WAN link per application and encrypts the traffic.'],[/vpn|ipsec/i,'Encrypts traffic in a tunnel across the internet.'],[/nac|802\.1x|ztna|identity/i,'Checks who the user and device are before granting access.'],[/load balanc/i,'Spreads requests across healthy servers.'],[/cdn/i,'Serves cached content from a location close to the user.'],[/satellite/i,'Carries the link via satellite where there is no cable.'],[/ground station/i,'Connects the satellite link to the terrestrial internet.'],[/cell|gnodeb|small cell|5g core/i,'Mobile network: radio access and core that route traffic to the internet.'],[/olt|ont/i,'Fiber access network (PON) to the ISP.'],[/plc|rtu|relay/i,'Industrial controllers that run physical equipment.'],[/pbx/i,'Sets up and routes phone calls (SIP).'],[/siem|historian|monitor/i,'Collects logs and data for monitoring and analytics.'],[/hsm/i,'Protects cryptographic keys in tamper-proof hardware.'],[/waf|ddos/i,'Filters attacks before they reach the application.'],[/ptp|clock/i,'Distributes precise time so every device stays in sync.'],[/nvr|camera/i,'Captures or records video.'],[/dns/i,'Turns names into IP addresses.'],[/portal/i,'Shows the sign-in page and enforces usage limits.'],[/encoder|stream/i,'Encodes live video for streaming.'],[/core/i,'High-speed core: routes between all the networks on site.']];
let ucSec='all',ucQ='',ucTok=0;
function ucFilter(){const q=ucQ.toLowerCase();let n=0;$$('#ucGrid .uc').forEach(c=>{const h=c.querySelector('h3'),t=h.dataset.t||h.textContent,ok=(ucSec==='all'||(UCSEC[t]||'biz')===ucSec)&&(!q||c.textContent.toLowerCase().includes(q));c.hidden=!ok;if(ok)n++});
 $('#ucSec').innerHTML=UCS.map(([k,l])=>`<button class="chip${k===ucSec?' on':''}" data-s="${k}">${l}</button>`).join('');$('#ucN').textContent=`${n} scenario${n===1?'':'s'}`}
async function ucPlay(card){const tok=++ucTok,nodes=[...card.querySelectorAll('.chain .cn')],links=[...card.querySelectorAll('.chain .cl')],cap=card.querySelector('.ucap'),btn=card.querySelector('.ucplay');
 $$('#ucGrid .uc').forEach(c=>{c.classList.remove('playing');c.querySelectorAll('.act,.hop').forEach(x=>x.classList.remove('act','hop'))});card.classList.add('playing');btn.innerHTML=ico('pause')+'Stop';
 const alive=()=>tok===ucTok&&NB.curView()==='usecases',w=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,250):ms));
 const step=async(i,dir)=>{nodes.forEach(n=>n.classList.remove('act'));nodes[i].classList.add('act');const ic=nodes[i].dataset.ic;cap.innerHTML=`<span class="ucstep">${dir==='rep'?'Reply':'Step'} ${dir==='rep'?nodes.length-i:i+1}/${nodes.length}</span><b>${esc(nodes[i].textContent)}</b> — ${(UCKW.find(([re])=>re.test(nodes[i].textContent))||[0,UCROLE[ic]||'Handles its part of the journey.'])[1]}`};
 for(let i=0;i<nodes.length&&alive();i++){await step(i,'req');if(i<links.length){links[i].classList.add('hop');await w(1300);links[i].classList.remove('hop')}else await w(1300)}
 if(alive()){cap.innerHTML=`<span class="ucstep">Reply</span>The response travels back along the same chain to <b>${esc(nodes[0].textContent)}</b>.`;for(let i=nodes.length-1;i>=0&&alive();i--){nodes.forEach(n=>n.classList.remove('act'));nodes[i].classList.add('act');if(i>0){links[i-1].classList.add('hop','rev');await w(380);links[i-1].classList.remove('hop','rev')}else await w(500)}}
 if(tok===ucTok){card.classList.remove('playing');nodes.forEach(n=>n.classList.remove('act'));btn.innerHTML=ico('play')+'Play flow';if(alive())cap.innerHTML='<span class="ucstep">Done</span>Tap any device for details, or play again.'}}
/* design advisor */
function ucAdvise(){const g=k=>$('#ua'+k),T=g('T').value,U=+g('U').value,S=+g('N').value,need=k=>g(k).checked;$('#uaUv').textContent=U;$('#uaNv').textContent=S;
 const sw48=Math.max(1,Math.ceil(U*1.25/48)),aps=need('W')?Math.max(1,Math.ceil(U/(T==='venue'?60:25))):0,cams=need('C')?Math.max(2,Math.ceil(U/40)):0,phones=need('V')?U:0;
 const poeW=aps*25+cams*7+phones*6,ha=need('H')||T==='dc'||U>=500,big=U>=300||T==='campus';const B=[],tech=new Set(),why=[];const add=(q,n,d)=>B.push([q,n,d]);
 if(T==='home'){add(1,'Wi-Fi router (Wi-Fi 6/7) or mesh kit','Routing, NAT, firewall, DHCP and Wi-Fi in one box');if(U>8||need('W'))add(Math.max(0,Math.ceil(U/15)),'Mesh nodes','Fill dead zones; wired backhaul where possible');tech.add('WPA3');tech.add('Guest SSID');why.push('A single all-in-one router keeps a home simple; add mesh nodes instead of extenders for even coverage.')}
 else{add(ha?2:1,T==='branch'||S>1?'SD-WAN edge / next-gen firewall':'Next-gen firewall',ha?'Active/standby pair: no single point of failure at the edge':'Security, NAT, VPN and routing at the edge');
  if(big){add(ha?2:1,'Core / L3 switches','Inter-VLAN routing for the whole site');add(Math.ceil(sw48/8),'Distribution switches','Aggregates the access switches per building or floor');why.push(`With ${U} users a three-tier (or collapsed-core) design keeps the network scalable and fault-tolerant.`);tech.add('OSPF');tech.add('Three-tier / collapsed core')}
  else{why.push('A collapsed core (one L3 switch stack) is enough at this size; star topology to every desk and AP.');tech.add('Collapsed core')}
  add(sw48,`48-port access switches${poeW?' (PoE+)':''}`,`${U} users × 1.25 for printers, phones and growth${poeW?`; PoE budget ≈ ${poeW} W`:''}`);
  if(aps)add(aps,T==='venue'?'High-density Wi-Fi 6E/7 APs':'Wi-Fi 6/6E access points',`≈ ${T==='venue'?60:25} users per AP`);if(aps>10)add(1,'Wireless controller (or cloud management)','Central config, roaming and RF tuning');
  if(cams)add(cams,'IP cameras + NVR','On their own isolated VLAN');if(phones){add(1,'IP PBX or cloud phone system','SIP trunks to the phone network');tech.add('Voice VLAN');tech.add('QoS (DSCP EF)')}
  if(need('V')||need('C')||aps)tech.add('PoE+');tech.add('VLAN segmentation');
  if(need('G'))tech.add('Guest SSID + captive portal'),why.push('Guests get their own isolated VLAN and SSID with client isolation.');
  if(need('R')){add(1,'ZTNA or VPN gateway','Secure access for remote workers');tech.add('MFA');tech.add('ZTNA')}
  if(need('X')){add(1,'NAC / RADIUS server','802.1X for staff, profiling for IoT');add(1,'SIEM / log management','Audit trails for compliance');tech.add('802.1X');why.push('Compliance (PCI DSS, HIPAA, ISO 27001) needs strong access control, encryption and central logging.')}
  if(T==='dc'){add(2,'Spine switches (100G)','Leaf-spine fabric');add(Math.max(2,Math.ceil(U/40)),'Leaf / ToR switches (25G)','One pair per rack for dual-homed servers');add(2,'Load balancers (HA pair)','Distribute traffic and health-check servers');tech.add('Spine-leaf');tech.add('EVPN-VXLAN');why.push('Data centres use spine-leaf so every server is equally close to every other.')}
  if(T==='factory'){add(Math.ceil(U/16),'Industrial (DIN-rail) switches','Ruggedised for heat, dust and vibration, in a ring');add(1,'OT firewall / DMZ','Separates the plant floor from IT (Purdue model)');tech.add('Purdue model');tech.add('Ring redundancy')}
  if(S>1){tech.add(S>5?'SD-WAN hub-and-spoke':'Site-to-site VPN');why.push(`${S} sites: ${S>5?'SD-WAN with dual internet links per branch is cheaper and more flexible than MPLS.':'IPsec site-to-site VPNs over business broadband link the offices.'}`)}
  if(ha){add(T==='dc'?4:2,'UPS units','Keep the core and edge running through power cuts');tech.add('Redundant power');why.push('High availability: pairs of firewalls and core switches, dual uplinks and redundant power.')}
  if(need('S'))add(T==='dc'?0:1,'Server / NAS with backup','Local file storage with offsite or cloud backup');if(need('L'))tech.add('Cloud-first (SaaS)'),why.push('Mostly cloud apps: invest in internet bandwidth, redundant ISPs and identity security rather than on-site servers.')}
 const topo=T==='home'?'Star (with mesh Wi-Fi)':T==='dc'?'Spine-leaf':T==='factory'?'Ring + star (industrial)':big?'Three-tier / tree with redundant core':S>1?'Star at each site + hub-and-spoke WAN':'Star (collapsed core)';
 $('#uaOut').innerHTML=`<div class="emtiles">${tile('Topology',topo)}${tile('Access switch ports',sw48*48)}${tile('Access points',aps||'—')}${tile('PoE budget',poeW?poeW+' W':'—')}</div>
  <h4>Bill of materials</h4><table class="emtab"><thead><tr><th>Qty</th><th>Item</th><th>Why</th></tr></thead><tbody>${B.filter(b=>b[0]>0).map(([q,n,d])=>`<tr><td class="mono"><b>${q}</b></td><td><b>${n}</b></td><td class="muted">${d}</td></tr>`).join('')}</tbody></table>
  <h4>Key technologies</h4><div class="row" style="flex-wrap:wrap;gap:6px">${[...tech].map(t=>`<span class="badge">${t}</span>`).join('')}</div><h4>Design reasoning</h4><ul class="uawhy">${why.map(x=>`<li>${x}</li>`).join('')}</ul>`}
function ucMore(){const g=$('#ucGrid');if(!g)return;const base=g.children.length;
 g.insertAdjacentHTML('beforeend',UC3.map((u,i)=>`<article class="card uc" id="uc-${base+i}"><h3><span class="dico" style="width:40px;height:40px">${ico(u.ic)}</span>${u.t}<span class="badge newb">new</span></h3><p class="muted" style="margin-top:10px">${u.d}</p>
  <div class="chain">${u.ch.map((c,k)=>(k?'<span class="cl"></span>':'')+`<button class="cn" data-cat="${c[2]}" data-ic="${c[1]}">${ico(c[1])}${c[0]}</button>`).join('')}</div>
  <div class="row">${u.k.map(k=>`<span class="badge">${k}</span>`).join('')}</div></article>`).join(''));
 $$('#ucGrid .uc').forEach(c=>{const r=document.createElement('div');r.className='ucbar';r.innerHTML=`<button class="btn sm ucplay">${ico('play')}Play flow</button><span class="badge ucsec">${(UCS.find(s=>s[0]===(UCSEC[c.querySelector('h3').textContent.replace('new','').trim()]||'biz'))||[])[1]||''}</span><div class="ucap muted"></div>`;c.querySelector('.chain').after(r)});
 // fix titles for sector lookup (strip the "new" badge text)
 $$('#ucGrid .uc h3').forEach(h=>{const b=h.querySelector('.newb');if(b){h.dataset.t=h.textContent.replace('new','').trim()}});
 const bar=document.createElement('div');bar.className='ucfilter';bar.innerHTML=`<div class="tabs" id="ucSec"></div><input id="ucQ" class="inp" type="search" placeholder="Search scenarios, devices or tech, e.g. VPN, PoE, 5G" aria-label="Search use cases"><span class="muted" id="ucN"></span>`;g.before(bar);
 const adv=document.createElement('div');adv.className='card pad uadv';adv.id='ucAdv';adv.innerHTML=`<h3>Network design advisor</h3><p class="muted" style="font-size:14px;margin:4px 0 12px">Describe a site and get a starting design: topology, bill of materials and the reasoning. A teaching aid, not a quote.</p>
  <div class="uagrid"><div><div class="emform">${fS('_','Type of site','office',[['home','Home / home office'],['office','Small or medium office'],['branch','Branch office'],['campus','Large campus'],['venue','Venue (stadium, hotel, school)'],['factory','Factory / warehouse'],['dc','Data centre']]).replace('data-k="_"','id="uaT"')}</div>
   <label class="emf"><span>Users / devices: <b id="uaUv"></b></span><input type="range" id="uaU" min="2" max="2000" value="80"></label><label class="emf"><span>Sites: <b id="uaNv"></b></span><input type="range" id="uaN" min="1" max="50" value="1"></label>
   <div class="uachk">${[['W','Wi-Fi',1],['V','IP phones',0],['C','Security cameras',0],['G','Guest Wi-Fi',1],['R','Remote workers',1],['S','On-site servers / NAS',0],['L','Mostly cloud apps',1],['X','Compliance (PCI / HIPAA)',0],['H','High availability',0]].map(([k,t,on])=>`<label class="emt"><input type="checkbox" id="ua${k}"${on?' checked':''}>${t}</label>`).join('')}</div></div><div id="uaOut"></div></div>`;
 g.after(adv);
 ucFilter();ucAdvise();
 $('#ucSec').onclick=e=>{const b=e.target.closest('[data-s]');if(b){ucSec=b.dataset.s;ucFilter()}};$('#ucQ').oninput=e=>{ucQ=e.target.value;ucFilter()};
 adv.addEventListener('input',ucAdvise);adv.addEventListener('change',ucAdvise);
 g.addEventListener('click',e=>{const p=e.target.closest('.ucplay');if(!p)return;const c=p.closest('.uc');if(c.classList.contains('playing')){ucTok++;c.classList.remove('playing');p.innerHTML=ico('play')+'Play flow';c.querySelectorAll('.act,.hop').forEach(x=>x.classList.remove('act','hop'));return}ucPlay(c)});
 const ol=NB.onLeave.usecases;NB.onLeave.usecases=()=>{ol&&ol();ucTok++}}

/* ---- OSI part 2: more frames, hop-by-hop journey, troubleshooting walkthrough ---- */
const OGRP={2:'Ethernet header',3:'IP header',4:'Transport header',6:'TLS',7:'Data',1:'—'};
function ipCk(h){let s=0;for(let i=0;i<20;i+=2)s+=(h[i]<<8)|h[i+1];while(s>>16)s=(s&0xffff)+(s>>16);return (~s)&0xffff}
const mac=s=>s.split(':').map(x=>parseInt(x,16)),ipb=s=>s.split('.').map(Number),w16=n=>[n>>8&255,n&255],w32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255];
function oFrames(){const MY='a4:83:e7:2c:10:5b',GW='00:1a:2b:3c:4d:01';const mk=()=>{const F=[];F.add=(n,l,b,v,d,g)=>F.push({n,l,b,v,d,g:g||OGRP[l]});return F};
 const eth=(F,dst,et,etv,d)=>{F.add('Destination MAC',2,mac(dst),dst,d);F.add('Source MAC',2,mac(MY),MY,'The laptop’s NIC address.');F.add('EtherType',2,w16(et),etv,'What the frame carries.')};
 const ip4=(F,proto,pname,len,src,dst,ttl=64,id=0x2a10)=>{const h=[0x45,0,...w16(len),...w16(id),0x40,0,ttl,proto,0,0,...ipb(src),...ipb(dst)];const c=ipCk(h);h[10]=c>>8;h[11]=c&255;
  F.add('Version + IHL',3,[h[0]],'4 / 20 bytes','IPv4, 20-byte header.');F.add('DSCP / ECN',3,[h[1]],'0','Best effort.');F.add('Total length',3,h.slice(2,4),len+' bytes','IP header plus everything inside it.');F.add('Identification',3,h.slice(4,6),'0x'+id.toString(16),'Fragment reassembly ID.');F.add('Flags + offset',3,h.slice(6,8),'DF set','Don’t Fragment.');
  F.add('TTL',3,[ttl],String(ttl),'Hop limit, decremented by each router.');F.add('Protocol',3,[proto],proto+' = '+pname,'What is inside the IP packet.');F.add('Header checksum',3,[c>>8,c&255],'0x'+c.toString(16).padStart(4,'0'),'Correctly computed IPv4 header checksum.');F.add('Source IP',3,ipb(src),src,'Sender.');F.add('Destination IP',3,ipb(dst),dst,'Receiver.')};
 const fcs=(F,v)=>F.add('FCS (CRC-32)',2,w32(v),'0x'+(v>>>0).toString(16),'Frame check sequence: any bit error and the frame is dropped.','FCS');
 const S={};
 S.https={t:'HTTPS request (TCP + TLS)',f:oFrame().map(f=>({...f,g:f.n==='FCS (CRC-32)'?'FCS':f.l===4?'Transport header':OGRP[f.l]}))};
 let F=mk();F.add('Destination MAC',2,mac('ff:ff:ff:ff:ff:ff'),'ff:ff:ff:ff:ff:ff (broadcast)','ARP requests go to everyone on the LAN, because the sender does not know the MAC yet.');F.add('Source MAC',2,mac(MY),MY,'The laptop.');F.add('EtherType',2,[8,6],'0x0806 = ARP','ARP rides directly in Ethernet: no IP header at all.');
  F.add('Hardware / protocol type',2,[0,1,8,0],'Ethernet / IPv4','ARP maps IPv4 (0x0800) addresses to Ethernet (1) addresses.','ARP message');F.add('Sizes',2,[6,4],'MAC 6 B, IP 4 B','Address lengths.','ARP message');F.add('Opcode',2,[0,1],'1 = request','2 would be a reply.','ARP message');
  F.add('Sender MAC',2,mac(MY),MY,'Who is asking.','ARP message');F.add('Sender IP',2,ipb('192.168.1.10'),'192.168.1.10','Its IP.','ARP message');F.add('Target MAC',2,[0,0,0,0,0,0],'00:00:00:00:00:00','Unknown: that is the question!','ARP message');F.add('Target IP',2,ipb('192.168.1.1'),'192.168.1.1','“Who has 192.168.1.1? Tell 192.168.1.10.”','ARP message');
  F.add('Padding',1,Array(18).fill(0),'18 zero bytes','Ethernet frames must be at least 64 bytes, so short ones are padded.','Padding');fcs(F,0x5e8a21c3);S.arp={t:'ARP request (Layer 2 only)',f:F};
 F=mk();eth(F,GW,0x0800,'0x0800 = IPv4','The gateway, because the DNS server is on another network.');ip4(F,17,'UDP',56,'192.168.1.10','1.1.1.1');
  F.add('Source port',4,w16(53421),'53421','Random ephemeral port.');F.add('Destination port',4,[0,53],'53 (DNS)','The DNS service.');F.add('Length',4,w16(36),'36 bytes','UDP header (8) + payload.');F.add('Checksum',4,[0x91,0x4c],'0x914c','UDP has only 8 header bytes: no handshake, no sequence numbers, no retransmission.');
  F.add('Transaction ID',7,[0xbe,0xef],'0xbeef','Matches the answer to the question.','DNS query');F.add('Flags',7,[1,0],'standard query, recursion desired','Asks the resolver to do the full lookup.','DNS query');F.add('Counts',7,[0,1,0,0,0,0,0,0],'1 question','No answers yet.','DNS query');
  const q=[7,...[...'example'].map(c=>c.charCodeAt(0)),3,...[...'com'].map(c=>c.charCodeAt(0)),0];F.add('Question name',7,q,'example.com','Encoded as length-prefixed labels: 7 example 3 com 0.','DNS query');F.add('Type / class',7,[0,1,0,1],'A / IN','Asking for the IPv4 address.','DNS query');fcs(F,0x1b7c2e90);S.dns={t:'DNS query (UDP)',f:F};
 F=mk();eth(F,GW,0x0800,'0x0800 = IPv4','Gateway MAC.');ip4(F,1,'ICMP',84,'192.168.1.10','8.8.8.8');F.add('Type',4,[8],'8 = Echo Request','0 would be Echo Reply, 11 Time Exceeded (traceroute), 3 Unreachable.','ICMP');F.add('Code',4,[0],'0','Sub-type.','ICMP');F.add('Checksum',4,[0xf7,0xfe],'0xf7fe','ICMP checksum.','ICMP');F.add('Identifier / sequence',4,[0,1,0,1],'id 1, seq 1','ping numbers each request so replies can be matched and loss measured.','ICMP');
  F.add('Payload',7,[...Array(32)].map((_,i)=>0x61+(i%23)),'abcdefghijklmnopqrstuvwabcdefghi','Windows ping fills 32 bytes with the alphabet. ICMP is technically part of layer 3, but it rides inside IP like a layer-4 protocol.','Ping data');fcs(F,0x8c11fa02);S.icmp={t:'Ping (ICMP echo)',f:F};
 F=mk();F.add('Destination MAC',2,mac(GW),GW,'Gateway.');F.add('Source MAC',2,mac(MY),MY,'Sender.');F.add('TPID',2,[0x81,0x00],'0x8100 = 802.1Q tag','A 4-byte VLAN tag inserted where the EtherType normally is. Only on trunk links.','802.1Q tag');F.add('PCP / DEI / VLAN ID',2,[0xa0,0x0a],'priority 5 (voice) · VLAN 10','3 bits priority (CoS), 1 bit DEI and 12 bits VLAN ID (1–4094).','802.1Q tag');F.add('EtherType',2,[8,0],'0x0800 = IPv4','The real EtherType follows the tag.');ip4(F,17,'UDP',60,'10.10.0.20','10.20.0.5',63);F.add('UDP ports',4,[0x3f,0x56,0x3f,0x57],'16214 → 16215 (RTP)','A voice call.');F.add('Length / checksum',4,[0,40,0,0],'40 B','');F.add('RTP voice sample',7,[0x80,0,...[...Array(30)].map((_,i)=>(i*37)%256)],'G.711 audio','20 ms of voice.','Data');fcs(F,0x33d5aa10);S.vlan={t:'VLAN-tagged voice frame (802.1Q)',f:F};
 F=mk();eth(F,'33:33:00:00:00:01'.replace('01','01'),0x86dd,'0x86DD = IPv6','Next hop (router) MAC.');F[0].b=mac(GW);F[0].v=GW;
  F.add('Version / class / flow',3,[0x60,0,0,0],'6 / 0 / 0','IPv6: simpler fixed 40-byte header, no checksum, no fragmentation by routers.');F.add('Payload length',3,[0,20],'20 bytes','Only the payload; the header is always 40 bytes.');F.add('Next header',3,[6],'6 = TCP','Like IPv4’s protocol field; extension headers can chain here.');F.add('Hop limit',3,[64],'64','IPv6’s TTL.');
  F.add('Source address',3,[0x20,0x01,0x0d,0xb8,0,1,0,0,0,0,0,0,0,0,0,0x10],'2001:db8:1::10','128-bit address.');F.add('Destination address',3,[0x26,0x06,0x28,0,0x02,0x20,0,1,0x02,0x48,0x18,0x93,0x25,0xc8,0x19,0x46],'2606:2800:220:1:248:1893:25c8:1946','The server.');
  F.add('Ports',4,[0xc7,0x38,0x01,0xbb],'51000 → 443','HTTPS.');F.add('Sequence',4,w32(123456789),'123456789','Random initial sequence number.');F.add('Acknowledgement',4,[0,0,0,0],'0','Nothing to acknowledge yet.');F.add('Flags',4,[0x50,0x02],'SYN','The first packet of the TCP 3-way handshake: no data yet.');F.add('Window / checksum / urgent',4,[0xff,0xff,0x1c,0x2a,0,0],'65535','Advertises the receive window.');fcs(F,0x7ad0e1b4);
  S.v6={t:'IPv6 + TCP SYN (handshake start)',f:F};
 return S}
let oFS=null,oFK='https';
function oFramePick(){$('#ox2Pick').innerHTML=Object.entries(oFS).map(([k,v])=>`<button class="chip${k===oFK?' on':''}" data-fk="${k}">${v.t}</button>`).join('')}
/* generic inspector (groups from consecutive g) */
function oInspector2(){const F=oF;let off=0;F.forEach(f=>{f.o=off;off+=f.b.length});const tot=off;const G=[];F.forEach((f,i)=>{const last=G[G.length-1];if(last&&last.g===f.g)last.ix.push(i);else G.push({g:f.g,l:f.l,ix:[i]})});
 $('#ox2Bar').innerHTML=G.map(({g,l,ix})=>{const n=ix.reduce((a,i)=>a+F[i].b.length,0);return `<button class="oxseg${ix.includes(oSel)?' on':''}" data-f="${ix[0]}" style="--c:${OCOL[l]};flex:${Math.max(n,9)}"><b>${g}</b><span>L${l} · ${n} B</span></button>`}).join('');
 const fs=G.find(x=>x.ix.includes(oSel))||G[0];
 $('#ox2Fields').innerHTML=fs.ix.map(i=>`<button class="oxf${i===oSel?' on':''}" data-f="${i}" style="--c:${OCOL[F[i].l]};flex:${Math.max(2,Math.min(F[i].b.length,8))}"><span>${F[i].n}</span><b>${esc(F[i].v.length>22?F[i].v.slice(0,20)+'…':F[i].v)}</b></button>`).join('');
 const f=F[oSel];$('#ox2Info').innerHTML=`<div class="oxfi" style="--c:${OCOL[f.l]}"><span class="oxn">Layer ${f.l} · ${ONAME[f.l]} · bytes ${f.o}–${f.o+f.b.length-1} (${f.b.length} B)</span><h4>${f.n}</h4><p class="mono">${esc(f.v)}</p><p>${f.d||''}</p></div>`;
 const bytes=F.flatMap((x,i)=>x.b.map(v=>[v,i]));let h='';for(let r=0;r<bytes.length;r+=16){h+=`<div class="hxr"><span class="hxo">${r.toString(16).padStart(4,'0')}</span>${bytes.slice(r,r+16).map(([v,i])=>`<span class="hxb${i===oSel?' on':''}" data-f="${i}" style="--c:${OCOL[F[i].l]}">${v.toString(16).padStart(2,'0')}</span>`).join('')}<span class="hxa">${bytes.slice(r,r+16).map(([v,i])=>`<i class="${i===oSel?'on':''}" style="--c:${OCOL[F[i].l]}">${v>31&&v<127?esc(String.fromCharCode(v)):'.'}</i>`).join('')}</span></div>`}
 $('#ox2Hex').innerHTML=h;$('#ox2Tot').textContent=`${tot} bytes on the wire · ${G.length} parts`}
/* hop-by-hop journey */
const OJN=[['PC','pc',[1,2,3,4,5,6,7],'Builds the whole stack: data → TLS → TCP → IP → Ethernet → bits.'],['Switch','switch',[1,2],'Reads only the Ethernet header (destination MAC) and forwards out of one port. Nothing is rewritten.'],['Home router (NAT)','router',[1,2,3,4],'Strips the old Ethernet header, reads the IP header, lowers TTL, rewrites the source IP and port (NAT), then builds a brand-new Ethernet frame for the next link.'],['ISP router','router',[1,2,3],'Routes on the destination IP, lowers TTL and puts the packet in a new frame for its next link (often not Ethernet at all).'],['Web server','server',[1,2,3,4,5,6,7],'Unwraps every layer and hands the HTTP request to the web application.']];
const OJT=[['Source MAC','a4:83:e7:…','router-LAN 00:1a:2b…','ISP router port','—','Changes on every hop'],['Destination MAC','router 00:1a:2b…','ISP router','server NIC','—','Changes on every hop'],['Source IP','192.168.1.10','203.0.113.45','203.0.113.45','203.0.113.45','Changed once by NAT'],['Destination IP','93.184.215.14','93.184.215.14','93.184.215.14','93.184.215.14','Never changes'],['TTL','64','63','62 … 56','arrives as 56','−1 per router'],['Source port','51000','62001','62001','62001','Changed by PAT'],['Payload (encrypted)','🔒','🔒','🔒','🔒','Never touched']];
let ojTok=0;
async function ojPlay(){const tok=++ojTok,alive=()=>tok===ojTok&&NB.curView()==='osi',w=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,200):ms));
 const cols=[...document.querySelectorAll('#ojStage .ojc')];$('#ojPlay').innerHTML=ico('pause')+'Stop';
 for(let i=0;i<cols.length&&alive();i++){cols.forEach(c=>c.classList.remove('on'));const c=cols[i];c.classList.add('on');const ls=[...c.querySelectorAll('.ojl')].reverse();
  $('#ojCap').innerHTML=`<b>${OJN[i][0]}</b>: ${OJN[i][3]}`;$$('#ojTab tr').forEach(r=>r.querySelectorAll('td').forEach((td,k)=>td.classList.toggle('cur',k===i+1&&i<4)));
  for(const l of ls){if(!alive())break;if(l.classList.contains('use')){l.classList.add('lit');await w(i===0||i===4?160:260)}}
  await w(900);c.querySelectorAll('.lit').forEach(l=>l.classList.remove('lit'));if(i<cols.length-1){const a=document.querySelectorAll('#ojStage .oja')[i];a.classList.add('go');await w(650);a.classList.remove('go')}}
 if(tok===ojTok){$('#ojPlay').innerHTML=ico('play')+'Play journey';cols.forEach(c=>c.classList.remove('on'))}}
/* troubleshooting walkthrough */
const OTS={web:{t:'A website will not load',f:7,ex:'The server returned HTTP 500: the application itself is broken. Everything below layer 7 worked.'},nodhcp:{t:'Laptop shows 169.254.x.x',f:2,ex:'The cable is fine, but the port is in the wrong VLAN, so DHCP discovers never reach the server. A layer 2 problem.'},gw:{t:'Can ping local PCs but not the internet',f:3,ex:'The default gateway is wrong: local traffic works, routed traffic does not. A layer 3 problem.'},port:{t:'App connects to the server by IP but times out',f:4,ex:'Ping works, but TCP 8443 is blocked by a firewall rule. A layer 4 problem.'},cert:{t:'Browser shows “Your connection is not private”',f:6,ex:'The TLS certificate expired yesterday. An encryption / presentation problem.'},dead:{t:'Desk PC: no network at all, link light off',f:1,ex:'The patch cable was crushed by a chair. Always start at layer 1.'}};
const OTQ={1:['Is the link light on and the cable seated?','Check LEDs, swap the cable, ethtool / show interfaces'],2:['Does the NIC get a valid IP from DHCP on the right VLAN?','ipconfig /all · show vlan brief · show mac address-table'],3:['Can it ping the gateway and then 8.8.8.8?','ping gateway · ping 8.8.8.8 · tracert 8.8.8.8'],4:['Does the TCP/UDP port answer?','Test-NetConnection host -Port 443 · nc -vz host 443'],5:['Does the session stay up (no unexpected logouts or drops)?','check timeouts, persistence'],6:['Is encryption/format OK (certificate valid, right encoding)?','openssl s_client · check the browser padlock'],7:['Does the application respond correctly?','curl -I https://site · check app logs']};
let otS='web',otL=1,otLog=[];
function otDraw(){const S=OTS[otS];$('#otPick').innerHTML=Object.entries(OTS).map(([k,v])=>`<button class="chip${k===otS?' on':''}" data-s="${k}">${v.t}</button>`).join('');
 const done=otL>S.f;$('#otBody').innerHTML=`<div class="otladder">${[7,6,5,4,3,2,1].map(n=>`<div class="otr${n<otL&&n!==S.f?' ok':''}${done&&n===S.f?' bad':''}${!done&&n===otL?' cur':''}" style="--c:${OCOL[n]}"><b>${n}</b>${ONAME[n]}<span>${n<otL&&n!==S.f?'✔':done&&n===S.f?'✘ fault':!done&&n===otL?'checking…':''}</span></div>`).join('')}</div>
  <div class="otq">${done?`<div class="emnote bad">${ico('info')}<span><b>Found it at layer ${S.f} (${ONAME[S.f]}).</b> ${S.ex}</span></div><p class="muted" style="font-size:13px">Working bottom-up, every layer below the fault checked out. That is why technicians start with the cable.</p><button class="btn" data-ot="reset">${ico('reset')}Try another symptom</button>`:
  `<span class="oxn" style="--c:${OCOL[otL]};color:${OCOL[otL]}">Layer ${otL} · ${ONAME[otL]}</span><h4>${OTQ[otL][0]}</h4><code>${esc(OTQ[otL][1])}</code><div class="row" style="margin-top:10px"><button class="btn pri" data-ot="run">${ico('play')}Run the check</button></div>`}
  <ol class="otlog">${otLog.map(([n,ok])=>`<li class="${ok?'ok':'bad'}">L${n}: ${ok?'OK, move up':'FAIL'}</li>`).join('')}</ol></div>`}
function osiX2Init(){const w=document.querySelector('.oxwrap');if(!w)return;
 const ins=w.querySelector('#ox2Bar').closest('.card');const pk=document.createElement('div');pk.className='tabs';pk.id='ox2Pick';pk.style.marginBottom='10px';ins.querySelector('#ox2Bar').before(pk);
 const p=ins.querySelector('p.muted');p.textContent='Pick a frame type, then click any header, field or byte to see what it means. Checksums are computed for real.';
 oFS=oFrames();oFramePick();oF=oFS.https.f;oSel=13;oInspector2();
 pk.onclick=e=>{const b=e.target.closest('[data-fk]');if(!b)return;oFK=b.dataset.fk;oF=oFS[oFK].f;oSel=Math.max(0,oF.findIndex(f=>f.g!==oF[0].g));oFramePick();oInspector2()};
 const j=document.createElement('div');j.className='card pad';j.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><h3>Hop-by-hop journey</h3><button class="btn pri" id="ojPlay">${ico('play')}Play journey</button></div><p class="muted" style="font-size:14px;margin:4px 0 12px">Which layers each device opens on the way from a laptop to a web server, and which header fields change.</p>
  <div class="ojstage" id="ojStage">${OJN.map((d,i)=>`${i?'<span class="oja"></span>':''}<div class="ojc"><div class="ojh">${ico(d[1])}<b>${d[0]}</b></div>${[7,6,5,4,3,2,1].map(n=>`<div class="ojl${d[2].includes(n)?' use':''}" style="--c:${OCOL[n]}">${n} ${ONAME[n]}</div>`).join('')}<small>up to L${Math.max(...d[2])}</small></div>`).join('')}</div>
  <div class="cap" id="ojCap">Press Play. A switch only looks at layer 2, a router opens up to layer 3 (NAT peeks at layer 4), and only the two end hosts use all seven layers.</div>
  <h4 style="margin-top:14px">What changes along the way</h4><div class="emscroll"><table class="emtab ojt" id="ojTab"><thead><tr><th>Field</th><th>PC → router</th><th>Router → ISP</th><th>ISP → … → server</th><th>At the server</th><th>Rule</th></tr></thead><tbody>${OJT.map(r=>`<tr>${r.map((c,i)=>`<td${i===5?' class="muted"':i===0?'':' class="mono"'}>${i===0?'<b>'+c+'</b>':c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 ins.after(j);
 const t=document.createElement('div');t.className='card pad';t.innerHTML=`<h3>Troubleshoot layer by layer</h3><p class="muted" style="font-size:14px;margin:4px 0 12px">Pick a symptom and work bottom-up, one check per layer, until you find the faulty layer.</p><div class="tabs" id="otPick"></div><div class="otwrap" id="otBody"></div>`;
 j.after(t);otDraw();
 $('#ojPlay').onclick=()=>{if($('#ojPlay').textContent.includes('Stop')){ojTok++;$('#ojPlay').innerHTML=ico('play')+'Play journey';$$('#ojStage .ojc').forEach(c=>c.classList.remove('on'));return}ojPlay()};
 $('#otPick').onclick=e=>{const b=e.target.closest('[data-s]');if(b){otS=b.dataset.s;otL=1;otLog=[];otDraw()}};
 $('#otBody').onclick=e=>{const b=e.target.closest('[data-ot]');if(!b)return;if(b.dataset.ot==='reset'){const K=Object.keys(OTS);otS=K[(K.indexOf(otS)+1)%K.length];otL=1;otLog=[];otDraw();return}const ok=otL!==OTS[otS].f;otLog.push([otL,ok]);otL=ok?otL+1:otL+1;if(!ok)otL=OTS[otS].f+1;otDraw()};
 const ol=NB.onLeave.osi;NB.onLeave.osi=()=>{ol&&ol();ojTok++}}

/* ================= gallery: real photos with credits ================= */
const GAL=(window.NB_GALLERY||[]);const GCATS=['All','Devices','Cabling','Infrastructure','Industrial & IoT','History'];let gCat='All',gQ='',gIdx=-1,gList=[];
const gCredit=g=>`Photo: ${esc(g.author)} · <a href="${esc(g.licenseUrl||g.page)}" target="_blank" rel="noopener">${esc(g.license)}</a> · <a href="${esc(g.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
function galRender(){const q=gQ.toLowerCase();gList=GAL.filter(g=>(gCat==='All'||g.cat===gCat)&&(!q||(g.title+' '+g.caption+' '+g.cat).toLowerCase().includes(q)));
 $('#galCats').innerHTML=GCATS.map(c=>`<button class="chip${c===gCat?' on':''}" data-c="${c}">${c} <small>${c==='All'?GAL.length:GAL.filter(g=>g.cat===c).length}</small></button>`).join('');
 $('#galGrid').innerHTML=gList.map((g,i)=>`<figure class="gcard"><button data-i="${i}" aria-label="Open ${esc(g.title)}"><img src="img/gallery/${g.id}.jpg" alt="${esc(g.title)}" loading="lazy" decoding="async"></button><figcaption><b>${esc(g.title)}</b><span class="badge">${g.cat}</span><small class="gcr">© ${esc(g.author.length>40?g.author.slice(0,38)+'…':g.author)} · ${esc(g.license)}</small></figcaption></figure>`).join('')||'<p class="muted">No photos match.</p>';
 $('#galN').textContent=`${gList.length} photo${gList.length===1?'':'s'}`}
function galOpen(i){gIdx=(i+gList.length)%gList.length;const g=gList[gIdx];const V=NB.VIEWS.find(v=>v.id===g.view);
 $('#galLb').innerHTML=`<div class="glbox" role="dialog" aria-modal="true" aria-label="${esc(g.title)}"><button class="ib glx" data-g="x" aria-label="Close">${ico('close')}</button><button class="ib glp" data-g="p" aria-label="Previous">${ico('prev')}</button><button class="ib gln" data-g="n" aria-label="Next">${ico('next')}</button>
  <img src="img/gallery/${g.id}.jpg" alt="${esc(g.title)}"><div class="glcap"><div><span class="badge">${g.cat}</span> <b>${esc(g.title)}</b> <span class="muted mono">${gIdx+1} / ${gList.length}</span></div><p>${esc(g.caption)}</p><p class="gcr">${gCredit(g)}</p>${V&&g.view!=='home'?`<button class="btn sm pri" data-g="go">${ico('arrow')}See it in ${esc(V.name)}</button>`:''}</div></div>`;
 $('#galLb').hidden=false;$('#galLb [data-g="x"]').focus()}
function galClose(){$('#galLb').hidden=true;gIdx=-1}
function galInit(){if(!$('#galGrid'))return;galRender();
 $('#galCats').onclick=e=>{const b=e.target.closest('[data-c]');if(b){gCat=b.dataset.c;galRender()}};$('#galQ').oninput=e=>{gQ=e.target.value;galRender()};
 $('#galGrid').onclick=e=>{const b=e.target.closest('[data-i]');if(b)galOpen(+b.dataset.i)};
 $('#galLb').onclick=e=>{const b=e.target.closest('[data-g]');if(e.target.id==='galLb'){galClose();return}if(!b)return;const k=b.dataset.g;if(k==='x')galClose();else if(k==='p')galOpen(gIdx-1);else if(k==='n')galOpen(gIdx+1);else if(k==='go'){const v=gList[gIdx].view;galClose();NB.showView(v)}};
 addEventListener('keydown',e=>{if($('#galLb').hidden)return;if(e.key==='Escape')galClose();else if(e.key==='ArrowRight')galOpen(gIdx+1);else if(e.key==='ArrowLeft')galOpen(gIdx-1)});
 $('#galCredits').innerHTML=`<thead><tr><th>Photo</th><th>Author</th><th>Licence</th><th>Source</th></tr></thead><tbody>${GAL.map(g=>`<tr><td><b>${esc(g.title)}</b></td><td>${esc(g.author)}</td><td><a href="${esc(g.licenseUrl||g.page)}" target="_blank" rel="noopener">${esc(g.license)}</a></td><td><a href="${esc(g.page)}" target="_blank" rel="noopener">${esc(g.file.replace(/^File:/,''))}</a></td></tr>`).join('')}</tbody>`;
 const ol=NB.onLeave.gallery;NB.onLeave.gallery=()=>{ol&&ol();galClose()}}

/* ================= threats & defences ================= */
const THREATS=[
 ['DoS / DDoS','globe','net','Floods a service or link with more traffic or requests than it can handle. A DDoS uses thousands of compromised devices (a botnet) at once.','Sudden traffic spikes, slow or unreachable services, many sources hitting one target.','Upstream DDoS scrubbing, rate limiting, CDN/anycast, firewall SYN protection, enough headroom.'],
 ['On-path attack','route','net','Formerly “man-in-the-middle”: the attacker relays traffic between two parties so it can read or change it.','Certificate warnings, unexpected gateway MAC changes, duplicate ARP entries.','Encrypt everything (TLS, SSH, VPN), validate certificates, Dynamic ARP Inspection.'],
 ['ARP poisoning','switch','l2','Forged ARP replies claim the gateway’s IP belongs to the attacker’s MAC, steering local traffic through it.','The gateway’s MAC changes in arp -a; IP conflict warnings.','Dynamic ARP Inspection with DHCP snooping, static ARP for critical hosts, encryption.','l2sec'],
 ['MAC flooding','switch','l2','Sends frames from thousands of fake MACs to fill the switch’s CAM table, so the switch floods traffic like a hub.','MAC table full, unicast flooding, one port with huge MAC counts.','Port security (maximum MACs per port), 802.1X.','l2sec'],
 ['VLAN hopping','layers','l2','Gets traffic into a VLAN it should not reach, by negotiating a trunk (switch spoofing) or double-tagging frames via the native VLAN.','Unexpected trunks on access ports, frames with two 802.1Q tags.','Hard-code access ports, disable DTP (switchport nonegotiate), use an unused native VLAN, never use VLAN 1.','vlan'],
 ['Rogue DHCP server','server','l2','An unauthorised DHCP server hands out wrong gateways or DNS servers, by accident (a home router plugged in) or on purpose.','Clients on the wrong subnet, a DHCP server address you do not recognise.','DHCP snooping with only uplinks trusted.','l2sec'],
 ['Rogue AP / evil twin','ap','wl','A rogue AP is plugged in without permission; an evil twin copies a real SSID to lure users into connecting.','Two APs with the same SSID and different BSSIDs, users hitting fake captive portals.','802.1X/EAP with server certificate validation, WPA3, wireless intrusion prevention, user training.','wifi'],
 ['Deauthentication attack','ap','wl','Spoofed management frames knock clients off Wi-Fi, often to force them onto an evil twin.','Clients repeatedly dropping and reconnecting.','Protected Management Frames (802.11w), mandatory with WPA3.'],
 ['DNS poisoning / spoofing','globe','net','Fake DNS answers send users to attacker-controlled addresses.','Correct name, wrong IP; certificate errors on familiar sites.','DNSSEC validation, trusted resolvers, encrypted DNS (DoH/DoT), patched resolvers.'],
 ['Phishing & social engineering','brief','human','Tricks people into giving credentials or running malware: email, SMS (smishing), phone (vishing), tailgating through doors.','Urgent requests, look-alike domains, strangers following staff through doors.','Training, MFA, email filtering (SPF, DKIM, DMARC), badge access, a culture of checking.'],
 ['Password attacks','quiz','human','Brute force tries every combination; dictionary attacks try common words; credential stuffing reuses leaked passwords.','Many failed logins, logins from unusual places.','MFA, long passphrases, account lockout or rate limiting, password managers, breached-password checks.'],
 ['Malware & ransomware','ids','human','Malicious software spreads, steals data or encrypts files for ransom.','Unusual outbound traffic, encrypted files, disabled security tools.','Patching, endpoint protection, least privilege, segmentation, tested offline backups.'],
 ['Reconnaissance / port scanning','search','net','Mapping which hosts and services are reachable before an attack.','Many connection attempts to sequential ports or addresses.','Firewall default deny, IDS/IPS alerts, closing unused services. Scan your own network first.']];
const THC=[['all','All'],['net','Network'],['l2','Layer 2'],['wl','Wireless'],['human','People & endpoints']];
let thCat='all';
function thRender(){$('#thCats').innerHTML=THC.map(([k,n])=>`<button class="chip${k===thCat?' on':''}" data-c="${k}">${n}</button>`).join('');
  $('#thGrid').innerHTML=THREATS.filter(t=>thCat==='all'||t[2]===thCat).map(t=>`<article class="card pad th"><h3><span class="dico" style="width:40px;height:40px">${ico(t[1])}</span>${t[0]}</h3>
   <p><b>How it works.</b> ${t[3]}</p><p><b>Warning signs.</b> ${t[4]}</p><p class="def"><b>Defences.</b> ${t[5]}</p>${t[6]?`<button class="btn sm" data-dd="${t[6]}">${ico('dive')}See it animated</button>`:''}</article>`).join('')}
function thInit(){thRender();$('#thCats').onclick=e=>{const b=e.target.closest('[data-c]');if(b){thCat=b.dataset.c;thRender()}};
  $('#thGrid').onclick=e=>{const b=e.target.closest('[data-dd]');if(b){ddKey=b.dataset.dd;store.set('dd',ddKey);ddTabs();ddReset();NB.showView('deepdives')}}}

/* ================= glossary ================= */
const GLOSS=[['AAA','Authentication, Authorization, Accounting','Who you are, what you may do, what you did. Delivered by RADIUS or TACACS+.'],['ACL','Access Control List','Ordered permit/deny rules on routers and firewalls.'],['AD','Administrative Distance','How trusted a route source is; lower wins.'],['AES','Advanced Encryption Standard','Symmetric cipher used by WPA2/3, IPsec and TLS.'],['AH','Authentication Header','IPsec protocol that authenticates but does not encrypt.'],['AP','Access Point','Bridges Wi-Fi clients onto the wired LAN.'],['API','Application Programming Interface','How software talks to software, e.g. a REST API.'],['APIPA','Automatic Private IP Addressing','Self-assigned 169.254.x.x when DHCP gets no answer.'],['ARP','Address Resolution Protocol','Maps IPv4 addresses to MAC addresses.'],['AS','Autonomous System','A network under one routing policy, numbered (ASN) for BGP.'],['BGP','Border Gateway Protocol','Path-vector protocol that routes between autonomous systems; TCP 179.'],['BPDU','Bridge Protocol Data Unit','Spanning Tree messages between switches.'],['BYOD','Bring Your Own Device','Policy for personal devices on a work network.'],['CAM','Content Addressable Memory','Where a switch stores its MAC-to-port table.'],['CDN','Content Delivery Network','Distributed caches that serve content close to users.'],['CDP','Cisco Discovery Protocol','Cisco neighbour discovery; LLDP is the open standard.'],['CIDR','Classless Inter-Domain Routing','Prefix notation such as /24 instead of address classes.'],['CNAME','Canonical Name','DNS alias record pointing one name to another.'],['CoS','Class of Service','3-bit priority value in the 802.1Q tag.'],['CRC','Cyclic Redundancy Check','Error check carried in a frame’s FCS trailer.'],['CSMA/CA','Carrier Sense Multiple Access / Collision Avoidance','How Wi-Fi shares the air: listen, back off, send.'],['CSMA/CD','Carrier Sense Multiple Access / Collision Detection','How half-duplex Ethernet handled collisions.'],['DAI','Dynamic ARP Inspection','Drops forged ARP using DHCP snooping bindings.'],['DDoS','Distributed Denial of Service','A flood of traffic from many sources at once.'],['DHCP','Dynamic Host Configuration Protocol','Leases IP settings automatically (DORA); UDP 67/68.'],['DMZ','Demilitarized Zone','Network segment for public-facing servers.'],['DNS','Domain Name System','Turns names into IP addresses; port 53.'],['DNSSEC','DNS Security Extensions','Digitally signs DNS records to stop spoofing.'],['DoH / DoT','DNS over HTTPS / DNS over TLS','Encrypted DNS on 443 or 853.'],['DSCP','Differentiated Services Code Point','6-bit QoS marking in the IP header.'],['DTP','Dynamic Trunking Protocol','Cisco trunk negotiation; disable it on access ports.'],['EIGRP','Enhanced Interior Gateway Routing Protocol','Cisco advanced distance-vector protocol (AD 90).'],['ESP','Encapsulating Security Payload','IPsec protocol that encrypts and authenticates.'],['EUI-64','Extended Unique Identifier (64-bit)','Builds an IPv6 interface ID from a MAC address.'],['FCS','Frame Check Sequence','CRC trailer at the end of an Ethernet frame.'],['FHRP','First Hop Redundancy Protocol','HSRP, VRRP and GLBP: a shared virtual gateway.'],['FQDN','Fully Qualified Domain Name','A complete name such as www.example.com.'],['FTP','File Transfer Protocol','File transfer on TCP 20/21; unencrypted.'],['GLBP','Gateway Load Balancing Protocol','Cisco FHRP that also load-balances.'],['GRE','Generic Routing Encapsulation','Simple tunnel (IP protocol 47) with no encryption.'],['HSRP','Hot Standby Router Protocol','Cisco FHRP with Active and Standby routers.'],['HTTP / HTTPS','Hypertext Transfer Protocol (Secure)','The web; TCP 80 and 443 (HTTP/3 uses UDP 443).'],['IaaS','Infrastructure as a Service','Rent VMs, storage and networks; you manage the OS up.'],['ICMP','Internet Control Message Protocol','Ping, unreachable and time-exceeded messages.'],['IDS / IPS','Intrusion Detection / Prevention System','Detects (IDS) or blocks inline (IPS) attacks.'],['IKE','Internet Key Exchange','Negotiates IPsec keys; UDP 500 and 4500.'],['IMAP','Internet Message Access Protocol','Mail retrieval; TCP 143, or 993 with TLS.'],['IoT','Internet of Things','Sensors, cameras and other connected devices.'],['IPAM','IP Address Management','Tracking and planning address space and DNS/DHCP.'],['IPsec','Internet Protocol Security','Encrypts and authenticates IP packets for VPNs.'],['ISP','Internet Service Provider','The company that connects you to the internet.'],['LACP','Link Aggregation Control Protocol','Negotiates EtherChannel bundles (802.3ad).'],['LAN','Local Area Network','A network in one building or site.'],['LDAP','Lightweight Directory Access Protocol','Directory queries; TCP 389, or 636 with TLS.'],['LLDP','Link Layer Discovery Protocol','Vendor-neutral neighbour discovery.'],['LSA','Link-State Advertisement','OSPF message describing a router’s links.'],['MAC','Media Access Control','48-bit hardware address of an interface.'],['MAN','Metropolitan Area Network','A network across a city.'],['MDI-X','Medium Dependent Interface Crossover','Auto-MDIX swaps transmit and receive pairs automatically.'],['MFA','Multi-Factor Authentication','Two or more proofs: know, have, are.'],['MPLS','Multiprotocol Label Switching','Label-based forwarding in carrier networks.'],['MSS','Maximum Segment Size','Largest TCP payload, typically 1460 bytes.'],['MTU','Maximum Transmission Unit','Largest packet a link carries; 1500 bytes on Ethernet.'],['MX','Mail Exchanger','DNS record naming a domain’s mail servers.'],['NAC','Network Access Control','Checks users and devices before granting access.'],['NAT','Network Address Translation','Rewrites addresses; PAT lets many hosts share one IP.'],['NDP','Neighbor Discovery Protocol','IPv6 router discovery, address resolution and DAD.'],['NETCONF','Network Configuration Protocol','XML device API over SSH (port 830).'],['NFV','Network Functions Virtualization','Routers, firewalls and load balancers as software.'],['NGFW','Next-Generation Firewall','Application-aware firewall with IPS and more.'],['NIC','Network Interface Card','The hardware that connects a device to the network.'],['NTP','Network Time Protocol','Keeps clocks in sync; UDP 123.'],['OSI','Open Systems Interconnection','The 7-layer reference model.'],['OSPF','Open Shortest Path First','Link-state routing protocol (AD 110).'],['OUI','Organizationally Unique Identifier','First 24 bits of a MAC; identifies the vendor.'],['PaaS','Platform as a Service','You deploy code; the provider runs the platform.'],['PAT','Port Address Translation','NAT overload: many private hosts, one public IP.'],['PDU','Protocol Data Unit','Data at each layer: segment, packet, frame, bits.'],['PoE','Power over Ethernet','Power and data on one cable (802.3af/at/bt).'],['PTR','Pointer record','Reverse DNS: IP address to name.'],['QoS','Quality of Service','Prioritising traffic such as voice during congestion.'],['RADIUS','Remote Authentication Dial-In User Service','Standard AAA protocol; UDP 1812/1813.'],['RDP','Remote Desktop Protocol','Windows remote desktop; TCP 3389.'],['RIP','Routing Information Protocol','Distance-vector routing, hop limit 15 (AD 120).'],['RSSI','Received Signal Strength Indicator','Wi-Fi signal level, in dBm.'],['RSTP','Rapid Spanning Tree Protocol','802.1w: converges in about a second.'],['SaaS','Software as a Service','You just use the application.'],['SD-WAN','Software-Defined WAN','Centrally managed WAN that picks the best link per app.'],['SDN','Software-Defined Networking','Separates the control plane into a controller.'],['SFP','Small Form-factor Pluggable','Hot-swap transceiver; SFP+ 10G, QSFP 40/100G.'],['SIEM','Security Information and Event Management','Collects and correlates logs for security.'],['SLAAC','Stateless Address Autoconfiguration','IPv6 hosts build their own addresses.'],['SMB','Server Message Block','Windows file sharing; TCP 445.'],['SMTP','Simple Mail Transfer Protocol','Sends mail; TCP 25, 587 for submission.'],['SNMP','Simple Network Management Protocol','Monitoring; UDP 161, traps on 162.'],['SOA','Start of Authority','DNS record with a zone’s serial and timers.'],['SSH','Secure Shell','Encrypted remote command line; TCP 22.'],['SSID','Service Set Identifier','A Wi-Fi network’s name.'],['STP','Spanning Tree Protocol (also Shielded Twisted Pair)','Blocks redundant switch links to stop loops.'],['SVI','Switched Virtual Interface','A VLAN’s routed interface on a Layer 3 switch.'],['TACACS+','Terminal Access Controller Access-Control System Plus','Cisco AAA; TCP 49, encrypts the whole payload.'],['TCP','Transmission Control Protocol','Reliable, ordered, connection-based transport.'],['TFTP','Trivial File Transfer Protocol','Simple file transfer; UDP 69.'],['TLS','Transport Layer Security','Encryption behind HTTPS (successor to SSL).'],['TTL','Time to Live','Hop limit in IP, or cache lifetime in DNS.'],['UDP','User Datagram Protocol','Fast, connectionless transport.'],['UPS','Uninterruptible Power Supply','Battery backup for network gear.'],['UTP','Unshielded Twisted Pair','Ordinary Ethernet cable.'],['VIP','Virtual IP','An address shared by several devices (FHRP, load balancer).'],['VLAN','Virtual LAN','A logical broadcast domain on shared switches.'],['VLSM','Variable Length Subnet Masking','Different-sized subnets from one block.'],['VoIP','Voice over IP','Phone calls carried as IP packets.'],['VPN','Virtual Private Network','An encrypted tunnel across an untrusted network.'],['VRRP','Virtual Router Redundancy Protocol','Open-standard FHRP.'],['VXLAN','Virtual Extensible LAN','Layer 2 over UDP 4789 with a 24-bit segment ID.'],['WAN','Wide Area Network','Links between sites, cities or countries.'],['WLAN','Wireless LAN','A Wi-Fi network.'],['WPA2 / WPA3','Wi-Fi Protected Access','Wi-Fi security; WPA3 uses SAE.'],['ZTNA','Zero Trust Network Access','Grants per-app access after checking user and device.']];
/* glossary popup: [category, "in practice" example] per term */
const GLX={
'AAA':['Security','A switch asks a RADIUS server whether “alice” may log in (authentication), whether she may run configure commands (authorization), and records what she changed (accounting).'],
'ACL':['Security','“permit tcp any host 10.0.0.10 eq 443” followed by “deny ip any any” lets only HTTPS reach the web server. Rules are read top to bottom; the first match wins.'],
'AD':['Routing','If OSPF (110) and a static route (1) both know 10.0.0.0/24, the router installs the static route because its distance is lower.'],
'AES':['Security','Your Wi-Fi (WPA2/3), HTTPS session and VPN all scramble data with AES, usually with 128- or 256-bit keys.'],
'AH':['Security','AH proves an IPsec packet was not altered, but anyone can still read it. That is why almost every VPN uses ESP instead.'],
'AP':['Wireless','A ceiling AP cabled to a PoE switch lets laptops and phones join the office Wi-Fi and reach the wired network.'],
'API':['Management','An automation script sends GET /api/v1/interfaces to a switch and receives JSON, instead of logging in and typing show commands.'],
'APIPA':['Addressing','A laptop showing 169.254.12.7 asked for DHCP and nobody answered. Check the cable, the VLAN and the DHCP server.'],
'ARP':['Switching','Before sending to 10.0.0.1 a PC broadcasts “who has 10.0.0.1?” and the router replies with its MAC. See the cache with arp -a.'],
'AS':['Routing','Your ISP is AS 64500 and Google is AS 15169; BGP passes routes between these independently run networks.'],
'BGP':['Routing','A company with two ISPs runs BGP to announce its public prefix through both, so traffic fails over if one link dies.'],
'BPDU':['Switching','Switches send BPDUs every 2 seconds to elect a root bridge. BPDU Guard shuts an access port that suddenly receives one.'],
'BYOD':['Security','Staff phones join a separate “BYOD” SSID that reaches email and the internet, but not the finance servers.'],
'CAM':['Switching','After seeing a frame from AA:BB:CC on port 3, the switch stores that in its CAM table and sends replies only out of port 3.'],
'CDN':['Services','When you stream a film, it comes from a cache server inside your ISP, not from a data centre on another continent.'],
'CDP':['Management','show cdp neighbors tells you that Gi0/24 connects to “core-sw” port Te1/1. Disable it on user ports, because it leaks device details.'],
'CIDR':['Addressing','10.0.0.0/22 covers 10.0.0.0–10.0.3.255 (1,022 hosts), something old class A/B/C addressing could not express.'],
'CNAME':['Services','www.example.com CNAME example.com: browsers look up www, follow the alias and get the IP of example.com.'],
'CoS':['Switching','An IP phone tags its voice frames with CoS 5 inside the 802.1Q header so switches queue them ahead of data.'],
'CRC':['Physical','Rising CRC errors on an interface usually mean a bad cable, a dirty fiber or electrical interference.'],
'CSMA/CA':['Wireless','A Wi-Fi client listens to check the channel is idle, waits a random back-off, then transmits, because radios cannot detect collisions.'],
'CSMA/CD':['Switching','On old hubs, two PCs sending at once caused a collision; both stopped, waited a random time and retried. Full-duplex switches made this obsolete.'],
'DAI':['Security','An attacker sends “10.0.0.1 is at my MAC”. DAI checks DHCP snooping records, sees the lie and drops the forged ARP reply.'],
'DDoS':['Security','A botnet of 50,000 hacked cameras floods a shop’s website with requests until real customers cannot load it.'],
'DHCP':['Services','A new laptop sends DISCOVER, gets an OFFER of 10.0.0.123, REQUESTs it and receives an ACK with gateway and DNS: DORA.'],
'DMZ':['Security','The public web server sits in a DMZ: the internet can reach it on 443, but it cannot open connections into the staff LAN.'],
'DNS':['Services','Typing example.com makes your PC ask its DNS server, which answers 93.184.215.14, so the browser knows where to connect.'],
'DNSSEC':['Security','A resolver checks the signature on the answer for bank.example, so a forged reply pointing to a fake site is rejected.'],
'DoH / DoT':['Security','Browsers can send DNS queries inside HTTPS (DoH) so the café Wi-Fi cannot see or tamper with which sites you look up.'],
'DSCP':['Services','Voice packets are marked DSCP 46 (EF), so routers send them first and calls stay clear even when the link is busy.'],
'DTP':['Switching','Leaving DTP on lets an attacker’s laptop negotiate a trunk and reach every VLAN. Use switchport nonegotiate.'],
'EIGRP':['Routing','A Cisco-only network uses EIGRP: it keeps a backup route (feasible successor) and fails over almost instantly.'],
'ESP':['Security','Site-to-site VPN traffic travels as ESP packets (IP protocol 50): encrypted and integrity-checked.'],
'EUI-64':['Addressing','MAC 00:1A:2B:3C:4D:5E becomes interface ID 021A:2BFF:FE3C:4D5E: insert FFFE in the middle and flip the 7th bit.'],
'FCS':['Physical','The receiver recomputes the CRC over each frame and compares it with the FCS trailer. A mismatch means the frame is dropped.'],
'FHRP':['Routing','PCs use gateway 10.0.0.1, a virtual IP shared by two routers. If the active router dies, the standby takes over the address.'],
'FQDN':['Services','mail.example.com. is fully qualified: host “mail” in domain “example.com”, ending at the DNS root.'],
'FTP':['Services','Old FTP sends the password in clear text on port 21. Use SFTP (over SSH) or FTPS instead.'],
'GLBP':['Routing','Two Cisco routers share one virtual gateway, and GLBP hands out different virtual MACs so both routers carry traffic.'],
'GRE':['WAN','A GRE tunnel carries OSPF between two sites over the internet; it is usually wrapped in IPsec because GRE alone does not encrypt.'],
'HSRP':['Routing','Router A (priority 110) is Active for 10.0.0.1, router B is Standby; if A stops sending hellos, B becomes Active within seconds.'],
'HTTP / HTTPS':['Services','A browser opens TCP 443, does a TLS handshake, then sends GET / over HTTPS so nobody in between can read it.'],
'IaaS':['Cloud','You rent a Linux VM in the cloud: the provider runs the hardware; you patch the OS and install the software.'],
'ICMP':['Transport','ping uses ICMP Echo Request/Reply; traceroute relies on ICMP Time Exceeded messages from each router.'],
'IDS / IPS':['Security','An IPS inline at the edge spots a Log4j exploit signature in a web request and drops it before it reaches the server.'],
'IKE':['Security','Two VPN gateways use IKE on UDP 500 to agree on algorithms and keys before any ESP traffic flows.'],
'IMAP':['Services','Your phone and laptop read the same mailbox over IMAP (993), so a message read on one shows as read on the other.'],
'IoT':['Concepts','Smart thermostats and cameras go on their own VLAN because they are rarely patched and often insecure.'],
'IPAM':['Addressing','Before creating a VLAN, an engineer reserves 10.20.30.0/24 in the IPAM tool so no other team uses the same range.'],
'IPsec':['Security','A branch office connects to HQ over the internet with an IPsec tunnel, so traffic is encrypted end to end.'],
'ISP':['WAN','Your ISP gives your router a public IP and carries your traffic to the rest of the internet.'],
'LACP':['Switching','Two 10G links between switches form one 20G port-channel. If a cable fails, traffic keeps flowing on the other.'],
'LAN':['Concepts','All the PCs, printers and access points in one office building form a LAN.'],
'LDAP':['Services','A Wi-Fi login is checked against Active Directory over LDAP(S) to confirm the user exists and is in the right group.'],
'LLDP':['Management','An IP phone learns its voice VLAN from the switch through LLDP-MED, and the switch learns the phone’s model.'],
'LSA':['Routing','When a link goes down, the router floods a new LSA and every OSPF router reruns its shortest-path calculation.'],
'MAC':['Switching','Every NIC has a MAC such as 3C:52:82:11:A0:77. Switches forward frames by MAC; routers use IP.'],
'MAN':['WAN','A city council links its offices across town over a metro Ethernet network.'],
'MDI-X':['Physical','With auto-MDIX, you can connect two switches using an ordinary straight-through cable.'],
'MFA':['Security','VPN login needs your password plus a code from your phone app: something you know plus something you have.'],
'MPLS':['WAN','A retailer’s 200 shops connect over the telco’s MPLS VPN, which keeps their traffic separate from other customers’ traffic.'],
'MSS':['Transport','Over a PPPoE link (MTU 1492) routers clamp the TCP MSS to 1452 so large packets are not fragmented.'],
'MTU':['Transport','Adding a VPN header can push packets past the 1,500-byte MTU, causing odd “some websites don’t load” problems.'],
'MX':['Services','example.com MX 10 mail.example.com tells other mail servers where to deliver email for @example.com.'],
'NAC':['Security','A laptop plugs in; NAC checks the certificate and antivirus status, then places it in the staff VLAN or a quarantine VLAN.'],
'NAT':['Addressing','Your home router translates 192.168.1.10 into its single public IP, so every device can share one address.'],
'NDP':['Addressing','IPv6 has no ARP: a host sends a Neighbor Solicitation to learn a neighbour’s MAC and listens for Router Advertisements.'],
'NETCONF':['Management','Ansible pushes a VLAN to 50 switches through NETCONF/YANG over SSH, getting structured success or error replies.'],
'NFV':['Cloud','Instead of buying a hardware firewall per branch, a provider runs virtual firewalls as VMs on standard servers.'],
'NGFW':['Security','An NGFW can allow Microsoft Teams but block games on the same port 443, because it identifies the application.'],
'NIC':['Physical','A server’s 25G NIC connects to the top-of-rack switch; a laptop’s Wi-Fi card is also a NIC.'],
'NTP':['Services','All devices sync to the same NTP server, so log timestamps line up when you investigate an incident.'],
'OSI':['Concepts','“Is it Layer 1?” means check the cable first: technicians troubleshoot layer by layer, from bottom to top.'],
'OSPF':['Routing','Thirty routers in area 0 share link-state maps and each calculates the best path to every subnet with Dijkstra.'],
'OUI':['Switching','MAC 00:1B:A9 starts with Brother’s OUI, so the unknown device on port 12 is probably a printer.'],
'PaaS':['Cloud','You push your code to a platform service and it runs and scales it; you never touch the OS.'],
'PAT':['Addressing','Hundreds of office PCs reach the internet through one public IP; the router tracks them by source port number.'],
'PDU':['Concepts','Going down the stack, data becomes a segment (L4), a packet (L3), a frame (L2) and finally bits (L1).'],
'PoE':['Physical','A ceiling AP and a door camera get power and data from the switch over one Ethernet cable, with no power socket needed.'],
'PTR':['Services','A mail server checks the PTR record for the sender’s IP, because a missing reverse DNS entry looks like spam.'],
'QoS':['Services','During a large backup, QoS keeps Teams calls smooth by giving voice a priority queue.'],
'RADIUS':['Security','Wi-Fi APs and VPN gateways send each login to a RADIUS server, which replies Access-Accept or Access-Reject.'],
'RDP':['Services','Admins use RDP to control Windows servers remotely. Never expose port 3389 directly to the internet.'],
'RIP':['Routing','RIP counts hops, so it prefers a 2-hop 1 Mb/s path over a 3-hop 10 Gb/s one. That is why modern networks use OSPF.'],
'RSSI':['Wireless','−50 dBm is excellent, −67 dBm is good enough for voice, and −80 dBm is barely connected.'],
'RSTP':['Switching','When the root link fails, RSTP moves the alternate port to forwarding in about a second instead of 30–50.'],
'SaaS':['Cloud','Microsoft 365 or Gmail: you just log in and use it, and the provider runs everything.'],
'SD-WAN':['WAN','A branch sends video calls over fiber and backups over 5G, switching automatically if the fiber drops.'],
'SDN':['Management','A central controller programs the forwarding rules of every switch in the data centre from one place.'],
'SFP':['Physical','Plug a 10GBASE-LR SFP+ into each switch and connect them with single-mode fiber to link buildings 10 km apart.'],
'SIEM':['Security','The SIEM spots 50 failed logins on the VPN followed by a success from another country, and raises an alert.'],
'SLAAC':['Addressing','A phone hears the router advertise 2001:db8:1::/64 and builds its own IPv6 address, with no DHCP needed.'],
'SMB':['Services','\\\\fileserver\\HR is an SMB share on TCP 445. Disable the old SMBv1, which WannaCry exploited.'],
'SMTP':['Services','Your mail app submits email to the server on TCP 587; servers then relay it to each other on port 25.'],
'SNMP':['Management','A monitoring server polls every switch’s interface counters over SNMPv3 to draw traffic graphs.'],
'SOA':['Services','The SOA serial number goes up whenever the zone changes, telling secondary DNS servers to fetch an update.'],
'SSH':['Management','ssh admin@10.0.0.2 gives an encrypted command line on a switch. It replaced Telnet, which sent passwords in clear text.'],
'SSID':['Wireless','One AP can broadcast “Staff” (WPA3-Enterprise, VLAN 10) and “Guest” (isolated, VLAN 30) at the same time.'],
'STP':['Switching','Someone plugs both ends of a cable into the same switch; STP blocks one port so no broadcast storm takes down the network.'],
'SVI':['Switching','interface vlan 10 with 10.10.0.1/24 on a Layer 3 switch is the default gateway for VLAN 10 and routes to other VLANs.'],
'TACACS+':['Security','Network engineers log in to routers through TACACS+, which can allow show commands but deny reload, per user.'],
'TCP':['Transport','Web pages and email use TCP: SYN, SYN-ACK, ACK to connect, then lost data is resent automatically.'],
'TFTP':['Services','Switches download firmware or a config file from a TFTP server on UDP 69, with no login at all.'],
'TLS':['Security','The padlock in the browser means TLS checked the site’s certificate and is encrypting the session.'],
'TTL':['Transport','Each router lowers the IP TTL by 1 and drops the packet at 0, which stops routing loops from circling forever.'],
'UDP':['Transport','DNS queries, video calls and online games use UDP: no handshake and no resending, just speed.'],
'UPS':['Physical','During a power cut, the UPS keeps the core switch and firewall running long enough for the generator to start.'],
'UTP':['Physical','Cat6 UTP patch cables connect desks to the wall ports, with a maximum channel length of 100 m.'],
'VIP':['Services','shop.example.com points at a load balancer VIP, 203.0.113.20, which spreads requests across three web servers.'],
'VLAN':['Switching','Sales (VLAN 10) and HR (VLAN 20) share the same switches but cannot see each other’s traffic without a router.'],
'VLSM':['Addressing','From 10.0.0.0/24, give 100 users a /25, 50 users a /26 and each point-to-point link a /30, with no space wasted.'],
'VoIP':['Services','Desk phones register to a PBX over SIP and send voice as RTP packets, which work best with QoS.'],
'VPN':['Security','A remote worker’s laptop opens an encrypted tunnel to the office and reaches internal file shares safely.'],
'VRRP':['Routing','Two routers from different vendors share gateway 10.0.0.1 with VRRP, the open standard for gateway redundancy.'],
'VXLAN':['Switching','A data centre stretches VLAN 100 across 40 racks by wrapping frames in UDP 4789 packets over a routed fabric.'],
'WAN':['WAN','Leased lines, MPLS or the internet with SD-WAN connect a company’s offices in different cities.'],
'WLAN':['Wireless','The office Wi-Fi network, made of APs, SSIDs and a controller, is the WLAN.'],
'WPA2 / WPA3':['Wireless','Choose WPA3-Personal at home and WPA3-Enterprise at work. WPA3 protects weak passwords against offline guessing.'],
'ZTNA':['Security','Instead of a full VPN, a contractor gets access only to the ticketing app, after checks on identity, MFA and device health.']};
const GLC={Routing:EC.v,Switching:EC.b,Addressing:EC.c,Security:EC.r,Wireless:EC.p,Services:EC.g,Transport:EC.a,WAN:'#94a3b8',Cloud:'#38bdf8',Management:'#a3e635',Physical:'#fb923c',Concepts:'#e879f9'};
let glRows=[],glIdx=-1,glPopEl=null,glAnchor=null;
function glRel(g){const t=(g[1]+' '+g[2]+' '+(GLX[g[0]]||['',''])[1]);return GLOSS.filter(x=>x!==g&&x[0].split(' / ').some(k=>new RegExp(`(^|[^A-Za-z0-9-])${k.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&')}([^A-Za-z0-9-]|$)`).test(t))).slice(0,6)}
function glLink(g){const t=g[0]+' '+g[1];return CU_LINKS.find(([re])=>re.test(t))}
function glPorts(g){const t=g[2]+' '+((GLX[g[0]]||[])[1]||'');return [...new Set((t.match(/\b(?:TCP|UDP)\s+\d+(?:\/\d+)?(?:\s+and\s+\d+)?|\bports?\s+\d+|\bon\s+\d{2,5}\s+or\s+\d{2,5}/gi)||[]).map(x=>x.replace(/^ports?/i,'Port').replace(/^on\s+/i,'Port ')))].slice(0,3)}
function glClose(){if(glPopEl){glPopEl.remove();glPopEl=null;document.removeEventListener('pointerdown',glOut,true);if(glAnchor&&document.body.contains(glAnchor))glAnchor.focus({preventScroll:true});$$('#glList .gl.on').forEach(x=>x.classList.remove('on'))}}
function glOut(e){if(glPopEl&&!glPopEl.contains(e.target)&&!e.target.closest('#glList .gl'))glClose()}
function glOpen(i){const g=glRows[i];if(!g)return;glIdx=i;const [cat,ex]=GLX[g[0]]||['Concepts',''];const rel=glRel(g),lk=glLink(g),ports=glPorts(g);
 if(!glPopEl){glPopEl=document.createElement('div');glPopEl.className='glpop';glPopEl.setAttribute('role','dialog');glPopEl.setAttribute('aria-modal','false');document.body.appendChild(glPopEl);setTimeout(()=>document.addEventListener('pointerdown',glOut,true))}
 glPopEl.setAttribute('aria-label',g[0]+' — '+g[1]);glPopEl.style.setProperty('--gc',GLC[cat]||EC.b);
 glPopEl.innerHTML=`<div class="glph"><div><b class="glt">${esc(g[0])}</b><span class="glf">${esc(g[1])}</span></div><button class="ib sm" data-g="x" aria-label="Close">${ico('close')}</button></div>
  <div class="glpb"><div class="row" style="gap:6px"><span class="glcat">${cat}</span>${ports.map(p=>`<span class="embadge">${esc(p)}</span>`).join('')}</div>
  <p class="gld">${esc(g[2])}</p>${ex?`<div class="glex"><span>In practice</span><p>${esc(ex)}</p></div>`:''}
  ${rel.length?`<div class="glrel"><span>Related</span>${rel.map(r=>`<button class="chip" data-g="r" data-t="${esc(r[0])}">${esc(r[0])}</button>`).join('')}</div>`:''}</div>
  <div class="glpf"><button class="ib sm" data-g="p" aria-label="Previous term"${i?'':' disabled'}>${ico('prev')}</button><span class="muted">${i+1} / ${glRows.length}</span><button class="ib sm" data-g="n" aria-label="Next term"${i<glRows.length-1?'':' disabled'}>${ico('next')}</button>${lk?`<button class="btn sm pri" data-g="go">${ico('arrow')}${esc(lk[1])}</button>`:''}</div>`;
 glPopEl.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;if(k==='x')glClose();else if(k==='p')glOpen(glIdx-1);else if(k==='n')glOpen(glIdx+1);else if(k==='go'){const L=lk[2];glClose();cuGo(L)}else if(k==='r'){let j=glRows.findIndex(x=>x[0]===b.dataset.t);if(j<0){$('#glQ').value='';$('#glL').dataset.l='';$$('#glL .chip').forEach((c,n)=>c.classList.toggle('on',n===0));glRender();j=glRows.findIndex(x=>x[0]===b.dataset.t)}glOpen(j)}};
 const it=$$('#glList .gl')[i];$$('#glList .gl.on').forEach(x=>x.classList.remove('on'));if(it){it.classList.add('on');glAnchor=it;it.scrollIntoView({block:'nearest'})}glPlace(it);
 const f=glPopEl.querySelector('[data-g="x"]');f&&f.focus({preventScroll:true})}
function glPlace(it){if(!glPopEl)return;if(innerWidth<=600||!it){glPopEl.classList.add('sheet');glPopEl.style.left=glPopEl.style.top='';return}glPopEl.classList.remove('sheet');
 const r=it.getBoundingClientRect(),w=glPopEl.offsetWidth,h=glPopEl.offsetHeight,top=r.bottom+8+h>innerHeight-8?Math.max(70,r.top-h-8):r.bottom+8;
 glPopEl.style.left=Math.max(12,Math.min(r.left+90,innerWidth-w-12))+'px';glPopEl.style.top=top+'px'}

function glRender(){const words=$('#glQ').value.toLowerCase().replace(/\bports?\b/g,' ').split(/\s+/).filter(Boolean),L=$('#glL').dataset.l||'';const rows=GLOSS.filter(g=>{const t=g.join(' ').toLowerCase();return (!L||g[0][0].toUpperCase()===L)&&words.every(w=>t.includes(w))});
  glClose();glRows=rows;$('#glList').innerHTML=rows.map((g,i)=>`<button class="gl" data-i="${i}" aria-haspopup="dialog"><b class="mono">${g[0]}</b><div><span>${g[1]}</span><small>${g[2]}</small></div><i class="glgo" aria-hidden="true">${ico('arrow')}</i></button>`).join('')||'<p class="muted">No match.</p>';$('#glCount').textContent=`${rows.length} of ${GLOSS.length} terms`}
function glInit(){const letters=[...new Set(GLOSS.map(g=>g[0][0].toUpperCase()))].sort();
  $('#glL').innerHTML=`<button class="chip on" data-l="">All</button>`+letters.map(l=>`<button class="chip" data-l="${l}">${l}</button>`).join('');
  $('#glL').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;$('#glL').dataset.l=b.dataset.l;$$('#glL .chip').forEach(c=>c.classList.toggle('on',c===b));glRender()};
  $('#glQ').oninput=glRender;glRender();
  $('#glList').onclick=e=>{const b=e.target.closest('.gl[data-i]');if(!b)return;const i=+b.dataset.i;if(glPopEl&&glIdx===i){glClose();return}glOpen(i)};
  addEventListener('keydown',e=>{if(!glPopEl)return;if(e.key==='Escape'){e.preventDefault();glClose()}else if(e.key==='ArrowRight'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();glOpen(Math.min(glRows.length-1,glIdx+1))}else if(e.key==='ArrowLeft'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();glOpen(Math.max(0,glIdx-1))}});
  let rq=0;const re=()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>glPopEl&&glPlace($$('#glList .gl')[glIdx]))};addEventListener('resize',re);addEventListener('scroll',re,{passive:true});
  const ol=NB.onLeave.glossary;NB.onLeave.glossary=()=>{ol&&ol();glClose()}}


/* ================= curriculum: The IT Networking Bible (50 chapters, 7 levels) ================= */
const LVLS=[[1,'Beginner','No prior IT knowledge'],[2,'Core','Help desk, junior technician (Network+ level)'],[3,'Associate','Network engineer (CCNA level)'],[4,'Professional','Senior engineer (CCNP level)'],[5,'Expert & specialist','Architect and specialist tracks'],[6,'Specialist tracks','Specialist engineer (CCNP / CCIE track)'],[7,'Industry & mastery','Principal engineer and architect']];
const CUR=(window.NB_CURR||[]).map(c=>({...c,ls:c.g.flatMap((g,gi)=>g[1].map((t,li)=>({id:`c${c.n}.${gi}.${li}`,t,gi})))}));
const CU_ALL=CUR.flatMap(c=>c.ls);
const CH_TOPIC={1:'dev',2:'osi',3:'dev',4:'sw',5:'addr',6:'v6',7:'osi',8:'osi',9:'sw',10:'rt',11:'rt',12:'wl',13:'sec',14:'auto',15:'dev',16:'auto',17:'auto',18:'auto',19:'auto',20:'ts',21:'dev',22:'dev',23:'ts',24:'all',25:'auto',26:'all',27:'rt',28:'rt',29:'rt',30:'rt',31:'rt',32:'sw',33:'wl',34:'sec',35:'sec',36:'auto',37:'auto',38:'auto',39:'rt',40:'wl',41:'dev',42:'dev',43:'auto',44:'dev',45:'sec',46:'ts',47:'ts',48:'sec',49:'all',50:'all'};
const CU_LINKS=[
 [/\(([^)]*?) emulator\)/i,'Emulator',{v:'emulators'}],[/design advisor|500-user company/i,'Design advisor',{v:'usecases'}],[/AI\/GPU|GPU fabric|spine|data centre interconnect/i,'Topologies',{v:'topologies'}],[/mock exam/i,'Mock Exam',{v:'exam'}],
 [/subnet|CIDR|VLSM|magic number|supernet|summariz/i,'Subnetting',{v:'subnetting'}],[/VLSM|summariz|wildcard/i,'Toolkit',{v:'toolkit',tk:'mask'}],[/subnet|binary|hexadecimal|converter drill/i,'Subnet Drill',{v:'drill'}],
 [/\bOSI\b|TCP\/IP model|encapsulation|layered models?|peer-to-peer layer/i,'OSI Model',{v:'osi'}],[/topolog|\bbus, star/i,'Topologies',{v:'topologies'}],
 [/\bhubs?\b(?!-and)|\brepeaters?\b|\bbridges?\b|multilayer switch|load balancers?\b|\bmodems?\b|\bONT\b|\bNIC\b|intermediary devices|end devices/i,'Devices',{v:'devices'}],
 [/home, SOHO|network roles|case stud/i,'Use Cases',{v:'usecases'}],
 [/\bVLANs?\b|802\.1Q|\btrunk|inter-VLAN/i,'VLAN lesson',{v:'deepdives',dd:'vlan'}],[/spanning tree|\bBPDU|loop guard|\bRSTP\b|PortFast/i,'STP lesson',{v:'deepdives',dd:'stp'}],
 [/EtherChannel|\bLACP\b|link aggregation/i,'EtherChannel lesson',{v:'deepdives',dd:'lacp'}],[/\bOSPF|routing fundamentals|longest prefix|distance vector|dynamic routing|routing table/i,'Routing lesson',{v:'deepdives',dd:'routing'}],
 [/static routing|default route|routing table/i,'Sandbox',{v:'sandbox'}],[/\bHSRP\b|\bVRRP\b|\bGLBP\b|first-hop/i,'HSRP lesson',{v:'deepdives',dd:'fhrp'}],
 [/\bQoS\b|\bDSCP\b|queuing|policing|shaping|classification and marking|congestion avoidance/i,'QoS lesson',{v:'deepdives',dd:'qos'}],
 [/DHCP snooping|ARP Inspection|port security|layer 2 security|802\.1X port/i,'L2 security lesson',{v:'deepdives',dd:'l2sec'}],
 [/\bIPsec\b|\bVPNs?\b|WireGuard|OpenVPN/i,'VPN lesson',{v:'deepdives',dd:'vpn'}],[/IPv6 subnet|\/48|address format: 128/i,'IPv6 planner',{v:'toolkit',tk:'v6'}],[/\bIPv6\b|\bSLAAC\b|\bNDP\b|neighbor discovery|EUI-64/i,'IPv6 lesson',{v:'deepdives',dd:'ipv6'}],
 [/Wi-Fi|802\.11|\bWLANs?\b|roaming|RF fundamentals|wireless security|antennas?\b/i,'Wi-Fi lesson',{v:'deepdives',dd:'wifi'}],
 [/automat|\bPython\b|Ansible|\bREST\b|\bAPIs?\b|\bYANG\b|NETCONF|\bJSON\b|\bSDN\b|telemetry|Terraform|AI in network/i,'Automation lesson',{v:'deepdives',dd:'auto'}],
 [/attacks?\b|\bDoS\b|\bDDoS\b|spoofing|malware|phishing|threats?\b|\brogue\b|evil twin|VLAN hopping/i,'Threats',{v:'threats'}],[/\bACLs?\b|access control lists?|firewalls?\b/i,'Rule tester',{v:'toolkit',tk:'acl'}],
 [/Wireshark|packet analysis|tcpdump|\bSPAN\b/i,'Packet Capture',{v:'capture'}],
 [/cabling|\bcables?\b|\bRJ45\b|T568|\bfiber\b|\bPoE\b|connectors?\b|transceivers?\b|structured/i,'Cabling Lab',{v:'cabling'}],
 [/troubleshoot|7-step|methodology|scenario lab|common problems/i,'Troubleshoot',{v:'troubleshoot'}],
 [/TCP in depth|handshake|\bDNS\b|\bDHCP\b|\bARP\b|\bTLS\b|\bNAT\b/i,'Protocols Lab',{v:'protocols'}],[/how the internet works|end to end|packet journey/i,'Packet Journey',{v:'journey'}],
 [/ports and sockets|well-known|ports reference/i,'Cheat Sheet',{v:'cheatsheet'}],
 [/command-line tools|\bping\b|traceroute|nslookup/i,'Net Terminal',{v:'terminal'}],[/\bCLI\b|console access|switch basics|interface settings|command comparison/i,'CLI Lab',{v:'cli'}],
 [/certification|exam preparation/i,'Mock Exam',{v:'exam'}]];
const CU_EMU={'home router':'rtr','managed switch':'sw','windows pc':'pc','wi-fi survey':'survey','core switch cli':'core','router cli':'rcli','vpn':'vpn','firewall':'fw','wireless controller':'wlc','dhcp & dns':'srv','load balancer':'lb','docker host':'docker','linux server':'lnx','cloud vpc':'vpc','ids/ips':'ids','web proxy':'swg','nms':'nms','cctv/nvr':'cctv','ip pbx':'pbx','nas':'nas'};
function cuGo(L){if(L.em&&EMU[L.em]){emId=L.em;store.set('emId',emId)}if(L.dd){ddKey=L.dd;store.set('dd',ddKey);ddTabs();ddReset()}NB.showView(L.v);if(L.tk){const b=$(`#tkTabs [data-k="${L.tk}"]`);if(b)b.click()}}
function cuLinks(t){const out=[];for(const [re,label,L] of CU_LINKS){const m=t.match(re);if(m&&!out.some(o=>o[0]===label)){if(label==='Emulator'){const k=CU_EMU[m[1].toLowerCase()];out.push([m[1]+' emulator',{...L,em:k}])}else out.push([label,L]);if(out.length>=2)break}}return out}
let cuOpen=new Set();
const cuChDone=c=>c.ls.filter(l=>prog.cur[l.id]).length;
const cuLvDone=lv=>{const ls=CUR.filter(c=>c.lv===lv).flatMap(c=>c.ls);return [ls.filter(l=>prog.cur[l.id]).length,ls.length]};
function cuLevels(){$('#cuLevels').innerHTML=LVLS.map(([n,name,who])=>{const [d,t]=cuLvDone(n),chs=CUR.filter(c=>c.lv===n).map(c=>c.n),done=t&&d===t;
  return `<div class="card pad lv${done?' done':''}"><span class="badge">Level ${n}</span><b>${name}</b><small>${who}</small><small>Chapters ${chs[0]}–${chs[chs.length-1]}</small><div class="pbar"><i style="width:${t?d/t*100:0}%"></i></div><small class="mono">${d}/${t} lessons</small>${done?`<button class="btn sm pri" data-cert="${n}">${ico('star')}Certificate</button>`:''}</div>`}).join('')}
function cuChapterHTML(c,q){const d=cuChDone(c),t=c.ls.length,open=q||cuOpen.has(c.n);const hide=$('#cuTodo').checked;
  const groups=c.g.map((g,gi)=>{const ls=c.ls.filter(l=>l.gi===gi&&(!q||l.t.toLowerCase().includes(q)||(g[0]||'').toLowerCase().includes(q))&&!(hide&&prog.cur[l.id]));if(!ls.length)return '';
    return `${g[0]?`<h4 class="cug">${esc(g[0])}</h4>`:''}<div class="cul-list">${ls.map(l=>`<div class="cul${prog.cur[l.id]?' on':''}"><label><input type="checkbox" data-id="${l.id}"${prog.cur[l.id]?' checked':''}><span>${esc(l.t)}</span></label>${cuLinks((g[0]||'')+' '+l.t).map(([lab,L],k)=>`<button class="chip" data-link='${esc(JSON.stringify(L))}'>${esc(lab)} ${ico('arrow')}</button>`).join('')}</div>`).join('')}</div>`}).join('');
  if(q&&!groups)return '';
  const tp=CH_TOPIC[c.n];
  return `<details class="card cu" data-ch="${c.n}"${open?' open':''}><summary><span class="cun">${c.n}</span><span class="cut"><b>${esc(c.t)}</b><small>Level ${c.lv} · ${LVLS[c.lv-1][1]}</small></span><span class="cup"><span class="pbar"><i style="width:${d/t*100}%"></i></span><small class="mono">${d}/${t}</small></span></summary>
   <div class="cub"><p class="muted">${esc(c.i)}</p><div class="row" style="margin:8px 0 4px"><button class="btn sm" data-quiz="${tp}">${ico('quiz')}Quiz: ${tp==='all'?'all topics':topicName(tp)}</button>${tp!=='all'?`<button class="btn sm" data-fc="${tp}">${ico('cards')}Flashcards</button>`:''}<button class="btn sm" data-all="${c.n}">${ico('check')}${d===t?'Untick all':'Tick all'}</button></div>${groups}${c.n===24?CERTMAP:''}</div></details>`}
const CERTMAP=`<h4 class="cug">Certification map</h4><div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Vendor-neutral</th><th>Cisco</th><th>Other vendors and cloud</th></tr></thead><tbody>
 <tr><td data-l="Level">Entry</td><td data-l="Vendor-neutral">CompTIA A+, Network+</td><td data-l="Cisco">CCST Networking</td><td data-l="Other">Juniper JNCIA-Junos, Fortinet entry certifications</td></tr>
 <tr><td data-l="Level">Associate</td><td data-l="Vendor-neutral">CompTIA Security+, CWNA</td><td data-l="Cisco">CCNA</td><td data-l="Other">Aruba ACA, AWS Solutions Architect Associate, Azure Administrator</td></tr>
 <tr><td data-l="Level">Professional</td><td data-l="Vendor-neutral">CWSP, CWDP</td><td data-l="Cisco">CCNP Enterprise, Security, Data Center, Service Provider, Automation</td><td data-l="Other">JNCIP, Palo Alto PCNSE, AWS Advanced Networking, Azure Network Engineer</td></tr>
 <tr><td data-l="Level">Expert</td><td data-l="Vendor-neutral">CWNE</td><td data-l="Cisco">CCIE, CCDE</td><td data-l="Other">JNCIE, Fortinet expert level</td></tr></tbody></table></div>`;
function cuRender(){const q=$('#cuQ').value.trim().toLowerCase();cuLevels();const html=CUR.map(c=>cuChapterHTML(c,q)).join('');$('#cuList').innerHTML=html||'<p class="muted">No lessons match.</p>';
  const [d,t]=[CU_ALL.filter(l=>prog.cur[l.id]).length,CU_ALL.length];$('#cuSum').textContent=`${d} of ${t} lessons ticked across ${CUR.length} chapters`}
function cuUpdate(ch){const c=CUR.find(x=>x.n===ch),el=$(`#cuList details[data-ch="${ch}"]`);if(c&&el){const d=cuChDone(c);el.querySelector('.cup i').style.width=d/c.ls.length*100+'%';el.querySelector('.cup small').textContent=`${d}/${c.ls.length}`}cuLevels();$('#cuSum').textContent=`${CU_ALL.filter(l=>prog.cur[l.id]).length} of ${CU_ALL.length} lessons ticked across ${CUR.length} chapters`}
function cuCert(n){const [,name,who]=LVLS[n-1],chs=CUR.filter(c=>c.lv===n),[,t]=cuLvDone(n);const who2=store.get('certName','');
  $('#certBody').innerHTML=`<label class="flab" for="certName">Name on the certificate</label><input id="certName" class="inp" value="${esc(who2)}" placeholder="Your name" style="margin:6px 0 14px">
   <div id="certCard"><div class="cc-in"><svg class="logo" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#1f6fe5"/><g stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M32 20 18 42M32 20l14 22M18 42h28"/></g><circle cx="32" cy="20" r="7" fill="#ff8a1f" stroke="#fff" stroke-width="3"/><circle cx="18" cy="42" r="6" fill="#fff"/><circle cx="46" cy="42" r="6" fill="#fff"/></svg>
    <p class="cc-k">Certificate of completion</p><p class="cc-n" id="ccName">${esc(who2)||'Your name'}</p><p>has completed <b>Level ${n}: ${name}</b> of the Net Bible networking curriculum</p>
    <p class="cc-s">Chapters ${chs.map(c=>c.n).join(', ')}: ${chs.map(c=>esc(c.t)).join(' · ')}<br>${t} lessons · ${who}</p>
    <p class="cc-d">${new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}</p><p class="cc-f">A self-study record from Net Bible, not an industry certification.</p></div></div>
   <div class="row" style="margin-top:14px"><button class="btn pri" id="certPrint">${ico('download')}Print or save as PDF</button></div>`;
  $('#certModal').hidden=false}
function cuInit(){cuOpen=new Set(store.get('cuOpen',[1]));cuRender();
  $('#cuQ').addEventListener('input',()=>cuRender());$('#cuTodo').onchange=()=>cuRender();
  $('#cuList').addEventListener('change',e=>{const c=e.target.closest('input[data-id]');if(!c)return;if(c.checked)prog.cur[c.dataset.id]=1;else delete prog.cur[c.dataset.id];c.closest('.cul').classList.toggle('on',c.checked);cuUpdate(+c.closest('details').dataset.ch);refresh()});
  $('#cuList').addEventListener('toggle',e=>{const d=e.target.closest('details[data-ch]');if(!d||$('#cuQ').value.trim())return;const n=+d.dataset.ch;d.open?cuOpen.add(n):cuOpen.delete(n);store.set('cuOpen',[...cuOpen])},true);
  $('#cuList').addEventListener('click',e=>{let b;
    if((b=e.target.closest('[data-link]'))){e.preventDefault();cuGo(JSON.parse(b.dataset.link));return}
    if((b=e.target.closest('[data-quiz]'))){NB.showView('quiz');NB.quizTopic(b.dataset.quiz);return}
    if((b=e.target.closest('[data-fc]'))){NB.showView('flashcards');const t=$(`#fcTopics [data-t="${b.dataset.fc}"]`);if(t)t.click();return}
    if((b=e.target.closest('[data-all]'))){const c=CUR.find(x=>x.n===+b.dataset.all),all=cuChDone(c)===c.ls.length;c.ls.forEach(l=>{if(all)delete prog.cur[l.id];else prog.cur[l.id]=1});refresh();cuRender()}});
  $('#cuLevels').addEventListener('click',e=>{const b=e.target.closest('[data-cert]');if(b)cuCert(+b.dataset.cert)});
  $('#certClose').onclick=()=>{$('#certModal').hidden=true};$('#certModal').addEventListener('click',e=>{if(e.target.id==='certModal')$('#certModal').hidden=true;if(e.target.closest('#certPrint'))window.print()});
  $('#certModal').addEventListener('input',e=>{if(e.target.id==='certName'){store.set('certName',e.target.value);$('#ccName').textContent=e.target.value||'Your name'}});
  NB.onEnter.curriculum=()=>cuRender()}

/* ================= CLI lab: a Cisco IOS-style switch ================= */
const IFN=[...Array.from({length:8},(_,i)=>'FastEthernet0/'+(i+1)),'GigabitEthernet0/1','GigabitEthernet0/2'];
const UPLINK=new Set(['FastEthernet0/1','FastEthernet0/2','FastEthernet0/3','FastEthernet0/4','GigabitEthernet0/1']);
const shortIf=n=>n.replace('FastEthernet','Fa').replace('GigabitEthernet','Gi');
function cliNew(){const ifs={};IFN.forEach(n=>ifs[n]={desc:'',shut:false,mode:'dynamic auto',vlan:1,allowed:'',speed:'auto',duplex:'auto'});
  return {host:'Switch',ifs,svi:{1:{ip:'',mask:'',shut:true}},vlans:{1:'default'},secret:'',enpass:'',banner:'',gw:'',lcon:{pass:'',login:false},lvty:{pass:'',login:false,input:'all'},noLookup:false,spe:false,saved:null,didEnable:false}}
const cfgOf=s=>{const {saved,didEnable,...c}=s;return c};
let cli,cm={m:'user',ifc:null,vlan:null,line:null},cliH=[],cliHi=0;
function cliSave(){store.set('cli',cli)}
function cliPrompt(){return cli.host+({user:'>',priv:'#',config:'(config)#',if:'(config-if)#',vlan:'(config-vlan)#',line:'(config-line)#'}[cm.m])}
function cliOut(t,c=''){const d=document.createElement('div');d.className='o '+c;d.textContent=t;$('#cliOut').appendChild(d);$('#cliTerm').scrollTop=$('#cliTerm').scrollHeight}
const CLI_CMDS={user:[['enable','Turn on privileged commands'],['exit','Exit from the EXEC'],['ping','Send echo messages'],['show','Show running system information']],
 priv:[['configure','Enter configuration mode'],['copy','Copy from one file to another'],['disable','Turn off privileged commands'],['exit','Exit from the EXEC'],['ping','Send echo messages'],['reload','Halt and perform a cold restart'],['show','Show running system information'],['write','Write running configuration to memory']],
 config:[['banner','Define a login banner'],['do','To run exec commands in config mode'],['enable','Modify enable password parameters'],['end','Exit from configure mode'],['exit','Exit from configure mode'],['hostname','Set system’s network name'],['interface','Select an interface to configure'],['ip','Global IP configuration subcommands'],['line','Configure a terminal line'],['no','Negate a command or set its defaults'],['service','Modify use of network based services'],['vlan','VLAN commands']],
 if:[['description','Interface specific description'],['do','To run exec commands in config mode'],['duplex','Configure duplex operation'],['end','Exit from configure mode'],['exit','Exit from interface configuration mode'],['interface','Select an interface to configure'],['ip','Interface Internet Protocol config commands'],['no','Negate a command or set its defaults'],['shutdown','Shutdown the selected interface'],['speed','Configure speed operation'],['switchport','Set switching mode characteristics']],
 vlan:[['do','To run exec commands in config mode'],['end','Exit from configure mode'],['exit','Apply changes, bump revision number, and exit mode'],['name','Ascii name of the VLAN'],['vlan','VLAN commands']],
 line:[['do','To run exec commands in config mode'],['end','Exit from configure mode'],['exit','Exit from line configuration mode'],['login','Enable password checking'],['no','Negate a command or set its defaults'],['password','Set a password'],['transport','Define transport protocols for line']]};
const SHOWS=['running-config','startup-config','ip','vlan','interfaces','version','history'];
class CliErr extends Error{}
function K(tok,opts){if(tok===undefined)throw new CliErr('% Incomplete command.');const l=tok.toLowerCase();if(opts.includes(l))return l;const c=opts.filter(o=>o.startsWith(l));if(c.length===1)return c[0];if(c.length>1)throw new CliErr(`% Ambiguous command:  "${tok}"`);throw new CliErr(`% Invalid input detected at '^' marker.`)}
function ifName(s){s=s.toLowerCase().replace(/\s+/g,'');const m=s.match(/^([a-z]+)(\d+(?:\/\d+)?)$/);if(!m)return null;const [,k,num]=m;
  if(k[0]==='f'&&'fastethernet'.startsWith(k)){const n='FastEthernet'+num;return IFN.includes(n)?n:null}
  if(k[0]==='g'&&'gigabitethernet'.startsWith(k)){const n='GigabitEthernet'+num;return IFN.includes(n)?n:null}
  if(k[0]==='v'&&'vlan'.startsWith(k)&&/^\d+$/.test(num)&&+num>=1&&+num<=4094)return 'Vlan'+num;return null}
const ipOk=s=>ip2n(s||'')!==null;
function runCfg(s){const L=['Building configuration...','',`Current configuration : ${1200+Object.keys(s.vlans).length*40} bytes`,'!','version 15.2','service timestamps log datetime msec',s.spe?'service password-encryption':'no service password-encryption','!',`hostname ${s.host}`,'!'];
  if(s.secret)L.push('enable secret 9 $9$'+[...s.secret].reduce((h,ch)=>(Math.imul(h,31)+ch.charCodeAt(0))>>>0,7).toString(36).padStart(8,'x')+'mK3xQwZ1');if(s.enpass)L.push('enable password '+(s.spe?'7 0822455D0A16':s.enpass));if(s.secret||s.enpass)L.push('!');
  if(s.noLookup)L.push('no ip domain-lookup','!');
  for(const n of IFN){const i=s.ifs[n];L.push(`interface ${n}`);if(i.desc)L.push(` description ${i.desc}`);if(i.mode==='access'&&i.vlan!==1)L.push(` switchport access vlan ${i.vlan}`);if(i.mode==='trunk'&&i.allowed)L.push(` switchport trunk allowed vlan ${i.allowed}`);if(i.mode!=='dynamic auto')L.push(` switchport mode ${i.mode}`);if(i.speed!=='auto')L.push(` speed ${i.speed}`);if(i.duplex!=='auto')L.push(` duplex ${i.duplex}`);if(i.shut)L.push(' shutdown');L.push('!')}
  for(const v of Object.keys(s.svi).sort((a,b)=>a-b)){const x=s.svi[v];L.push(`interface Vlan${v}`,x.ip?` ip address ${x.ip} ${x.mask}`:' no ip address');if(x.shut)L.push(' shutdown');L.push('!')}
  if(s.gw)L.push(`ip default-gateway ${s.gw}`,'!');if(s.banner)L.push(`banner motd ^C${s.banner}^C`,'!');
  L.push('line con 0');if(s.lcon.pass)L.push(` password ${s.spe?'7 094F471A1A0A':s.lcon.pass}`);if(s.lcon.login)L.push(' login');L.push('line vty 0 15');if(s.lvty.pass)L.push(` password ${s.spe?'7 01100F175804':s.lvty.pass}`);if(s.lvty.login)L.push(' login');if(s.lvty.input!=='all')L.push(` transport input ${s.lvty.input}`);L.push('!','end');return L.join('\n')}
function ifStatus(n){const i=cli.ifs[n];return i.shut?'disabled':UPLINK.has(n)?'connected':'notconnect'}
function cliShow(t){const a=K(t[0],SHOWS);
  if(a==='running-config')return cliOut(runCfg(cli));
  if(a==='startup-config')return cliOut(cli.saved?runCfg(cli.saved).replace('Current configuration','Using').replace('Building configuration...\n\n',''):'startup-config is not present');
  if(a==='version')return cliOut(`Cisco IOS Software, C2960 Software (C2960-LANBASEK9-M), Version 15.2(7)E (simulated)\n${cli.host} uptime is 2 hours, 14 minutes\ncisco WS-C2960-8TC-L (PowerPC405) processor with 65536K bytes of memory.\n8 FastEthernet interfaces\n2 Gigabit Ethernet interfaces`);
  if(a==='history')return cliOut(cliH.map(h=>'  '+h).join('\n'));
  if(a==='vlan'){K(t[1]||'brief',['brief']);const rows=Object.keys(cli.vlans).map(Number).sort((x,y)=>x-y).map(v=>{const ports=IFN.filter(n=>cli.ifs[n].mode!=='trunk'&&cli.ifs[n].vlan===v).map(shortIf).join(', ');return `${String(v).padEnd(5)}${cli.vlans[v].slice(0,32).padEnd(33)}active    ${ports}`});
    return cliOut(['VLAN Name                             Status    Ports','---- -------------------------------- --------- -------------------------------',...rows,'1002 fddi-default                     act/unsup','1003 token-ring-default               act/unsup'].join('\n'))}
  if(a==='ip'){K(t[1],['interface']);if(t[2]!==undefined)K(t[2],['brief']);else throw new CliErr('% Incomplete command.');
    const rows=[...IFN.map(n=>{const st=ifStatus(n);return [n,'unassigned','YES unset ',st==='disabled'?'administratively down':st==='connected'?'up':'down',st==='connected'?'up':'down']}),...Object.keys(cli.svi).map(v=>{const x=cli.svi[v],up=!x.shut&&(v==='1'?IFN.some(n=>cli.ifs[n].vlan===1&&ifStatus(n)==='connected'):IFN.some(n=>cli.ifs[n].vlan===+v&&ifStatus(n)==='connected'||cli.ifs[n].mode==='trunk'&&ifStatus(n)==='connected'));return ['Vlan'+v,x.ip||'unassigned',x.ip?'YES manual':'YES unset ',x.shut?'administratively down':up?'up':'down',up?'up':'down']})];
    return cliOut(['Interface              IP-Address      OK? Method Status                Protocol',...rows.map(r=>`${r[0].padEnd(23)}${r[1].padEnd(16)}${r[2].padEnd(11)}${r[3].padEnd(22)}${r[4]}`)].join('\n'))}
  if(a==='interfaces'){K(t[1],['status']);return cliOut(['Port      Name               Status       Vlan       Duplex  Speed  Type',...IFN.map(n=>{const i=cli.ifs[n],st=ifStatus(n);return `${shortIf(n).padEnd(10)}${i.desc.slice(0,18).padEnd(19)}${st.padEnd(13)}${(i.mode==='trunk'?'trunk':String(i.vlan)).padEnd(11)}${(i.duplex==='auto'?(st==='connected'?'a-full':'auto'):i.duplex).padEnd(8)}${(i.speed==='auto'?(st==='connected'?(n[0]==='G'?'a-1000':'a-100'):'auto'):i.speed).padEnd(7)}${n[0]==='G'?'10/100/1000BaseTX':'10/100BaseTX'}`})].join('\n'))}}
function cliPing(t){const d=t[0];if(!ipOk(d))throw new CliErr('% Unrecognized host or address, or protocol not running.');const v=cli.svi[1];
  const up=v&&v.ip&&!v.shut;const ok=!!up&&ipOk(v.mask)&&((((ip2n(d)&ip2n(v.mask))>>>0)===((ip2n(v.ip)&ip2n(v.mask))>>>0))||ipOk(cli.gw));
  cliOut(`Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${d}, timeout is 2 seconds:\n${ok?'.!!!!':'.....'}\nSuccess rate is ${ok?'80 percent (4/5)':'0 percent (0/5)'}${ok?', round-trip min/avg/max = 1/2/4 ms':''}`);if(!up)cliOut('(Hint: a switch needs an IP on interface Vlan1, brought up with no shutdown, to ping.)','y')}
function cliExec(line){const raw=line.trim();cliOut(cliPrompt()+' '+line,'p');if(!raw)return;cliH.push(raw);cliHi=cliH.length;
  try{let t=raw.split(/\s+/);const m=cm.m;
    if(raw.endsWith('?')){const pre=raw.slice(0,-1).trim().toLowerCase();const list=CLI_CMDS[m].filter(([c])=>!pre||c.startsWith(pre));cliOut(list.map(([c,d])=>`  ${c.padEnd(14)}${d}`).join('\n')||'% Unrecognized command');return}
    if(['config','if','vlan','line'].includes(m)&&K(t[0],CLI_CMDS[m].map(c=>c[0]))==='do'){const sv=cm.m;cm.m='priv';try{cliPriv(t.slice(1))}finally{cm.m=sv}return}
    if(m==='user'){const c=K(t[0],['enable','exit','ping','show','logout']);if(c==='enable'){cm.m='priv';cli.didEnable=true}else if(c==='exit'||c==='logout')cliOut('\nPress RETURN to get started.','y');else if(c==='ping')cliPing(t.slice(1));else cliShow(t.slice(1))}
    else if(m==='priv')cliPriv(t);
    else cliConf(t)}
  catch(e){if(e instanceof CliErr)cliOut(e.message,'e');else{console.error(e);cliOut('% Error','e')}}
  cliSave();clTasks();$('#cliPr').textContent=cliPrompt()}
function cliPriv(t){const c=K(t[0],['configure','copy','disable','exit','ping','reload','show','write','logout']);
  if(c==='configure'){if(t[1]!==undefined)K(t[1],['terminal']);cm.m='config';cliOut('Enter configuration commands, one per line.  End with CNTL/Z.')}
  else if(c==='disable'){cm.m='user'}else if(c==='exit'||c==='logout'){cm.m='user';cliOut('\nPress RETURN to get started.','y')}
  else if(c==='show')cliShow(t.slice(1));else if(c==='ping')cliPing(t.slice(1));
  else if(c==='copy'){K(t[1],['running-config']);K(t[2],['startup-config']);cli.saved=JSON.parse(JSON.stringify(cfgOf(cli)));cliOut('Destination filename [startup-config]?\nBuilding configuration...\n[OK]')}
  else if(c==='write'){if(t[1]!==undefined)K(t[1],['memory']);cli.saved=JSON.parse(JSON.stringify(cfgOf(cli)));cliOut('Building configuration...\n[OK]')}
  else if(c==='reload'){const fresh=cli.saved?{...cliNew(),...JSON.parse(JSON.stringify(cli.saved)),saved:cli.saved,didEnable:cli.didEnable}:{...cliNew(),didEnable:cli.didEnable};const changed=JSON.stringify(cfgOf(cli))!==JSON.stringify(cli.saved);
    cliOut(changed?'System configuration has been modified. Unsaved changes were lost.\nProceed with reload? [confirm]':'Proceed with reload? [confirm]','y');cli=fresh;cm={m:'user'};cliOut('\n*** Restarted with startup-config ***\nPress RETURN to get started.','y')}}
function cliConf(t){const m=cm.m,neg=t[0]&&'no'.startsWith(t[0].toLowerCase())&&t[0].length>=2;const tt=neg?t.slice(1):t;
  const end=()=>{cm={m:'priv'};cliOut('%SYS-5-CONFIG_I: Configured from console by console','y')};
  const ifCmd=()=>{const n=ifName(tt.slice(1).join(''));if(!n)throw new CliErr('% Invalid input detected at \'^\' marker.');if(n.startsWith('Vlan')){const v=+n.slice(4);if(!cli.svi[v])cli.svi[v]={ip:'',mask:'',shut:true};cm={m:'if',ifc:n}}else cm={m:'if',ifc:n}};
  const vlanCmd=()=>{const v=+tt[1];if(!(v>=1&&v<=4094))throw new CliErr(tt[1]?'% Invalid input detected at \'^\' marker.':'% Incomplete command.');if(neg){if(v===1)throw new CliErr('%Default VLAN 1 may not be deleted.');delete cli.vlans[v];return}if(!cli.vlans[v])cli.vlans[v]='VLAN'+String(v).padStart(4,'0');cm={m:'vlan',vlan:v}};
  if(m==='config'){const c=K(tt[0],CLI_CMDS.config.map(x=>x[0]).filter(x=>x!=='no'&&x!=='do'));
    if(c==='end')return end();if(c==='exit'){cm={m:'priv'};return}
    if(c==='hostname'){if(!tt[1])throw new CliErr('% Incomplete command.');if(!/^[a-z][a-z0-9-]{0,62}$/i.test(tt[1]))throw new CliErr('% Hostname contains one or more illegal characters.');cli.host=tt[1];return}
    if(c==='interface')return ifCmd();if(c==='vlan')return vlanCmd();
    if(c==='enable'){const k=K(tt[1],['secret','password']);if(neg){if(k==='secret')cli.secret='';else cli.enpass='';return}let pw=tt.slice(2);if(pw.length>1&&/^[05789]$/.test(pw[0]))pw=pw.slice(1);const p=pw.join(' ');if(!p)throw new CliErr('% Incomplete command.');if(k==='secret')cli.secret=p;else{cli.enpass=p;if(cli.secret)cliOut('The enable password you have chosen is the same as your enable secret. This is not recommended.','y')}return}
    if(c==='banner'){K(tt[1],['motd']);const rest=tt.slice(2).join(' ');const d=rest[0];if(!d)throw new CliErr('% Incomplete command.');const body=rest.slice(1),e=body.indexOf(d);cli.banner=(e>=0?body.slice(0,e):body).trim();return}
    if(c==='line'){const k=K(tt[1],['console','vty']);cm={m:'line',line:k==='console'?'lcon':'lvty'};return}
    if(c==='ip'){const k=K(tt[1],['default-gateway','domain-lookup']);if(k==='domain-lookup'){cli.noLookup=neg;return}if(neg){cli.gw='';return}if(!ipOk(tt[2]))throw new CliErr('% Invalid input detected at \'^\' marker.');cli.gw=tt[2];return}
    if(c==='service'){K(tt[1],['password-encryption']);cli.spe=!neg;return}return}
  if(m==='if'){const opts=['description','duplex','end','exit','interface','ip','shutdown','speed','switchport'];const c=K(tt[0],opts);const isV=cm.ifc.startsWith('Vlan'),i=isV?cli.svi[+cm.ifc.slice(4)]:cli.ifs[cm.ifc];
    if(c==='end')return end();if(c==='exit'){cm={m:'config'};return}if(c==='interface')return ifCmd();
    if(c==='shutdown'){i.shut=!neg;if(!isV)cliOut(`%LINK-5-CHANGED: Interface ${cm.ifc}, changed state to ${neg?(UPLINK.has(cm.ifc)?'up':'down'):'administratively down'}`,'y');else cliOut(`%LINK-5-CHANGED: Interface ${cm.ifc}, changed state to ${neg?'up':'administratively down'}`,'y');return}
    if(c==='description'){if(isV){i.desc=tt.slice(1).join(' ');return}i.desc=neg?'':tt.slice(1).join(' ');return}
    if(c==='ip'){K(tt[1],['address']);if(!isV)throw new CliErr('% IP addresses may not be configured on L2 links.');if(neg){i.ip='';i.mask='';return}if(!ipOk(tt[2])||!ipOk(tt[3]))throw new CliErr(tt[2]?'% Invalid input detected at \'^\' marker.':'% Incomplete command.');i.ip=tt[2];i.mask=tt[3];return}
    if(isV)throw new CliErr('% Invalid input detected at \'^\' marker.');
    if(c==='speed'){const k=K(tt[1],['10','100','1000','auto']);if(k==='1000'&&!cm.ifc.startsWith('Gig'))throw new CliErr('% Invalid input detected at \'^\' marker.');i.speed=neg?'auto':k;return}
    if(c==='duplex'){i.duplex=neg?'auto':K(tt[1],['auto','full','half']);return}
    if(c==='switchport'){const k=K(tt[1],['mode','access','trunk','nonegotiate']);
      if(k==='mode'){const md=K(tt[2],['access','trunk','dynamic']);i.mode=neg?'dynamic auto':md==='dynamic'?'dynamic '+K(tt[3],['auto','desirable']):md;return}
      if(k==='access'){K(tt[2],['vlan']);if(neg){i.vlan=1;return}const v=+tt[3];if(!(v>=1&&v<=4094))throw new CliErr('% Incomplete command.');if(!cli.vlans[v]){cli.vlans[v]='VLAN'+String(v).padStart(4,'0');cliOut(`% Access VLAN does not exist. Creating vlan ${v}`,'y')}i.vlan=v;return}
      if(k==='trunk'){K(tt[2],['allowed']);K(tt[3],['vlan']);i.allowed=neg?'':tt.slice(4).join('');return}if(k==='nonegotiate')return}}
  if(m==='vlan'){const c=K(tt[0],['end','exit','name','vlan']);if(c==='end')return end();if(c==='exit'){cm={m:'config'};return}if(c==='vlan')return vlanCmd();if(!tt[1])throw new CliErr('% Incomplete command.');cli.vlans[cm.vlan]=neg?'VLAN'+String(cm.vlan).padStart(4,'0'):tt.slice(1).join(' ').slice(0,32);return}
  if(m==='line'){const c=K(tt[0],['end','exit','login','password','transport']);const L=cli[cm.line];if(c==='end')return end();if(c==='exit'){cm={m:'config'};return}
    if(c==='login'){L.login=!neg;if(!neg&&!L.pass)cliOut('% Login disabled on line, until \'password\' is set','y');return}if(c==='password'){if(neg){L.pass='';return}if(!tt[1])throw new CliErr('% Incomplete command.');L.pass=tt.slice(1).join(' ');return}
    if(c==='transport'){K(tt[1],['input']);if(cm.line!=='lvty')throw new CliErr('% Invalid input detected at \'^\' marker.');L.input=K(tt[2],['ssh','telnet','all','none']);return}}}
const CLT=[['Enter privileged EXEC mode','enable',()=>cli.didEnable],['Set the hostname to SW1','configure terminal → hostname SW1',()=>cli.host==='SW1'],['Create VLAN 10 named SALES','vlan 10 → name SALES',()=>(cli.vlans[10]||'').toUpperCase()==='SALES'],
 ['Make Fa0/1 an access port in VLAN 10','interface fa0/1 → switchport mode access → switchport access vlan 10',()=>cli.ifs['FastEthernet0/1'].mode==='access'&&cli.ifs['FastEthernet0/1'].vlan===10],
 ['Describe Fa0/1 as “Sales PC”','description Sales PC',()=>/^sales pc$/i.test(cli.ifs['FastEthernet0/1'].desc.trim())],['Shut down the unused port Fa0/8','interface fa0/8 → shutdown',()=>cli.ifs['FastEthernet0/8'].shut],
 ['Make Gi0/1 a trunk','interface gi0/1 → switchport mode trunk',()=>cli.ifs['GigabitEthernet0/1'].mode==='trunk'],
 ['Give interface VLAN 1 the address 192.168.1.2/24 and bring it up','interface vlan 1 → ip address 192.168.1.2 255.255.255.0 → no shutdown',()=>cli.svi[1]&&cli.svi[1].ip==='192.168.1.2'&&cli.svi[1].mask==='255.255.255.0'&&!cli.svi[1].shut],
 ['Set the default gateway to 192.168.1.1','ip default-gateway 192.168.1.1',()=>cli.gw==='192.168.1.1'],['Protect privileged mode with an enable secret','enable secret <password>',()=>!!cli.secret],
 ['Save the configuration','copy running-config startup-config (or write memory)',()=>!!cli.saved&&JSON.stringify(cfgOf(cli))===JSON.stringify(cli.saved)]];
function clTasks(){let n=0;$('#cliTasks').innerHTML=CLT.map((t,i)=>{const ok=!!t[2]();if(ok)n++;return `<div class="ctask${ok?' done':''}"><span class="ok">${ok?ico('check'):(i+1)+'.'}</span><span>${t[0]}</span>${ok?'':`<button class="btn sm" data-ch="${i}">Hint</button>`}</div>`}).join('');
  $('#cliCount').textContent=`${n} of ${CLT.length} done`;if(n===CLT.length&&!prog.chal.cli){prog.chal.cli=1;refresh();cliOut('Lab complete: every task is done. Nice work!','y')}}
function cliInit(){const s=store.get('cli',null);cli=s&&s.ifs?{...cliNew(),...s}:cliNew();cm={m:'user'};$('#cliOut').innerHTML='';
  cliOut(`${cli.host} con0 is now available. Simulated Cisco IOS switch for practice.\nType ? for help, Tab to complete a word. Commands can be shortened: conf t, int fa0/1, sh ip int br.`,'y');$('#cliPr').textContent=cliPrompt();clTasks();
  const inp=$('#cliIn');inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const v=inp.value;inp.value='';cliExec(v)}
    else if(e.key==='ArrowUp'){e.preventDefault();cliHi=Math.max(0,cliHi-1);inp.value=cliH[cliHi]||''}else if(e.key==='ArrowDown'){e.preventDefault();cliHi=Math.min(cliH.length,cliHi+1);inp.value=cliH[cliHi]||''}
    else if(e.key==='Tab'){e.preventDefault();const parts=inp.value.split(' ');if(parts.length===1){const l=parts[0].toLowerCase(),c=CLI_CMDS[cm.m].map(x=>x[0]).filter(x=>x.startsWith(l));if(c.length===1)inp.value=c[0]+' ';else if(c.length>1)cliOut(c.join('  '))}}
    else if(e.key==='?'){e.preventDefault();cliExec(inp.value+'?')}});
  $('#cliTerm').addEventListener('click',()=>inp.focus());
  $('#cliTasks').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(b)b.outerHTML=`<code style="font-size:12.5px">${esc(CLT[+b.dataset.ch][1])}</code>`});
  $('#cliReset').onclick=()=>{if(!confirm('Erase the switch and start the lab again?'))return;cli=cliNew();cm={m:'user'};cliH=[];cliSave();$('#cliOut').innerHTML='';cliOut('Switch erased. Press RETURN to get started.','y');$('#cliPr').textContent=cliPrompt();clTasks()};
  $('#cliChips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cliExec(b.dataset.c);inp.focus()}})}

/* ================= IPv6 subnet planner ================= */
function v6plan(){const m=$('#v6pIn').value.trim().match(/^([^/\s]+)\s*\/\s*(\d{1,3})$/),g=m?v6parse(m[1]):null,p=m?+m[2]:0,np=parseInt($('#v6pLen').value);
  $('#v6pIn').classList.toggle('bad',!g||p>128);if(!g||p>128){$('#v6pOut').innerHTML='<p class="muted">Enter a prefix such as 2001:db8:acad::/48.</p>';return}
  if(!(np>p&&np<=128)){$('#v6pOut').innerHTML=`<p style="color:var(--red)">The new prefix length must be longer than /${p} and at most /128.</p>`;return}
  let v=0n;g.forEach(x=>v=(v<<16n)|BigInt(x));const hb=BigInt(128-p);v=(v>>hb)<<hb;const cnt=2n**BigInt(np-p),step=2n**BigInt(128-np);
  const toG=x=>{const a=[];for(let i=7;i>=0;i--)a.push(Number((x>>BigInt(i*16))&0xffffn));return a};const show=cnt<16n?Number(cnt):16;
  const rows=Array.from({length:show},(_,i)=>`<tr><td class="num mono">${i}</td><td class="mono">${v6comp(toG(v+BigInt(i)*step))}/${np}</td></tr>`).join('')+(cnt>16n?`<tr><td class="num mono">…</td><td class="muted">${(cnt-17n).toLocaleString()} more</td></tr><tr><td class="num mono">${(cnt-1n).toLocaleString()}</td><td class="mono">${v6comp(toG(v+(cnt-1n)*step))}/${np}</td></tr>`:'');
  $('#v6pOut').innerHTML=`<p><b>${cnt.toLocaleString()}</b> subnets of /${np} inside ${v6comp(toG(v))}/${p}${np<64?`, each holding ${(2n**BigInt(64-np)).toLocaleString()} /64 LANs`:''}.${np>64?' <span style="color:var(--orange)">Prefixes longer than /64 break SLAAC; use them only for point-to-point links (/127) or loopbacks (/128).</span>':''}</p><div class="scroll" style="max-height:360px;overflow:auto"><table><thead><tr><th class="num">#</th><th>Subnet</th></tr></thead><tbody>${rows}</tbody></table></div>`}
function v6pInit(){$('#v6pIn').value=store.get('v6p','2001:db8:acad::/48');$('#v6pLen').value=store.get('v6pl',64);
  const go=()=>{store.set('v6p',$('#v6pIn').value);store.set('v6pl',$('#v6pLen').value);v6plan()};$('#v6pIn').oninput=go;$('#v6pLen').oninput=go;
  $('#v6pPre').onclick=e=>{const b=e.target.closest('[data-p]');if(b){const [a,l]=b.dataset.p.split('|');$('#v6pIn').value=a;$('#v6pLen').value=l;go()}};v6plan()}

/* ================= vendor command comparison (cheat sheet) ================= */
function vendInit(){const rows=[['Interface summary','show ip interface brief','show interfaces terse','show ip interface brief','/interface print','ip -br addr'],
  ['Routing table','show ip route','show route','show ip route','/ip route print','ip route'],
  ['Running configuration','show running-config','show configuration','show running-config','/export','(netplan / NetworkManager files)'],
  ['Save the configuration','copy running-config startup-config','commit (candidate config)','write memory','saved automatically','netplan apply (persistent files)'],
  ['Set the hostname','hostname R1','set system host-name R1','hostname R1','/system identity set name=R1','hostnamectl set-hostname r1'],
  ['Add a static route','ip route 10.2.0.0 255.255.255.0 10.0.0.2','set routing-options static route 10.2.0.0/24 next-hop 10.0.0.2','ip route 10.2.0.0/24 10.0.0.2','/ip route add dst-address=10.2.0.0/24 gateway=10.0.0.2','ip route add 10.2.0.0/24 via 10.0.0.2'],
  ['LLDP neighbours','show lldp neighbors','show lldp neighbors','show lldp neighbors','/ip neighbor print','lldpctl (lldpd)'],
  ['Ping','ping 8.8.8.8','ping 8.8.8.8 count 4','ping 8.8.8.8','/ping 8.8.8.8','ping -c 4 8.8.8.8']];
  const H=['Task','Cisco IOS','Juniper Junos','Arista EOS','MikroTik RouterOS','Linux'];
  $('#vendTable').innerHTML=`<thead><tr>${H.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${H[i]}"${i?' class="mono"':''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>`}

/* ================= progress ================= */
const sections=()=>NB.VIEWS.filter(v=>v.id!=='home'&&v.id!=='progress');
function isDone(id){if(id==='deepdives')return Object.keys(LESSONS).every(k=>prog.lessons[k]);if(id==='troubleshoot')return TS.every(s=>prog.solved[s.id]);if(id==='flashcards')return FC.every((c,i)=>(prog.fc[i]||0)>=4);if(id==='quiz')return topics.slice(1).every(([k])=>(prog.quiz[k]||0)>=70);if(id==='drill')return Object.values(prog.drill).some(v=>v>=100);if(id==='exam')return (prog.exam||0)>=80;if(id==='capture')return CTASK.every((t,i)=>prog.cap[i]);if(id==='curriculum')return CU_ALL.every(l=>prog.cur[l.id]);if(id==='cli')return !!prog.chal.cli;if(id==='emulators')return EMK.every(k=>EMU[k].tasks.every(([t])=>prog.emu[k+':'+t]));return !!prog.done[id]}
const AUTO=['deepdives','troubleshoot','flashcards','quiz','drill','exam','capture','curriculum','cli','emulators'];
function metrics(){const sec=sections(),sd=sec.filter(v=>isDone(v.id)).length,LK=Object.keys(LESSONS),ld=LK.filter(k=>prog.lessons[k]).length,sv=TS.filter(s=>prog.solved[s.id]).length,fm=FC.filter((c,i)=>(prog.fc[i]||0)>=4).length;
  const qt=topics.slice(1),qavg=qt.reduce((a,[k])=>a+(prog.quiz[k]||0),0)/qt.length;const cd=CU_ALL.filter(l=>prog.cur[l.id]).length;const parts=[sd/sec.length,ld/LK.length,sv/TS.length,fm/FC.length,qavg/100,CU_ALL.length?cd/CU_ALL.length:0];
  return {sec,sd,ld,LN:LK.length,sv,fm,qavg,cd,pct:Math.round(parts.reduce((a,b)=>a+b)/parts.length*100)}}
const ACH=[
 ['First steps','Mark any section as done.','check',()=>Object.values(prog.done).some(Boolean)],
 ['Deep diver','Complete every deep-dive lesson.','dive',()=>Object.keys(LESSONS).every(k=>prog.lessons[k])],
 ['Layer master','Score 10/10 in the OSI “Which layer?” game.','layers',()=>!!prog.chal.osi],
 ['Emulator engineer','Finish every task on one device emulator.','router',()=>EMK.some(k=>EMU[k].tasks.every(([t])=>prog.emu[k+':'+t]))],
 ['Packet whisperer','Get a successful ping in the sandbox.','sandbox',()=>prog.pings>0],
 ['Router wrangler','Finish the three-router sandbox challenge.','router',()=>!!prog.chal.wan],
 ['Fault finder','Solve three troubleshooting scenarios.','wrench',()=>TS.filter(s=>prog.solved[s.id]).length>=3],
 ['Network detective','Solve every troubleshooting scenario.','search',()=>TS.every(s=>prog.solved[s.id])],
 ['Quiz ace','Score 100% on any quiz.','quiz',()=>Object.values(prog.quiz).some(v=>v>=100)],
 ['Memory bank','Master 20 flashcards.','cards',()=>FC.filter((c,i)=>(prog.fc[i]||0)>=4).length>=20],
 ['Subnet sprinter','Score 150 or more in one Subnet Drill round.','bolt',()=>Object.values(prog.drill).some(v=>v>=150)],
 ['Exam ready','Score 80% or more on a mock exam.','clock',()=>(prog.exam||0)>=80],
 ['Methodical','Put the seven troubleshooting steps in order.','book',()=>!!prog.chal.tm],
 ['Packet sleuth','Solve every packet capture challenge.','pcap',()=>CTASK.every((t,i)=>prog.cap[i])],
 ['Wire wizard','Terminate an RJ45 plug correctly in the Cabling Lab.','cable',()=>!!prog.chal.wire],
 ['Level up','Tick every lesson in one curriculum level.','bible',()=>LVLS.some(([n])=>{const [d,t]=cuLvDone(n);return t&&d===t})],
 ['Switch whisperer','Finish every task in the CLI Lab.','term',()=>!!prog.chal.cli],
 ['Bible scholar','Tick all curriculum lessons.','star',()=>CU_ALL.length>0&&CU_ALL.every(l=>prog.cur[l.id])],
 ['Net Bible graduate','Reach 100% overall progress.','star',()=>metrics().pct>=100]];
function pgRender(){const m=metrics(),R=70,Cc=2*Math.PI*R;
  const manual=m.sec.filter(v=>!AUTO.includes(v.id));
  $('#pgBox').innerHTML=`<div class="grid2"><div class="card pad" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div class="ringwrap" style="width:170px;height:170px;margin:0"><svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="${R}" fill="none" stroke="var(--panel2)" stroke-width="14"/><circle cx="85" cy="85" r="${R}" fill="none" stroke="var(--green)" stroke-width="14" stroke-linecap="round" transform="rotate(-90 85 85)" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc*(1-m.pct/100)}" style="transition:stroke-dashoffset 1s"/></svg><b style="font-size:38px">${m.pct}%</b></div>
    <div style="flex:1 1 200px"><h3>Overall progress</h3><p class="muted" style="font-size:14px">An average of sections, lessons, scenarios, flashcards, quiz scores and curriculum lessons.</p>
    <div class="sres" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:10px"><div><small>Sections</small><b>${m.sd}/${m.sec.length}</b></div><div><small>Lessons</small><b>${m.ld}/${m.LN}</b></div><div><small>Scenarios</small><b>${m.sv}/${TS.length}</b></div><div><small>Cards mastered</small><b>${m.fm}/${FC.length}</b></div><div style="grid-column:1/-1"><small>Curriculum lessons</small><b>${m.cd}/${CU_ALL.length}</b></div></div></div></div>
   <div class="card pad"><h3 style="margin-bottom:6px">Quiz best by topic</h3><p class="muted" style="font-size:14px;margin-bottom:6px">Pick a topic in the Quiz to fill these bars. 70% or more on every topic ticks the Quiz section.</p>
    ${topics.slice(1).map(([k,n])=>{const v=prog.quiz[k]||0;return `<div class="qrow"><span>${n}</span><div class="pbar"><i style="width:${v}%;background:${v>=70?'var(--green)':v>=50?'var(--orange)':'var(--red)'}"></i></div><b>${v?v+'%':'–'}</b></div>`}).join('')}
    ${prog.quiz.all?`<p class="muted" style="font-size:13px">Best mixed quiz: ${prog.quiz.all}%</p>`:''}</div></div>
  <div class="grid2" style="margin-top:18px"><div class="card pad"><h3 style="margin-bottom:10px">Sections</h3><div class="plist">
    ${manual.map(v=>`<label><input type="checkbox" data-sec="${v.id}"${prog.done[v.id]?' checked':''}>${ico(v.ic)}<span>${v.name}</span><a class="muted" href="#${v.id}">open</a></label>`).join('')}
    ${[['deepdives',`${m.ld}/${m.LN} lessons`],['troubleshoot',`${m.sv}/${TS.length} solved`],['flashcards',`${m.fm}/${FC.length} mastered`],['quiz','70% on every topic'],['drill',`best ${Math.max(0,...Object.values(prog.drill))} pts (100 ticks it)`],['exam',`best ${prog.exam||0}% (80 ticks it)`],['capture',`${CTASK.filter((t,i)=>prog.cap[i]).length}/${CTASK.length} challenges`],['curriculum',`${m.cd}/${CU_ALL.length} lessons`],['cli',`${CLT.filter(t=>{try{return t[2]()}catch(e){return false}}).length}/${CLT.length} tasks`]].map(([id,t])=>{const v=NB.VIEWS.find(x=>x.id===id);return `<label style="cursor:default"><input type="checkbox" disabled${isDone(id)?' checked':''}>${ico(v.ic)}<span>${v.name}</span><span class="muted">${t}</span></label>`}).join('')}</div></div>
   <div class="card pad"><h3 style="margin-bottom:10px">Achievements</h3>${ACH.map(a=>{const on=a[3]();return `<div class="ach${on?' on':''}"><span class="dico">${ico(a[2])}</span><div><b>${a[0]}</b><small>${a[1]}</small></div>${on?`<span class="badge" style="margin-left:auto">Earned</span>`:''}</div>`}).join('')}
    <button class="btn sm" id="pgReset" style="margin-top:8px">${ico('reset')}Reset all progress</button></div></div>`}
function pgInit(){NB.onEnter.progress=pgRender;
  $('#pgBox').addEventListener('change',e=>{const c=e.target.closest('[data-sec]');if(c){prog.done[c.dataset.sec]=c.checked;refresh()}});
  $('#pgBox').addEventListener('click',e=>{if(e.target.closest('#pgReset')&&confirm('Reset every tick, score, flashcard box and achievement? This cannot be undone.')){store.set('prog',{});loadProg();refresh();ddTabs();ddInfo();tsRender();fcShow()}
    const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();NB.showView(a.getAttribute('href').slice(1))}})}

/* ================= ticks, done buttons, home strip ================= */
function navTicks(){$$('#nav a[data-go]').forEach(a=>{let t=a.querySelector('.tk');const d=isDone(a.dataset.go);if(d&&!t){t=document.createElement('span');t.className='tk';t.innerHTML=ico('check');t.setAttribute('aria-label','done');a.appendChild(t)}else if(!d&&t)t.remove()})}
function doneBtns(){sections().forEach(v=>{if(AUTO.includes(v.id))return;const vh=$(`.view[data-view="${v.id}"] .vh`);if(!vh)return;let b=vh.querySelector('.donebtn');
  if(!b){b=document.createElement('button');b.className='btn sm donebtn';b.dataset.done=v.id;vh.appendChild(b);b.onclick=()=>{prog.done[v.id]=!prog.done[v.id];refresh()}}
  const on=!!prog.done[v.id];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.innerHTML=ico('check')+(on?'Done':'Mark as done')})}
function homeProg(){const hp=$('#homeProg');if(!hp)return;const m=metrics(),next=sections().find(v=>!isDone(v.id));
  hp.innerHTML=`<span class="badge">Your progress</span><div class="pbar"><i style="width:${m.pct}%"></i></div><span class="pct">${m.pct}%</span>${next?`<button class="btn sm pri" data-go3="${next.id}">Next: ${next.name} ${ico('arrow')}</button>`:''}<button class="btn sm" data-go3="progress">${ico('chart')}Details</button>`}
function refresh(){saveProg();navTicks();doneBtns();homeProg();if(NB.curView()==='progress')pgRender()}

/* ================= terminal extras ================= */
function termInit(){const {CMDS,tp,hist,ipType,fakeIP}=NB;
  CMDS.help=async()=>tp(`Commands (simulated):
  ping <host>            reachability and latency
  traceroute <host>      each router hop (tracert works too)
  nslookup <host>        DNS lookup (dig works too)
  ipconfig               interface settings (ifconfig / ip a)
  arp -a                 ARP cache: IP to MAC
  netstat                open connections (ss works too)
  route                  routing table (ip route)
  ipcalc <ip/prefix>     subnet maths, e.g. ipcalc 10.20.30.40/22
  curl -I <url>          HTTP response headers
  nmap <host>            port scan of a lab host
  show ip route          Cisco IOS routing table
  show ip interface brief | show vlan brief | show mac address-table
  history · hostname · date · clear`,'y');
  Object.assign(CMDS,{
   ipcalc:async a=>{const P=parseCidr(a[0]||'');if(!P){tp('usage: ipcalc <address>/<prefix>    e.g. ipcalc 10.20.30.40/22','e');return}const c=P.c,mk=maskOf(c),net=P.net,bc=(net|(~mk>>>0))>>>0;
     tp(`Address:   ${n2ip(P.ip)}\nNetmask:   ${n2ip(mk)} = ${c}\nWildcard:  ${n2ip(~mk>>>0)}\n=>\nNetwork:   ${n2ip(net)}/${c}\nHostMin:   ${n2ip(c>=31?net:net+1)}\nHostMax:   ${n2ip(c>=31?bc:bc-1)}\nBroadcast: ${c>=31?'none':n2ip(bc)}\nHosts/Net: ${hostsOf(c).toLocaleString()}   (${ipType(P.ip)})`,'b')},
   curl:async a=>{const u=a.find(x=>!x.startsWith('-'))||'';const h=u.replace(/^https?:\/\//,'').split('/')[0];if(!h){tp('usage: curl -I <url>','e');return}await sleep(450);
     tp(`HTTP/2 200\ndate: ${new Date().toUTCString()}\ncontent-type: text/html; charset=utf-8\nserver: nginx\nstrict-transport-security: max-age=31536000\ncache-control: max-age=600\nalt-svc: h3=":443"`,'b');tp('Simulated. 200 OK · 301/302 redirect · 403 forbidden · 404 not found · 503 unavailable','y')},
   nmap:async a=>{const h=a[0]||'scanme.lab',ip=fakeIP(h);tp(`Starting Nmap 7.95 (simulated) for ${h} (${ip})`);await sleep(900);
     tp(`Host is up (0.012s latency).\nNot shown: 996 closed tcp ports\nPORT     STATE    SERVICE\n22/tcp   open     ssh\n80/tcp   open     http\n443/tcp  open     https\n3389/tcp filtered ms-wbt-server\n\nNmap done: 1 IP address (1 host up) scanned in 2.31 seconds`,'p');tp('Only scan systems you own or are authorised to test.','y')},
   show:async a=>{const s=a.join(' ').toLowerCase();let o=null;
     if(/^ip ro/.test(s))o=`Codes: C - connected, L - local, S - static, O - OSPF, * - candidate default\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\n\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\n      10.0.0.0/8 is variably subnetted\nO        10.20.0.0/16 [110/20] via 10.0.12.2, 00:14:02, Gi0/2\nC        10.0.12.0/30 is directly connected, Gi0/2\nC     192.168.1.0/24 is directly connected, Gi0/0\nL     192.168.1.1/32 is directly connected, Gi0/0\nC     203.0.113.0/30 is directly connected, Gi0/1`;
     else if(/^ip int/.test(s))o=`Interface        IP-Address     OK? Method Status                Protocol\nGi0/0            192.168.1.1    YES manual up                    up\nGi0/1            203.0.113.2    YES DHCP   up                    up\nGi0/2            10.0.12.1      YES manual up                    up\nGi0/3            unassigned     YES unset  administratively down down`;
     else if(/^vlan/.test(s))o=`VLAN Name          Status    Ports\n---- ------------- --------- ------------------------------\n1    default       active    Gi0/24\n10   STAFF         active    Fa0/1, Fa0/2, Fa0/3, Fa0/4\n20   VOICE         active    Fa0/5, Fa0/6\n30   GUEST         active    Fa0/7, Fa0/8\n99   MGMT          active`;
     else if(/^mac/.test(s))o=`          Mac Address Table\n-------------------------------------------\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n  10    00a1.b2c3.0010    DYNAMIC     Fa0/1\n  10    00a1.b2c3.0022    DYNAMIC     Fa0/2\n  20    00d4.e5f6.0033    DYNAMIC     Fa0/5\n   1    0011.2233.0001    DYNAMIC     Gi0/24\nTotal Mac Addresses for this criterion: 4`;
     if(o)tp(o,'b');else tp('% Invalid input. Try: show ip route · show ip interface brief · show vlan brief · show mac address-table','e')},
   history:async()=>tp(hist.map((h,i)=>`${String(i+1).padStart(4)}  ${h}`).join('\n')),
   hostname:async()=>tp('netbible-lab'),date:async()=>tp(new Date().toString())});
  $('#termChips').insertAdjacentHTML('beforeend',['ipcalc 10.20.30.40/22','show ip route','show vlan brief','curl -I example.com','nmap scanme.lab'].map(c=>`<button class="chip mono" data-c="${c}">${c}</button>`).join(''))}

/* ================= help entries ================= */
const help=[
 {g:'Deep Dives',v:'deepdives',sel:'#ddTabs',ic:'dive',t:'Lesson tabs',d:'VLANs, Spanning Tree, routing and OSPF, VPNs, IPv6 and Wi-Fi roaming. A tick marks lessons you finished.',tour:1},
 {g:'Deep Dives',v:'deepdives',sel:'#ddPlay',ic:'play',t:'Play, Step, Reset',d:'Animate the lesson or go one idea at a time. Reaching the last step completes it.'},
 {g:'Deep Dives',v:'deepdives',sel:'#ddInfo',ic:'book',t:'Key points and commands',d:'A summary, real CLI commands and a button that starts a quiz on this topic.'},
 {g:'Toolkit',v:'toolkit',sel:'#tkTabs',ic:'tools',t:'Tool tabs',d:'VLSM planner, IPv6 calculator, mask converter with range and summary tools, and a firewall rule tester.',tour:1},
 {g:'Toolkit',v:'toolkit',sel:'#vlRows',ic:'calc',t:'VLSM subnets',d:'Name each subnet and how many hosts it needs. The plan, address bar and table update as you type.'},
 {g:'Sandbox',v:'sandbox',sel:'#sbTools',ic:'sandbox',t:'Build tools',d:'Add PCs, servers, switches and routers. Turn on Connect and tap two devices to cable them. Drag to move.',tour:1},
 {g:'Sandbox',v:'sandbox',sel:'#sbProps',ic:'calc',t:'Device settings',d:'Tap a device to set its IP, prefix and gateway, or a router’s port addresses and static routes.'},
 {g:'Sandbox',v:'sandbox',sel:'#sbPing',ic:'play',t:'Ping',d:'Sends an echo request and its reply, explaining each decision: subnet check, ARP, routing table, TTL.'},
 {g:'Sandbox',v:'sandbox',sel:'#sbPreset',ic:'topo',t:'Example networks',d:'Load a ready-made network, including a three-router routing challenge.'},
 {g:'Troubleshoot',v:'troubleshoot',sel:'#tsTabs',ic:'wrench',t:'Scenarios',d:'Nine broken networks, easy to hard. A tick marks the ones you solved.',tour:1},
 {g:'Troubleshoot',v:'troubleshoot',sel:'#tsTests',ic:'term',t:'Run tests',d:'Collect clues with ipconfig, ping, traceroute and show commands. Tap devices in the diagram to see their settings.'},
 {g:'Troubleshoot',v:'troubleshoot',sel:'#tsQ',ic:'quiz',t:'Diagnosis',d:'Pick the root cause. A wrong answer gives you a hint.'},
 {g:'Quiz',v:'quiz',sel:'#quizTopics',ic:'quiz',t:'Quiz topics',d:'Choose a topic, or All topics, for ten questions. Your best score per topic is saved.'},
 {g:'Flashcards',v:'flashcards',sel:'#fcCard',ic:'cards',t:'Flashcard',d:'Tap or press Space to flip. “Got it” (key 2) moves a card up a box; “Again” (key 1) sends it back to box 1.',tour:1},
 {g:'Flashcards',v:'flashcards',sel:'#fcTopics',ic:'layers',t:'Card topics',d:'Study one topic at a time, or everything mixed.'},
 {g:'Progress',v:'devices',sel:'.view[data-view="devices"] .donebtn',ic:'check',t:'Mark as done',d:'Each section has this button. Ticks appear in the menu and count toward your progress.'},
 {g:'Troubleshoot',v:'troubleshoot',sel:'#tmBox',ic:'book',t:'Troubleshooting method',d:'Tap the seven CompTIA troubleshooting steps in the right order.'},
 {g:'Subnet Drill',v:'drill',sel:'#drMode',ic:'bolt',t:'Drill modes and levels',d:'Subnetting, binary and hex, or masks and prefixes, at easy, medium or hard.',tour:1},
 {g:'Subnet Drill',v:'drill',sel:'#drBox',ic:'play',t:'Speed round',d:'90 seconds: type each answer and press Enter. Streaks earn bonus points; Skip shows the working.'},
 {g:'Mock Exam',v:'exam',sel:'#exBox',ic:'clock',t:'Mock exam',d:'20, 40 or 60 questions against the clock. Flag, go back, then submit for a topic breakdown and a review of every miss.',tour:1},
 {g:'Packet Capture',v:'capture',sel:'#cfIn',ic:'pcap',t:'Display filter',d:'Type Wireshark display filters such as dns, ip.addr == 8.8.8.8 or tcp.flags.syn == 1 && tcp.flags.ack == 0. Green means valid, red shows the error.',tour:1},
 {g:'Packet Capture',v:'capture',sel:'#cfTable',ic:'pcap',t:'Packet list',d:'Click a packet (or use arrow keys) to see every header layer.'},
 {g:'Packet Capture',v:'capture',sel:'#cfTasks',ic:'check',t:'Challenges',d:'Nine filter puzzles. Solved when your filter shows exactly the right packets.'},
 {g:'Cabling Lab',v:'cabling',sel:'#wPlug',ic:'cable',t:'Wire a plug',d:'Tap the wire colours in pin order for T568B or T568A, then Check.',tour:1},
 {g:'Cabling Lab',v:'cabling',sel:'#wKinds',ic:'cable',t:'Cable types',d:'Straight-through, crossover and rollover pin maps.'},
 {g:'Devices',v:'devices',sel:'#dvTabs',ic:'layers',t:'Device encyclopedia',d:'102 device types in 10 categories, from routers and OLTs to HSMs, satellite terminals and Kubernetes networking. Tap one for use cases, placement and examples.'},
 {g:'Devices',v:'devices',sel:'#dvPairs',ic:'quiz',t:'Commonly confused devices',d:'Short answers to hub vs switch vs router, modem vs router, firewall vs IDS vs IPS and more.'},
 {g:'Gallery',v:'gallery',sel:'#galGrid',ic:'image',t:'Photo gallery',d:'Real photos of devices, cables and infrastructure. Tap a photo to enlarge it and see its credit; full credits are listed at the bottom.'},
 {g:'Use Cases',v:'usecases',sel:'#ucSec',ic:'brief',t:'Filter scenarios',d:'Filter the 29 scenarios by sector or search for a device or technology.'},
 {g:'Use Cases',v:'usecases',sel:'#ucGrid .ucplay',ic:'play',t:'Play flow',d:'Animates a request travelling along the device chain, explaining each hop.'},
 {g:'Use Cases',v:'usecases',sel:'#ucAdv',ic:'tools',t:'Network design advisor',d:'Describe a site and get a topology, bill of materials and design reasoning.'},
 {g:'OSI Model',v:'osi',sel:'#ox1Tabs',ic:'layers',t:'Layer explorer',d:'Every layer in depth: PDU, addressing, header fields, protocols and ports, devices, common problems with commands, attacks and exam tips.'},
 {g:'OSI Model',v:'osi',sel:'#ox2Bar',ic:'pcap',t:'Packet header inspector',d:'A real HTTPS frame. Click any header, field or byte in the hex dump to see what it means.'},
 {g:'OSI Model',v:'osi',sel:'#ox2Pick',ic:'pcap',t:'Frame types',d:'Inspect ARP, DNS over UDP, ICMP ping, a VLAN-tagged voice frame, IPv6 + TCP SYN and HTTPS.'},
 {g:'OSI Model',v:'osi',sel:'#ojStage',ic:'route',t:'Hop-by-hop journey',d:'Which layers each device opens and which header fields change at every hop.'},
 {g:'OSI Model',v:'osi',sel:'#otPick',ic:'wrench',t:'Troubleshoot layer by layer',d:'Pick a symptom and check one layer at a time from the bottom up.'},
 {g:'OSI Model',v:'osi',sel:'#ox3Bar',ic:'calc',t:'Overhead calculator',d:'See the bytes each layer adds, efficiency and MTU problems.'},
 {g:'OSI Model',v:'osi',sel:'#ox4L',ic:'quiz',t:'Which layer? game',d:'Sort protocols, devices and real problems onto the right layer.'},
 {g:'Troubleshoot',v:'troubleshoot',sel:'#errLib',ic:'wrench',t:'Error message library',d:'Search real error messages from Cisco, Windows, Linux, browsers, Wi-Fi, DHCP, DNS, VPN and VoIP: what each means and how to fix it.'},
 {g:'Devices',v:'devices',sel:'#devGrid',ic:'search',t:'Inside & Troubleshoot tabs',d:'Open any device: the Inside tab shows its circuit board with an animated packet path; Troubleshoot lists common problems, checks, fixes and commands.'},
 {g:'Emulators',v:'emulators',sel:'#emTabs',ic:'router',t:'Device emulators',d:'Twenty devices, from a home router to a Cisco core switch, cloud VPC, CCTV, a Wi-Fi survey planner and a Docker host.',tour:1},
 {g:'Emulators',v:'emulators',sel:'#emPow',ic:'bolt',t:'Power button',d:'Switch the device on and watch it boot in the console.'},
 {g:'Emulators',v:'emulators',sel:'#emPanel',ic:'cable',t:'Front panel',d:'Live LEDs. Tap a port to plug or unplug its cable.'},
 {g:'Emulators',v:'emulators',sel:'#emUI',ic:'globe',t:'Admin web page',d:'Log in (admin / admin) and change the configuration. Changes take effect live.'},
 {g:'Emulators',v:'emulators',sel:'#emTasks',ic:'check',t:'Tasks',d:'Goals for each device. They tick as soon as the configuration is right.'},
 {g:'Cabling Lab',v:'cabling',sel:'#spPick',ic:'cable',t:'Spec a link',d:'Pick speed, distance, location and power; get the cable, connector, optic and jacket rating with the reasons.'},
 {g:'Cabling Lab',v:'cabling',sel:'#lbBox',ic:'cable',t:'Fiber loss budget',d:'Add up fiber, connector and splice losses and compare with the optic budget and a 3 dB safety margin.'},
 {g:'Cabling Lab',v:'cabling',sel:'#spTabs',ic:'cable',t:'Cable specifications',d:'Copper categories, Ethernet standards, fiber, transceivers, coax, fire ratings, installation rules, test tools and cable faults. Type in the filter box to search all of them.'},
 {g:'Threats',v:'threats',sel:'#thGrid',ic:'ids',t:'Threats and defences',d:'How common attacks work, the warning signs and the defences. Filter by category.'},
 {g:'Glossary',v:'glossary',sel:'#glQ',ic:'abc',t:'Glossary search',d:'Over a hundred networking acronyms. Search or jump by letter.'},
 {g:'Curriculum',v:'curriculum',sel:'#cuLevels',ic:'bible',t:'Levels and certificates',d:'Five levels from Beginner to Expert. Tick every lesson in a level to unlock a printable certificate of completion.',tour:1},
 {g:'Curriculum',v:'curriculum',sel:'#cuList',ic:'bible',t:'Chapters and lessons',d:'All 50 chapters, 726 lessons. Tick lessons as you study them; the chips jump to the matching lab, lesson or quiz.'},
 {g:'Curriculum',v:'curriculum',sel:'#cuQ',ic:'search',t:'Search lessons',d:'Find a lesson in any chapter, or hide the ones you have finished.'},
 {g:'CLI Lab',v:'cli',sel:'#cliIn',ic:'term',t:'Switch command line',d:'A simulated Cisco IOS switch. Type ? for help, Tab to complete, and shorten commands (conf t, int fa0/1).',tour:1},
 {g:'CLI Lab',v:'cli',sel:'#cliTasks',ic:'check',t:'Lab tasks',d:'Eleven configuration tasks, checked live as you type. Hints show the commands.'},
 {g:'Toolkit',v:'toolkit',sel:'#v6pIn',ic:'calc',t:'IPv6 subnet planner',d:'Split a /48 or /56 into smaller prefixes and list them.'},
 {g:'Cheat Sheet',v:'cheatsheet',sel:'#vendTable',ic:'book',t:'Five-platform commands',d:'The same task on Cisco, Juniper, Arista, MikroTik and Linux.'},
 {g:'Progress',v:'progress',sel:'#pgBox',ic:'chart',t:'Progress dashboard',d:'Sections, lessons, scenarios, flashcards, quiz bests and achievements. Saved in this browser only.',tour:1}
];

/* ================= init ================= */
function init(nb){NB=nb;({$,$$,esc,store,el,ico,sleep,RM,C,ip2n,n2ip,maskOf}=nb);loadProg();
  NB.HELP.push(...help);
  const hp=document.createElement('div');hp.className='card homeprog';hp.id='homeProg';$('#stats').after(hp);
  hp.onclick=e=>{const b=e.target.closest('[data-go3]');if(b)NB.showView(b.dataset.go3)};
  const run=(name,f)=>{try{f()}catch(e){console.error('Net Bible '+name+' failed to start',e)}};
  run('deep dives',ddInit);run('toolkit',tkInit);run('sandbox',sbInit);run('troubleshooting',tsInit);run('flashcards',fcInit);run('subnet drill',drInit);run('mock exam',exInit);run('troubleshooting method',tmInit);run('packet capture',capInit);run('cabling',cabInit);run('device encyclopedia',dvInit);run('use cases',ucExtra);run('use cases more',ucMore);run('emulators',emInit);run('device internals',dxInit);run('osi extras',osiXInit);run('osi extras 2',osiX2Init);run('gallery',galInit);run('threats',thInit);run('glossary',glInit);run('curriculum',cuInit);run('cli lab',cliInit);run('ipv6 planner',v6pInit);run('vendor table',vendInit);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#certModal').hidden)$('#certModal').hidden=true});run('progress',pgInit);run('terminal',termInit);
  const he=NB.onEnter.home;NB.onEnter.home=()=>{he&&he();homeProg()};
  refresh()}
function onQuiz(topic,pct){if(!prog)return;prog.quiz[topic]=Math.max(prog.quiz[topic]||0,pct);refresh()}

return {icons,topics,quiz,init,onQuiz,devExtra:id=>{try{devExtra(id)}catch(e){console.error(e)}}}})();
