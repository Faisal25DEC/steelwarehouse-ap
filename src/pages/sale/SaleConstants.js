export const orderStatus = {
  DRAFT: 1,
  VERIFIED: 2,
  PLANNED: 3,
  PROCESSING: 4,
  PROCESSED: 5,
};
export const orderStatusMapping = {
  1: {
    color: "warning",
    text: "Draft",
  },
  2: {
    color: "primary",
    text: "Verified",
  },
  3: {
    color: "primary",
    text: "Planned",
  },
  4: {
    color: "success",
    text: "Processing",
  },
  5: {
    color: "success",
    text: "Processed",
  },
};

export const itemStatus = {
  DRAFT: 1,
  PLANNED: 2,
  PROCESSING: 3,
  COMPLETED: 4,
};
export const mappedItemStatus = {
  1: {
    color: "warning",
    text: "Draft",
  },
  2: {
    color: "primary",
    text: "Planned",
  },
  3: {
    color: "success",
    text: "Processing",
  },
  4: {
    color: "success",
    text: "Completed",
  },
};
export const orderPriority = { URGENT: 1, HIGH: 2, MEDIUM: 3, LOW: 4 };
export const orderPurpose = { JOB_WORK: 2, DISTRIBUTION: 1 };
