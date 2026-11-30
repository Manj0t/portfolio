import type { Role } from '../types';

/**
 * Work history, most relevant first.
 * Club and competition involvement lives in involvement.ts, not here.
 */
export const experience: Role[] = [
  {
    title: 'IT Technician',
    org: 'Top Notch Computer Solutions',
    period: 'May 2025 — Aug 2026',
    points: [
      "Diagnosed and fixed hardware, software, and network problems on-site for 30+ Las Vegas businesses, including doctors' offices, and supported more clients remotely through Datto.",
      'Installed UniFi firewalls, switches, and wireless access points, set up new access points for client Wi-Fi, and replaced client modems and routers.',
      'Made and terminated Ethernet cables, punched down keystone wall jacks, tested runs with a cable tester, and traced unlabeled wires with a toner.',
      'Ran cable through attics and worked from ladders to install PoE security cameras and NVRs, and installed PoE VoIP phones.',
      'Replaced failed RAM, swapped HDDs for SSDs, installed UPS battery backups, updated BIOS, built PCs, and wiped retired machines.',
      'Created and reset Active Directory accounts, joined PCs to the domain, mapped network drives, and set up workstations, printers, and Outlook email.',
      'Explained what went wrong and how to avoid it to owners and staff with no technical background, and stayed on site until they could work the system themselves.',
    ],
  },
  {
    title: 'Operating Systems Teaching Assistant',
    org: 'University of Nevada, Las Vegas',
    period: 'Aug 2025 — May 2026',
    points: [
      'Supported 100+ students across two semester contracts (30 to 40 students in the first, 60 to 70 in the second), grading xv6 kernel projects and debugging student implementations of MLFQ scheduling and shared-memory syscalls.',
      "Unblocked an entire course cohort on a segmented paging assignment, by reverse-engineering xv6's undocumented memory allocator and writing line-level annotations of the source that students used as the project reference.",
    ],
  },
  {
    title: 'IT Support (Family Business)',
    org: 'Golden Truckline LLC',
    period: 'Mar 2024 — Present',
    points: [
      'Built a PC and performed fresh Windows installs for the office workstation.',
      'Set up a wireless printer and resolved software issues affecting day-to-day business work.',
    ],
  },
];
