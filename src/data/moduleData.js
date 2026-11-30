const moduleData=[
  {
    slug: 'computer-hardware-troubleshooting',
    name: 'Computer Hardware & Troubleshooting',
    category: 'IT support',
    level: 'Beginner friendly',
    summary: 'Understand what is inside a computer and build a repeatable method for diagnosing everyday hardware faults.',
    audience: 'Beginners, students and aspiring desktop support technicians.',
    topics: ['PC components and their functions', 'BIOS/UEFI and boot process', 'RAM, storage and peripheral checks', 'Safe handling and preventive maintenance', 'Structured fault diagnosis'],
    labs: ['Identify components and connect a PC', 'Diagnose a no-boot scenario', 'Check storage and memory symptoms', 'Write a clear troubleshooting report'],
    outcomes: 'Confidently identify common hardware issues, perform basic checks safely and explain when a repair should be escalated.'
  },
  {
    slug: 'windows-desktop-support',
    name: 'Windows Desktop Support',
    category: 'IT support',
    level: 'Beginner friendly',
    summary: 'Practise configuring, maintaining and supporting Windows desktops in a typical workplace.',
    audience: 'Freshers and learners aiming for desktop, helpdesk or IT support roles.',
    topics: ['Windows setup and configuration', 'Local accounts and permissions', 'Drivers, updates and devices', 'Remote support fundamentals', 'Common desktop troubleshooting'],
    labs: ['Set up a Windows workstation', 'Resolve a driver or printer issue', 'Troubleshoot a slow computer', 'Complete a simulated support ticket'],
    outcomes: 'Build a practical support workflow for common Windows user, device and configuration issues.'
  },
  {
    slug: 'networking-fundamentals',
    name: 'Networking Fundamentals',
    category: 'Networking',
    level: 'Beginner friendly',
    summary: 'Learn how devices connect, how network addressing works and where to start when connectivity fails.',
    audience: 'New IT learners and desktop support staff building networking foundations.',
    topics: ['OSI and TCP/IP models', 'IPv4 addressing and subnet basics', 'Switches, routers and access points', 'DNS, DHCP and common ports', 'Connectivity diagnostic tools'],
    labs: ['Build a small network topology', 'Read IP settings and identify issues', 'Test DNS and connectivity', 'Trace and document a network fault'],
    outcomes: 'Understand core network concepts and use a methodical process to investigate common connectivity problems.'
  },
  {
    slug: 'ccna-preparation',
    name: 'CCNA Preparation',
    category: 'Networking',
    level: 'Intermediate',
    summary: 'Strengthen networking knowledge and practise configuration concepts commonly covered in CCNA-level study.',
    audience: 'Learners with basic networking knowledge preparing for further Cisco networking study.',
    topics: ['Network fundamentals and IP connectivity', 'Subnetting practice', 'VLANs and trunking concepts', 'Routing fundamentals', 'Network access and troubleshooting'],
    labs: ['Create and inspect a Packet Tracer topology', 'Practise subnet planning', 'Configure a basic VLAN scenario', 'Troubleshoot simulated connectivity faults'],
    outcomes: 'Develop a structured study foundation with guided practice. This course is independent training and does not guarantee exam results or certification.'
  },
  {
    slug: 'windows-server-administration',
    name: 'Windows Server Administration',
    category: 'Servers',
    level: 'Beginner to intermediate',
    summary: 'Explore the everyday tasks involved in managing Windows Server and supporting a small domain environment.',
    audience: 'IT support learners progressing toward junior system administration.',
    topics: ['Server roles and features', 'Server installation and configuration', 'Remote administration and Event Viewer', 'File shares and permissions', 'Patching and basic maintenance'],
    labs: ['Build a virtual Windows Server lab', 'Add a server role', 'Create and test a file share', 'Investigate service and event log issues'],
    outcomes: 'Understand common server administration tasks and practise foundational support in a guided lab.'
  },
  {
    slug: 'active-directory-dns-dhcp',
    name: 'Active Directory, DNS & DHCP',
    category: 'Servers',
    level: 'Intermediate',
    summary: 'See how identity, name resolution and automatic IP addressing work together in a Windows domain.',
    audience: 'Learners with Windows desktop or basic server knowledge.',
    topics: ['Active Directory domains and domain controllers', 'Users, groups and organizational units', 'DNS zones and records', 'DHCP scopes and reservations', 'Group Policy fundamentals'],
    labs: ['Create users and groups', 'Join a client to a domain', 'Configure a basic DNS record', 'Investigate a DHCP or domain login issue'],
    outcomes: 'Practise the building blocks of Windows identity and network services, then troubleshoot common configuration problems.'
  },
  {
    slug: 'linux-administration',
    name: 'Linux Administration',
    category: 'Servers',
    level: 'Beginner friendly',
    summary: 'Get comfortable managing a Linux server from the command line, from files and users to services and logs.',
    audience: 'Beginners interested in Linux, server support or infrastructure operations.',
    topics: ['Linux distributions and shell navigation', 'Files, permissions, users and groups', 'Packages, processes and services', 'Networking and SSH', 'Logs and Bash fundamentals'],
    labs: ['Navigate and manage files in a Linux VM', 'Create users and set permissions', 'Inspect a service and its logs', 'Connect securely using SSH'],
    outcomes: 'Use essential Linux commands and follow a basic troubleshooting workflow for server and service issues.'
  },
  {
    slug: 'microsoft-365-outlook-support',
    name: 'Microsoft 365 & Outlook Support',
    category: 'IT support',
    level: 'Beginner friendly',
    summary: 'Learn support fundamentals for workplace email, Outlook and Microsoft 365 user issues.',
    audience: 'Helpdesk and desktop support learners who want to support office users.',
    topics: ['Microsoft 365 service concepts', 'Outlook profiles and configuration', 'Mailbox and calendar basics', 'Sign-in and connectivity checks', 'User communication and escalation'],
    labs: ['Investigate a simulated Outlook issue', 'Check account and connectivity settings', 'Work through a mail delivery scenario', 'Record findings in a support ticket'],
    outcomes: 'Approach common email and productivity support requests with a clear sequence of checks.'
  },
  {
    slug: 'vmware-hyper-v-virtualization',
    name: 'VMware / Hyper-V Virtualization',
    category: 'Cloud & virtualization',
    level: 'Beginner to intermediate',
    summary: 'Understand virtual machines and practise the concepts behind running test systems on a host computer.',
    audience: 'IT support and server learners who want hands-on virtualization foundations.',
    topics: ['Virtualization concepts and use cases', 'Virtual machines and virtual hardware', 'Virtual networks and storage', 'Snapshots and resource allocation', 'VM lifecycle and troubleshooting'],
    labs: ['Create a virtual machine', 'Configure virtual networking', 'Inspect CPU, memory and storage settings', 'Practise a safe snapshot and recovery workflow'],
    outcomes: 'Understand how virtual infrastructure is organized and practise basic VM operations in a guided environment.'
  },
  {
    slug: 'aws-cloud-fundamentals',
    name: 'AWS Cloud Fundamentals',
    category: 'Cloud & virtualization',
    level: 'Beginner friendly',
    summary: 'Get an introductory view of cloud services and the core building blocks used in AWS environments.',
    audience: 'Learners curious about cloud computing; no prior AWS experience required.',
    topics: ['Cloud service and deployment models', 'AWS global infrastructure concepts', 'Compute, storage and networking basics', 'Identity and access fundamentals', 'Monitoring, security and cost awareness'],
    labs: ['Explore a guided cloud environment', 'Map a basic application to cloud services', 'Review identity and access scenarios', 'Discuss monitoring and cost controls'],
    outcomes: 'Build cloud vocabulary and foundational knowledge to guide further AWS learning. Certification is not included or guaranteed.'
  },
  {
    slug: 'microsoft-azure-fundamentals',
    name: 'Microsoft Azure Fundamentals',
    category: 'Cloud & virtualization',
    level: 'Beginner friendly',
    summary: 'Explore Azure cloud concepts, common services and the fundamentals of identity, security and governance.',
    audience: 'Beginners and IT professionals exploring Microsoft cloud services.',
    topics: ['Cloud concepts and shared responsibility', 'Azure compute, storage and networking', 'Identity and access concepts', 'Security, governance and compliance basics', 'Availability and cost management'],
    labs: ['Explore a guided Azure environment', 'Match a scenario to an Azure service', 'Review identity and access examples', 'Compare availability and cost considerations'],
    outcomes: 'Understand introductory Azure terminology and service categories. This training is not an official Microsoft certification.'
  },
  {
    slug: 'itsm-service-desk-ticketing',
    name: 'ITSM, Service Desk & Ticketing',
    category: 'IT support',
    level: 'Beginner friendly',
    summary: 'Practise the communication and process skills used to handle incidents and service requests professionally.',
    audience: 'Aspiring service desk analysts, helpdesk staff and IT support beginners.',
    topics: ['Incident and service request basics', 'Ticket quality and prioritization', 'Impact, urgency and escalation', 'SLA awareness and status updates', 'Knowledge notes and customer communication'],
    labs: ['Classify and prioritize sample tickets', 'Write clear investigation notes', 'Practise an escalation handoff', 'Communicate a service update to a user'],
    outcomes: 'Handle support requests with clearer documentation, sensible prioritization and professional user communication.'
  },
  {
    slug: 'powershell-fundamentals',
    name: 'PowerShell Fundamentals',
    category: 'Automation',
    level: 'Beginner to intermediate',
    summary: 'Start using PowerShell to inspect Windows systems and automate safe, repeatable administrative tasks.',
    audience: 'Windows support learners comfortable with basic desktop administration.',
    topics: ['Shell, commands and help', 'Objects, parameters and pipelines', 'Variables and simple scripts', 'Working with files and system information', 'Safe testing and execution practices'],
    labs: ['Discover commands with built-in help', 'Filter system information', 'Build a simple reusable script', 'Validate output before making changes'],
    outcomes: 'Read and write small PowerShell commands and scripts for routine support tasks with an emphasis on safe testing.'
  },
  {
    slug: 'infrastructure-security-fundamentals',
    name: 'Infrastructure Security Fundamentals',
    category: 'Security',
    level: 'Beginner friendly',
    summary: 'Learn practical security habits for protecting user accounts, endpoints and everyday IT infrastructure.',
    audience: 'IT support learners and beginners interested in infrastructure security.',
    topics: ['Security principles and least privilege', 'Account and access protection', 'Patching and endpoint basics', 'Firewall and VPN concepts', 'Logs, reporting and incident escalation'],
    labs: ['Review a system hardening checklist', 'Identify excessive access in a scenario', 'Read simulated security events', 'Document and escalate a security concern'],
    outcomes: 'Recognize common infrastructure security concerns and follow safe, responsible reporting and escalation practices.'
  }
];

export default moduleData;
