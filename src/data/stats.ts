export interface StatItem {
  id: string;
  end: number;
  suffix: string;
  label: string;
}

/**
 * Editable business statistics shown on Home and About pages.
 * Update numbers here once confirmed with actual figures.
 */
export const statsData: StatItem[] = [
  {
    id: "events",
    end: 100,
    suffix: "+",
    label: "Events Managed",
  },
  {
    id: "staff",
    end: 500,
    suffix: "+",
    label: "Staff Members",
  },
  {
    id: "clients",
    end: 50,
    suffix: "+",
    label: "Corporate Clients",
  },
  {
    id: "legacy",
    end: 5,
    suffix: "+",
    label: "Years Legacy",
  },
];
