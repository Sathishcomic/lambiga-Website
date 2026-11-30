export const trainingImages = {
  hero: '/img/hero-infrastructure.png',
  serverSpecialist: '/img/server-specialist.png',
  desktopSupport: '/img/desktop-support.png',
  teamPlanning: '/img/team-planning.png',
  networkRack: '/img/network-rack.png',
  securityWorkshop: '/img/security-workshop.png',
  networkStudent: '/img/network-student.png',
  trainingTeam: '/img/training-team.png'
};

export const courseImages = {
  'desktop-engineering': trainingImages.desktopSupport,
  networking: trainingImages.networkRack,
  'windows-server': trainingImages.serverSpecialist,
  linux: trainingImages.networkStudent,
  'cloud-virtualization': trainingImages.hero,
  'it-security': trainingImages.securityWorkshop
};

export const titleImages = {
  cls: trainingImages.teamPlanning,
  net: trainingImages.networkRack,
  lab: trainingImages.securityWorkshop,
  team: trainingImages.trainingTeam,
  srv: trainingImages.serverSpecialist,
  hw: trainingImages.hero,
  'desktop-engineering': trainingImages.desktopSupport,
  networking: trainingImages.networkStudent,
  'windows-server': trainingImages.serverSpecialist,
  linux: trainingImages.networkStudent,
  'cloud-virtualization': trainingImages.hero,
  'it-security': trainingImages.securityWorkshop
};
