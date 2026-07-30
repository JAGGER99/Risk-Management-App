export const defaultQuestionnaire = {
  id: "default-risk-assessment",
  name: "Default Risk Assessment",
  version: 1,
  sections: [
    {
      id: "governance",
      title: "Governance",
      questions: [
        {
          id: "gov-1",
          prompt: "Are project owners and approvers clearly identified?"
        },
        {
          id: "gov-2",
          prompt: "Is there a documented governance and escalation path?"
        }
      ]
    },
    {
      id: "delivery",
      title: "Delivery",
      questions: [
        {
          id: "del-1",
          prompt: "Are milestone dates realistic and approved?"
        },
        {
          id: "del-2",
          prompt: "Have cross-team dependencies been mapped?"
        }
      ]
    },
    {
      id: "security",
      title: "Security & Compliance",
      questions: [
        {
          id: "sec-1",
          prompt: "Are compliance requirements documented?"
        },
        {
          id: "sec-2",
          prompt: "Has the data sensitivity level been reviewed?"
        }
      ]
    }
  ]
};
