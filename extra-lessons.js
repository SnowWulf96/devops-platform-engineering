// Core gaps identified in the role-coverage review.
export const extraLessons=[
  {
    "minutes": 12,
    "language": "python",
    "setup": "",
    "steps": [
      "Read the question and identify the required result.",
      "Run the example and compare a boundary case.",
      "Complete the focused exercise before moving on."
    ],
    "id": "cloud-responsibility",
    "title": "Know what a managed cloud service still leaves you responsible for",
    "intro": "Managed infrastructure changes the responsibility boundary; it does not remove yours.",
    "paragraphs": [
      "IaaS, PaaS, and SaaS describe service arrangements with different provider/customer responsibilities. IaaS commonly leaves guest operating-system work with the customer; more managed services delegate additional platform operations. Your data, identities, access choices, and supported configuration still need an owner.",
      "Use the specific service agreement and documentation rather than assuming the label means everything is managed. This local exercise applies an explicit illustrative responsibility table; it does not certify a real cloud deployment."
    ],
    "analogy": "Renting a maintained workspace can include building repairs without transferring responsibility for who you let into your room.",
    "takeaways": [
      "Read the actual service responsibility boundary.",
      "Managed does not mean no customer-owned controls.",
      "Keep ownership explicit for data, identity, and configuration."
    ],
    "gotcha": "A provider managing infrastructure is not proof your permissions or data handling are correct.",
    "example": "duties={\"IaaS\":{\"data\",\"identity\",\"access\",\"guest_os\"},\"PaaS\":{\"data\",\"identity\",\"access\"}}\nprint(sorted(duties[\"PaaS\"]))\n",
    "prompt": "Define customer_duties(model). For this illustrative table, all three models IaaS/PaaS/SaaS require data, identity, and access. IaaS additionally requires guest_os. Return a set; raise ValueError for an unknown model.",
    "starter": "def customer_duties(model):\n    return set()\n\nprint(sorted(customer_duties(\"PaaS\")))\n",
    "solution": "def customer_duties(model):\n    if model not in {\"IaaS\",\"PaaS\",\"SaaS\"}:\n        raise ValueError(\"unknown model\")\n    return {\"data\",\"identity\",\"access\"} | ({\"guest_os\"} if model==\"IaaS\" else set())\n\nprint(sorted(customer_duties(\"PaaS\")))\n",
    "tests": "assert customer_duties(\"PaaS\")=={\"data\",\"identity\",\"access\"}\nassert customer_duties(\"SaaS\")=={\"data\",\"identity\",\"access\"}\nassert customer_duties(\"IaaS\")=={\"data\",\"identity\",\"access\",\"guest_os\"}\ntry:\n    customer_duties(\"unknown\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Reject a model absent from the stated table.\")",
    "hints": [
      "Start with the three common customer duties.",
      "Add guest_os only for IaaS, and reject unknown labels."
    ],
    "question": "Does a managed service automatically choose correct customer permissions?",
    "options": [
      "No",
      "Yes",
      "Only when billed monthly"
    ],
    "explanation": "Provider operations and customer identity/access configuration are different responsibilities.",
    "sources": [
      [
        "Shared responsibility in the cloud",
        "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
      ]
    ],
    "quiz": {
      "question": "Does a managed service automatically choose correct customer permissions?",
      "options": [
        "No",
        "Yes",
        "Only when billed monthly"
      ],
      "correct": 0,
      "explanation": "Provider operations and customer identity/access configuration are different responsibilities."
    },
    "exercise": {
      "prompt": "Define customer_duties(model). For this illustrative table, all three models IaaS/PaaS/SaaS require data, identity, and access. IaaS additionally requires guest_os. Return a set; raise ValueError for an unknown model.",
      "starter": "def customer_duties(model):\n    return set()\n\nprint(sorted(customer_duties(\"PaaS\")))\n",
      "solution": "def customer_duties(model):\n    if model not in {\"IaaS\",\"PaaS\",\"SaaS\"}:\n        raise ValueError(\"unknown model\")\n    return {\"data\",\"identity\",\"access\"} | ({\"guest_os\"} if model==\"IaaS\" else set())\n\nprint(sorted(customer_duties(\"PaaS\")))\n",
      "tests": "assert customer_duties(\"PaaS\")=={\"data\",\"identity\",\"access\"}\nassert customer_duties(\"SaaS\")=={\"data\",\"identity\",\"access\"}\nassert customer_duties(\"IaaS\")=={\"data\",\"identity\",\"access\",\"guest_os\"}\ntry:\n    customer_duties(\"unknown\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Reject a model absent from the stated table.\")",
      "hints": [
        "Start with the three common customer duties.",
        "Add guest_os only for IaaS, and reject unknown labels."
      ]
    }
  },
  {
    "minutes": 12,
    "language": "python",
    "setup": "",
    "steps": [
      "Read the question and identify the required result.",
      "Run the example and compare a boundary case.",
      "Complete the focused exercise before moving on."
    ],
    "id": "failure-domains-capacity",
    "title": "Design for a failure domain, not just a replica count",
    "intro": "A shared failure can remove several instances at once.",
    "paragraphs": [
      "A failure domain is a set of components exposed to a shared failure. A region and its availability zones are different placement boundaries; zone capabilities and meanings vary by provider and service. Multiple replicas placed in one zone do not by themselves survive losing that zone.",
      "Check remaining capacity, data availability, routing, identities, and dependencies after the chosen failure. The exercise models capacity after losing any single zone; it does not prove full service availability or regional disaster recovery."
    ],
    "analogy": "Two spare machines in one affected room are not the same as spare capacity in an unaffected location.",
    "takeaways": [
      "Define the failure being designed for.",
      "Count surviving capacity, not just instances.",
      "Availability needs working dependencies and tested routing as well."
    ],
    "gotcha": "A zone is not universally equivalent to one building, and two zone labels alone do not prove enough surviving capacity.",
    "example": "capacities={\"a\":5,\"b\":1}\nprint(sum(capacities.values())-max(capacities.values()))\n",
    "prompt": "Define survives_zone_loss(capacities,demand). Capacities maps zones to available non-negative capacity and demand is positive. Return True only if losing any one zone leaves at least demand capacity; an empty mapping returns False.",
    "starter": "def survives_zone_loss(capacities,demand):\n    return len(capacities)>=2\n\nprint(survives_zone_loss({\"a\":5,\"b\":1},2))\n",
    "solution": "def survives_zone_loss(capacities,demand):\n    return bool(capacities) and sum(capacities.values())-max(capacities.values())>=demand\n\nprint(survives_zone_loss({\"a\":5,\"b\":1},2))\n",
    "tests": "assert survives_zone_loss({\"a\":2,\"b\":2},2) is True\nassert survives_zone_loss({\"a\":2,\"b\":2},3) is False\nassert survives_zone_loss({\"a\":5,\"b\":1},2) is False, \"Two zones alone do not ensure enough surviving capacity.\"\nassert survives_zone_loss({\"a\":10},1) is False\nassert survives_zone_loss({},1) is False\nassert survives_zone_loss({\"a\":1,\"b\":1,\"c\":1},2) is True",
    "hints": [
      "The worst single-zone loss removes the largest capacity.",
      "Compare total capacity minus that largest value with demand."
    ],
    "question": "Do two replicas in one zone prove survival of a zone outage?",
    "options": [
      "No",
      "Yes",
      "Only when they share an image"
    ],
    "explanation": "Replicas sharing the failed domain can disappear together.",
    "sources": [
      [
        "Availability zones",
        "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview"
      ]
    ],
    "quiz": {
      "question": "Do two replicas in one zone prove survival of a zone outage?",
      "options": [
        "No",
        "Yes",
        "Only when they share an image"
      ],
      "correct": 0,
      "explanation": "Replicas sharing the failed domain can disappear together."
    },
    "exercise": {
      "prompt": "Define survives_zone_loss(capacities,demand). Capacities maps zones to available non-negative capacity and demand is positive. Return True only if losing any one zone leaves at least demand capacity; an empty mapping returns False.",
      "starter": "def survives_zone_loss(capacities,demand):\n    return len(capacities)>=2\n\nprint(survives_zone_loss({\"a\":5,\"b\":1},2))\n",
      "solution": "def survives_zone_loss(capacities,demand):\n    return bool(capacities) and sum(capacities.values())-max(capacities.values())>=demand\n\nprint(survives_zone_loss({\"a\":5,\"b\":1},2))\n",
      "tests": "assert survives_zone_loss({\"a\":2,\"b\":2},2) is True\nassert survives_zone_loss({\"a\":2,\"b\":2},3) is False\nassert survives_zone_loss({\"a\":5,\"b\":1},2) is False, \"Two zones alone do not ensure enough surviving capacity.\"\nassert survives_zone_loss({\"a\":10},1) is False\nassert survives_zone_loss({},1) is False\nassert survives_zone_loss({\"a\":1,\"b\":1,\"c\":1},2) is True",
      "hints": [
        "The worst single-zone loss removes the largest capacity.",
        "Compare total capacity minus that largest value with demand."
      ]
    }
  }
];
