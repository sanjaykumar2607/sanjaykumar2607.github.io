// Edit the text and URLs here. Keep quotes and commas. No build needed.
window.portfolio = {
  name: "Sanjay Kumar",
  surname: "Tummala",
  role: "Network Engineering & NOC Support",
  status: "Open to work",
  location: "Hyderabad, India",
  intro: "I’m a Computer Science graduate focused on troubleshooting. Across 10 network simulations, I have traced DHCP exchanges, tested routing changes and checked gateway failover.",
  email: "sanjaykumartummala@gmail.com",
  resume: "https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view",
  linkedin: "https://www.linkedin.com/in/sanjaykumarcs/",
  github: "https://github.com/sanjaykumar2607",
  // Each area has an icon, title, site, overview, skills and direct links.
  work: [
    {
      metric: 10, unit: "simulations", icon: "network", title: "Networking", site: "/networkportfolio/",
      summary: "Across 12 lab exercises, I compared OSPF next hops after a link failure and checked gateway failover with HSRP and VRRP.",
      skills: ["Cisco IOS", "GNS3", "Packet Tracer", "Wireshark"],
      links: [["Network simulations", "/networkportfolio/#projects"], ["Lab exercises", "/networkportfolio/#labs"]]
    },
    {
      metric: 17436, unit: "NYC requests", icon: "data", title: "Data Science", site: "/DataScience/",
      summary: "I studied closure times in CityPulse and grouped 4,338 retail customers by purchase behavior in RetailLens.",
      skills: ["Python", "SQL", "Power BI", "DAX"],
      links: [["CityPulse dashboard", "/DataScience/CityPulse/dashboard/"], ["RetailLens dashboard", "/DataScience/RetailLens/"]]
    },
    {
      metric: 2, unit: "monitoring projects", icon: "shield", title: "Cybersecurity", site: "/CyberSecurity/",
      summary: "I examined DHCP and ARP traffic in Wireshark and followed parent and child processes in Windows event logs.",
      skills: ["Sysmon", "Splunk", "Event Viewer", "Wireshark"],
      links: [["Monitoring labs", "/CyberSecurity/#practice"], ["Community work", "/CyberSecurity/#community"]]
    }
  ],
  caseStudy: {
    title: "Did the client get the right IP address?",
    description: "In a simulated network, I checked DHCP from three perspectives. A router can show an available pool even when a client never receives a reply.",
    steps: [
      ["Inspect the router", "I checked the IOS pool and its two active leases.", "DHCP pool", "https://drive.google.com/file/d/1Cde8Lesw78p_HPGM_8ic9cYSiSKgFWD5/view"],
      ["Follow the client", "I traced Discover, Offer, Request and Acknowledge in order.", "Client exchange", "https://drive.google.com/file/d/1D3qXkZ38uh5bfpdiz908MsJ3nYE_e0OZ/view"],
      ["Verify the lease", "I matched the address in the DHCP ACK to the router’s binding table.", "Packet details", "https://drive.google.com/file/d/1FyWgMwZedPPPdmQggKqFQuul-GDV3fG2/view"]
    ]
  },
  // Newest first. Each row contains date, role, organization, description.
  background: [
    ["Jan – Feb 2026", "Cybercrime awareness volunteer", "WingCode Partner / CyberHelps", "I explained reporting procedures, helped prepare awareness sessions and researched suspected impersonation using public information."],
    ["Oct 2025", "Network engineering trainee", "Tungabhadra Networks", "During a 45-day training program, I configured simulated networks in GNS3 and practised routing, switching and connectivity checks."],
    ["Dec 2024", "B.Tech in Computer Science & Engineering", "Amrita Vishwa Vidyapeetham, Chennai", "My academic work included classifying news articles with TF-IDF and detecting manipulated images using convolutional networks and Xception."]
  ],
  skills: [
    ["Routing & switching", "IPv4 subnetting, static routes, OSPF, EIGRP, VLANs, STP and EtherChannel"],
    ["Network operations", "DHCP, DNS, HSRP, VRRP, ping, traceroute and packet analysis"],
    ["Analytics & security", "Python, SQLite, Power BI, DAX, Windows Event Viewer, Sysmon and Splunk"]
  ],
  courses: [
    ["CCNA training", "Simplilearn SkillUp"],
    ["Introduction to Cybersecurity", "Cisco Networking Academy"],
    ["AWS Academy Cloud Architecting", "AWS Academy"],
    ["AWS Academy Cloud Foundations", "AWS Academy"]
  ],
  training: "/networkportfolio/#courses",
  research: "/DataScience/#research",
  contact: "I’m looking for entry-level opportunities in network engineering, network support and NOC operations."
};
