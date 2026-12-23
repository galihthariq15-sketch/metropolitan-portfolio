export const transitLines = [
  {
    id: 'blue',
    name: 'Blue Line',
    domain: 'Networking',
    color: '#2878FF',
    code: 'L1',
    description:
      'Perancangan infrastruktur jaringan, segmentasi VLAN, routing dinamis OSPF, dan fondasi administrasi server.',
    path: 'M 70 150 L 310 150 L 420 230 L 670 230 L 790 150 L 930 150',
    stations: [
      { id: 'vlan', label: 'VLAN & Trunking', x: 130, y: 150, level: 'Proficient', related: 'Hospital Network Infrastructure' },
      { id: 'ospf', label: 'OSPF Routing', x: 275, y: 150, level: 'Proficient', related: 'MikroTik VLAN & OSPF' },
      { id: 'mikrotik', label: 'MikroTik / React Hub', x: 420, y: 230, level: 'Proficient', related: 'MikroTik VLAN & OSPF', hub: true },
      { id: 'packet-tracer', label: 'Cisco Packet Tracer', x: 565, y: 230, level: 'Advanced Lab', related: 'Hospital Network Infrastructure' },
      { id: 'linux', label: 'Linux & Firewall', x: 790, y: 150, level: 'Intermediate', related: 'Infrastructure Fundamentals' },
      { id: 'subnetting', label: 'IPv4 / VLSM', x: 900, y: 150, level: 'Proficient', related: 'Hospital Network Infrastructure' },
    ],
  },
  {
    id: 'cyan',
    name: 'Cyan Line',
    domain: 'Programming',
    color: '#55DDF5',
    code: 'L2',
    description:
      'Pengembangan antarmuka web modern, pemrograman dasar sistem, serta automasi berbasis JavaScript dan Python.',
    path: 'M 70 310 L 290 310 L 420 230 L 560 330 L 930 330',
    stations: [
      { id: 'html-css', label: 'HTML & Tailwind', x: 130, y: 310, level: 'Proficient', related: 'METROPOLIS Portfolio' },
      { id: 'js', label: 'JavaScript (ES6+)', x: 265, y: 310, level: 'Intermediate', related: 'METROPOLIS Portfolio' },
      { id: 'react', label: 'React + Vite', x: 420, y: 230, level: 'Developing', related: 'METROPOLIS Portfolio', hub: true, hideMapLabel: true },
      { id: 'python', label: 'Python', x: 585, y: 330, level: 'Intermediate', related: 'Network Automation' },
      { id: 'git', label: 'Git & GitHub', x: 750, y: 330, level: 'Proficient', related: 'Version Control' },
      { id: 'cpp', label: 'C / C++', x: 895, y: 330, level: 'Intermediate', related: 'Smart Food Warmer' },
    ],
  },
  {
    id: 'purple',
    name: 'Purple Line',
    domain: 'Creative Design',
    color: '#9B87F5',
    code: 'L3',
    description:
      'Arah visual editorial, desain identitas organisasi, grid tipografi, dan antarmuka digital modern.',
    path: 'M 110 470 L 340 470 L 480 410 L 670 410 L 790 470 L 930 470',
    stations: [
      { id: 'figma', label: 'Figma UI', x: 155, y: 470, level: 'Proficient', related: 'SENOPATI UGM 2027' },
      { id: 'branding', label: 'Visual Identity', x: 315, y: 470, level: 'Proficient', related: 'SENOPATI UGM 2027' },
      { id: 'typography', label: 'Grid & IoT Hub', x: 480, y: 410, level: 'Proficient', related: 'SENOPATI UGM 2027', hub: true },
      { id: 'photoshop', label: 'Photoshop', x: 645, y: 410, level: 'Proficient', related: 'Creative Assets' },
      { id: 'illustrator', label: 'Illustrator', x: 790, y: 470, level: 'Intermediate', related: 'Vector Systems' },
      { id: 'art-dir', label: 'Art Direction', x: 905, y: 470, level: 'Proficient', related: 'SENOPATI UGM 2027' },
    ],
  },
  {
    id: 'orange',
    name: 'Orange Line',
    domain: 'Embedded System',
    color: '#F59E42',
    code: 'L4',
    description:
      'Integrasi mikrokontroler, pembacaan sensor, kendali aktuator tertutup, dan konektivitas IoT.',
    path: 'M 110 560 L 300 560 L 480 410 L 670 555 L 905 555',
    stations: [
      { id: 'esp32', label: 'ESP32 / Arduino', x: 155, y: 560, level: 'Proficient', related: 'Smart Food Warmer' },
      { id: 'sensors', label: 'Sensor Interfacing', x: 295, y: 560, level: 'Proficient', related: 'Smart Food Warmer' },
      { id: 'iot', label: 'IoT Telemetry', x: 480, y: 410, level: 'Intermediate', related: 'Smart Food Warmer', hub: true, hideMapLabel: true },
      { id: 'actuator', label: 'Relay & SSR Control', x: 675, y: 555, level: 'Intermediate', related: 'Smart Food Warmer' },
      { id: 'pid', label: 'Closed-Loop PID', x: 870, y: 555, level: 'Developing', related: 'Smart Food Warmer' },
    ],
  },
]
