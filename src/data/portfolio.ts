export const PROFILE = {
  name: 'Hassan Jamil',
  firstName: 'hassan',
  title: 'Network Security Engineer | Senior IT Systems Administrator',
  location: 'Karachi, Pakistan',
  phone: '+92 3461585735',
  phoneHref: 'tel:+923461585735',
  tagline:
    'a network security engineer driven by secure, high-availability enterprise infrastructure',
  summary:
    'Results-driven Network Security and IT Infrastructure Engineer with 6+ years of experience designing, deploying, and maintaining high-availability enterprise networks. Proven expertise in zero-trust architecture, firewall management, VPN configuration, and end-user systems support. Skilled at bridging the gap between front-line IT support operations and complex network security architecture. Holds CCNA certifications.',
  portrait3d: '/hassan-3d-portrait.png',
  photo: '/hassan-photo.png',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export type TechTileAsset = {
  image: string
  logo?: string
}

export const TECH_TILE_ASSETS: Record<string, TechTileAsset> = {
  BGP: { image: '/tech/network-routing.jpg' },
  OSPF: { image: '/tech/network-globe.jpg' },
  VLANs: { image: '/tech/network-routing.jpg' },
  'Palo Alto': { image: '/tech/network-security.jpg', logo: '/tech/palo-alto.svg' },
  Fortinet: { image: '/tech/network-security.jpg', logo: '/tech/fortinet.svg' },
  'Cisco ASA': { image: '/tech/network-security.jpg', logo: '/tech/cisco.svg' },
  Splunk: { image: '/tech/monitoring.jpg', logo: '/tech/splunk.svg' },
  'Azure AD': { image: '/tech/network-globe.jpg', logo: '/tech/azure.svg' },
  PowerShell: { image: '/tech/network-routing.jpg', logo: '/tech/powershell.svg' },
  Ansible: { image: '/tech/network-routing.jpg', logo: '/tech/ansible.svg' },
  Wireshark: { image: '/tech/network-security.jpg', logo: '/tech/wireshark.svg' },
  CCNA: { image: '/tech/network-routing.jpg', logo: '/tech/cisco.svg' },
  'Zero Trust': { image: '/tech/zero-trust.jpg' },
  'IPsec VPN': { image: '/tech/vpn-security.jpg' },
  'Active Directory': { image: '/tech/monitoring.jpg', logo: '/tech/microsoft.svg' },
  'VMware ESXi': { image: '/tech/monitoring.jpg', logo: '/tech/vmware.svg' },
  Python: { image: '/tech/network-routing.jpg', logo: '/tech/python.svg' },
  ServiceNow: { image: '/tech/monitoring.jpg' },
  Linux: { image: '/tech/network-routing.jpg', logo: '/tech/linux.svg' },
  Nagios: { image: '/tech/monitoring.jpg' },
  SolarWinds: { image: '/tech/monitoring.jpg' },
}

export const TECH_MARQUEE_ROW1 = [
  'BGP',
  'OSPF',
  'VLANs',
  'Palo Alto',
  'Fortinet',
  'Cisco ASA',
  'Splunk',
  'Azure AD',
  'PowerShell',
  'Ansible',
  'Wireshark',
]

export const TECH_MARQUEE_ROW2 = [
  'CCNA',
  'Zero Trust',
  'IPsec VPN',
  'Active Directory',
  'VMware ESXi',
  'Python',
  'ServiceNow',
  'Linux',
  'Nagios',
  'SolarWinds',
]

export const SKILLS = [
  {
    number: '01',
    name: 'Networking & Protocols',
    description:
      'BGP, OSPF, VLANs, STP, Subnetting, TCP/IP, IPsec, GRE, DNS, DHCP, and NAT for enterprise routing and segmentation.',
  },
  {
    number: '02',
    name: 'Network Security',
    description:
      'Palo Alto, Fortinet, Cisco ASA, Snort, Wireshark, SSL/IPsec VPNs, and zero-trust policy design.',
  },
  {
    number: '03',
    name: 'Systems & Support',
    description:
      'Active Directory, Azure AD / Entra ID, Windows Server, Linux (RHEL/Ubuntu), and VMware ESXi.',
  },
  {
    number: '04',
    name: 'SIEM & Monitoring',
    description:
      'Splunk, Nagios, PRTG, Wireshark, Zabbix, and SolarWinds for traffic analysis and anomaly detection.',
  },
  {
    number: '05',
    name: 'Automation & Tools',
    description:
      'Python, Bash, PowerShell, Ansible, Git, ServiceNow, and Jira for provisioning and workflow automation.',
  },
]

export const PROJECTS = [
  {
    number: '01',
    name: 'Multi-Site Network Redesign',
    category: 'Home Lab',
    objective:
      'Redesign a flat network topology into a multi-VLAN, segmented architecture to improve performance and isolate sensitive corporate resources.',
    implementation:
      'Configured Cisco Catalyst switches with 802.1Q trunks, RSTP, and Inter-VLAN routing. Implemented ACLs to segregate IoT devices, corporate workstations, and server segments.',
    impact:
      'Reduced broadcast domain size by 60% and contained rogue device traffic to isolated VLANs.',
  },
  {
    number: '02',
    name: 'Firewall & IPsec VPN Deployment',
    category: 'Enterprise',
    objective:
      'Establish secure communication between a central headquarters and two branch offices.',
    implementation:
      'Deployed FortiGate / Palo Alto NGFWs using site-to-site IPsec VPN tunnels with AES-256 encryption. Configured IPS, SSL inspection, and URL filtering policies.',
    impact:
      'Enabled 99.9% uptime for cross-site communications while enforcing strict perimeter security policies.',
  },
  {
    number: '03',
    name: 'AD Onboarding Automation',
    category: 'Automation',
    objective:
      'Streamline user provisioning and IT support workflow for new hires.',
    implementation:
      'Developed modular PowerShell scripts that create Active Directory users, assign RBAC group memberships, provision Microsoft 365 licenses, and auto-generate ServiceNow tickets.',
    impact:
      'Reduced onboarding ticket resolution time from 45 minutes to under 3 minutes per user.',
  },
]

export const CERTIFICATIONS = [
  'Cisco Certified Network Associate (CCNA)',
  'Cisco Cybersecurity Essentials (CCE)',
  'Navttc Sys Administration & IT Infrastructure Services',
  'Palo Alto PCNSE (In Progress)',
]
