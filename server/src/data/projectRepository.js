const projects = [
  {
    id: "project-001",
    name: "ERP Modernization",
    owner: "Morgan Patel",
    deliveryLead: "Avery Chen",
    status: "active",
    targetLaunchDate: "2026-10-15"
  },
  {
    id: "project-002",
    name: "Vendor Integration",
    owner: "Taylor Brooks",
    deliveryLead: "Jordan Lee",
    status: "planning",
    targetLaunchDate: "2026-11-05"
  }
];

export const projectRepository = {
  list() {
    return projects;
  },

  create(input) {
    const project = {
      id: `project-${String(projects.length + 1).padStart(3, "0")}`,
      name: input.name || "Untitled Project",
      owner: input.owner || "Unassigned",
      deliveryLead: input.deliveryLead || "Unassigned",
      status: input.status || "planning",
      targetLaunchDate: input.targetLaunchDate || null
    };

    projects.push(project);

    return project;
  }
};
